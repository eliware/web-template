# Release Notes

## 16.0.0 — 2026-12-02

### Changed

- Set the package and specification versions to 16.0.0.
- Update Eliware Test and Eliware Common to 16.0.0. Upgrade dotenv, Fastify, Puppeteer, webpack, and transitive dependencies.
- Use the Eliware CentOS 10 Node.js image for build and runtime containers.
- Align native ESM exports and aggregate validation with Eliware Test 16 conventions.
- Allow only `.env.example` files at any directory depth.
- Refactor backend route handling, API validation, asset serving, and application wiring into focused modules.
- Update the README and web application guide for configuration, routes, browser checks, containers, and image publication.

### Fixed

- Reject invalid ports, unsupported log levels, and unavailable asset roots before server startup.
- Reject asset paths that resolve outside their configured roots.
- Return HTTP 405 for unsupported methods on known routes and HTTP 404 for unknown paths.
- Report application readiness only after the server starts listening.
- Limit offline caching to the app shell and selected preview images. Return HTTP 503 when an uncached asset is unavailable offline.
- Wait for screenshot cache writes while preserving online responses when caching fails.
- Support browsers without the offline worker and report offline audit results accurately.
- Check expected app content during offline audits.
- Make shutdown cleanup repeatable and remove signal handlers after startup failures.
- Enforce API example response limits for descriptions and source values.

## 15.1.0 — 2026-10-31

### Changed

- Set the template package version to 15.1.0.
- Update Eliware Test to 15.1.0, Lighthouse to 13.6.0, and webpack-cli to 7.3.1.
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

- Set the package version to 15.0.1 and update Eliware Common and Eliware Test to 15.0.1.
- Organize server, browser, and shared code under `src/backend/`, `src/frontend/`, and `src/shared/`.
- Build the browser bundle with webpack in `dist/` and use TCP endpoint 1020 by default.
- Align workflows, repository guidance, and user documentation with Eliware Test v15 conventions.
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
