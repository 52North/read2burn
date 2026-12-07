# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This is the changelog of the [52°North fork](https://github.com/52North/read2burn) of
[wemove/read2burn](https://github.com/wemove/read2burn). From 0.9.0 on, the versions follow
the tags of the fork. Upstream releases are listed in the fork release that merged them.
Versions up to 0.6.1 are shared with upstream.

## [0.16] - 2026-12-07

### Changed

- Run the Docker image as the non-root user `node` (uid/gid 1000), as upstream does. Existing data
  directories or volumes owned by `root` have to be handed over once with `chown -R 1000:1000`, see README.
- Update `ejs` to 7.x, which drops the `jake`/`filelist`/`minimatch` dependency chain.
- Update `express` to 4.22.3 to pull in a fixed `qs`.
- Update `i18n` to 0.15.4 and `node-cron` to 4.6.0.
- Update `body-parser` to 1.20.9 and `proxy-addr` to 2.0.8. #38 #41
- Drop `brace-expansion` and `cross-spawn` from the dependency tree, which makes their updates obsolete. #39 #40
- Let Dependabot check npm dependencies daily, ignoring semver-major version updates.
- Replace `rimraf`, `mv` and `extfs` in the migrations with Node's built-in `fs` module.
- Remove the unused `dirty` dependency and the obsolete `overrides` for `minimatch`, `picomatch` and `tar`.
- Require Node.js 20 or newer (`engines` in `package.json`).
- Use `npm ci --omit=dev` instead of the deprecated `--only=production` in the Dockerfile.

### Fixed

- Fix migrations 01 and 02 calling `rimraf` with its removed callback API, which threw a `TypeError` with `rimraf` 5.
- Fix `npm audit` findings in `qs`, `minimatch`, `glob`, `rimraf` and `mv`.

## [0.15] - 2026-06-22

### Changed

- Update `actions/checkout` to v7. #35
- Update `aquasecurity/trivy-action` to 0.36.0. #34
- Update dependencies, including `qs`, `body-parser`, `express`, `brace-expansion`, `uuid` and `node-cron`. #33 #36 #37

### Removed

- Remove the Docker Hub overview workflow `dockerhub-overview.yml` that came with the upstream merge in 0.14.

## [0.14] - 2026-04-14

### Added

- Merge upstream [v0.8.0](https://github.com/wemove/read2burn/releases/tag/v0.8.0):
  - Add authenticated encryption for newly created secrets via `CryptorV3` (AES-256-GCM).
  - Add support for configuring a canonical public base URL via `READ2BURN_PUBLIC_URL` (used when generating share links).
  - Add support for configuring maximum secret length via `READ2BURN_MAX_SECRET_CHARS`.
  - Add database migration to deduplicate keys and enforce unique key constraints.
  - Add `SECURITY.md` and expand README security documentation.
  - Add tests and an `npm test` script using Node's built-in test runner.
- Add `tini` as init process of the Docker image.
- Add image scan instructions to the README.

### Changed

- Switch the run image from `node:lts-alpine` to `alpine:3.23.3` with only `nodejs` installed (no `npm`) to reduce CVEs.
- Build the image locally in the pipeline, scan it with Trivy and stop the pipeline when vulnerabilities are found.
- Resolve the image tag in the pipeline for both tag pushes and manual runs.
- Default to `CryptorV3` for new secrets; keep `CryptorV2` for decrypting existing IDs (upstream).
- Remove deprecated `CryptorV1` (upstream).
- Update dependencies to reduce CVEs, incl. `overrides` for `minimatch`, `picomatch` and `tar`.
- Update `actions/github-script` to v9. #31

### Removed

- Remove the `BASE_URL` environment variable. Use `READ2BURN_PUBLIC_URL` instead.

### Fixed

- Fix the pipeline after the Trivy supply chain incident ([GHSA-69fq-xp46-6x23](https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23)).
- Fix the `docker run` instructions in the README.
- Fix a race condition in database access that could break read-once behavior (upstream).

### Security

- Mitigate Host Header Injection by generating share URLs from `READ2BURN_PUBLIC_URL` when set (upstream).

## [0.12.3] - 2026-03-09

### Added

- Add this CHANGELOG from upstream.

### Changed

- Merge upstream [v0.7.3](https://github.com/wemove/read2burn/releases/tag/v0.7.3) and [v0.7.4](https://github.com/wemove/read2burn/releases/tag/v0.7.4):
  - Update the German and English explanation texts on email security.
- Update GitHub Actions: `actions/checkout` v6, `actions/github-script` v8, `github/codeql-action` v4,
  `docker/login-action` v4, `docker/setup-buildx-action` v4, `docker/metadata-action` v6,
  `docker/build-push-action` v7. #17 #18 #19 #23 #24 #25 #26
- Update dependencies, including `body-parser`, `qs`, `express`, `base-x`, `minimatch`, `brace-expansion` and `underscore`.

## [0.12.2] - 2025-07-10

### Changed

- Merge upstream [v0.7.2](https://github.com/wemove/read2burn/releases/tag/v0.7.2): README Docker usage instructions and dependency updates.
- Write the build information comment into `index.ejs` in the Dockerfile instead of the workflow.
- Update documentation.
- Update dependencies, including `express`, `path-to-regexp` and `cross-spawn`.

## [0.12.1] - 2024-12-09

### Fixed

- Re-introduce the `BASE_URL` environment variable, which got lost in the upstream merge.
- Fix a typo in the README.

## [0.12] - 2024-12-09

### Added

- Add `GIT_COMMIT` and `BUILD_DATE` to the container environment.

## [0.11.2] - 2024-12-09

### Added

- Scan with Trivy in the image pipeline.
- Trigger a redeployment from the image pipeline.

### Changed

- Improve the CodeQL workflow, add concurrency settings and environment variables to the image pipeline.
- Use the `LABEL key=value` format in the Dockerfile.

### Security

- Update `express` to 4.21.2 (CVE-2024-52798, `path-to-regexp`).

## [0.11.1] - 2024-12-02

### Added

- Add the RobotoMono font for displaying secrets.
- Merge upstream [0.7.0](https://github.com/wemove/read2burn/releases/tag/0.7.0) and [v0.7.1](https://github.com/wemove/read2burn/releases/tag/v0.7.1):
  - Update encryption to aes-256-cbc.
  - Remove tracking code.
  - Switch to `@seald-io/nedb`.
- Add Dependabot for GitHub Actions.

### Changed

- Update GitHub Actions versions and the CodeQL workflow.
- Sync image labels between Dockerfile and workflow.
- Update documentation and docker-compose file.
- Update dependencies, including `express`, `ejs`, `qs` and `cross-spawn`.

### Fixed

- Fix type confusion (CWE-843) in the ID validation, reported by code scanning.

## [0.9.0] - 2023-05-08

### Added

- Add the `BASE_URL` environment variable to set the base of generated share links.
- Add a CodeQL workflow and run it before building and pushing the Docker image.
- Add the license file (upstream).

### Changed

- Generate share links from the hostname and context path instead of the `Host` header.
- Replace deprecated `new Buffer(..)` with `Buffer.from(..)` and `substr(..)` with `substring(..)`.
- Disable the `X-Powered-By: Express` header for security reasons (upstream).
- Refactoring and removal of files that are not required.
- Update dependencies, including `ejs`, `minimatch`, `minimist`, `qs` and `express`.

## [0.6.1] - 2021-03-30

### Changed

- Fix copying issue with mobile browsers.

## [0.6.0] - 2021-03-30

### Added

- Add copy button.

### Changed

- Updated jquery version.

## [0.5.0] - 2021-01-25

### Changed

- Fix loading database error during migration.
- Solve file concurrency issue.

## [0.4.0] - 2020-11-19

### Added

- Replace chaos with NeDB, optimize data processing, add migration and update layout.

## [0.3.0] - 2020-02-03

### Added

- Initial version.

[0.16]: https://github.com/52North/read2burn/compare/v0.15...v0.16
[0.15]: https://github.com/52North/read2burn/compare/v0.14...v0.15
[0.14]: https://github.com/52North/read2burn/compare/v0.12.3...v0.14
[0.12.3]: https://github.com/52North/read2burn/compare/v0.12.2...v0.12.3
[0.12.2]: https://github.com/52North/read2burn/compare/v0.12.1...v0.12.2
[0.12.1]: https://github.com/52North/read2burn/compare/v0.12...v0.12.1
[0.12]: https://github.com/52North/read2burn/compare/v0.11.2...v0.12
[0.11.2]: https://github.com/52North/read2burn/compare/v0.11.1...v0.11.2
[0.11.1]: https://github.com/52North/read2burn/compare/v0.9.0...v0.11.1
[0.9.0]: https://github.com/52North/read2burn/compare/0.6.1...v0.9.0
[0.6.1]: https://github.com/52North/read2burn/compare/0.6.0...0.6.1
[0.6.0]: https://github.com/52North/read2burn/compare/0.5.0...0.6.0
[0.5.0]: https://github.com/52North/read2burn/compare/0.4.0...0.5.0
[0.4.0]: https://github.com/52North/read2burn/compare/0.3.0...0.4.0
[0.3.0]: https://github.com/52North/read2burn/releases/tag/0.3.0
