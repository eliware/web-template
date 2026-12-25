# Release Notes

## 26.0.0 — 2026-12-25

### Changed

- Update `@eliware/common` and `@eliware/test` to 26.0.0.
- Update webpack to 5.114.4 and webpack-cli to 8.0.0.
- Send Discord notifications for push and `v*` tag events without running SSH deployment commands.
- Show lowercase eliware branding in the browser footer and documentation.

## 24.0.0 — 2026-12-20

### Changed

- Update `@eliware/common` and `@eliware/test` to 24.0.0.

## 23.0.0 — 2026-12-19

### Changed

- Update `@eliware/common` and `@eliware/test` to 23.0.0.

### Fixed

- Close the server if signal registration fails during startup.
- Clarify the image architecture and browser audit guidance.

## 22.0.0 — 2026-12-19

### Changed

- Update `@eliware/common` and `@eliware/test` to 22.0.0.

### Fixed

- Document the local server startup commands in the README.

## 21.0.0 — 2026-12-19

### Changed

- Update `@eliware/common` and `@eliware/test` to 21.0.0.
- Update Fastify, Lighthouse, Puppeteer, and webpack.

### Fixed

- Report filesystem errors when an asset path points to a directory.
- Check asset paths and file identity again after reading asset content.
- Correct the container image version in the web application guide.

## 20.1.0 — 2026-12-18

### Changed

- Update `@eliware/test` to 20.1.0.
- Scope the glob and minimatch overrides to `@eliware/test`.

### Fixed

- Refresh app shell files when the network responds. Use cached copies when the network fails.
- Use route definitions for asset registration to keep the paths aligned.

## 19.0.0 — 2026-12-12

### Changed

- Set the package and specification versions to 19.0.0.
- Update the package description and keywords to match the approved template metadata.
- Use the CentOS 10 Node.js image and align the sample and exposed container port with the 3000 default for eliware ID E-3000.
- Update the web application guide with current routes, configuration, browser checks, and image publication guidance.

### Fixed

- Reject invalid ports, unsupported log levels, and unavailable asset roots before startup.
- Reject asset paths that resolve outside their configured roots.
- Return HTTP 405 for unsupported methods on known routes and HTTP 404 for unknown paths.
- Keep readiness unavailable until the server starts listening.
- Return HTTP 503 for uncached assets when the network is unavailable.
- Preserve online responses when screenshot cache writes fail.
- Support browsers without worker registration and check expected app content during offline audits.
- Retry shutdown cleanup after startup failures and remove installed signal handlers.
- Enforce limits on API descriptions and source query values.

## 15.1.0 — 2026-10-31

### Changed

- Set the template package version to 15.1.0.
- Update `@eliware/test` to 15.1.0, Lighthouse to 13.6.0, and webpack-cli to 7.3.1.
- Refresh the transitive dependencies in the lockfile.
- Expand the web application guide with setup, configuration, routes, API, offline behavior, browser checks, containers, and deployment.
- Streamline the root README and contributor guidance to match the repository conventions.

## 15.0.1 — 2026-10-26

### Added

- Add a Fastify API example with request, path, query, and response schemas.
- Add `/health` and `/ready` status routes.
- Add an installable web app manifest, template icons, offline support, and desktop and mobile screenshots.
- Add browser screenshot and Lighthouse commands for performance, best practices, SEO, accessibility, and PWA checks.
- Add a Docker Compose setup with health and readiness checks.
- Add documentation for API schemas, routes, assets, builds, browser checks, and deployment.
- Add CI validation with full Git history and a version-tagged GHCR publication workflow.

### Changed

- Set the package version to 15.0.1 and update `@eliware/common` and `@eliware/test` to 15.0.1.
- Organize server, browser, and shared code under `src/backend/`, `src/frontend/`, and `src/shared/`.
- Build the browser bundle with webpack in `dist/` and use TCP endpoint 1020 by default.
- Align workflows, repository guidance, and user documentation with `@eliware/test` v15 conventions.
- Document GHCR version tags and keep image publication separate from deployment.
- Run environment loading before reading runtime settings from `process.env`.
- Wait for cache cleanup before the offline worker claims control of pages.

### Fixed

- Keep asset reads inside configured roots and preserve file system errors.
- Delete only obsolete offline shell caches owned by this application.
- Return 404 for unknown asset paths and 405 for unsupported methods.
- Retry server shutdown after close failures.
- Correct the documented scope of `npm test` and separate build validation.

## 12.0.0 — 2026-10-12

### Changed

- Align package metadata, documentation, and validation with v12 conventions.
- Update shared packages and container validation workflows.
- Document routes, assets, builds, browser checks, and image deployment.
- Keep image publication separate from deployment.

## 11.0.0 — 2026-10-03

### Changed

- Align repository metadata, documentation, specifications, and workflows with the v11 conventions.
