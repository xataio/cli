import chalk from 'chalk';
import dedent from 'dedent';
import { chmodSync, existsSync, mkdirSync } from 'node:fs';
import { Socket } from 'node:net';
import os from 'node:os';
import { join } from 'node:path';
import { match } from 'ts-pattern';
import type { LocalContext } from '~/context';
import { branchPathParams, type ContextFlags, resolveContext, type ResolvedContext } from '../cli-utils';
import { getConfigDir } from '../config';
import { downloadToFile } from '../download';
import { fetchBranchCredentials } from '@xata.io/sql';

const CONFIG_DIR = getConfigDir();
const BIN_DIR = join(CONFIG_DIR, 'bin');

export type HelperBinaryName = 'pgstream' | 'pgroll';

function getAssetName(binaryName: HelperBinaryName, osPlatform: NodeJS.Platform, osArch: string): string {
  return match(osPlatform)
    .with('linux', () => (osArch === 'x64' ? `${binaryName}.linux.amd64` : `${binaryName}.linux.arm64`))
    .with('darwin', () => (osArch === 'x64' ? `${binaryName}.macos.amd64` : `${binaryName}.macos.arm64`))
    .with('win32', () => `${binaryName}.win.amd64.exe`)
    .otherwise(() => {
      throw new Error(`Unsupported platform: ${osPlatform} ${osArch}`);
    });
}

/**
 * Built rather than looked up through api.github.com, whose limit of 60 unauthenticated
 * requests an hour per IP is soon spent by CI runners behind a shared NAT.
 */
export function getBinaryDownloadUrl(
  binaryName: HelperBinaryName,
  tag: string,
  osPlatform: NodeJS.Platform,
  osArch: string
): string {
  return `https://github.com/xataio/${binaryName}/releases/download/v${tag}/${getAssetName(binaryName, osPlatform, osArch)}`;
}

export async function downloadBinary(
  tag: string,
  binaryName: HelperBinaryName,
  binaryPath: string,
  output: NodeJS.WritableStream
): Promise<void> {
  const osPlatform = os.platform();
  const downloadUrl = getBinaryDownloadUrl(binaryName, tag, osPlatform, os.arch());

  if (!existsSync(BIN_DIR)) {
    mkdirSync(BIN_DIR, { recursive: true });
  }

  if (osPlatform === 'win32') {
    binaryPath = `${binaryPath}.exe`;
  }

  await downloadToFile(downloadUrl, binaryPath, {
    label: `Downloading ${binaryName} v${tag}`,
    output
  });

  chmodSync(binaryPath, 0o755);
}

export async function getCurrentVersion(binaryName: HelperBinaryName): Promise<string | null> {
  try {
    const binaryPath = join(BIN_DIR, binaryName);
    const proc = Bun.spawnSync([binaryPath, '--version']);
    const stdout = await new Response(proc.stdout as BodyInit).text();
    const match = stdout.match(new RegExp(`${binaryName} version (\\S+)`));
    return match?.[1] || null;
  } catch (_error) {
    return null;
  }
}

export async function getBinary(
  context: LocalContext,
  binaryName: HelperBinaryName,
  pinnedBinaryVersion: string
): Promise<string> {
  const binaryPath = join(BIN_DIR, binaryName);

  const currentVersion = await getCurrentVersion(binaryName);
  const expectedVersion = match(binaryName)
    .with('pgstream', () => context.env.XATA_PGSTREAM_BINARY_VERSION || pinnedBinaryVersion)
    .with('pgroll', () => context.env.XATA_PGROLL_BINARY_VERSION || pinnedBinaryVersion)
    .exhaustive();

  if (context.debug) {
    context.process.stdout.write(
      `DEBUG: getPgStream: currentVersion=${currentVersion}, expectedVersion=${expectedVersion}\n`
    );
  }

  // Compare versions, if different, download the new binary
  if (expectedVersion !== currentVersion) {
    if (context.debug) {
      if (currentVersion) {
        context.process.stdout.write(
          `pgstream expected version (${expectedVersion}) is different from the current version (${currentVersion}). Downloading...`
        );
      } else {
        context.process.stdout.write(`pgstream is not downloaded. Downloading...`);
      }
    }
    if (expectedVersion === 'development') {
      throw new Error(
        `Expected ${binaryName} version development. Please copy the correct binary version to the ${BIN_DIR} directory`
      );
    } else {
      await downloadBinary(expectedVersion, binaryName, binaryPath, context.process.stderr);
    }
    if (context.debug) {
      context.process.stdout.write(`Successfully downloaded pgstream version ${expectedVersion}`);
    }
  }

  return binaryPath;
}

/**
 * Resolves the branch a command targets and checks it can be reached from this
 * machine. Returns the resolved context so callers don't resolve it a second time.
 */
export async function checkBranchIsReachable(context: LocalContext, flags: ContextFlags): Promise<ResolvedContext> {
  const target = await resolveContext(context, flags);

  const branch = await context.api.branches.describeBranch({ pathParams: branchPathParams(target) });
  if (!branch.publicAccess) {
    const timeout = parseInt(context.env.XATA_PRIVATE_BRANCH_TIMEOUT);
    if (timeout === 0) {
      return target;
    }
    const { hostname, port } = await fetchBranchCredentials(context.api, branchPathParams(target));
    const reachable = await isPortReachable(hostname, port, timeout);
    if (!reachable) {
      context.process.stderr.write(
        chalk.bold.red(
          dedent(`Private networking only: This branch does not have public internet access.
          Please make sure you are running this command from a machine within the same VPC as the branch.

          Timeout is set to ${context.env.XATA_PRIVATE_BRANCH_TIMEOUT}ms.
          Please set XATA_PRIVATE_BRANCH_TIMEOUT=0 to disable this check.
          `)
        )
      );
      context.process.exit(1);
    }
  }

  return target;
}

/**
 * pgroll and pgstream describe their flags in lower case and write placeholders
 * bare, the CLI writes them capitalized and as code.
 */
export function toBrief(description: string) {
  // `<schema>.<table>` reads as one placeholder, not as two
  const text = description.replace(/(?<!`)(<[^<>\s]+>(?:[.:/-]?<[^<>\s]+>)*)(?!`)/g, '`$1`');

  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Answers whether a TCP port accepts a connection within `timeout` ms. The socket is destroyed
 * rather than ended on every path: a half-close lingers until the peer closes back, which would
 * hold the process open after the command is done.
 */
export function isPortReachable(host: string, port: number, timeout: number) {
  return new Promise<boolean>((resolve) => {
    const socket = new Socket();
    const settle = (reachable: boolean) => {
      socket.destroy();
      resolve(reachable);
    };

    socket.setTimeout(timeout);
    socket.once('error', () => settle(false));
    socket.once('timeout', () => settle(false));
    socket.connect(port, host, () => settle(true));
  });
}
