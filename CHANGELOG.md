# xata-cli

## 1.18.13

### Patch Changes

- [#3513](https://github.com/xataio/frontend/pull/3513) [`6b1d857`](https://github.com/xataio/frontend/commit/6b1d8577aa2a0b664212a65baa0e57e16b95c28c) Thanks [@SferaDev](https://github.com/SferaDev)! - Fix flaky `branch url` integration tests by waiting for the shared test branch to be ready before each one
- Updated dependencies [[`5097202`](https://github.com/xataio/frontend/commit/50972024fa4931ba5a60a4968a440cfa0ac8a09c)]:
  - @xata.io/ai@0.3.1
  - @xata.io/config@0.0.39
  - @xata.io/lang@0.0.8
  - @xata.io/pgroll@0.9.3
  - @xata.io/pgstream@0.2.7
  - @xata.io/sql@0.2.34
  - @xata.io/utils@0.9.15
  - @xata.io/api@0.1.38

## 1.18.12

### Patch Changes

- [#3510](https://github.com/xataio/frontend/pull/3510) [`c049bbb`](https://github.com/xataio/frontend/commit/c049bbb79115e0a36fcedaeb21eb47eba29e7866) Thanks [@xata-bot](https://github.com/xata-bot)! - Update dependencies, including strip-ansi 8 and the AWS S3 client
- Updated dependencies [[`c049bbb`](https://github.com/xataio/frontend/commit/c049bbb79115e0a36fcedaeb21eb47eba29e7866)]:
  - @xata.io/api@0.1.37
  - @xata.io/sql@0.2.33
  - @xata.io/utils@0.9.14
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.38

## 1.18.11

### Patch Changes

- [#3507](https://github.com/xataio/frontend/pull/3507) [`d5ce31d`](https://github.com/xataio/frontend/commit/d5ce31d406dd7f1383cf602573849023d99ff954) Thanks [@divyenduz](https://github.com/divyenduz)! - Download pgroll and pgstream from their release asset URLs instead of looking them up through the GitHub API, which failed with "rate limit exceeded" on shared IPs such as CI runners behind NAT

## 1.18.10

### Patch Changes

- [#3498](https://github.com/xataio/frontend/pull/3498) [`076cd59`](https://github.com/xataio/frontend/commit/076cd59ca2e117c2e012a1e45a10d13f08aed187) Thanks [@xata-bot](https://github.com/xata-bot)! - bump pgstream to v1.7.0
- Updated dependencies [[`b9c3503`](https://github.com/xataio/frontend/commit/b9c35038c8856dab66d9768fc92d3664f0e9c8cd), [`7590dd4`](https://github.com/xataio/frontend/commit/7590dd4aecdde90a8911a565312a919d4510c86e)]:
  - @xata.io/api@0.1.36
  - @xata.io/pgstream@0.2.6
  - @xata.io/sql@0.2.32
  - @xata.io/utils@0.9.13
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.37

## 1.18.9

### Patch Changes

- Updated dependencies [[`7788f97`](https://github.com/xataio/frontend/commit/7788f9758326e29ff938acabe779322afee2900b)]:
  - @xata.io/api@0.1.35
  - @xata.io/sql@0.2.31
  - @xata.io/utils@0.9.12
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.36

## 1.18.8

### Patch Changes

- Updated dependencies [[`1c684dc`](https://github.com/xataio/frontend/commit/1c684dc1d6c846d261324cf407604387e2ccfc08)]:
  - @xata.io/api@0.1.34
  - @xata.io/sql@0.2.30
  - @xata.io/utils@0.9.11
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.35

## 1.18.7

### Patch Changes

- [#3485](https://github.com/xataio/frontend/pull/3485) [`1a21786`](https://github.com/xataio/frontend/commit/1a217861fea16e7c0a61017e00eb9c548d7a8e6a) Thanks [@divyenduz](https://github.com/divyenduz)! - Use the database name the branch reports instead of assuming `xata` when no `--database`, `XATA_DATABASE_NAME`, or configured database is set

## 1.18.6

### Patch Changes

- [#3483](https://github.com/xataio/frontend/pull/3483) [`1ea0d87`](https://github.com/xataio/frontend/commit/1ea0d870d4f652bf0396878008eed51c64c6e051) Thanks [@mnove](https://github.com/mnove)! - Warn when a `primary-or-replica` connection string is requested for a branch with no replicas, and note in `--type` help that it needs a replica
- Updated dependencies [[`995fce5`](https://github.com/xataio/frontend/commit/995fce5d5f7f2bee80a87131f9f8e9985791ef19)]:
  - @xata.io/api@0.1.33
  - @xata.io/sql@0.2.29
  - @xata.io/utils@0.9.10
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.34

## 1.18.5

### Patch Changes

- Updated dependencies [[`746a82d`](https://github.com/xataio/frontend/commit/746a82d7958a9dce4451a3932cf8d820a604c728), [`87c13ab`](https://github.com/xataio/frontend/commit/87c13ab8fc7d67b887548b9d2ca1566626ea9330)]:
  - @xata.io/api@0.1.32
  - @xata.io/sql@0.2.28
  - @xata.io/utils@0.9.9
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.33

## 1.18.4

### Patch Changes

- [#3448](https://github.com/xataio/frontend/pull/3448) [`9bd0180`](https://github.com/xataio/frontend/commit/9bd0180cd715bd3b32660b04010c1a741f8f14d7) Thanks [@divyenduz](https://github.com/divyenduz)! - Fix self-upgrades to replace the running CLI executable instead of installing into the current HOME directory. Preserve symlinks and reject self-upgrades when running from source.

## 1.18.3

### Patch Changes

- [#3466](https://github.com/xataio/frontend/pull/3466) [`c97d7a4`](https://github.com/xataio/frontend/commit/c97d7a400c8d1ebc5c656392b81231e1a8bbefa9) Thanks [@xata-bot](https://github.com/xata-bot)! - bump pgstream to v1.6.0
- Updated dependencies [[`7fd0f1d`](https://github.com/xataio/frontend/commit/7fd0f1dcc262fc959370232e8d7c848fdc0ea30c)]:
  - @xata.io/api@0.1.31
  - @xata.io/sql@0.2.27
  - @xata.io/utils@0.9.8
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.32

## 1.18.2

### Patch Changes

- Updated dependencies [[`4b59eb2`](https://github.com/xataio/frontend/commit/4b59eb291bf9b4f06c2bb96a1a7a675ab1f2b8ef)]:
  - @xata.io/api@0.1.30
  - @xata.io/sql@0.2.26
  - @xata.io/utils@0.9.7
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.31

## 1.18.1

### Patch Changes

- [#3440](https://github.com/xataio/frontend/pull/3440) [`85a063b`](https://github.com/xataio/frontend/commit/85a063bc76f96be51b8163721d004717e3e7e125) Thanks [@SferaDev](https://github.com/SferaDev)! - [Test utils]: Ride out busy staging projects in e2e tests ([#3440](https://github.com/xataio/frontend/issues/3440))

- [#3450](https://github.com/xataio/frontend/pull/3450) [`92e9c19`](https://github.com/xataio/frontend/commit/92e9c193cc05b6af827d79dab04c9669482c96d0) Thanks [@xata-bot](https://github.com/xata-bot)! - Update dependencies, regenerate the API client with kubb 5.12, and format the generated pgroll and pgstream definitions with Biome
- Updated dependencies [[`fcd0527`](https://github.com/xataio/frontend/commit/fcd0527b0f71ffd09a8d188376f2761dc0436317), [`22b9b39`](https://github.com/xataio/frontend/commit/22b9b39f3fb5b89574bba3910c1e4e55154ba568), [`92e9c19`](https://github.com/xataio/frontend/commit/92e9c193cc05b6af827d79dab04c9669482c96d0)]:
  - @xata.io/utils@0.9.6
  - @xata.io/api@0.1.29
  - @xata.io/pgroll@0.9.2
  - @xata.io/pgstream@0.2.5
  - @xata.io/sql@0.2.25
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.30

## 1.18.0

### Minor Changes

- [#3428](https://github.com/xataio/frontend/pull/3428) [`269c119`](https://github.com/xataio/frontend/commit/269c1192c12ce3e2a57390f452a47aaa1df2a1d9) Thanks [@SferaDev](https://github.com/SferaDev)! - Add `project backup restore`, which creates a new branch from a branch's backups at the latest recovery point or a chosen time.

### Patch Changes

- [#3421](https://github.com/xataio/frontend/pull/3421) [`6f59ae7`](https://github.com/xataio/frontend/commit/6f59ae7a38ea7f5bc296b05c57d0be942c8c85ca) Thanks [@SferaDev](https://github.com/SferaDev)! - Report a missing `org:read` scope when logging in with an API key instead of calling a valid key invalid.

- [#3427](https://github.com/xataio/frontend/pull/3427) [`92b0fa9`](https://github.com/xataio/frontend/commit/92b0fa9838fb3bfcf3681a7afa9e4f53e306667b) Thanks [@SferaDev](https://github.com/SferaDev)! - Validate `project backup configure` flags before calling the API and rename `project backup list` to `status`, which now prints one object with the restore window, retention and schedule.

- [#3435](https://github.com/xataio/frontend/pull/3435) [`b0710ca`](https://github.com/xataio/frontend/commit/b0710ca43f73be5af4d24d49d572239086df28af) Thanks [@SferaDev](https://github.com/SferaDev)! - `project backup describe --json` now prints `backupId` and `branchId` instead of `id` and `branchID` and adds `latestRestore`, and its text label `branch_id` is now `branch`. `project backup restore` fails before any API call outside a terminal without `--yes`, reports a branch without backups, and prints the restore window as RFC 3339 times that `--to` accepts.

- [#3435](https://github.com/xataio/frontend/pull/3435) [`b0710ca`](https://github.com/xataio/frontend/commit/b0710ca43f73be5af4d24d49d572239086df28af) Thanks [@SferaDev](https://github.com/SferaDev)! - `project backup restore` shows a `--to` time with fractional seconds as given, so an error no longer says that a time equal to the latest recovery point is after it.

- [#3434](https://github.com/xataio/frontend/pull/3434) [`1727718`](https://github.com/xataio/frontend/commit/1727718a6a22498c5948be337b83fced27bef383) Thanks [@divyenduz](https://github.com/divyenduz)! - Honor the backup restore wait timeout during status requests, API retry delays and polling sleeps, preserving the created branch ID in timeout errors.

- [#3435](https://github.com/xataio/frontend/pull/3435) [`b0710ca`](https://github.com/xataio/frontend/commit/b0710ca43f73be5af4d24d49d572239086df28af) Thanks [@SferaDev](https://github.com/SferaDev)! - Reject `project backup restore --timeout` values above 24h, since longer ones fire the timer immediately, and keep polling when a status request fails instead of losing the created branch.

- [#3435](https://github.com/xataio/frontend/pull/3435) [`b0710ca`](https://github.com/xataio/frontend/commit/b0710ca43f73be5af4d24d49d572239086df28af) Thanks [@SferaDev](https://github.com/SferaDev)! - `project backup status` and `project backup describe` print restore times as RFC 3339, such as `2026-10-21T06:05:50Z`, so they can be pasted into `restore --to`. `project backup restore --wait` prints its waiting line when the branch status changes instead of every 2 seconds.
- Updated dependencies [[`f1478eb`](https://github.com/xataio/frontend/commit/f1478eb5694a0a29fc6355fe9872d32ab05a2eaf), [`1e9a4d6`](https://github.com/xataio/frontend/commit/1e9a4d6f29647724f99317f19f5bd8169f024491), [`c659854`](https://github.com/xataio/frontend/commit/c659854b6e684df83b1445d480141a4de6321898), [`a5dfe42`](https://github.com/xataio/frontend/commit/a5dfe4221091e267d109821fc449cc421d003656)]:
  - @xata.io/utils@0.9.5
  - @xata.io/lang@0.0.7
  - @xata.io/api@0.1.28
  - @xata.io/sql@0.2.24
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.29

## 1.17.3

### Patch Changes

- [#3416](https://github.com/xataio/frontend/pull/3416) [`bd60df3`](https://github.com/xataio/frontend/commit/bd60df31384f00bca50e6ad3845d8cbcb6b00e8c) Thanks [@divyenduz](https://github.com/divyenduz)! - Accept any whole-minute inactivity period from 1 to 1440 for branch settings, project defaults, and onboarding instead of restricting values to preset durations.
- Updated dependencies [[`54677c2`](https://github.com/xataio/frontend/commit/54677c2a5a0a81499a0dfa292ac79325c2eb59f5), [`ad7b988`](https://github.com/xataio/frontend/commit/ad7b98871bc9473935c83c3ffd5df9bc15008483)]:
  - @xata.io/api@0.1.27
  - @xata.io/sql@0.2.23
  - @xata.io/utils@0.9.4
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.28

## 1.17.2

### Patch Changes

- [#3411](https://github.com/xataio/frontend/pull/3411) [`838a09f`](https://github.com/xataio/frontend/commit/838a09f8c7f4ab26eecd3cd00b22c6ccd9ca638c) Thanks [@divyenduz](https://github.com/divyenduz)! - Reject unsupported source URL schemes in clone start and clone config before accessing the target, without exposing connection credentials.

## 1.17.1

### Patch Changes

- [#3385](https://github.com/xataio/frontend/pull/3385) [`d1186f3`](https://github.com/xataio/frontend/commit/d1186f3f1f95ffe6b2d5368684d1ddb7e0364321) Thanks [@xata-bot](https://github.com/xata-bot)! - Update ink to 8.0.0

- [#3391](https://github.com/xataio/frontend/pull/3391) [`76bc57a`](https://github.com/xataio/frontend/commit/76bc57a10d72ec06de623150cef575327cd03957) Thanks [@divyenduz](https://github.com/divyenduz)! - Remove the hidden `xata ai` command group to free up the namespace. AI-assisted clone configuration (`xata clone config --mode ai`) remains available.
- Updated dependencies [[`7adf123`](https://github.com/xataio/frontend/commit/7adf123fce0c81a83c8bd453aca54cd622622afb), [`12ec13a`](https://github.com/xataio/frontend/commit/12ec13a1649b5410573071927bf20d758f983f4f)]:
  - @xata.io/api@0.1.26
  - @xata.io/lang@0.0.6
  - @xata.io/sql@0.2.22
  - @xata.io/utils@0.9.3
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.27

## 1.17.0

### Minor Changes

- [#3383](https://github.com/xataio/frontend/pull/3383) [`ef6cd3d`](https://github.com/xataio/frontend/commit/ef6cd3d03df2ebe0414db05ccda9497afd6da9e6) Thanks [@SferaDev](https://github.com/SferaDev)! - Add `xata licenses` to print the bundled third-party notices, show the embedded Bun version in `xata version`, and stop bundling `@dotenvx/dotenvx` (and its `node-forge` dependency) into the CLI and `@xata.io/api`.

### Patch Changes

- [#3384](https://github.com/xataio/frontend/pull/3384) [`23e14df`](https://github.com/xataio/frontend/commit/23e14df8b4db115c025a82b59aac7fee8c18cbb0) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Assert organization id only in integration tests ([#3384](https://github.com/xataio/frontend/issues/3384))
- Updated dependencies [[`ef6cd3d`](https://github.com/xataio/frontend/commit/ef6cd3d03df2ebe0414db05ccda9497afd6da9e6), [`db6d0ac`](https://github.com/xataio/frontend/commit/db6d0ac37b7221c8d9d1467fe9804d31b3978f85)]:
  - @xata.io/api@0.1.25
  - @xata.io/sql@0.2.21
  - @xata.io/utils@0.9.2
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.26

## 1.16.1

### Patch Changes

- [#3361](https://github.com/xataio/frontend/pull/3361) [`b35cdd4`](https://github.com/xataio/frontend/commit/b35cdd45ddfcea5a9e59d43ce4a5188904388d0d) Thanks [@SferaDev](https://github.com/SferaDev)! - Organization roles are always on, since the API no longer gates them behind a flag.

  - `@xata.io/tracking` drops the `organizationRoles` feature flag.
  - `xata org members invite`, `xata org invitations create` and `xata org members set-role` no longer treat a 404 from the roles endpoint as roles being disabled, and `--role` no longer lists the roles first.

- Updated dependencies [[`7e95583`](https://github.com/xataio/frontend/commit/7e955834d9397a4f931c2d4e615126ad9cc7a006), [`41b3563`](https://github.com/xataio/frontend/commit/41b356319b7aa2d73b521aa75ae745ec2113b5ca), [`0dbb989`](https://github.com/xataio/frontend/commit/0dbb989030c80da9d18148d52152cbf5ac0ef45f)]:
  - @xata.io/api@0.1.24
  - @xata.io/sql@0.2.20
  - @xata.io/utils@0.9.1
  - @xata.io/ai@0.3.0
  - @xata.io/config@0.0.25

## 1.16.0

### Minor Changes

- [#3340](https://github.com/xataio/frontend/pull/3340) [`4168259`](https://github.com/xataio/frontend/commit/416825976c7be9e9c4dfbde49660cb31690c75a5) Thanks [@divyenduz](https://github.com/divyenduz)! - Add `xata skill list` and `xata skill install` to discover and install agent skills from `xataio/skills`. Searchable prompts select skills and agents, with support for ten agent harnesses, project or global installation, and explicit flags for automation. Installations preserve local edits unless replacement is confirmed or forced.

- [#3345](https://github.com/xataio/frontend/pull/3345) [`1faaff7`](https://github.com/xataio/frontend/commit/1faaff773ac87f45992c5c965580fa35eb41b188) Thanks [@divyenduz](https://github.com/divyenduz)! - Remove `xata ai download claude-skill`. Use `xata skill install branching-postgresql-for-agents --agent claude-code` instead. The replacement skill is hosted in `xataio/skills` and supports other agent harnesses through `--agent`.

  Existing installations are left untouched. After verifying the replacement and preserving local edits, move the old `.claude/skills/xata` directory (or a custom download directory) outside agent skill discovery paths. Do not rerun the removed command with an older CLI: it deletes the target directory before fetching the retired website endpoints.

- [#3336](https://github.com/xataio/frontend/pull/3336) [`cd47605`](https://github.com/xataio/frontend/commit/cd47605d895b004e42d51679cf106600b43d89ed) Thanks [@SferaDev](https://github.com/SferaDev)! - `organization sso providers test` prints a link that signs in through an identity provider, so you can check it works before requiring SSO. `@xata.io/utils` exports `ssoTestSignInUrl`.

### Patch Changes

- [#3323](https://github.com/xataio/frontend/pull/3323) [`b2af498`](https://github.com/xataio/frontend/commit/b2af49829c7cb6dc69d01bb8390483d3de1d646b) Thanks [@SferaDev](https://github.com/SferaDev)! - `generateCloneConfig` returns a flat list of column transformers (`CloneTransformer[]`) instead of a nested `CloneConfig`, and the CLI builds the clone config from it and the database schema. AI clone configs now work with Claude models and with large schemas, and an existing config's transformers stay unless the AI changes them.

- [#3339](https://github.com/xataio/frontend/pull/3339) [`c3a4597`](https://github.com/xataio/frontend/commit/c3a45977547ca45ad9d5a009024176f03cdf7764) Thanks [@divyenduz](https://github.com/divyenduz)! - Show the configured database name in human-readable and JSON output from `xata status`.
- Updated dependencies [[`b2af498`](https://github.com/xataio/frontend/commit/b2af49829c7cb6dc69d01bb8390483d3de1d646b), [`f6d8bac`](https://github.com/xataio/frontend/commit/f6d8bac8baa898da58042ba004480b322055fac2), [`cd47605`](https://github.com/xataio/frontend/commit/cd47605d895b004e42d51679cf106600b43d89ed)]:
  - @xata.io/ai@0.3.0
  - @xata.io/utils@0.9.0

## 1.15.0

### Minor Changes

- [#3311](https://github.com/xataio/frontend/pull/3311) [`359746a`](https://github.com/xataio/frontend/commit/359746aa0e8b4fe34f357428eb1eca33a0700d71) Thanks [@SferaDev](https://github.com/SferaDev)! - `organization sso providers add` reads the client secret without echoing it and asks for the provider type in a terminal instead of assuming google, and requires `--type` in a non-interactive shell; `providers remove` only warns about other sign-in methods when SSO is required; `sso show` prints the TXT record name; `organization sso` links to the docs

### Patch Changes

- [#3320](https://github.com/xataio/frontend/pull/3320) [`490daaa`](https://github.com/xataio/frontend/commit/490daaad3e77b5e0270ecde5a4f269104cf60f95) Thanks [@SferaDev](https://github.com/SferaDev)! - Store the console URL for AI features in the profile with `xata auth login --console-url`, with `XATA_CONSOLE_URL` as an override. Production profiles keep using the production console.

- [#3312](https://github.com/xataio/frontend/pull/3312) [`4a14d45`](https://github.com/xataio/frontend/commit/4a14d45762715dc0928783f70a3ed8778621c462) Thanks [@divyenduz](https://github.com/divyenduz)! - Move the organization-scoped AI Gateway proxy and its client into `@xata.io/ai/gateway`. Clients send a protocol version so the proxy can ask outdated ones to upgrade.

- [#3312](https://github.com/xataio/frontend/pull/3312) [`4a14d45`](https://github.com/xataio/frontend/commit/4a14d45762715dc0928783f70a3ed8778621c462) Thanks [@divyenduz](https://github.com/divyenduz)! - Route CLI AI generation through an organization-authenticated Xata Gateway proxy. Preserve date strings and float transformer bounds in generated clone configuration YAML.

  AI generation helpers now require AI SDK model objects instead of Anthropic API keys. Remove the Anthropic model registry and support Gateway model IDs.

  Allow token refresh requests to accept an AbortSignal so AI cancellation and deadlines also stop pending authentication requests.

- Updated dependencies [[`4a14d45`](https://github.com/xataio/frontend/commit/4a14d45762715dc0928783f70a3ed8778621c462), [`bc3631d`](https://github.com/xataio/frontend/commit/bc3631de2104811cb7ac11782baa0169c3993466), [`359746a`](https://github.com/xataio/frontend/commit/359746aa0e8b4fe34f357428eb1eca33a0700d71), [`4a14d45`](https://github.com/xataio/frontend/commit/4a14d45762715dc0928783f70a3ed8778621c462)]:
  - @xata.io/ai@0.2.0
  - @xata.io/api@0.1.23
  - @xata.io/utils@0.8.3
  - @xata.io/sql@0.2.19
  - @xata.io/config@0.0.24

## 1.14.2

### Patch Changes

- [#3197](https://github.com/xataio/frontend/pull/3197) [`740cef4`](https://github.com/xataio/frontend/commit/740cef48ea991fc742855bb8b8ebcd1e2e2fa72d) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Accept unset fields in `get` and print `false` values

  `branch get`, `organization get` and `project get` took the valid field names from the response,
  which omits unset optional fields, so `branch get description` on a branch without one failed with
  `Invalid field`. The field list now comes from the API schema, so an unset field prints an empty line
  and the catalog always lists the same fields. `false` and `0` now print as values instead of an empty
  line, and the errors that `get` and `set` write to stderr end with a newline.

- Updated dependencies [[`950eb2c`](https://github.com/xataio/frontend/commit/950eb2cb2541c88373426d7294d5f564e3ba6cb3)]:
  - @xata.io/api@0.1.22
  - @xata.io/sql@0.2.18
  - @xata.io/utils@0.8.2
  - @xata.io/ai@0.1.3
  - @xata.io/config@0.0.23

## 1.14.1

### Patch Changes

- Updated dependencies [[`4121b5b`](https://github.com/xataio/frontend/commit/4121b5b02d69c557806353e8ce0b6490beba39ec), [`49642fb`](https://github.com/xataio/frontend/commit/49642fb29e445850b59fce17c85460a24a664d06)]:
  - @xata.io/api@0.1.21
  - @xata.io/sql@0.2.17
  - @xata.io/utils@0.8.1
  - @xata.io/ai@0.1.3
  - @xata.io/config@0.0.22

## 1.14.0

### Minor Changes

- [#3258](https://github.com/xataio/frontend/pull/3258) [`89d8444`](https://github.com/xataio/frontend/commit/89d844493de11b9233c25d212d1f356f41b91ff7) Thanks [@SferaDev](https://github.com/SferaDev)! - [SSO]: Show the `xata organization sso` commands in help. When an organization does not have the single sign-on add-on, the commands print the API's explanation.

### Patch Changes

- Updated dependencies [[`1948aa0`](https://github.com/xataio/frontend/commit/1948aa0ca0cf9f09a3699af363ed7ef6a7aada69), [`434c9e8`](https://github.com/xataio/frontend/commit/434c9e81f8744e676ff21b6b1b8e5ae3b722d6de), [`42fb53b`](https://github.com/xataio/frontend/commit/42fb53bcd5ef3a328f9209664cd4630e25383d3b)]:
  - @xata.io/api@0.1.20
  - @xata.io/utils@0.8.0
  - @xata.io/sql@0.2.16
  - @xata.io/ai@0.1.3
  - @xata.io/config@0.0.21

## 1.13.0

### Minor Changes

- [#3231](https://github.com/xataio/frontend/pull/3231) [`02eb29c`](https://github.com/xataio/frontend/commit/02eb29c0840b0c2c3045a48d7bda550d4a57a9e1) Thanks [@divyenduz](https://github.com/divyenduz)! - Replace the AI SQL terminal with a React/Ink workspace matching Xata console. Add scrollable SQL and results, manual SQL editing, and explicit confirmation for retries and edited queries. Fix result handling for CREATE/INSERT/SELECT batches and support aborting SQL generation so pending requests are cleaned up when the workspace exits.

### Patch Changes

- [#3237](https://github.com/xataio/frontend/pull/3237) [`b2d8768`](https://github.com/xataio/frontend/commit/b2d8768c7a77ea7e9d68ca96c9369d8fe6c29d2b) Thanks [@kvch](https://github.com/kvch)! - Wait for a downloaded pgstream or pgroll binary to be fully closed before launching it. Launching right after the download could fail with ETXTBSY because the runtime was still releasing the file.

- [#3230](https://github.com/xataio/frontend/pull/3230) [`8c3961f`](https://github.com/xataio/frontend/commit/8c3961f731dd60384f5c4809d6fcb701b862a0f8) Thanks [@xata-bot](https://github.com/xata-bot)! - [Generated] Update API handlers

  `OrganizationRoleName` no longer offers `viewer`, so `ORGANIZATION_ROLES`, `ORGANIZATION_ROLE_IDS`
  and `DEFAULT_INVITATION_ROLE` in `@xata.io/utils` cover Admin and Editor only. The dashboard role
  pickers and the CLI `--role` flags read from those, so neither offers Viewer any more and a new
  invitation starts on Editor.

- [#3220](https://github.com/xataio/frontend/pull/3220) [`e0b208d`](https://github.com/xataio/frontend/commit/e0b208d1d75c3796baf5e5a87c3873752e404d4f) Thanks [@SferaDev](https://github.com/SferaDev)! - [Roles]: Hide the Viewer role until read-only access is enforced

  `members invite`, `invitations create` and `members set-role` accept only `admin` and `editor` for
  `--role`, and the role prompt offers Admin and Editor, starting on Editor for new invitations and for
  a member who holds Viewer. A member who already holds Viewer is still shown as `Viewer`. In
  `@xata.io/utils`, `ORGANIZATION_ROLES` and `ORGANIZATION_ROLE_IDS` no longer include `viewer`,
  `DEFAULT_INVITATION_ROLE` is `editor`, and `organizationRoleLabel` takes the new
  `LegacyOrganizationRoleName`, which keeps `viewer`.

- Updated dependencies [[`8c3961f`](https://github.com/xataio/frontend/commit/8c3961f731dd60384f5c4809d6fcb701b862a0f8), [`e0b208d`](https://github.com/xataio/frontend/commit/e0b208d1d75c3796baf5e5a87c3873752e404d4f), [`02eb29c`](https://github.com/xataio/frontend/commit/02eb29c0840b0c2c3045a48d7bda550d4a57a9e1), [`e0b208d`](https://github.com/xataio/frontend/commit/e0b208d1d75c3796baf5e5a87c3873752e404d4f)]:
  - @xata.io/api@0.1.19
  - @xata.io/utils@0.7.0
  - @xata.io/ai@0.1.3
  - @xata.io/sql@0.2.15
  - @xata.io/config@0.0.20

## 1.12.2

### Patch Changes

- [#3222](https://github.com/xataio/frontend/pull/3222) [`7becb68`](https://github.com/xataio/frontend/commit/7becb68acaf7d3767e2beeb926ef979db49d49c9) Thanks [@divyenduz](https://github.com/divyenduz)! - Support Azure region providers in the API contract and CLI region choices, and give repeated Azure icons unique gradient IDs.

- [#3227](https://github.com/xataio/frontend/pull/3227) [`cfc6352`](https://github.com/xataio/frontend/commit/cfc6352a736298420a605f492de42245733c4256) Thanks [@divyenduz](https://github.com/divyenduz)! - Show the `xata console` command in CLI help.
- Updated dependencies [[`7becb68`](https://github.com/xataio/frontend/commit/7becb68acaf7d3767e2beeb926ef979db49d49c9)]:
  - @xata.io/api@0.1.18
  - @xata.io/sql@0.2.14
  - @xata.io/utils@0.6.1
  - @xata.io/ai@0.1.2
  - @xata.io/config@0.0.19

## 1.12.1

### Patch Changes

- [#3198](https://github.com/xataio/frontend/pull/3198) [`9285266`](https://github.com/xataio/frontend/commit/9285266d5e9d22b8351afa81ab81d4246f1aa7d6) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Skip the role prompt and reject `--role` when roles are not enabled for an organization

  `invitations create` and `members invite` no longer ask for a role, or report one in `--json`, when
  the organization has roles disabled, since the server records every invitee as an admin there.
  Passing `--role` in that case fails before anything is sent, and `members set-role` fails before
  asking for a member. `members list`, `invitations list` and `invitations get` show role names such
  as `Admin` instead of raw ids; `--json` output keeps the ids.

## 1.12.0

### Minor Changes

- [#3095](https://github.com/xataio/frontend/pull/3095) [`8bcfade`](https://github.com/xataio/frontend/commit/8bcfade54e3747998dbc42b9b45dd8473048dcac) Thanks [@SferaDev](https://github.com/SferaDev)! - Manage organization member roles: `xata organization members set-role` changes a member's role, `--role` on `invitations create` and `members invite` picks the role an invitee joins with, and `members list`, `invitations list` and `invitations get` show roles. Role definitions are shared through `@xata.io/utils`

### Patch Changes

- [#3155](https://github.com/xataio/frontend/pull/3155) [`248c7bc`](https://github.com/xataio/frontend/commit/248c7bc0852ed38806cc31261085c015876bac05) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Keep branches whose parent is not listed in `branch tree`

  `branch tree` attached every branch with a `parentID` to its parent, and silently dropped the ones
  whose parent was not in the listing, such as a branch forked from one that has since been deleted.
  The tree then disagreed with `branch list`, in the human output and in `--json` alike.

  Such a branch is drawn as a root of its own now.

- [#3189](https://github.com/xataio/frontend/pull/3189) [`ba008b4`](https://github.com/xataio/frontend/commit/ba008b49ed98e5e46c0fa632aa4988703023f113) Thanks [@SferaDev](https://github.com/SferaDev)! - [Repo]: Move the shared organization roles into @xata.io/utils ([#3189](https://github.com/xataio/frontend/issues/3189))

- [#3154](https://github.com/xataio/frontend/pull/3154) [`158b96b`](https://github.com/xataio/frontend/commit/158b96b3cff0b467dedea5ef88cc6cd4fa3c1f63) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: End `get` output with a newline and tidy two help screens

  `branch get`, `organization get` and `project get` wrote their value, JSON or field list without
  a trailing newline, so the shell prompt landed on the same line and `>>` into a file ran values
  together. They end with one now; `$(xata branch get name)` strips it as before.

  Two help screens showed internals: `project set` and `branch set` listed the field argument as
  `[default = .catalog]`, the placeholder they use to print the field list, and `branch wait-ready`
  offered a camelCase `--noWake`. The field is shown as optional, and `project set` and `branch set`
  behave as they did. `--noWake` is removed and now rejected; leaving out `--wake` already skips
  waking the branch.

- [#3138](https://github.com/xataio/frontend/pull/3138) [`5111593`](https://github.com/xataio/frontend/commit/51115931e5d1182bdea655a51a4fa6a5725c1221) Thanks [@SferaDev](https://github.com/SferaDev)! - bump pgstream to v1.5.0 and regenerate the pgstream transformer definitions from the v1.5.0 tag

- [#3151](https://github.com/xataio/frontend/pull/3151) [`5fddeb7`](https://github.com/xataio/frontend/commit/5fddeb71231ae6a85390c549fe9720541d260d1c) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Name the branch when `branch checkout` finds it already checked out

  `xata branch checkout <branch> --json` on the branch already checked out reported whatever was typed
  as its `name`, so checking it out by ID answered `{ "id": "<id>", "name": "<id>" }`, and checking
  it out through `--branch` or the prompt answered `"name": null`. The human output said
  `Already on branch <id>` in the same cases.

  Both now name the branch itself, read from the API, however it was given.

- [#3199](https://github.com/xataio/frontend/pull/3199) [`993ca0e`](https://github.com/xataio/frontend/commit/993ca0e7f6a88ab726e83a89ea26ae8e0bcde206) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Print one JSON document from `branch create --json` in a project folder

  In a folder linked to a project, `branch create` checks the new branch out, and that checkout
  printed its own `{ id, name }` after the created branch. With `--json` this put two documents on
  stdout, which broke `jq` and anything else expecting one. The checkout output is now left out in
  JSON mode; the human output is unchanged.

- [#3159](https://github.com/xataio/frontend/pull/3159) [`0e1dd6b`](https://github.com/xataio/frontend/commit/0e1dd6bf255c3f3decc8ea630118bcc2344e8b65) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Forward the pgroll and pgstream flags the `roll`, `clone` and `stream` commands list

  Most of these flags were accepted and silently dropped. They now reach the binary, and switches are
  booleans: `--json`, `--json=true` and `--json=false` work, `--json true` no longer does.
  pgstream's `--profile` is exposed as `--debug-profile`. The pgstream flags `clone start` and
  `clone stream` set from the branch, such as `--postgres-url`, `--target-url` and `--snapshot-tables`,
  are no longer listed and are now rejected. So are `--reset`, `--tables` and `--target`, which were
  dropped before; the clone already cleans the target.

- [#3192](https://github.com/xataio/frontend/pull/3192) [`bd6e471`](https://github.com/xataio/frontend/commit/bd6e4713c8aa26f74428f4ae612c39f0de13efc6) Thanks [@divyenduz](https://github.com/divyenduz)! - add login code as url parameter to the printed url
- Updated dependencies [[`e36d3a8`](https://github.com/xataio/frontend/commit/e36d3a84d5c921d1f425d0750330bff237391e08), [`ba008b4`](https://github.com/xataio/frontend/commit/ba008b49ed98e5e46c0fa632aa4988703023f113), [`8bcfade`](https://github.com/xataio/frontend/commit/8bcfade54e3747998dbc42b9b45dd8473048dcac), [`5111593`](https://github.com/xataio/frontend/commit/51115931e5d1182bdea655a51a4fa6a5725c1221), [`bd6e471`](https://github.com/xataio/frontend/commit/bd6e4713c8aa26f74428f4ae612c39f0de13efc6)]:
  - @xata.io/api@0.1.17
  - @xata.io/utils@0.6.0
  - @xata.io/pgstream@0.2.4
  - @xata.io/sql@0.2.13
  - @xata.io/ai@0.1.2
  - @xata.io/config@0.0.18

## 1.11.2

### Patch Changes

- Updated dependencies [[`838c411`](https://github.com/xataio/frontend/commit/838c4113b2c90dd44738eddcdb3e04f1e54bfc0c)]:
  - @xata.io/utils@0.5.2

## 1.11.1

### Patch Changes

- [#3156](https://github.com/xataio/frontend/pull/3156) [`469f180`](https://github.com/xataio/frontend/commit/469f180d49a84892b037ac7d74ad89f2b9cfa6fe) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Say in `--json`'s help that not every command answers it

  Every command accepts `--json`, and its help said `Output in JSON format. Defaults to on when an AI
agent runs the command.` everywhere, including on the commands that never print JSON, such as
  `auth status`, `branch url`, `branch get` and the `roll`, `clone` and `stream` commands. There the
  flag is accepted and ignored, so the help promised a document the command does not produce.

  The help now says the flag applies when the command supports it. Nothing else changes: the flag is
  still accepted everywhere, and a command that prints JSON behaves as before.

- [#3153](https://github.com/xataio/frontend/pull/3153) [`9e39278`](https://github.com/xataio/frontend/commit/9e39278c4a7f1ca774da235483af695fa189273a) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Use the active profile in `auth access-token`, `auth refresh-token` and `auth logout`

  `--profile` is a global flag, but the `auth` commands declared their own, and three of them
  defaulted it to `default`, which shadowed the global one and took `default` literally. Without a
  profile of that name, a user who had switched to another profile got
  `Profile "default" does not exist.` from the token commands, and `auth logout` answered
  `You are already logged out.` while the active session stayed in place. With one,
  `auth refresh-token` printed the refresh token of `default` rather than of the active profile, and
  `auth logout` logged out of `default` instead.

  No command declares `--profile` any more: the context carries it, the way it carries `--json` and
  `--debug`, so an absent flag means the active profile everywhere, and `--profile` still picks
  another one. `auth login` still logs in to a profile named `default` when none is given.

- Updated dependencies [[`15d9d4d`](https://github.com/xataio/frontend/commit/15d9d4d0483ff71f9c377f562d53099980bff785)]:
  - @xata.io/utils@0.5.1

## 1.11.0

### Minor Changes

- [#3144](https://github.com/xataio/frontend/pull/3144) [`dd2a081`](https://github.com/xataio/frontend/commit/dd2a08102fc8ba651b39277d3a9f40e11e4be7fd) Thanks [@SferaDev](https://github.com/SferaDev)! - [SSO]: Add the hidden `xata organization sso` commands to claim and verify email domains, connect Google Workspace, Microsoft Entra ID or any OpenID Connect provider to them, and require SSO, with the provider presets and validation shared through `@xata.io/utils/sso`.

### Patch Changes

- [#3152](https://github.com/xataio/frontend/pull/3152) [`adcba88`](https://github.com/xataio/frontend/commit/adcba8818cc325dd69df76c1d2158a5592a51922) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Report `organization members remove` failures as JSON before the API call too

  `organization members remove --json` wrote a `success: false` document to stderr when the API
  rejected the removal, but the checks that run before it still wrote a red sentence: an organization
  with no members, no user ID, and a user ID that is not a member. A caller that asked for JSON got
  prose on exactly the mistakes it is most likely to make.

  All three report the same document as the API failure now. The human output and the exit code are
  unchanged.

- [#3118](https://github.com/xataio/frontend/pull/3118) [`d1ceb22`](https://github.com/xataio/frontend/commit/d1ceb221f9b7d9cc13f7fedad60a0c42200e350a) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Put every `--json` path through the same helper

  Twenty commands decided between JSON and their human output by hand, and the ones that wrote
  their JSON with a bare `JSON.stringify` left off the trailing newline that `printTable` and
  `printDetails` emit. They go through a new `printCustom` helper instead, which pairs the shared
  JSON path with a renderer for the commands whose human output is neither a table nor a field
  list: a status block, or the line confirming what just changed.

  `organization members invite` and `organization members remove` wrote their `success: false`
  document to stdout under `--json` while the human message went to stderr, so a caller
  redirecting stdout found failures mixed into its results. Both formats go to stderr now, as they
  already did for the `organization invitations` commands.

  Two gaps closed while the output layer was open:

  - `branch tree` now takes `--json`, and emits the nesting rather than a flat list. `branch list --json` already gives the flat array with `parentID`, so nesting is the only thing this command adds.
  - `branch list --json` now carries `current`, which the table has always had a column for. Answering "which branch am I on" no longer needs the human output.

- [#3118](https://github.com/xataio/frontend/pull/3118) [`d1ceb22`](https://github.com/xataio/frontend/commit/d1ceb221f9b7d9cc13f7fedad60a0c42200e350a) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Make `--json` a global flag, defaulting to on when an AI agent runs the command

  The CLI already detects an agentic caller to decide whether to prompt. The same signal now picks an output format: an agent parses the output rather than reading it, so it gets JSON without having to remember the flag on every call.

  `--json` is now injected by `addGlobalFlags`, the way `--profile` and `--debug` already are, and read once from the arguments into the context. No command declares it, none passes it around, and a new command that prints through the shared helpers gets the behaviour without its author having to wire anything up.

  Nothing changes for a human, including when output is piped or captured — only a detected agent switches. Pass `--json=false` for the human layout, and `--json` still works as it always has.

  Every command accepts the flag, the way `--profile` and `--debug` already do. On the ones that print a single bare value for `$(xata branch url)`, hand off to the pgroll/pgstream binary, or only print a confirmation, it is inert: they never read it, so `branch url` still writes a bare connection string under an agent.

  On the commands where `--json` is an alias for `--output json`, an explicit `--output` still wins, including when what you asked for is the format that command would have picked anyway.

- [#3124](https://github.com/xataio/frontend/pull/3124) [`3ae7e3e`](https://github.com/xataio/frontend/commit/3ae7e3ede320b8d2ccddee156a889cb186441dd3) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Answer `--json` on the paths `status` and `branch checkout` exit early from

  `xata status --json` printed prose to stdout, and exited 0, when the folder had no project config
  or no branch checked out. `xata branch checkout <branch> --json` did the same when the branch was
  already the one checked out. A caller that asked for JSON got a sentence to parse on exactly the
  paths it most needs to branch on.

  All three report a document now. The human output is unchanged, and so are the exit codes.

  `branch checkout` also said `Already on branch undefined` when the branch came from the prompt
  rather than the command line; it names the branch ID in that case.

- Updated dependencies [[`57d5d9e`](https://github.com/xataio/frontend/commit/57d5d9e919fec8ffbeaa407820d0e697c93025d1), [`4288c6d`](https://github.com/xataio/frontend/commit/4288c6d539ba6a53f49414936e87b84f1362de2f), [`d7caaf3`](https://github.com/xataio/frontend/commit/d7caaf3e54148c6b5bcdfc568fc9fe76e4cc70dc), [`dd2a081`](https://github.com/xataio/frontend/commit/dd2a08102fc8ba651b39277d3a9f40e11e4be7fd)]:
  - @xata.io/api@0.1.16
  - @xata.io/utils@0.5.0
  - @xata.io/sql@0.2.12
  - @xata.io/ai@0.1.2
  - @xata.io/config@0.0.17

## 1.10.0

### Minor Changes

- [#3105](https://github.com/xataio/frontend/pull/3105) [`d517ce1`](https://github.com/xataio/frontend/commit/d517ce1771a69249db2cfd1bb24b0a4db7d4235a) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Add --storage to branch create, and show region, storage and updated_at in branch describe

  `xata branch create --storage` and `xata project create --storage` size a root branch's disk when it is created, which is the only moment it can be made smaller than the server default, since `xata branch set storage` refuses to shrink one. `xata branch describe` now also shows the `region`, `storage` and `updated_at` it was already fetching.

### Patch Changes

- [#3117](https://github.com/xataio/frontend/pull/3117) [`8fa4754`](https://github.com/xataio/frontend/commit/8fa47549171d790344a10ba9356e6586ede6d627) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Lay every single-record command out vertically

  `branch describe` moved to one field per line in [#3110](https://github.com/xataio/frontend/issues/3110). Every other command that can only ever print one record now does the same: `status`, `version`, `branch checkout`, `branch create`, `branch delete`, `branch rotate-password`, `branch wait-ready`, `organization create/delete/describe`, `organization invitations get`, `project create/delete/describe/init`, `project backup describe`, `keys create`, `auth refresh` and `branch query-insights show`.

  Commands whose output can grow to N rows keep the column layout, so `branch list`, `project list` and the rest are unchanged.

- [#3110](https://github.com/xataio/frontend/pull/3110) [`7449527`](https://github.com/xataio/frontend/commit/7449527ee859b48930998829b194b9bf8fe5f385) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Lay `xata branch describe` out vertically

  One field per line instead of a single wide row, so the output fits a terminal regardless of how many fields a branch carries, and a field can be looked up by name rather than by column position.

- Updated dependencies [[`250b910`](https://github.com/xataio/frontend/commit/250b9107b3eb28e59b13af69d0984467e1e9b1ae), [`d517ce1`](https://github.com/xataio/frontend/commit/d517ce1771a69249db2cfd1bb24b0a4db7d4235a)]:
  - @xata.io/api@0.1.15
  - @xata.io/utils@0.4.0
  - @xata.io/sql@0.2.11
  - @xata.io/ai@0.1.2
  - @xata.io/config@0.0.16

## 1.9.0

### Minor Changes

- [#3103](https://github.com/xataio/frontend/pull/3103) [`cf21c2b`](https://github.com/xataio/frontend/commit/cf21c2b0f0d91612309952c2b9a681fca40c975e) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Support branch descriptions

  `xata branch create --description`, `xata project create --description` and `xata branch set description` now set the branch description the API has always accepted, and `xata branch describe` and `xata branch list` show it. Passing an empty string to `xata branch set description` clears it.

### Patch Changes

- Updated dependencies [[`b084716`](https://github.com/xataio/frontend/commit/b08471629af9244e4286df49cc1cc266d0b89075), [`f5faeaa`](https://github.com/xataio/frontend/commit/f5faeaabc739f65b145e535e27c95e8200a791e8), [`cf21c2b`](https://github.com/xataio/frontend/commit/cf21c2b0f0d91612309952c2b9a681fca40c975e)]:
  - @xata.io/api@0.1.14
  - @xata.io/utils@0.3.0
  - @xata.io/sql@0.2.10
  - @xata.io/ai@0.1.2
  - @xata.io/config@0.0.15

## 1.8.1

### Patch Changes

- [#3092](https://github.com/xataio/frontend/pull/3092) [`98da893`](https://github.com/xataio/frontend/commit/98da893dd2654acc531ccb0c702dce319cd02f28) Thanks [@xata-bot](https://github.com/xata-bot)! - bump pgroll to v0.16.3

## 1.8.0

### Minor Changes

- [#3077](https://github.com/xataio/frontend/pull/3077) [`7c07af0`](https://github.com/xataio/frontend/commit/7c07af0e477b26434a6221bddc0b6eb8f0816729) Thanks [@divyenduz](https://github.com/divyenduz)! - Add an interactive terminal console for browsing projects and branches, viewing logs, metrics and query insights, and managing branches.

### Patch Changes

- [#3086](https://github.com/xataio/frontend/pull/3086) [`f27f0a4`](https://github.com/xataio/frontend/commit/f27f0a4871bd527d48da2538dd0eaa51d407c66b) Thanks [@divyenduz](https://github.com/divyenduz)! - wait for branch to be ready in xata init

## 1.7.6

### Patch Changes

- [#3073](https://github.com/xataio/frontend/pull/3073) [`a4202a6`](https://github.com/xataio/frontend/commit/a4202a66080a81f1c02e85a345a858ffe0463d33) Thanks [@divyenduz](https://github.com/divyenduz)! - refactor metrics, extract lib

- [#3072](https://github.com/xataio/frontend/pull/3072) [`36a78a3`](https://github.com/xataio/frontend/commit/36a78a3c3abc13992d5dd8853ef8626aaf38de36) Thanks [@divyenduz](https://github.com/divyenduz)! - refactor logs, extract lib functions

- [#3066](https://github.com/xataio/frontend/pull/3066) [`7a90601`](https://github.com/xataio/frontend/commit/7a906012484e08ad03e7437f05e938755e729d64) Thanks [@divyenduz](https://github.com/divyenduz)! - `xata auth logout` now revokes the OIDC session with the identity provider before removing the stored credentials, and keeps them when revocation fails; `--local` removes them without revoking. `xata auth login --force` revokes the previous OIDC session before replacing it. `XataApi` gains `revokeToken()`.

- [#3067](https://github.com/xataio/frontend/pull/3067) [`a2d4429`](https://github.com/xataio/frontend/commit/a2d4429f34e9708e0150b73c7d466a9277f48d2f) Thanks [@SferaDev](https://github.com/SferaDev)! - An unknown `--profile` is now an error instead of silently falling back to the active profile. `xata auth logout --profile typo` previously logged out of the active profile, and `xata auth access-token --profile typo` printed the active profile's token.

- [#3068](https://github.com/xataio/frontend/pull/3068) [`f342dc3`](https://github.com/xataio/frontend/commit/f342dc37729cef08957ea082c9fd7381df8bf676) Thanks [@SferaDev](https://github.com/SferaDev)! - `xata auth login` now checks the session against the identity provider instead of trusting a still-valid access token, so a session that was revoked elsewhere is no longer reported as "already logged in".

- [#3071](https://github.com/xataio/frontend/pull/3071) [`ba36aef`](https://github.com/xataio/frontend/commit/ba36aef515028b321db26107b3e8a72a39fd05ea) Thanks [@divyenduz](https://github.com/divyenduz)! - refactor branch creation and deletion

- [#3074](https://github.com/xataio/frontend/pull/3074) [`b998ed4`](https://github.com/xataio/frontend/commit/b998ed452adf67a7a7e4fa0e4c1b29a27ece8306) Thanks [@divyenduz](https://github.com/divyenduz)! - refactor query insights, extract lib functions
- Updated dependencies [[`7a90601`](https://github.com/xataio/frontend/commit/7a906012484e08ad03e7437f05e938755e729d64), [`e6b5999`](https://github.com/xataio/frontend/commit/e6b5999544850d743fa7167ea9d32719505d8e3e)]:
  - @xata.io/api@0.1.13
  - @xata.io/config@0.0.14
  - @xata.io/utils@0.2.2
  - @xata.io/lang@0.0.5
  - @xata.io/ai@0.1.2
  - @xata.io/sql@0.2.9

## 1.7.5

### Patch Changes

- [#3059](https://github.com/xataio/frontend/pull/3059) [`805e202`](https://github.com/xataio/frontend/commit/805e202d8839d6c3e7432cee06211558e946ad4d) Thanks [@xata-bot](https://github.com/xata-bot)! - Support the standard `--` option delimiter across the CLI, including
  forwarding command arguments with `xata scratch -- <command> [arguments...]`.

- [#3050](https://github.com/xataio/frontend/pull/3050) [`2d8ae9a`](https://github.com/xataio/frontend/commit/2d8ae9a4310fad7ec8570fb46254e9c2f8c126aa) Thanks [@xata-bot](https://github.com/xata-bot)! - bump pgroll to v0.16.2

- [#3050](https://github.com/xataio/frontend/pull/3050) [`2d8ae9a`](https://github.com/xataio/frontend/commit/2d8ae9a4310fad7ec8570fb46254e9c2f8c126aa) Thanks [@xata-bot](https://github.com/xata-bot)! - bump pgstream to v1.4.2

## 1.7.4

### Patch Changes

- Updated dependencies [[`071b30f`](https://github.com/xataio/frontend/commit/071b30fa31270fbb17b29f7f48d3b1a2965dfa63)]:
  - @xata.io/api@0.1.12
  - @xata.io/sql@0.2.8
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.13

## 1.7.3

### Patch Changes

- [#3012](https://github.com/xataio/frontend/pull/3012) [`5b63893`](https://github.com/xataio/frontend/commit/5b638934a813155c899defbb251cebc9ebcff185) Thanks [@xata-bot](https://github.com/xata-bot)! - Remove invite link

- [#3013](https://github.com/xataio/frontend/pull/3013) [`396487f`](https://github.com/xataio/frontend/commit/396487f43437b5c315e6be451857bd92b106604e) Thanks [@divyenduz](https://github.com/divyenduz)! - bump pgstream to v1.4.1
- Updated dependencies [[`f2640fc`](https://github.com/xataio/frontend/commit/f2640fc9f0f0f684ce0612c276c872be6420762f), [`4da30cc`](https://github.com/xataio/frontend/commit/4da30cc7a40305104e796ae1b1cea850d69ceca7), [`5b63893`](https://github.com/xataio/frontend/commit/5b638934a813155c899defbb251cebc9ebcff185)]:
  - @xata.io/api@0.1.11
  - @xata.io/sql@0.2.7
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.12

## 1.7.2

### Patch Changes

- [#2893](https://github.com/xataio/frontend/pull/2893) [`f67be3b`](https://github.com/xataio/frontend/commit/f67be3bc825848612f39d31a7a70f314d077269d) Thanks [@SferaDev](https://github.com/SferaDev)! - Resolve the organization, project, branch and database of a command from each source on its own, and give `xata roll` the same `--organization`, `--project`, `--branch` and `--database` flags as the rest of the CLI.

  `getOrganization`, `getProject` and `getBranch` only fell back to the project and branch config, which is where the `XATA_*` variables land, when all five of organization, project, branch, branch name and database were set. With only `XATA_ORGANIZATION_ID` and `XATA_PROJECT_ID` exported the config was skipped entirely, the non-interactive prompt returned an empty string, and the request failed with `Missing required path parameter: projectID`. Each value now comes from its own flag, environment variable or config entry, keeping flag over environment over config precedence.

  The branch a command targets is resolved once and reused to build its connection string, so `xata clone start`, `xata clone stream` and `xata roll` connect to the branch they were pointed at rather than to the one checked out in `.xata`. `xata clone stream` no longer refuses to run outside a folder with a project config.

  The configured project is only used inside the configured organization, and the checked out branch only inside the configured project, so `--organization` and `--project` no longer land on a target from another one. The selection prompts are awaited, so the guards against an empty selection can fire.

  A value that cannot be resolved now names the flag, the environment variable and the command that lists the options, instead of surfacing an API path error:

  ```
  No project selected. Pass --project <id> or set XATA_PROJECT_ID. Run `xata project list --organization <org>` to see them.
  ```

  These are written to stderr with exit code 1 rather than raised through `invariant`, which drops its message whenever `NODE_ENV` is `production` and so reduced all of them to `Invariant failed` in CI.

  `xata status` tells a folder that has a project but no branch checked out to run `xata checkout <branch>`, rather than sending it to `xata init`, which refuses to run once the project file exists.

  `--debug` now names where each of the organization, project, branch and database was resolved from, down to the flag, the environment variable or the config file path, so a value that is set but not used can be told apart from one that is being used.

- [#2991](https://github.com/xataio/frontend/pull/2991) [`5b2296d`](https://github.com/xataio/frontend/commit/5b2296ddb62e67dc6f478cd82db40a403e6dabff) Thanks [@SferaDev](https://github.com/SferaDev)! - Add a `--debug` flag, so the resolution trace that `DEBUG` turns on can be asked for per command.

  Every command already accepted `--profile`; `--debug` is added the same way, and reports where the organization, project, branch and database were resolved from. `DEBUG` keeps working, but it is also read by `dotenvx`, so it prints its own log lines before the command runs.

- [#2890](https://github.com/xataio/frontend/pull/2890) [`1d279b5`](https://github.com/xataio/frontend/commit/1d279b5b132c2c6dfc1eae14fc90c6792ae46fdc) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Recover from expired sessions

- [#2999](https://github.com/xataio/frontend/pull/2999) [`30a0988`](https://github.com/xataio/frontend/commit/30a098807d90b67e0457211375965fe994b082bc) Thanks [@SferaDev](https://github.com/SferaDev)! - Send the debug output to stderr and mask the passwords in it.

  `--debug` wrote the resolution trace to stdout, so `xata branch list --json --debug` emitted a trace ahead of the JSON and nothing could parse it. The trace, the flag dumps and the rest of the debug output now go to stderr, which is where the "no branches" notice already went so that `--json` stays parseable.

  The flag dumps printed every flag as given, so `--source-url` and `--postgres-url` put the password of a source database on screen. `--debug` is new on every command and its help promises only the resolution trace, so the dumps now mask passwords in connection strings and the values of flags named for a secret.

  `xata branch list` no longer prints a header-only table under the notice when a project has no branches. `--json` still prints `[]`.

- [#2992](https://github.com/xataio/frontend/pull/2992) [`e4f6ca3`](https://github.com/xataio/frontend/commit/e4f6ca34485ea0d2d6972b2521879d2360307e91) Thanks [@SferaDev](https://github.com/SferaDev)! - Log in again against the deployment the profile was created for, instead of production.

  `xata auth login` built its issuer and API URL from its flags alone, so re-authenticating a profile pointed at another deployment silently moved it to production. Recovering an expired session made that reachable without `--force`. The stored issuer, API URL and client are now the fallback, and the flags still override them.

- [#2993](https://github.com/xataio/frontend/pull/2993) [`658b45a`](https://github.com/xataio/frontend/commit/658b45a209a00c1764d1f418cd840200b8d3d553) Thanks [@SferaDev](https://github.com/SferaDev)! - Say that a project has no branches, instead of rendering an empty table, and stop attributing a branch that was never resolved.

  `xata branch list` and `xata branch tree` are the two commands that render an empty project rather than exiting, so they now write the same notice the other commands exit with. The notice goes to stderr, so `--json` still prints `[]` on its own. `--debug` no longer reports `branch = (empty) (from the prompt)` for those commands, which never prompt.

- Updated dependencies [[`2054627`](https://github.com/xataio/frontend/commit/2054627b2a2bcb6df998acb9bcda439b8cf473c0), [`4c5d294`](https://github.com/xataio/frontend/commit/4c5d294e2cb8d05b1e3c60c8cd7e239c271e2477), [`beee242`](https://github.com/xataio/frontend/commit/beee2429bbda110f944cbcb426da362ddce31755), [`1d279b5`](https://github.com/xataio/frontend/commit/1d279b5b132c2c6dfc1eae14fc90c6792ae46fdc), [`68f0d41`](https://github.com/xataio/frontend/commit/68f0d41af0319b3559d5e70cfd23e383531f9da2)]:
  - @xata.io/api@0.1.10
  - @xata.io/sql@0.2.6
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.11

## 1.7.1

### Patch Changes

- [#2950](https://github.com/xataio/frontend/pull/2950) [`3960f6d`](https://github.com/xataio/frontend/commit/3960f6d76426318443d119355308a2d9b5f4b383) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Read the parent-branch choice as three cases, not a nested ternary ([#2950](https://github.com/xataio/frontend/issues/2950))
- Updated dependencies [[`8d1e720`](https://github.com/xataio/frontend/commit/8d1e72045b44d8a8d4c46794468bd4c9761b0f74), [`e82783c`](https://github.com/xataio/frontend/commit/e82783cfdf40783225a36ba2a572ed6d2db409aa)]:
  - @xata.io/api@0.1.9
  - @xata.io/sql@0.2.5
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.10

## 1.7.0

### Minor Changes

- [#2932](https://github.com/xataio/frontend/pull/2932) [`734e337`](https://github.com/xataio/frontend/commit/734e3376deab3fb04e91dfc3747c251aa9fdd066) Thanks [@SferaDev](https://github.com/SferaDev)! - Accept a branch name or a branch ID for the `--branch` flag and for the branch positional argument, on every command that takes them.

- [#2932](https://github.com/xataio/frontend/pull/2932) [`734e337`](https://github.com/xataio/frontend/commit/734e3376deab3fb04e91dfc3747c251aa9fdd066) Thanks [@SferaDev](https://github.com/SferaDev)! - Accept a branch name as well as a branch ID for the `--parent-branch` flag of `xata branch create` and `xata scratch`.

### Patch Changes

- [#2932](https://github.com/xataio/frontend/pull/2932) [`734e337`](https://github.com/xataio/frontend/commit/734e3376deab3fb04e91dfc3747c251aa9fdd066) Thanks [@SferaDev](https://github.com/SferaDev)! - Fix `xata clone start` and `xata clone stream` ignoring `--branch`. The flag chose the branch they checked for reachability and tuned with `--tune-target`, but they always cloned into the branch checked out in `.xata`.
- Updated dependencies [[`add8922`](https://github.com/xataio/frontend/commit/add89225f6d1e17e644d7b5631abb0decbfa73b2)]:
  - @xata.io/utils@0.2.1

## 1.6.0

### Minor Changes

- [#2925](https://github.com/xataio/frontend/pull/2925) [`2ed46bb`](https://github.com/xataio/frontend/commit/2ed46bb34c636d8f376f0edf9d3aa1027dc6fd37) Thanks [@SferaDev](https://github.com/SferaDev)! - Add `xata branch create --no-parent` to create a root branch, and remove the `--parent-branch None` sentinel it replaces.

  `None` was documented as the way to create a branch without a parent but never worked: it is a truthy string, so it took the fork path and sent `parentID: "None"`, which the API rejects with `Branch with ID [None]: not found`. It was also the only way to skip the parent prompt in a project that already has branches, so there was no way to create a root branch non-interactively at all. `--no-parent` is a boolean, so it skips that prompt and matches how the API actually models this — a root branch is `mode: "custom"` with no parent, never a magic parent value.

  This is technically breaking, but `--parent-branch None` could not have been working for anyone. `--parent-branch None` is now treated as an ordinary branch id and fails as one. Passing `--parent-branch` together with `--no-parent` is rejected.

- [#2889](https://github.com/xataio/frontend/pull/2889) [`8a3b15a`](https://github.com/xataio/frontend/commit/8a3b15af1e86b4295c7c2757b36179ad632b93f6) Thanks [@kvch](https://github.com/kvch)! - Add `xata clone start --tune-target`, which temporarily tunes the target branch for a bulk data load and reverts the change when the clone stops. It raises `max_wal_size` on the branch, and hands `maintenance_work_mem` and the parallel maintenance settings to pgstream for the session that rebuilds indexes and constraints.

### Patch Changes

- [#2938](https://github.com/xataio/frontend/pull/2938) [`bfc959c`](https://github.com/xataio/frontend/commit/bfc959cf6fd2054c8d65264b8e0dd41709be2a29) Thanks [@divyenduz](https://github.com/divyenduz)! - Report declined command confirmations as failures with exit code 1 and a diagnostic on stderr, keeping stdout empty for automation, including with `--json`.

- [#2901](https://github.com/xataio/frontend/pull/2901) [`d4d8591`](https://github.com/xataio/frontend/commit/d4d8591dd48b3dee1e3960d08b80199e73d3bb58) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Fact check and complete the command help

- [#2924](https://github.com/xataio/frontend/pull/2924) [`f45444b`](https://github.com/xataio/frontend/commit/f45444b6ce106e3632b5dd91ee1b4647abfef4f1) Thanks [@SferaDev](https://github.com/SferaDev)! - [Webapp]: Fix compute estimate ignoring replicas when comparing branch cost ([#2924](https://github.com/xataio/frontend/issues/2924))

  The monthly cost helpers now take options objects, so replicas and storage can no longer be passed in the wrong slot. `monthlyProductionCloneComputeCost` is replaced by `monthlyComputeCost` with no replicas, and `monthlyStorageCost`/`monthlyTotalCost` derive the storage rate from the instance type instead of taking it as a separate argument.

  The same misordering was priced into `xata branch create`/`xata branch set`, where the instance type picker showed double the monthly rate for the instance being chosen.

- Updated dependencies [[`f45444b`](https://github.com/xataio/frontend/commit/f45444b6ce106e3632b5dd91ee1b4647abfef4f1)]:
  - @xata.io/utils@0.2.0

## 1.5.6

### Patch Changes

- [#2895](https://github.com/xataio/frontend/pull/2895) [`f8c7de3`](https://github.com/xataio/frontend/commit/f8c7de3e60edd9e22df42d1b6b9a2e675ea844ac) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Honour `--profile` on commands that talk to the API

- [#2896](https://github.com/xataio/frontend/pull/2896) [`7caee52`](https://github.com/xataio/frontend/commit/7caee528162e4cd99f8079b4a2b8d9f068cc753b) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Move the reference prose into the command definitions

- [#2898](https://github.com/xataio/frontend/pull/2898) [`960149a`](https://github.com/xataio/frontend/commit/960149a7bb59a4ccdd7442b0b65df423c4f8a0c9) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Run roll and clone against a reachable private branch instead of exiting 1

- [#2899](https://github.com/xataio/frontend/pull/2899) [`9418918`](https://github.com/xataio/frontend/commit/9418918b6704c9c0bfbd8225cccf6375f92e7d95) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Ignore the project and branch config a checkout writes, not just the one init writes

## 1.5.5

### Patch Changes

- [#2894](https://github.com/xataio/frontend/pull/2894) [`004a83c`](https://github.com/xataio/frontend/commit/004a83cdbc7f4cc0b57e9918ed2b1a59c322de05) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Describe accepted values and flag conflicts in `--help`

- [#2887](https://github.com/xataio/frontend/pull/2887) [`e2953b9`](https://github.com/xataio/frontend/commit/e2953b903e8ac75d8d1029f3400721d0f5686289) Thanks [@divyenduz](https://github.com/divyenduz)! - Allow `xata clone start` and `xata clone stream` to target a database other than the checked-out database with `--database`.

## 1.5.4

### Patch Changes

- [#2874](https://github.com/xataio/frontend/pull/2874) [`81a100d`](https://github.com/xataio/frontend/commit/81a100d389a654e6522c2e72a7e9ce74120d4d12) Thanks [@SferaDev](https://github.com/SferaDev)! - [API]: Validate XataApi options ([#2874](https://github.com/xataio/frontend/issues/2874))

- Updated dependencies [[`137660b`](https://github.com/xataio/frontend/commit/137660be905a061fef574db2e266de753988f1c7), [`dbb03c4`](https://github.com/xataio/frontend/commit/dbb03c4f5f856afd4e08450a8bebee4363fad733), [`d102803`](https://github.com/xataio/frontend/commit/d102803c1eb3eb10f38f57935f2eeb57066a8a74), [`81a100d`](https://github.com/xataio/frontend/commit/81a100d389a654e6522c2e72a7e9ce74120d4d12)]:
  - @xata.io/pgstream@0.2.3
  - @xata.io/api@0.1.8
  - @xata.io/sql@0.2.4
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.9

## 1.5.3

### Patch Changes

- Updated dependencies [[`4daa313`](https://github.com/xataio/frontend/commit/4daa313cbb193d695b569b3d58b04be1b41067fc)]:
  - @xata.io/lang@0.0.4
  - @xata.io/api@0.1.7
  - @xata.io/utils@0.1.3
  - @xata.io/sql@0.2.3
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.8

## 1.5.2

### Patch Changes

- [#2846](https://github.com/xataio/frontend/pull/2846) [`ed96a25`](https://github.com/xataio/frontend/commit/ed96a2584a9871b66975b2d5e478b549f1eab078) Thanks [@kvch](https://github.com/kvch)! - bump pgstream to v1.3.1

- Updated dependencies [[`7f970ee`](https://github.com/xataio/frontend/commit/7f970ee80f9cb03f4b3453611ffeb18f73e49040), [`43b330b`](https://github.com/xataio/frontend/commit/43b330b14aec26f550403f31f44fc6523a1e4613)]:
  - @xata.io/sql@0.2.2
  - @xata.io/api@0.1.6
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.7

## 1.5.1

### Patch Changes

- Updated dependencies [[`04067d4`](https://github.com/xataio/frontend/commit/04067d4a1c49111155eef6c32a31bc8f373124d2), [`dc83a3a`](https://github.com/xataio/frontend/commit/dc83a3a6bd6594297b7b30484eb98619368dcc6b)]:
  - @xata.io/pgstream@0.2.2
  - @xata.io/api@0.1.5
  - @xata.io/sql@0.2.1
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.6

## 1.5.0

### Minor Changes

- [#2792](https://github.com/xataio/frontend/pull/2792) [`02654e8`](https://github.com/xataio/frontend/commit/02654e8a64eb45b4260cb6ed0d8967e9508677d2) Thanks [@SferaDev](https://github.com/SferaDev)! - Read branch connection strings from the credentials endpoint instead of the deprecated `connectionString` field on branch metadata. API keys used with the CLI now need the `credentials:read` scope.

### Patch Changes

- Updated dependencies [[`02654e8`](https://github.com/xataio/frontend/commit/02654e8a64eb45b4260cb6ed0d8967e9508677d2)]:
  - @xata.io/sql@0.2.0
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.5

## 1.4.19

### Patch Changes

- Updated dependencies [[`fd5e19d`](https://github.com/xataio/frontend/commit/fd5e19dfaa8ca7f1f1e1e625bf9b8e0d159eca97)]:
  - @xata.io/api@0.1.4
  - @xata.io/sql@0.1.7
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.4

## 1.4.18

### Patch Changes

- [#2787](https://github.com/xataio/frontend/pull/2787) [`1f293c7`](https://github.com/xataio/frontend/commit/1f293c757466694db1230de63202b96aa96da560) Thanks [@xata-bot](https://github.com/xata-bot)! - Update dependencies

- [#2795](https://github.com/xataio/frontend/pull/2795) [`19052d8`](https://github.com/xataio/frontend/commit/19052d88591f7b337f0aff398a7ce02e4b8b3a06) Thanks [@SferaDev](https://github.com/SferaDev)! - Fix `xata ai sql` running generated queries against the `xata` database instead of the selected one. The schema shown to the model came from `--database`, but the execute connection kept the branch default, so queries silently hit the wrong database.

- [#2787](https://github.com/xataio/frontend/pull/2787) [`1f293c7`](https://github.com/xataio/frontend/commit/1f293c757466694db1230de63202b96aa96da560) Thanks [@xata-bot](https://github.com/xata-bot)! - Remove unused export

- Updated dependencies [[`1fa4631`](https://github.com/xataio/frontend/commit/1fa4631f136e732552992a00b60c1432169891f8), [`1f293c7`](https://github.com/xataio/frontend/commit/1f293c757466694db1230de63202b96aa96da560)]:
  - @xata.io/api@0.1.3
  - @xata.io/lang@0.0.3
  - @xata.io/sql@0.1.6
  - @xata.io/utils@0.1.2
  - @xata.io/ai@0.1.1
  - @xata.io/config@0.0.3

## 1.4.17

### Patch Changes

- [#2785](https://github.com/xataio/frontend/pull/2785) [`4244aa8`](https://github.com/xataio/frontend/commit/4244aa8db62a4cf9706d41c5ed987d4be6476825) Thanks [@divyenduz](https://github.com/divyenduz)! - Move the `(current)` marker in `xata branch list` table output to a dedicated `current` column (`true`/`false`) and render empty `parent_id` cells as `-`, so every row has a constant field count and the `name` column stays clean for positional parsing with tools like awk.

## 1.4.16

### Patch Changes

- [#2778](https://github.com/xataio/frontend/pull/2778) [`6244a15`](https://github.com/xataio/frontend/commit/6244a1503b1ffd156c9673f42436778614365c8c) Thanks [@SferaDev](https://github.com/SferaDev)! - Publish the internal package versions required by the public xataio/cli mirror build.

- Updated dependencies [[`6244a15`](https://github.com/xataio/frontend/commit/6244a1503b1ffd156c9673f42436778614365c8c)]:
  - @xata.io/ai@0.1.1
  - @xata.io/api@0.1.2
  - @xata.io/config@0.0.2
  - @xata.io/lang@0.0.2
  - @xata.io/pgroll@0.9.1
  - @xata.io/pgstream@0.2.1
  - @xata.io/sql@0.1.5
  - @xata.io/tsconfig@0.0.2
  - @xata.io/utils@0.1.1

## 1.4.15

### Patch Changes

- [#2775](https://github.com/xataio/frontend/pull/2775) [`dc81e6f`](https://github.com/xataio/frontend/commit/dc81e6fe75107d2a2143f8124f804af8cb52291f) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Make xataio/cli mirror buildable from source + GitHub releases

## 1.4.14

### Patch Changes

- [#2763](https://github.com/xataio/frontend/pull/2763) [`eec85cd`](https://github.com/xataio/frontend/commit/eec85cd75de8cef02f0107c664294b9e471e4384) Thanks [@divyenduz](https://github.com/divyenduz)! - Use chalk to color cli-table3 header so it respects tty and NO_COLOR

## 1.4.13

### Patch Changes

- [#2760](https://github.com/xataio/frontend/pull/2760) [`48c276d`](https://github.com/xataio/frontend/commit/48c276d3906693f3577931bc8b7b5633ec877e6f) Thanks [@SferaDev](https://github.com/SferaDev)! - Show a clear message when the CLI offline session expires

## 1.4.12

### Patch Changes

- [#2758](https://github.com/xataio/frontend/pull/2758) [`a48820c`](https://github.com/xataio/frontend/commit/a48820cbdbf297fae50bec9ec0ff3870d8420d6d) Thanks [@kvch](https://github.com/kvch)! - bump pgstream to v1.2.1

- [#2744](https://github.com/xataio/frontend/pull/2744) [`ec268d7`](https://github.com/xataio/frontend/commit/ec268d78181c6c5894c1292b9cfcc2a62123345d) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Support setting branch storage with limit enforcement

## 1.4.11

### Patch Changes

- [#2754](https://github.com/xataio/frontend/pull/2754) [`d30e1f6`](https://github.com/xataio/frontend/commit/d30e1f681ac477bd617ef6fe0c1f6f6f87d1d6c5) Thanks [@divyenduz](https://github.com/divyenduz)! - unify env var names, in addition to XATA_BRANCHID, XATA_BRANCH_ID should also work

## 1.4.10

### Patch Changes

- [#2737](https://github.com/xataio/frontend/pull/2737) [`f32f60a`](https://github.com/xataio/frontend/commit/f32f60aad9793428a57d314a2052011bb144ca24) Thanks [@SferaDev](https://github.com/SferaDev)! - [CLI]: Use instance/replica limits from the limits API

## 1.4.9

### Patch Changes

- [#2667](https://github.com/xataio/frontend/pull/2667) [`b7cac99`](https://github.com/xataio/frontend/commit/b7cac9923db4bcf3b1fd4ed5388d20d86ea8c9a5) Thanks [@divyenduz](https://github.com/divyenduz)! - Xata CLI: add support for ipv6 in ip filtering commands

## 1.4.8

### Patch Changes

- [#2729](https://github.com/xataio/frontend/pull/2729) [`1a2ce39`](https://github.com/xataio/frontend/commit/1a2ce396fa0afec847786397e12a0b68ebf30d5a) Thanks [@kvch](https://github.com/kvch)! - bump pgstream to v1.2.0

## 1.4.7

### Patch Changes

- [#2675](https://github.com/xataio/frontend/pull/2675) [`7453325`](https://github.com/xataio/frontend/commit/74533256c8ed6eb6f8a6f079e3c60f31433f9192) Thanks [@kvch](https://github.com/kvch)! - bump pgstream to v1.1.1 and add clone snapshot support for global DB objects (`PGSTREAM_POSTGRES_SNAPSHOT_INCLUDE_GLOBAL_DB_OBJECTS`, off by default)

## 1.4.6

### Patch Changes

- [#2659](https://github.com/xataio/frontend/pull/2659) [`5d3685e`](https://github.com/xataio/frontend/commit/5d3685eae93d62ef913d8c0d52f003adf66b36d0) Thanks [@divyenduz](https://github.com/divyenduz)! - add retry logic for xata scratch

## 1.4.5

### Patch Changes

- [#2472](https://github.com/xataio/frontend/pull/2472) [`b1ae83d`](https://github.com/xataio/frontend/commit/b1ae83d7d61540ad8eb5d9502db2afa4192651fd) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata branch query-insights / xata branch qi command

- [#2642](https://github.com/xataio/frontend/pull/2642) [`53a3936`](https://github.com/xataio/frontend/commit/53a39361272989dcb3b4d17cdf608fe44d204198) Thanks [@divyenduz](https://github.com/divyenduz)! - start xata scratch branches with 10min s2z config

## 1.4.4

### Patch Changes

- [#2632](https://github.com/xataio/frontend/pull/2632) [`003eb27`](https://github.com/xataio/frontend/commit/003eb27457e332d49dbb15612bc8ddd26741688c) Thanks [@divyenduz](https://github.com/divyenduz)! - run CLI in non interactive mode when running in a sub shell

- [#2629](https://github.com/xataio/frontend/pull/2629) [`1da65b4`](https://github.com/xataio/frontend/commit/1da65b45fc9190b0ae85a8d80fb43e2891fdeab0) Thanks [@divyenduz](https://github.com/divyenduz)! - fix ai mode of clone pii config generation

- [#2631](https://github.com/xataio/frontend/pull/2631) [`dd3da60`](https://github.com/xataio/frontend/commit/dd3da607cce506b5497c04ac07c44774e7954892) Thanks [@divyenduz](https://github.com/divyenduz)! - show cloud providers nicely in CLI prompts

## 1.4.3

### Patch Changes

- Updated dependencies [[`24ae41b`](https://github.com/xataio/frontend/commit/24ae41b1d8e94d3ceb278609e627876ac90bbb12)]:
  - @xata.io/api@0.1.1
  - @xata.io/sql@0.1.4
  - @xata.io/test-utils@0.0.1
  - @xata.io/ai@0.1.0
  - @xata.io/config@0.0.1

## 1.4.2

### Patch Changes

- [#2603](https://github.com/xataio/frontend/pull/2603) [`7bc4e39`](https://github.com/xataio/frontend/commit/7bc4e3975efba27e01e351256153d2463a395e8b) Thanks [@kvch](https://github.com/kvch)! - Bump pinned pgstream binary version to 1.1.0 and pass `--upgrade` to `clone stream` (alongside `--init`, unless `--skip-ddl-tracking` is set) so leftover v0.9.x pgstream state is cleaned up before streaming.

## 1.4.1

### Patch Changes

- [#2601](https://github.com/xataio/frontend/pull/2601) [`5779d12`](https://github.com/xataio/frontend/commit/5779d12fabe0589e37b0325ade77753ca46d9d41) Thanks [@divyenduz](https://github.com/divyenduz)! - unhide xata branch metrics/logs command

## 1.4.0

### Minor Changes

- [#2590](https://github.com/xataio/frontend/pull/2590) [`e43ad59`](https://github.com/xataio/frontend/commit/e43ad599757bae98575cf5d34cd0600bdb808712) Thanks [@SferaDev](https://github.com/SferaDev)! - Add support for logging in with an API key via `xata auth login --api-key <key>`. This is a non-interactive alternative to the browser-based device OAuth flow, and the key is validated before being stored.

## 1.3.2

### Patch Changes

- [#2591](https://github.com/xataio/frontend/pull/2591) [`0be09e1`](https://github.com/xataio/frontend/commit/0be09e187d10c22aaffbb7cc0396dfef8ca86a32) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata branch logs command

## 1.3.1

### Patch Changes

- [#2562](https://github.com/xataio/frontend/pull/2562) [`8d77436`](https://github.com/xataio/frontend/commit/8d77436a3df38d4cd69b72d0d97669ed161b63ce) Thanks [@divyenduz](https://github.com/divyenduz)! - On demand fast branch via xata sandbox

## 1.3.0

### Minor Changes

- [#2524](https://github.com/xataio/frontend/pull/2524) [`19f931a`](https://github.com/xataio/frontend/commit/19f931a84902e351aa5b75118561635b69d0e8cb) Thanks [@SferaDev](https://github.com/SferaDev)! - [cli] Simplify custom profiles

### Patch Changes

- [#2530](https://github.com/xataio/frontend/pull/2530) [`5fc9b95`](https://github.com/xataio/frontend/commit/5fc9b955fd4b5be4791adbed218471abdbba456e) Thanks [@divyenduz](https://github.com/divyenduz)! - in xata branch metrics add -w as alias for --watch

## 1.2.4

### Patch Changes

- [#2525](https://github.com/xataio/frontend/pull/2525) [`15018a0`](https://github.com/xataio/frontend/commit/15018a01e31f1ccc2e396783821f1dc09e6994ef) Thanks [@divyenduz](https://github.com/divyenduz)! - unify table library to one place

## 1.2.3

### Patch Changes

- [#2523](https://github.com/xataio/frontend/pull/2523) [`2d7e6b3`](https://github.com/xataio/frontend/commit/2d7e6b32c255998bb10a1185cba0574d9934d985) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata branch metrics

- [#2519](https://github.com/xataio/frontend/pull/2519) [`a1cefd5`](https://github.com/xataio/frontend/commit/a1cefd5154f88a8dceb164f55ac026f8d30e8319) Thanks [@divyenduz](https://github.com/divyenduz)! - make all prompts filterable on typing

## 1.2.2

### Patch Changes

- [#2490](https://github.com/xataio/frontend/pull/2490) [`34da9b2`](https://github.com/xataio/frontend/commit/34da9b25a38c3b4a625526554e26e78e178861d1) Thanks [@richardgill](https://github.com/richardgill)! - Add CLI invocation IDs to X-Xata-Agent telemetry headers.

## 1.2.1

### Patch Changes

- [#2319](https://github.com/xataio/frontend/pull/2319) [`abf8f7b`](https://github.com/xataio/frontend/commit/abf8f7b089b6c55e6ba278675a574a735bc680b1) Thanks [@divyenduz](https://github.com/divyenduz)! - When CLI is running inside an agent context, make it not-interactive.

## 1.2.0

### Minor Changes

- [#2244](https://github.com/xataio/frontend/pull/2244) [`c4edf9f`](https://github.com/xataio/frontend/commit/c4edf9f32553f4cfb5d439568d07e9a0b2676c4c) Thanks [@kvch](https://github.com/kvch)! - Add a new option for xata branch url to retrieve connection string for poolers

## 1.1.5

### Patch Changes

- [#2295](https://github.com/xataio/frontend/pull/2295) [`1a3cd21`](https://github.com/xataio/frontend/commit/1a3cd212952b9a814cf540795e5cb5427b342486) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata branch set postgres-version

- [#2294](https://github.com/xataio/frontend/pull/2294) [`a277e06`](https://github.com/xataio/frontend/commit/a277e0691da6bbc3e3f0cc2b1a1e9ecaf334f0c7) Thanks [@divyenduz](https://github.com/divyenduz)! - xata branch rotate-password

## 1.1.4

### Patch Changes

- [#2272](https://github.com/xataio/frontend/pull/2272) [`93d5f05`](https://github.com/xataio/frontend/commit/93d5f057326635f04886ed4f263e1ee65702bd5c) Thanks [@divyenduz](https://github.com/divyenduz)! - default to latest postgres image available

## 1.1.3

### Patch Changes

- [#2267](https://github.com/xataio/frontend/pull/2267) [`d9e0ce6`](https://github.com/xataio/frontend/commit/d9e0ce6dea8c800f096f43feff4032b2479bf841) Thanks [@divyenduz](https://github.com/divyenduz)! - sort postgres versions DESC

- [#2263](https://github.com/xataio/frontend/pull/2263) [`9d164a5`](https://github.com/xataio/frontend/commit/9d164a5e98056a01b117c0fe537aaf0356326472) Thanks [@divyenduz](https://github.com/divyenduz)! - hide pricing when environment is local, minor pricing UI improvements

## 1.1.2

### Patch Changes

- Updated dependencies [[`c34be69`](https://github.com/xataio/frontend/commit/c34be699fb81b2e199a3e5ea1ca38431560c4c87)]:
  - @xata.io/pgstream@0.2.0
  - @xata.io/pgroll@0.9.0
  - @xata.io/utils@0.1.0
  - @xata.io/ai@0.1.0
  - @xata.io/sql@0.1.3
  - @xata.io/config@0.0.0

## 1.1.1

### Patch Changes

- [#2206](https://github.com/xataio/frontend/pull/2206) [`0d9d48e`](https://github.com/xataio/frontend/commit/0d9d48e9cb21287f630e2e631ea8ab7d787d19d4) Thanks [@richardgill](https://github.com/richardgill)! - Add CI vendor, CI PR, and AI agent detection to X-Xata-Agent header

## 1.1.0

### Minor Changes

- [#2194](https://github.com/xataio/frontend/pull/2194) [`1ae7443`](https://github.com/xataio/frontend/commit/1ae7443dfeec57c334b2b409ce12b2a882b01f0f) Thanks [@richardgill](https://github.com/richardgill)! - Add client telemetry headers for service identification

## 1.0.110

### Patch Changes

- [#2165](https://github.com/xataio/frontend/pull/2165) [`017843b`](https://github.com/xataio/frontend/commit/017843b64d3f936d8988fdf6b6d94f84d49ccbef) Thanks [@divyenduz](https://github.com/divyenduz)! - fix EXDEV, do atomic rename from the same directory

## 1.0.109

### Patch Changes

- [#2160](https://github.com/xataio/frontend/pull/2160) [`5757756`](https://github.com/xataio/frontend/commit/5757756a151331ab5db68e64995610f4d4e5740b) Thanks [@SferaDev](https://github.com/SferaDev)! - Add debug logging for XATA_API_KEY environment variable

- [#2161](https://github.com/xataio/frontend/pull/2161) [`6e1a66c`](https://github.com/xataio/frontend/commit/6e1a66c55f2d7af8e1e838ae3181c0d13cdc3b01) Thanks [@tsg](https://github.com/tsg)! - update pgstream to 0.9.11

- [#2163](https://github.com/xataio/frontend/pull/2163) [`3be5143`](https://github.com/xataio/frontend/commit/3be51437720ef2100f8f0af517a96a66e29b638e) Thanks [@divyenduz](https://github.com/divyenduz)! - show download progress for pgroll, pgstream binaries

## 1.0.108

### Patch Changes

- [#2150](https://github.com/xataio/frontend/pull/2150) [`3d5ab94`](https://github.com/xataio/frontend/commit/3d5ab94deb0a27476d18b6e94c9bfc00e51c476b) Thanks [@tsg](https://github.com/tsg)! - update pgstream to 0.9.10

## 1.0.107

### Patch Changes

- [#2143](https://github.com/xataio/frontend/pull/2143) [`7ceeb41`](https://github.com/xataio/frontend/commit/7ceeb41e0859a005347bb0a8e94229f3839eaa87) Thanks [@tsg](https://github.com/tsg)! - update pgstream to 0.9.9

## 1.0.106

### Patch Changes

- [#2084](https://github.com/xataio/frontend/pull/2084) [`f5b40d2`](https://github.com/xataio/frontend/commit/f5b40d2e5268345a4b5662ed90e69cceb310c4b6) Thanks [@SferaDev](https://github.com/SferaDev)! - Add IP filtering project settings

## 1.0.105

### Patch Changes

- [#2112](https://github.com/xataio/frontend/pull/2112) [`3a7e5b6`](https://github.com/xataio/frontend/commit/3a7e5b668188c66f316f80c05cb938744b67d6d4) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgroll to 0.16.1, better pgroll binary mismatch error

## 1.0.104

### Patch Changes

- [#2063](https://github.com/xataio/frontend/pull/2063) [`b3e020c`](https://github.com/xataio/frontend/commit/b3e020c787f421e163663191c34ad2adcfde6247) Thanks [@SferaDev](https://github.com/SferaDev)! - Add custom environment support for auth login commands

- [#2047](https://github.com/xataio/frontend/pull/2047) [`d3d0bd6`](https://github.com/xataio/frontend/commit/d3d0bd60f7c532fe8528227dfbcbfc673a867d4c) Thanks [@SferaDev](https://github.com/SferaDev)! - Add skip-ddl-tracking flag to clone stream command

- [#2041](https://github.com/xataio/frontend/pull/2041) [`1c402cd`](https://github.com/xataio/frontend/commit/1c402cd1dbbfcf89d6a8305947d5d0e0379a1ee2) Thanks [@divyenduz](https://github.com/divyenduz)! - add some basic tests for the compiled binary

## 1.0.103

### Patch Changes

- [#2037](https://github.com/xataio/frontend/pull/2037) [`b1e03f3`](https://github.com/xataio/frontend/commit/b1e03f380be1e2eadab4b914138decd7c5fc1a13) Thanks [@SferaDev](https://github.com/SferaDev)! - Revert "fix: branch list, tree, don't prompt for branch id"

## 1.0.102

### Patch Changes

- [#2030](https://github.com/xataio/frontend/pull/2030) [`8513814`](https://github.com/xataio/frontend/commit/851381431f1eca7e95fa8af86bf81870a4eb5ce9) Thanks [@divyenduz](https://github.com/divyenduz)! - don't ask for branch id in branch list, if not provided

## 1.0.101

### Patch Changes

- [#2022](https://github.com/xataio/frontend/pull/2022) [`b9cedf7`](https://github.com/xataio/frontend/commit/b9cedf7cba769b596c7dd938758a5e3caea52e3b) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.9.7

- [#2024](https://github.com/xataio/frontend/pull/2024) [`3265f5e`](https://github.com/xataio/frontend/commit/3265f5e5433a7d76e3462ff7b1cdefa5ad676670) Thanks [@SferaDev](https://github.com/SferaDev)! - Refactor backup list command to use getBackup with branch ID

## 1.0.100

### Patch Changes

- [#1811](https://github.com/xataio/frontend/pull/1811) [`87ba0c9`](https://github.com/xataio/frontend/commit/87ba0c94180b1cd6a3a7c3904c8d3458f607b640) Thanks [@SferaDev](https://github.com/SferaDev)! - [Keycloak] Add new commands for invitations and memberships

## 1.0.99

### Patch Changes

- [#1923](https://github.com/xataio/frontend/pull/1923) [`fa28f2e`](https://github.com/xataio/frontend/commit/fa28f2eea5f3b3377ad3210f25b7fe1ee7548c71) Thanks [@divyenduz](https://github.com/divyenduz)! - validate the output of xata clone config --mode=ai with pgstream validate

- [#1923](https://github.com/xataio/frontend/pull/1923) [`fa28f2e`](https://github.com/xataio/frontend/commit/fa28f2eea5f3b3377ad3210f25b7fe1ee7548c71) Thanks [@divyenduz](https://github.com/divyenduz)! - Update pgstream to 0.9.4

## 1.0.98

### Patch Changes

- [#1915](https://github.com/xataio/frontend/pull/1915) [`057afbb`](https://github.com/xataio/frontend/commit/057afbb6f6f5d85204a924ce233e43b01c0bb531) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata clone config --mode=ai

## 1.0.97

### Patch Changes

- [#1865](https://github.com/xataio/frontend/pull/1865) [`bde4dda`](https://github.com/xataio/frontend/commit/bde4dda6a15b1fa310d70c68de64ff79220ed297) Thanks [@divyenduz](https://github.com/divyenduz)! - reveal branch status when not healthy

- [#1822](https://github.com/xataio/frontend/pull/1822) [`d4e7815`](https://github.com/xataio/frontend/commit/d4e7815c1dfa774c15d8ec76aed87d17d2514ee5) Thanks [@SferaDev](https://github.com/SferaDev)! - Show organization regions with a tag

## 1.0.96

### Patch Changes

- [#1858](https://github.com/xataio/frontend/pull/1858) [`757a5d2`](https://github.com/xataio/frontend/commit/757a5d2314ecd77912a3b520ec8aa15c9b813930) Thanks [@SferaDev](https://github.com/SferaDev)! - Update pgstream to 0.9.3

## 1.0.95

### Patch Changes

- [#1836](https://github.com/xataio/frontend/pull/1836) [`c729a0e`](https://github.com/xataio/frontend/commit/c729a0eab91a94d0f253f7efcdf3338b257407dc) Thanks [@divyenduz](https://github.com/divyenduz)! - add command to download claude skill

## 1.0.94

### Patch Changes

- [#1803](https://github.com/xataio/frontend/pull/1803) [`555c285`](https://github.com/xataio/frontend/commit/555c285ba93c32ed7c10988982e617561f7954bc) Thanks [@SferaDev](https://github.com/SferaDev)! - Add check for hibernated in wait-ready

## 1.0.93

### Patch Changes

- [#1813](https://github.com/xataio/frontend/pull/1813) [`348d0bb`](https://github.com/xataio/frontend/commit/348d0bb30a5d9ad20dab78df66fb445c9e74cf2b) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.9.1

## 1.0.92

### Patch Changes

- [#1774](https://github.com/xataio/frontend/pull/1774) [`f1c38a8`](https://github.com/xataio/frontend/commit/f1c38a800a7c000032b3747b9f21c2158828bb9c) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - stop using latestRestore field

## 1.0.91

### Patch Changes

- [#1717](https://github.com/xataio/frontend/pull/1717) [`7e2a539`](https://github.com/xataio/frontend/commit/7e2a539b3ed11bb7005e4a1f62f48d30a3e8284d) Thanks [@divyenduz](https://github.com/divyenduz)! - add --skip-download flag to version command

## 1.0.90

### Patch Changes

- [#1712](https://github.com/xataio/frontend/pull/1712) [`f8ee851`](https://github.com/xataio/frontend/commit/f8ee85119968c13c33c0574015ff6abe3fa14699) Thanks [@divyenduz](https://github.com/divyenduz)! - eagerly download pgroll pgstream on xata version

## 1.0.89

### Patch Changes

- [#1709](https://github.com/xataio/frontend/pull/1709) [`bce7ecb`](https://github.com/xataio/frontend/commit/bce7ecb1587540020de3ac76179a57e2bed6a477) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.8.9

## 1.0.88

### Patch Changes

- [#1705](https://github.com/xataio/frontend/pull/1705) [`2c6e977`](https://github.com/xataio/frontend/commit/2c6e9770cb48554faee098b77a6c9589e73fbbde) Thanks [@divyenduz](https://github.com/divyenduz)! - return connection string when branch is hibernated

## 1.0.87

### Patch Changes

- [#1643](https://github.com/xataio/frontend/pull/1643) [`fa35fbe`](https://github.com/xataio/frontend/commit/fa35fbe4aa1c5a4f73cce33f8592d2f7a8c208ce) Thanks [@divyenduz](https://github.com/divyenduz)! - Prepare xata CLI for xatautils change

- [#1643](https://github.com/xataio/frontend/pull/1643) [`fa35fbe`](https://github.com/xataio/frontend/commit/fa35fbe4aa1c5a4f73cce33f8592d2f7a8c208ce) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata clone start --copy-roles flag to copy roles when using xata clone

## 1.0.86

### Patch Changes

- [#1678](https://github.com/xataio/frontend/pull/1678) [`cbda167`](https://github.com/xataio/frontend/commit/cbda16771902af88312af159166ba9e889d9786c) Thanks [@divyenduz](https://github.com/divyenduz)! - fix: only update child instance type if the relevant flag is provided

## 1.0.85

### Patch Changes

- [#1675](https://github.com/xataio/frontend/pull/1675) [`c6a24e6`](https://github.com/xataio/frontend/commit/c6a24e68430ee5b0cb7fc96076187132b227229c) Thanks [@divyenduz](https://github.com/divyenduz)! - fix: update branch instance type after child branch creation

- [#1671](https://github.com/xataio/frontend/pull/1671) [`cf52666`](https://github.com/xataio/frontend/commit/cf52666232508e593c281d5020443f8710084055) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - add describe backup command

- [#1654](https://github.com/xataio/frontend/pull/1654) [`d464342`](https://github.com/xataio/frontend/commit/d464342233f48dbffa8bbbf26237859615db8333) Thanks [@SferaDev](https://github.com/SferaDev)! - Improve auth profile commands

## 1.0.84

### Patch Changes

- [#1652](https://github.com/xataio/frontend/pull/1652) [`ac31345`](https://github.com/xataio/frontend/commit/ac31345d07ceef311162c084fbce2976e7397035) Thanks [@SferaDev](https://github.com/SferaDev)! - Remove deprecated XATA_API_REFRESH_TOKEN

## 1.0.83

### Patch Changes

- [#1649](https://github.com/xataio/frontend/pull/1649) [`2223c03`](https://github.com/xataio/frontend/commit/2223c037aadd51a9db4337d1c09b85bb21db39a0) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.8.6

## 1.0.82

### Patch Changes

- [#1613](https://github.com/xataio/frontend/pull/1613) [`60a1f98`](https://github.com/xataio/frontend/commit/60a1f98eaf93f28363f24347af52a9796b875556) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - optional latestRestore and earliestRestore fields on backups

- [#1619](https://github.com/xataio/frontend/pull/1619) [`9cf945b`](https://github.com/xataio/frontend/commit/9cf945bc27310c21abd60cb64ac283fbab791ba5) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - list and update backup configuration

## 1.0.81

### Patch Changes

- [#1596](https://github.com/xataio/frontend/pull/1596) [`6e32e6c`](https://github.com/xataio/frontend/commit/6e32e6c42945f2f88b43be8197be424771b8ca5f) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.8.4

## 1.0.80

### Patch Changes

- [#1591](https://github.com/xataio/frontend/pull/1591) [`9e6b2b3`](https://github.com/xataio/frontend/commit/9e6b2b3025043aea7162a19e5234949fbf6b4f8f) Thanks [@divyenduz](https://github.com/divyenduz)! - Fix the pgstream env vars

## 1.0.79

### Patch Changes

- [#1579](https://github.com/xataio/frontend/pull/1579) [`a668bee`](https://github.com/xataio/frontend/commit/a668beef2d2ab506d30c62c9dec2a98512037d10) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.8.3

## 1.0.78

### Patch Changes

- [#1568](https://github.com/xataio/frontend/pull/1568) [`2ab88cc`](https://github.com/xataio/frontend/commit/2ab88cc9028e3dbe295dc43ce2a6b28e76119dce) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - remove cluster enum type

## 1.0.77

### Patch Changes

- [#1550](https://github.com/xataio/frontend/pull/1550) [`6403d74`](https://github.com/xataio/frontend/commit/6403d747e26a6804dd9505e56cc432e1bc1bcdf3) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgroll to 0.14.3

## 1.0.76

### Patch Changes

- [#1527](https://github.com/xataio/frontend/pull/1527) [`6156f9b`](https://github.com/xataio/frontend/commit/6156f9b4081192545b326899d88628dcf1419080) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata onboard command

## 1.0.75

### Patch Changes

- [#1532](https://github.com/xataio/frontend/pull/1532) [`ec639fe`](https://github.com/xataio/frontend/commit/ec639feedd5513a9a027e23f2a6f21a21908a0f0) Thanks [@SferaDev](https://github.com/SferaDev)! - Add user information to auth status command

- [#1522](https://github.com/xataio/frontend/pull/1522) [`06a4df0`](https://github.com/xataio/frontend/commit/06a4df0c16a3fa7b4f1e7824cb50bde72dd0b9b6) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - use new list images endpoint

## 1.0.74

### Patch Changes

- [#1513](https://github.com/xataio/frontend/pull/1513) [`4e5e0d5`](https://github.com/xataio/frontend/commit/4e5e0d519d43b34479e1f8dbb50f976999b2a5d8) Thanks [@divyenduz](https://github.com/divyenduz)! - feat: xata ai sql

## 1.0.73

### Patch Changes

- [#1511](https://github.com/xataio/frontend/pull/1511) [`6b7abf2`](https://github.com/xataio/frontend/commit/6b7abf24ca4c86e48b2f772fce461e2f262a2552) Thanks [@SferaDev](https://github.com/SferaDev)! - Improve auth login --force logic

## 1.0.72

### Patch Changes

- [#1507](https://github.com/xataio/frontend/pull/1507) [`a03b3ec`](https://github.com/xataio/frontend/commit/a03b3ec1f517ed138c533f9938d8ad5196428962) Thanks [@divyenduz](https://github.com/divyenduz)! - Remove xata ai sql, blessed doesn't work well with bun compile

## 1.0.71

### Patch Changes

- [#1472](https://github.com/xataio/frontend/pull/1472) [`bef58e0`](https://github.com/xataio/frontend/commit/bef58e0291d50d2d73ee5171f1ebc98d31ea86d8) Thanks [@divyenduz](https://github.com/divyenduz)! - add ability to get org, project by their name

## 1.0.70

### Patch Changes

- [#935](https://github.com/xataio/frontend/pull/935) [`cefc03a`](https://github.com/xataio/frontend/commit/cefc03abc73c567df01aaa004d5fc6d683eac090) Thanks [@SferaDev](https://github.com/SferaDev)! - Move pgroll and pgstream to their own libraries

- Updated dependencies [[`cefc03a`](https://github.com/xataio/frontend/commit/cefc03abc73c567df01aaa004d5fc6d683eac090)]:
  - @xata.io/api@0.1.0
  - @xata.io/pgroll@0.8.0
  - @xata.io/pgstream@0.1.0
  - @xata.io/sql@0.1.2
  - @xata.io/config@0.0.0
  - @xata.io/pii@0.0.0

## 1.0.69

### Patch Changes

- [#1457](https://github.com/xataio/frontend/pull/1457) [`82054d5`](https://github.com/xataio/frontend/commit/82054d5e3b3d9ec592b0b28b99bd4a5c32da92fb) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - list backups command

## 1.0.68

### Patch Changes

- [#1453](https://github.com/xataio/frontend/pull/1453) [`b46d05a`](https://github.com/xataio/frontend/commit/b46d05a2c33491bedbcee455cf3a4370dcded3e5) Thanks [@divyenduz](https://github.com/divyenduz)! - rename url --type flags to primary, primary-or-replica, replica

## 1.0.67

### Patch Changes

- [#1446](https://github.com/xataio/frontend/pull/1446) [`07899c3`](https://github.com/xataio/frontend/commit/07899c3a5f65db91988ae4b3ca22148da01a5fbe) Thanks [@divyenduz](https://github.com/divyenduz)! - Add read only connection string endpoints

## 1.0.66

### Patch Changes

- [#1383](https://github.com/xataio/frontend/pull/1383) [`2e527dd`](https://github.com/xataio/frontend/commit/2e527dd61524fe85d00326575eda049cd8e64d77) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata clone stream command

## 1.0.65

### Patch Changes

- [#1368](https://github.com/xataio/frontend/pull/1368) [`1a460f3`](https://github.com/xataio/frontend/commit/1a460f3765b6a292647935e1cfa0be96c98e9fb4) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - Add mode to create branch

## 1.0.64

### Patch Changes

- [#1365](https://github.com/xataio/frontend/pull/1365) [`98cd6bf`](https://github.com/xataio/frontend/commit/98cd6bf83add688dd157bcecccaf2ed2c2dd4477) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.7.9

## 1.0.63

### Patch Changes

- [#1352](https://github.com/xataio/frontend/pull/1352) [`8ba47aa`](https://github.com/xataio/frontend/commit/8ba47aaacc66ea788ce70fbec526b55339ec5736) Thanks [@divyenduz](https://github.com/divyenduz)! - make migrations folder in xata roll url configurable

## 1.0.62

### Patch Changes

- [#1339](https://github.com/xataio/frontend/pull/1339) [`20f030e`](https://github.com/xataio/frontend/commit/20f030e04b9b17819f47c6600409c9eb8004364e) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - enable scale to zero

## 1.0.61

### Patch Changes

- [#1251](https://github.com/xataio/frontend/pull/1251) [`9123ec1`](https://github.com/xataio/frontend/commit/9123ec19e46855045836b98d098bc36c28fc47b1) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - add automatic scale to zero settings

- [#1309](https://github.com/xataio/frontend/pull/1309) [`e109bc5`](https://github.com/xataio/frontend/commit/e109bc5cf66acb60f72aa424f072abf4a60ff38d) Thanks [@divyenduz](https://github.com/divyenduz)! - make pgstream log-level configurable

## 1.0.60

### Patch Changes

- [#1241](https://github.com/xataio/frontend/pull/1241) [`15d2006`](https://github.com/xataio/frontend/commit/15d200600d612cc8082dc6b437dd3a4e7f51acc5) Thanks [@divyenduz](https://github.com/divyenduz)! - make get work with branch names

- [#1271](https://github.com/xataio/frontend/pull/1271) [`c344067`](https://github.com/xataio/frontend/commit/c344067741dc68e57d93201dfe028a4c44d83f92) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.7.7

## 1.0.59

### Patch Changes

- [#1242](https://github.com/xataio/frontend/pull/1242) [`143af2f`](https://github.com/xataio/frontend/commit/143af2f1ed0b2489a41def3483e08fa9dfac508e) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - enable hibernate setting for branch

## 1.0.58

### Patch Changes

- [#1194](https://github.com/xataio/frontend/pull/1194) [`73688e0`](https://github.com/xataio/frontend/commit/73688e0c26a446032b0650e1471533a562acb005) Thanks [@divyenduz](https://github.com/divyenduz)! - make xata upgrade upgrade pgroll and pgstream

## 1.0.57

### Patch Changes

- [#1191](https://github.com/xataio/frontend/pull/1191) [`a030382`](https://github.com/xataio/frontend/commit/a03038255cd098aa13e0459300f184460df5d2dd) Thanks [@divyenduz](https://github.com/divyenduz)! - add shortcuts description to clone

## 1.0.56

### Patch Changes

- [#1188](https://github.com/xataio/frontend/pull/1188) [`80aa67b`](https://github.com/xataio/frontend/commit/80aa67be677750abe8daa6b4952b7b5c423af3fe) Thanks [@divyenduz](https://github.com/divyenduz)! - clone start --role flag to chose postgres role for objects in target db

- [#1185](https://github.com/xataio/frontend/pull/1185) [`f0d3c9b`](https://github.com/xataio/frontend/commit/f0d3c9b1fd0eaa21c66c0cdb8364d074c32f28b6) Thanks [@divyenduz](https://github.com/divyenduz)! - make table and clone config order alphabetic

## 1.0.55

### Patch Changes

- [#1163](https://github.com/xataio/frontend/pull/1163) [`d269c05`](https://github.com/xataio/frontend/commit/d269c05462d49a7f847a75108fa4dfc6753782c5) Thanks [@divyenduz](https://github.com/divyenduz)! - fix release script and describe unit test

## 1.0.54

### Patch Changes

- [#1155](https://github.com/xataio/frontend/pull/1155) [`91069fc`](https://github.com/xataio/frontend/commit/91069fcbd005fcc2342b06dd8179a7965a9940fb) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.7.6

## 1.0.53

### Patch Changes

- [#1149](https://github.com/xataio/frontend/pull/1149) [`4c45125`](https://github.com/xataio/frontend/commit/4c4512551f82cada4a5ecd6b8ae5daf44c73ae9b) Thanks [@divyenduz](https://github.com/divyenduz)! - make selection of at least one schema, table, column when prompted mandatory

- Updated dependencies [[`374b27a`](https://github.com/xataio/frontend/commit/374b27aef25bd1ac879a593f9dc346c088f92a29)]:
  - @xata.io/sql@0.1.1
  - @xata.io/config@0.0.0
  - @xata.io/pii@0.0.0

## 1.0.52

### Patch Changes

- [#1141](https://github.com/xataio/frontend/pull/1141) [`092ae43`](https://github.com/xataio/frontend/commit/092ae43dc4aae26594d8e60567bfb056ee8e3ef3) Thanks [@divyenduz](https://github.com/divyenduz)! - pass --json to pgroll for roll pull

- [#1140](https://github.com/xataio/frontend/pull/1140) [`c04db05`](https://github.com/xataio/frontend/commit/c04db050ce27a632c4777f8d4066833d66747835) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - hide hibernate temporarily

## 1.0.51

### Patch Changes

- [#1111](https://github.com/xataio/frontend/pull/1111) [`ad4ddfb`](https://github.com/xataio/frontend/commit/ad4ddfbba6f10832eb6d2bddbb0752e94847521f) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - add ability to hibernate and wakeup branches

- [#1139](https://github.com/xataio/frontend/pull/1139) [`caaddae`](https://github.com/xataio/frontend/commit/caaddae35c6f31a75d6ab0f696eab58a673414bf) Thanks [@divyenduz](https://github.com/divyenduz)! - pass dotenv quiet option

## 1.0.50

### Patch Changes

- [#1129](https://github.com/xataio/frontend/pull/1129) [`50d65c1`](https://github.com/xataio/frontend/commit/50d65c1219ac6dfc28fd51cdbc0eedab2a404c23) Thanks [@tsg](https://github.com/tsg)! - update pgstream to version 0.7.5

## 1.0.49

### Patch Changes

- [#1118](https://github.com/xataio/frontend/pull/1118) [`8c51df2`](https://github.com/xataio/frontend/commit/8c51df24a0f1b35225198e3a75ed85251a3a4cd7) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - show branch statusType

## 1.0.48

### Patch Changes

- [#1116](https://github.com/xataio/frontend/pull/1116) [`e9111b4`](https://github.com/xataio/frontend/commit/e9111b43d395b688fb6376ff38976bdd0690c40d) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgroll to 0.14.1 and pgstream to 0.7.4

## 1.0.47

### Patch Changes

- [#1030](https://github.com/xataio/frontend/pull/1030) [`2aa7462`](https://github.com/xataio/frontend/commit/2aa74624297c568d7c9e5a5bf8b4a89dc3a530f2) Thanks [@SferaDev](https://github.com/SferaDev)! - Fix problem with default values in inputs

## 1.0.46

### Patch Changes

- [#1028](https://github.com/xataio/frontend/pull/1028) [`8725313`](https://github.com/xataio/frontend/commit/872531352614d635b1a7d2b69d998c35bc6af7a9) Thanks [@divyenduz](https://github.com/divyenduz)! - make xata cli work with local api, auth setup

## 1.0.45

### Patch Changes

- [#1024](https://github.com/xataio/frontend/pull/1024) [`b229024`](https://github.com/xataio/frontend/commit/b2290242313bfe7808bd214aeaf0cef242301b28) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.7.2

## 1.0.44

### Patch Changes

- [#1012](https://github.com/xataio/frontend/pull/1012) [`f6548a9`](https://github.com/xataio/frontend/commit/f6548a93c103f824a86a68c8348167628919b1d6) Thanks [@divyenduz](https://github.com/divyenduz)! - make xata clone aware of pgroll and disable pgroll inferring

## 1.0.43

### Patch Changes

- [#1000](https://github.com/xataio/frontend/pull/1000) [`9dbf86f`](https://github.com/xataio/frontend/commit/9dbf86f4e72a8894f1b41cfe3569acf082bb64b6) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata roll update command

- [#999](https://github.com/xataio/frontend/pull/999) [`ca13a70`](https://github.com/xataio/frontend/commit/ca13a709d5344553fbda198e66f15b354c8521f4) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.7.0

## 1.0.42

### Patch Changes

- [#989](https://github.com/xataio/frontend/pull/989) [`e6db63d`](https://github.com/xataio/frontend/commit/e6db63d4ae447a707071cc71f22d98c2967085e6) Thanks [@divyenduz](https://github.com/divyenduz)! - make the downloaded paths correct for windows

## 1.0.41

### Patch Changes

- [#976](https://github.com/xataio/frontend/pull/976) [`7ddf304`](https://github.com/xataio/frontend/commit/7ddf3040ee9fb1862c6e3312847f5143916bb7b8) Thanks [@divyenduz](https://github.com/divyenduz)! - read existing clone config before suggesting prompts in clone config file

## 1.0.40

### Patch Changes

- [#964](https://github.com/xataio/frontend/pull/964) [`7f4e93b`](https://github.com/xataio/frontend/commit/7f4e93b21dc6fea01b7bc67f2bea300803072740) Thanks [@divyenduz](https://github.com/divyenduz)! - fix build secrets dev breaking prod

- [#966](https://github.com/xataio/frontend/pull/966) [`e0a2b0e`](https://github.com/xataio/frontend/commit/e0a2b0ec966ff36fcb432f48d75413ad36af50f0) Thanks [@divyenduz](https://github.com/divyenduz)! - inline auth secrets again

## 1.0.39

### Patch Changes

- [#962](https://github.com/xataio/frontend/pull/962) [`0ce124d`](https://github.com/xataio/frontend/commit/0ce124d8716d12bd61c553f0ddd75597e40d8950) Thanks [@divyenduz](https://github.com/divyenduz)! - bump pgstream to 0.6.6

- [#956](https://github.com/xataio/frontend/pull/956) [`b54288c`](https://github.com/xataio/frontend/commit/b54288ca9169885aabb9eb0eb4f9bcbedc0b2020) Thanks [@divyenduz](https://github.com/divyenduz)! - fix the active profile when CLI is configured with API key

- [#955](https://github.com/xataio/frontend/pull/955) [`6a78cf6`](https://github.com/xataio/frontend/commit/6a78cf6612d28d4062dcbcd2a8d13379b15c2990) Thanks [@divyenduz](https://github.com/divyenduz)! - xata roll url to get a search_path aware connection string

- [#948](https://github.com/xataio/frontend/pull/948) [`758394e`](https://github.com/xataio/frontend/commit/758394e3d98910430675f38ae282b0cfc6b6a5ce) Thanks [@divyenduz](https://github.com/divyenduz)! - move keycloak secrets to build time

- [#939](https://github.com/xataio/frontend/pull/939) [`8ca9e6f`](https://github.com/xataio/frontend/commit/8ca9e6fee918cdaa90b2b07276e6efb4a173746d) Thanks [@divyenduz](https://github.com/divyenduz)! - log pgstream version in xata version

- [#943](https://github.com/xataio/frontend/pull/943) [`be9c184`](https://github.com/xataio/frontend/commit/be9c18465ea23e5c34af036559809049e4e7bd8e) Thanks [@divyenduz](https://github.com/divyenduz)! - add more tests for branch command

- [#949](https://github.com/xataio/frontend/pull/949) [`ce9501d`](https://github.com/xataio/frontend/commit/ce9501d366acf9918aba43d174df99c86c9a5439) Thanks [@divyenduz](https://github.com/divyenduz)! - warn if CLI is partially configured

## 1.0.38

### Patch Changes

- [#915](https://github.com/xataio/frontend/pull/915) [`44c6b69`](https://github.com/xataio/frontend/commit/44c6b6985f8776dedd83d3d5d962dcf99097effd) Thanks [@SferaDev](https://github.com/SferaDev)! - Make API Keys work with the CLI

- [#924](https://github.com/xataio/frontend/pull/924) [`7af5177`](https://github.com/xataio/frontend/commit/7af51775bc4de7a97720da4a582e79ab8156dd1a) Thanks [@SferaDev](https://github.com/SferaDev)! - Don't force default env before checking `activeProfile`

- [#907](https://github.com/xataio/frontend/pull/907) [`f91f486`](https://github.com/xataio/frontend/commit/f91f486f23cf2495c1607f311fe1fa59dff81408) Thanks [@SferaDev](https://github.com/SferaDev)! - Add API Keys CLI commands

- [#921](https://github.com/xataio/frontend/pull/921) [`88bc58f`](https://github.com/xataio/frontend/commit/88bc58f398fe787ea3369545b8f79a768c68fbd2) Thanks [@divyenduz](https://github.com/divyenduz)! - refactor create branch, split child, root branch into separate contexts

- [#922](https://github.com/xataio/frontend/pull/922) [`5f78911`](https://github.com/xataio/frontend/commit/5f78911007e9ff03aabc2b3ff17b4e9ca3e26a24) Thanks [@divyenduz](https://github.com/divyenduz)! - fix types for optional flags and positional parameters

## 1.0.37

### Patch Changes

- [#901](https://github.com/xataio/frontend/pull/901) [`590f404`](https://github.com/xataio/frontend/commit/590f40480e88cbadcfb51a00cd94188fbd1eb091) Thanks [@divyenduz](https://github.com/divyenduz)! - fix flag handling in roll, clone commands

- [#870](https://github.com/xataio/frontend/pull/870) [`537ad24`](https://github.com/xataio/frontend/commit/537ad24d00cec954e562da857fe31ab25d1cd058) Thanks [@divyenduz](https://github.com/divyenduz)! - in xata init, create a database if it doesn't exist

- [#892](https://github.com/xataio/frontend/pull/892) [`13776ec`](https://github.com/xataio/frontend/commit/13776ecb18362499b567e8ca7aa5e533105bd5f5) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - use list instance type endpoint

- [#914](https://github.com/xataio/frontend/pull/914) [`3ee4765`](https://github.com/xataio/frontend/commit/3ee476522c30559d7315b2683e31252b7be3c50b) Thanks [@SferaDev](https://github.com/SferaDev)! - Fix bug with login on a different profile

- [#917](https://github.com/xataio/frontend/pull/917) [`a1e0978`](https://github.com/xataio/frontend/commit/a1e0978216bb3f51dc7973d6114851725bf48a9f) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.6.5

## 1.0.36

### Patch Changes

- [#894](https://github.com/xataio/frontend/pull/894) [`11d5138`](https://github.com/xataio/frontend/commit/11d5138183d6e8895198c62282d2bac0af93842c) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata roll baseline command

- [#895](https://github.com/xataio/frontend/pull/895) [`e8eeb4f`](https://github.com/xataio/frontend/commit/e8eeb4f4eb807b6db82d4b126d444690af2f573c) Thanks [@divyenduz](https://github.com/divyenduz)! - use new statusType enum

- [#881](https://github.com/xataio/frontend/pull/881) [`a0a9da3`](https://github.com/xataio/frontend/commit/a0a9da3b28953003a1a4ab6c4b484e3baac99987) Thanks [@divyenduz](https://github.com/divyenduz)! - use postgres.js instead of pg

## 1.0.35

### Patch Changes

- [#857](https://github.com/xataio/frontend/pull/857) [`bf66bcf`](https://github.com/xataio/frontend/commit/bf66bcffe5d723348dba2953917e064e827e39c5) Thanks [@divyenduz](https://github.com/divyenduz)! - add ability to change branch config from CLI

- [#865](https://github.com/xataio/frontend/pull/865) [`84fb407`](https://github.com/xataio/frontend/commit/84fb4079fa9538e415288c82f2ac7502f710a769) Thanks [@xata-bot](https://github.com/xata-bot)! - update roll with new subcommands from latest

- [#873](https://github.com/xataio/frontend/pull/873) [`6d07028`](https://github.com/xataio/frontend/commit/6d07028103083b0f2f4df5d880a8d35be2f1771b) Thanks [@divyenduz](https://github.com/divyenduz)! - allow user to pick tables via --filter-tables in xata clone

- [#882](https://github.com/xataio/frontend/pull/882) [`756a136`](https://github.com/xataio/frontend/commit/756a1360f1836c7b44bcd5c044c125eb2c72d4e4) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.6.4

- Updated dependencies [[`3fc20dc`](https://github.com/xataio/frontend/commit/3fc20dc7a90929af9d7ed73c0a7068ffd7817412)]:
  - @xata.io/api@0.0.4

## 1.0.34

### Patch Changes

- [#852](https://github.com/xataio/frontend/pull/852) [`208efbe`](https://github.com/xataio/frontend/commit/208efbeb66f5b8472cc6ff15159814213d039e5b) Thanks [@richardgill](https://github.com/richardgill)! - Update pgstream version to v0.6.3

## 1.0.33

### Patch Changes

- [#833](https://github.com/xataio/frontend/pull/833) [`d1067c7`](https://github.com/xataio/frontend/commit/d1067c799e90d9a42501c0cf2dbb87926161a03a) Thanks [@divyenduz](https://github.com/divyenduz)! - unhide xata clone

## 1.0.32

### Patch Changes

- [#827](https://github.com/xataio/frontend/pull/827) [`1e5ad65`](https://github.com/xataio/frontend/commit/1e5ad65cec5c96ee3d8709db30c7d90650da1e17) Thanks [@divyenduz](https://github.com/divyenduz)! - update pgstream to 0.6.0

## 1.0.31

### Patch Changes

- [#809](https://github.com/xataio/frontend/pull/809) [`8b56062`](https://github.com/xataio/frontend/commit/8b56062007fb9c1c209d37f79b520aa35fd7aa92) Thanks [@SferaDev](https://github.com/SferaDev)! - Handle token refreshes from the API client

- Updated dependencies [[`8b56062`](https://github.com/xataio/frontend/commit/8b56062007fb9c1c209d37f79b520aa35fd7aa92)]:
  - @xata.io/api@0.0.3

## 1.0.30

### Patch Changes

- [#799](https://github.com/xataio/frontend/pull/799) [`a5b3d16`](https://github.com/xataio/frontend/commit/a5b3d1601d6bacc9ae647b9c45eb30dd33cbdd2b) Thanks [@divyenduz](https://github.com/divyenduz)! - Xata CLI, error messages, auto checkout of branch, improvements

- [#788](https://github.com/xataio/frontend/pull/788) [`5020699`](https://github.com/xataio/frontend/commit/502069914e272f54aff8aac13d621b4bb8b2687e) Thanks [@divyenduz](https://github.com/divyenduz)! - xata clone config to have a relaxed mode

- [#777](https://github.com/xataio/frontend/pull/777) [`4ad28c2`](https://github.com/xataio/frontend/commit/4ad28c2e6c545c6e1970ffe86987f878a3d082cb) Thanks [@divyenduz](https://github.com/divyenduz)! - fix checkout, delete to find current branch correctly

- [#808](https://github.com/xataio/frontend/pull/808) [`029b816`](https://github.com/xataio/frontend/commit/029b8168aa8143c949a43fed25c2c98cc7d1a869) Thanks [@divyenduz](https://github.com/divyenduz)! - refactor clone config structure

- [#803](https://github.com/xataio/frontend/pull/803) [`6b13cbf`](https://github.com/xataio/frontend/commit/6b13cbf0cf58f588eebccbeb7c35554a31aded2c) Thanks [@divyenduz](https://github.com/divyenduz)! - improve clone error message

- [#810](https://github.com/xataio/frontend/pull/810) [`a3c25d6`](https://github.com/xataio/frontend/commit/a3c25d647fcfdc81d28541da51ec83927834e545) Thanks [@divyenduz](https://github.com/divyenduz)! - replace instances with replicas

- [#747](https://github.com/xataio/frontend/pull/747) [`76eedbe`](https://github.com/xataio/frontend/commit/76eedbef9b575d7a23a8b6752b530ac1d38d8ea1) Thanks [@divyenduz](https://github.com/divyenduz)! - add .xata/config.ts to configure xata clone command

## 1.0.29

### Patch Changes

- Updated dependencies []:
  - @xata.io/api@0.0.2

## 1.0.28

### Patch Changes

- [#759](https://github.com/xataio/frontend/pull/759) [`deaf906`](https://github.com/xataio/frontend/commit/deaf9066dd853a2c7d520acc6397dc1242fc3a80) Thanks [@divyenduz](https://github.com/divyenduz)! - stream binary outputs and exit code to parent CLI

- [#758](https://github.com/xataio/frontend/pull/758) [`91eff6d`](https://github.com/xataio/frontend/commit/91eff6d7ddad534b886ca25ca5089b5014140ba7) Thanks [@divyenduz](https://github.com/divyenduz)! - don't make calls to org, project when unused

- [#770](https://github.com/xataio/frontend/pull/770) [`458b72f`](https://github.com/xataio/frontend/commit/458b72f44d719bed8555f6e9dcdd50d68a6e715c) Thanks [@divyenduz](https://github.com/divyenduz)! - ability to select instance type before branch creation

- [#745](https://github.com/xataio/frontend/pull/745) [`2d61465`](https://github.com/xataio/frontend/commit/2d6146568c13a8ccb19d0518b05d2095076fa905) Thanks [@divyenduz](https://github.com/divyenduz)! - Fix checkout to work with env auth, when current branch is broken.

- Updated dependencies [[`1f04f9f`](https://github.com/xataio/frontend/commit/1f04f9fefcc4d37492b029a0190358bb8447a95c)]:
  - @xata.io/api@0.0.1

## 1.0.27

### Patch Changes

- [#727](https://github.com/xataio/frontend/pull/727) [`de3c639`](https://github.com/xataio/frontend/commit/de3c6397f3d35bf23820ae631363458d9d069d95) Thanks [@divyenduz](https://github.com/divyenduz)! - refactor config schema to be parameterized

- [#697](https://github.com/xataio/frontend/pull/697) [`46fc5b1`](https://github.com/xataio/frontend/commit/46fc5b17cebabb2141eb96eea02045c47a291485) Thanks [@divyenduz](https://github.com/divyenduz)! - extract pii stuff into @xata.io/pii package and add more columns

- [#733](https://github.com/xataio/frontend/pull/733) [`4570897`](https://github.com/xataio/frontend/commit/4570897598fb55225129b9f0d18fb871c33cb3ac) Thanks [@divyenduz](https://github.com/divyenduz)! - don't check for migrations folder in pull command

- [#729](https://github.com/xataio/frontend/pull/729) [`02404cd`](https://github.com/xataio/frontend/commit/02404cd39689c015119cd2055aa1c441f679175b) Thanks [@divyenduz](https://github.com/divyenduz)! - Add more transforms and move getTransform to @xata.io/pii

## 1.0.26

### Patch Changes

- [#673](https://github.com/xataio/frontend/pull/673) [`63f0e3a`](https://github.com/xataio/frontend/commit/63f0e3ab17ad7e4f321602e790714541f5027c44) Thanks [@divyenduz](https://github.com/divyenduz)! - rename cli to xata-cli

## 1.0.25

### Patch Changes

- [#671](https://github.com/xataio/frontend/pull/671) [`9ac9e64`](https://github.com/xataio/frontend/commit/9ac9e648494502b6d4e84c5f5af3314cb643b89c) Thanks [@divyenduz](https://github.com/divyenduz)! - fix checkout, delete, current branch workflows

- [#651](https://github.com/xataio/frontend/pull/651) [`af40b8f`](https://github.com/xataio/frontend/commit/af40b8febc0cde808ad9a25c0e65048ed2e2fa65) Thanks [@divyenduz](https://github.com/divyenduz)! - add basic xata clone config

- [#648](https://github.com/xataio/frontend/pull/648) [`f9b5a9f`](https://github.com/xataio/frontend/commit/f9b5a9fd299e69d446ed2f637ea8c82232d48de2) Thanks [@divyenduz](https://github.com/divyenduz)! - add xata clone start command

## 1.0.24

### Patch Changes

- [#629](https://github.com/xataio/frontend/pull/629) [`22a2380`](https://github.com/xataio/frontend/commit/22a23806afcacf3572c7f78b5d7411be8d0526be) Thanks [@divyenduz](https://github.com/divyenduz)! - add region selector and remove storage selector from the CLI

- [#643](https://github.com/xataio/frontend/pull/643) [`b6b99b9`](https://github.com/xataio/frontend/commit/b6b99b99ca1b6c6553b8a6d546bd605d002b314a) Thanks [@divyenduz](https://github.com/divyenduz)! - show meaningful error message when private cluster is not reachable

## 1.0.23

### Patch Changes

- [#624](https://github.com/xataio/frontend/pull/624) [`f8a7115`](https://github.com/xataio/frontend/commit/f8a7115b11ef0b11f214b678b803d15af3df424a) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - send in the region

## 1.0.22

### Patch Changes

- [#602](https://github.com/xataio/frontend/pull/602) [`1b05974`](https://github.com/xataio/frontend/commit/1b059748ab08c10610d6484900572c39bdd3db66) Thanks [@divyenduz](https://github.com/divyenduz)! - add pgstream download command, generate script

- [#603](https://github.com/xataio/frontend/pull/603) [`ee82c36`](https://github.com/xataio/frontend/commit/ee82c3693d07e8497d42d64363b7e298dbe5d431) Thanks [@divyenduz](https://github.com/divyenduz)! - use common download utils with pgroll

- [#595](https://github.com/xataio/frontend/pull/595) [`4b3d3a8`](https://github.com/xataio/frontend/commit/4b3d3a8ad83666098238b18c9f719b692eaf51bc) Thanks [@divyenduz](https://github.com/divyenduz)! - hide pgroll download

## 1.0.21

### Patch Changes

- [#586](https://github.com/xataio/frontend/pull/586) [`ca4d8e2`](https://github.com/xataio/frontend/commit/ca4d8e2032675a44f672ef44086e830fbb2f5a12) Thanks [@divyenduz](https://github.com/divyenduz)! - bump pgroll version to 0.11.1

## 1.0.20

### Patch Changes

- [#584](https://github.com/xataio/frontend/pull/584) [`0516c4d`](https://github.com/xataio/frontend/commit/0516c4d9a5336444b34813155e82e2fd4678a3a9) Thanks [@divyenduz](https://github.com/divyenduz)! - fix xata upgrade command

## 1.0.19

### Patch Changes

- Updated dependencies [[`a4b162e`](https://github.com/xataio/frontend/commit/a4b162e7951b356151503e62ddacea0801f50206)]:
  - @xata.io/sql@0.1.0

## 1.0.18

### Patch Changes

- Updated dependencies [[`4288735`](https://github.com/xataio/frontend/commit/4288735393ee11e5578d77d0aa91892ea0abc5af)]:
  - @xata.io/sql@0.0.1

## 1.0.17

### Patch Changes

- Updated dependencies [[`37baefa`](https://github.com/xataio/frontend/commit/37baefa8cd9b23319df4f1e07d93288b8003c20c)]:
  - @xata.io/tsconfig@0.0.1
  - @xata.io/api@0.0.0
  - @xata.io/sql@0.0.0

## 1.0.16

### Patch Changes

- [#567](https://github.com/xataio/frontend/pull/567) [`babeb8f`](https://github.com/xataio/frontend/commit/babeb8f44745dbab868cca58e8fa98aac7940669) Thanks [@divyenduz](https://github.com/divyenduz)! - fix the prod api base url

## 1.0.15

### Patch Changes

- [#564](https://github.com/xataio/frontend/pull/564) [`2da4e1e`](https://github.com/xataio/frontend/commit/2da4e1e05782d79d17197eb208fc62b14fcb57e1) Thanks [@SferaDev](https://github.com/SferaDev)! - Make PROD the default environment

- [#560](https://github.com/xataio/frontend/pull/560) [`abddedc`](https://github.com/xataio/frontend/commit/abddedcbbe2dd2c60a3671bd80803fdd03a5b8c2) Thanks [@eemmiillyy](https://github.com/eemmiillyy)! - Move from auth.xata.tech to auth.xata.io

## 1.0.14

### Patch Changes

- [#557](https://github.com/xataio/frontend/pull/557) [`a678017`](https://github.com/xataio/frontend/commit/a678017c3514d07d52a6cbd8d11414c959b7f90d) Thanks [@divyenduz](https://github.com/divyenduz)! - update auth client name to xata

- [#515](https://github.com/xataio/frontend/pull/515) [`5545d61`](https://github.com/xataio/frontend/commit/5545d61f1da7ff124d99003f12eb52f01240108e) Thanks [@divyenduz](https://github.com/divyenduz)! - bugfixes in auth, tests

## 1.0.13

### Patch Changes

- [#503](https://github.com/xataio/frontend/pull/503) [`d333138`](https://github.com/xataio/frontend/commit/d3331380932f685faab55c4c3b0c5e78ccc6fa26) Thanks [@divyenduz](https://github.com/divyenduz)! - auto download pgroll binary on xata cli install and pin the pgroll CLI version

- [#501](https://github.com/xataio/frontend/pull/501) [`4bd72fc`](https://github.com/xataio/frontend/commit/4bd72fc028a1c310ca60d33c91a1d86e72692971) Thanks [@SferaDev](https://github.com/SferaDev)! - Update OAuth client id

- [#495](https://github.com/xataio/frontend/pull/495) [`59d128c`](https://github.com/xataio/frontend/commit/59d128cb81e9b0a9b734feb3b9ed24a854b6174b) Thanks [@divyenduz](https://github.com/divyenduz)! - fix missing branch 404

## 1.0.12

### Patch Changes

- [#491](https://github.com/xataio/frontend/pull/491) [`922f091`](https://github.com/xataio/frontend/commit/922f0910a9b100619e7ea8d5481e426455685a83) Thanks [@divyenduz](https://github.com/divyenduz)! - minor bugfixes across the CLI

## 1.0.11

### Patch Changes

- [#486](https://github.com/xataio/frontend/pull/486) [`ff26675`](https://github.com/xataio/frontend/commit/ff266757cb490330f451932a9732cce2c349f7eb) Thanks [@divyenduz](https://github.com/divyenduz)! - change connection string parsing

- [#487](https://github.com/xataio/frontend/pull/487) [`30df9f5`](https://github.com/xataio/frontend/commit/30df9f5dea24ba9485195aa4b709ec7d0313f754) Thanks [@divyenduz](https://github.com/divyenduz)! - update the s3 bucket to xata-cli-versions

## 1.0.10

### Patch Changes

- [#460](https://github.com/xataio/frontend/pull/460) [`44d7ac9`](https://github.com/xataio/frontend/commit/44d7ac97a95b426028eb5adf782a67749d14f5ee) Thanks [@divyenduz](https://github.com/divyenduz)! - separate branch config and project config file

- [#460](https://github.com/xataio/frontend/pull/460) [`44d7ac9`](https://github.com/xataio/frontend/commit/44d7ac97a95b426028eb5adf782a67749d14f5ee) Thanks [@divyenduz](https://github.com/divyenduz)! - add database switching flag

- [#479](https://github.com/xataio/frontend/pull/479) [`b0f5859`](https://github.com/xataio/frontend/commit/b0f5859b4150796d1759bf602101ebbefff97516) Thanks [@divyenduz](https://github.com/divyenduz)! - rename maki CLI to xata CLI, in all externally visible places

## 1.0.9

### Patch Changes

- [#426](https://github.com/xataio/frontend/pull/426) [`b215093`](https://github.com/xataio/frontend/commit/b215093461fab9a61f2669f5e05e90e7b00fcbd9) Thanks [@divyenduz](https://github.com/divyenduz)! - address branch by name in most commands

- [#425](https://github.com/xataio/frontend/pull/425) [`cfe1579`](https://github.com/xataio/frontend/commit/cfe157985a9fe6057e6a219b4046c73b2beecd1c) Thanks [@divyenduz](https://github.com/divyenduz)! - add prompts for branch config

- [#392](https://github.com/xataio/frontend/pull/392) [`ace8bba`](https://github.com/xataio/frontend/commit/ace8bba7c060decda0c5b0770654870a2e37f1b1) Thanks [@divyenduz](https://github.com/divyenduz)! - Unify CLI error handling in one place

- [#392](https://github.com/xataio/frontend/pull/392) [`ace8bba`](https://github.com/xataio/frontend/commit/ace8bba7c060decda0c5b0770654870a2e37f1b1) Thanks [@divyenduz](https://github.com/divyenduz)! - minor changes to make the actions workflow work

- [#422](https://github.com/xataio/frontend/pull/422) [`d7ea560`](https://github.com/xataio/frontend/commit/d7ea560749449a03debef305f6286cf2ed9bc205) Thanks [@divyenduz](https://github.com/divyenduz)! - make instance and storage required in project, branch creation workflows

- [#400](https://github.com/xataio/frontend/pull/400) [`ba6d7f8`](https://github.com/xataio/frontend/commit/ba6d7f800b91e2708b70dc49e122026163f9ad6f) Thanks [@divyenduz](https://github.com/divyenduz)! - Maki CLI: fix the org id prompt selection

## 1.0.8

### Patch Changes

- [#393](https://github.com/xataio/frontend/pull/393) [`d121bab`](https://github.com/xataio/frontend/commit/d121bab8f2488c5a4d4c1816fd7bc2a0ef22f264) Thanks [@SferaDev](https://github.com/SferaDev)! - Add staging CLI client

- [#332](https://github.com/xataio/frontend/pull/332) [`9061f98`](https://github.com/xataio/frontend/commit/9061f980218bd6e71d7879b1027bae632d6b2da8) Thanks [@rishimohan](https://github.com/rishimohan)! - [website] update : landing page copy, add new sections and refine UI

## 1.0.7

### Patch Changes

- [#371](https://github.com/xataio/frontend/pull/371) [`a246cef`](https://github.com/xataio/frontend/commit/a246cef40f738baa356a7135186a171c6f570bf6) Thanks [@divyenduz](https://github.com/divyenduz)! - don't include configuration with child branch

- [#377](https://github.com/xataio/frontend/pull/377) [`a1385a2`](https://github.com/xataio/frontend/commit/a1385a23fdb75b4649086893ab6357a8a3f5303f) Thanks [@divyenduz](https://github.com/divyenduz)! - add print abstraction, this allows adding --json to most commands

## 1.0.6

### Patch Changes

- [#363](https://github.com/xataio/frontend/pull/363) [`7ceb667`](https://github.com/xataio/frontend/commit/7ceb66792e97f111a22095b8f4d8a56a16b70daf) Thanks [@divyenduz](https://github.com/divyenduz)! - wrap enquirer so there are no prompts in ci

- [#360](https://github.com/xataio/frontend/pull/360) [`2c80888`](https://github.com/xataio/frontend/commit/2c8088851bb95cd14e07a84b9efb907554f7537a) Thanks [@divyenduz](https://github.com/divyenduz)! - - Implement maki auth access-token, maki auth refresh-token commands
  - MAKI_PGROLL_BINARY_VERSION to override pgroll version
  - .gitignore .maki/project.json and default to .maki/migratons for migrations

## 1.0.5

### Patch Changes

- [#351](https://github.com/xataio/frontend/pull/351) [`6bd2a77`](https://github.com/xataio/frontend/commit/6bd2a773f59aa6b1330ffe2988b31ed24d1c6fe9) Thanks [@divyenduz](https://github.com/divyenduz)! - maki roll migrate/pull default to a folder named migrations

- [#352](https://github.com/xataio/frontend/pull/352) [`1909cfc`](https://github.com/xataio/frontend/commit/1909cfc43ff84e6485453d02908147fe44baf9de) Thanks [@divyenduz](https://github.com/divyenduz)! - Maki CLI - delete branch with name

- [#349](https://github.com/xataio/frontend/pull/349) [`f5d6608`](https://github.com/xataio/frontend/commit/f5d6608ec862de2ba14d6d2a07f4e1b609458c62) Thanks [@divyenduz](https://github.com/divyenduz)! - branch checkout by name

## 1.0.4

### Patch Changes

- [#343](https://github.com/xataio/frontend/pull/343) [`e14ecd3`](https://github.com/xataio/frontend/commit/e14ecd35f15b3b6cc7edbabbfca5360b130497cc) Thanks [@divyenduz](https://github.com/divyenduz)! - add --json flag and maki branch get id (family of commands)

## 1.0.3

### Patch Changes

- [#330](https://github.com/xataio/frontend/pull/330) [`1886258`](https://github.com/xataio/frontend/commit/1886258f34927344c992c71fc0dbb7fc4e690a65) Thanks [@divyenduz](https://github.com/divyenduz)! - implement maki roll convert command

- [#331](https://github.com/xataio/frontend/pull/331) [`f17cb27`](https://github.com/xataio/frontend/commit/f17cb27f883c06c118c428ab66b86403c720190e) Thanks [@divyenduz](https://github.com/divyenduz)! - if a branch is available in .maki/project.json, use it in maki roll

## 1.0.2

### Patch Changes

- [#295](https://github.com/xataio/frontend/pull/295) [`98bf0dc`](https://github.com/xataio/frontend/commit/98bf0dc1deaf5225f62826c26eccf2aa06ed7f39) Thanks [@SferaDev](https://github.com/SferaDev)! - implement env var based CLI authentication

## 1.0.1

### Patch Changes

- [#296](https://github.com/xataio/frontend/pull/296) [`7b7d02d`](https://github.com/xataio/frontend/commit/7b7d02d71d529724ef1b5e5893c9b72e80f574f1) Thanks [@divyenduz](https://github.com/divyenduz)! - fix CI

- [#287](https://github.com/xataio/frontend/pull/287) [`b56e1aa`](https://github.com/xataio/frontend/commit/b56e1aa7ab65fc6c8508723413000070142360b1) Thanks [@divyenduz](https://github.com/divyenduz)! - improve on the release scripts

- [#267](https://github.com/xataio/frontend/pull/267) [`314c80d`](https://github.com/xataio/frontend/commit/314c80d1c672105addb8bea38ab23edc5b1ceea2) Thanks [@divyenduz](https://github.com/divyenduz)! - implement release scripts

- [#294](https://github.com/xataio/frontend/pull/294) [`5d8e3b6`](https://github.com/xataio/frontend/commit/5d8e3b6efb09d86812f81669abca7b7295dd1bb4) Thanks [@divyenduz](https://github.com/divyenduz)! - fix ci script

- [#293](https://github.com/xataio/frontend/pull/293) [`7b046d5`](https://github.com/xataio/frontend/commit/7b046d5d65a62a95bcf63e23fbd417acf394d1b5) Thanks [@divyenduz](https://github.com/divyenduz)! - update turbo to include channel

- [#292](https://github.com/xataio/frontend/pull/292) [`17d4609`](https://github.com/xataio/frontend/commit/17d46094274e178b2b0eb863ac09b1837475ec02) Thanks [@divyenduz](https://github.com/divyenduz)! - fix CI channel logic
