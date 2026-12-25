# Web application guide

This guide explains how to install, configure, run, test, and adapt the web application template.

## Contents

- [Get started](#get-started)
- [Configuration](#configuration)
- [Routes and API example](#routes-and-api-example)
- [Browser app and offline behavior](#browser-app-and-offline-behavior)
- [Browser validation](#browser-validation)
- [Container](#container)
- [GHCR publication and deployment](#ghcr-publication-and-deployment)
- [Knit notifications](#knit-notifications)
- [Adapt the template](#adapt-the-template)
- [Validate changes](#validate-changes)
- [Troubleshooting](#troubleshooting)

## Get started

Install Node.js 26 or later. Install Docker only when you plan to run the container.

Run these commands from the repository root:

```sh
npm ci
npm run build
node bin/web-template.mjs
```

Open `http://localhost:3000/` to view the app. The server listens on port `3000` by default.

## Configuration

The server reads optional values from the process environment and the `.env` file.
The server loads `.env` at startup. Process values override file values.
Copy `.env.example` to `.env`, then uncomment or edit its values.

| Name        | Required | Default | Accepted values                                                  |
| ----------- | -------- | ------- | ---------------------------------------------------------------- |
| `PORT`      | No       | `3000`  | An integer from `1` through `65535`.                             |
| `LOG_LEVEL` | No       | `info`  | `error`, `warn`, `info`, `http`, `verbose`, `debug`, or `silly`. |

The server rejects an invalid `PORT` value before it opens a connection.
The server rejects an unsupported `LOG_LEVEL` value before it opens a connection.
The `LOG_LEVEL` value sets the minimum level for application log messages.
The readiness route returns HTTP 503 until the server starts listening.

The package version, repository URLs, and release tags are metadata or deployment settings.
They do not change the runtime server configuration.

## Routes and API example

The server serves the app page, built browser files, public assets, API example, and status routes.

| Method | Path                                    | Result                                                   |
| ------ | --------------------------------------- | -------------------------------------------------------- |
| `GET`  | `/`                                     | Serves `public/index.html`.                              |
| `GET`  | `/client.js`                            | Serves `dist/client.js`.                                 |
| `GET`  | `/styles.css`                           | Serves `public/styles.css`.                              |
| `GET`  | `/service-worker.js`                    | Serves `dist/service-worker.js`.                         |
| `GET`  | `/manifest.webmanifest`                 | Serves app install metadata.                             |
| `GET`  | `/icons/template.svg`                   | Serves the general app icon.                             |
| `GET`  | `/icons/template-maskable.svg`          | Serves the scalable maskable icon.                       |
| `GET`  | `/icons/template-192.png`               | Serves the 192 by 192 pixel icon.                        |
| `GET`  | `/icons/template-512.png`               | Serves the 512 by 512 pixel icon.                        |
| `GET`  | `/icons/template-maskable-512.png`      | Serves the 512 by 512 pixel maskable icon.               |
| `GET`  | `/screenshots/web-template-desktop.png` | Serves the desktop preview.                              |
| `GET`  | `/screenshots/web-template-mobile.png`  | Serves the mobile preview.                               |
| `GET`  | `/health`                               | Returns HTTP 503 during startup, then `{"status":"ok"}`. |
| `GET`  | `/ready`                                | Returns HTTP 503 during startup, then HTTP 200.          |
| `POST` | `/api/examples/:exampleId`              | Validates and returns an API example.                    |

Unsupported methods on page and asset routes return HTTP 405.
Unknown paths return HTTP 404.
`/health` returns HTTP 503 during startup, then confirms that the server responds. `/ready` returns HTTP 503 until startup completes.

The API example accepts a lowercase letter, digit, or hyphen in `exampleId`.
The ID must contain between 1 and 40 characters.
The JSON body requires `name` with 1 to 80 characters.

The optional `description` field accepts a string with 0 to 280 characters.
The optional `source` query value accepts 1 to 40 characters.
The route rejects unlisted fields and returns HTTP 400 for invalid input.
The route does not save data.

Send a valid request with curl:

```sh
curl -X POST 'http://localhost:3000/api/examples/example-123?source=template' \
  -H 'content-type: application/json' \
  -d '{"name":"Example item","description":"A sample API contract."}'
```

The server returns this JSON response:

```json
{
  "id": "example-123",
  "name": "Example item",
  "description": "A sample API contract.",
  "source": "template"
}
```

## Browser app and offline behavior

The manifest describes the app name, start path, window mode, colors, icons, and preview images.
The browser worker saves the app shell after a visit that loads the app.
The worker requests current shell files from the network and saves responses with a success status.
If the network fails, the worker uses the saved response when available.
It also saves valid preview image responses.
The worker does not cache API, health, or readiness routes.

The worker intercepts only app-shell paths and the two listed preview images.
It returns HTTP 503 when the network fails and no cached response exists.
The worker removes only obsolete caches that use its `web-template-shell-` prefix.

The app shell contains `/`, `/client.js`, `/styles.css`, `/manifest.webmanifest`, and `/icons/template.svg`.
The other manifest icons and preview images load from `public/` when requested.
API calls require a network connection because the worker does not save API responses.

To check offline behavior, open the app in a supported browser and wait until the worker controls the page.
Reload the page after the worker becomes active.
Set the browser network mode to offline, then reload the page again.
The saved app shell loads. API calls fail without a network connection.

## Browser validation

Install Chrome for Puppeteer once:

```sh
npm run puppeteer
```

Start the server in one terminal. Run the screenshot or audit commands in a different terminal.

```sh
npm run screenshots
npm run lighthouse
```

The screenshot command saves one full-page image to `artifacts/home.png` by default.
Set `WEB_URL` to change the server address.
Set `SCREENSHOT_PATH` to select a screenshot output file.

The Lighthouse command writes its report to `artifacts/lighthouse.json`.
It checks performance, best practices, SEO, and accessibility.
Puppeteer then checks the manifest, install icons, preview images, worker control, and offline page load.
The Puppeteer audit passes when each browser check passes. Lighthouse records category scores in its report.
The audit returns exit code `1` when any browser check fails.

These browser checks run outside `npm test` and CI.
Stop the server after browser validation.

## Container

Build and start the container with Docker Compose:

```sh
docker compose up --build -d
```

Open `http://localhost:3000/` to view the app.
Compose publishes port `3000` on `0.0.0.0`, so the container listens on all host network interfaces.
The Docker image exposes container port `3000`.
Use your host firewall and network rules to limit access when required.
Compose checks both `/health` and `/ready` every 30 seconds.
Stop the container with `docker compose down`.

You can also build an image with `docker build -t web-template .`.
The image uses Node.js 26 and runs the server as the unprivileged `node` user.
Both container stages use the `ghcr.io/eliware/centos10-node26` base image.

## GHCR publication and deployment

The GitHub workflow publishes `ghcr.io/eliware/web-template` when a version tag reaches the repository.
The tag must match the version in `package.json`, and the workflow validates the image before publication.
Configure the `ghcr-publish` GitHub environment and the package access policy before you publish an image.
Set public or private visibility and grant pull access to the intended users.
The workflow builds for the GitHub runner's default architecture.

After publication, pull the image by its immutable version tag:

```sh
docker pull ghcr.io/eliware/web-template:v26.0.0
```

Use the version that you approved and published.
Record the image SHA-256 digest from the completed workflow.
Publication does not deploy or start the app.
This template does not require or configure a GitOps deployment.
Use the version tag and recorded digest with your project's deployment process when needed.

## Knit notifications

The repository root `.knit/deploy.yaml` configures Knit for push and version tag events.
Knit sends a Discord notification for push events and tags that match `v*`.
The empty deployment lists prevent these events from running SSH commands.
Knit notifications do not publish container images. The GHCR workflow publishes images for matching version tags.

## Adapt the template

Update `package.json` with the derived app name, description, keywords, and repository URLs.
Update `public/manifest.webmanifest` with the app name, description, colors, and start path.
Replace the icon and preview image files under `public/` with artwork from the derived app.
Keep each public asset path aligned with `src/backend/route-resolver.mjs`.

Add routes in `src/backend/` and browser code in `src/frontend/`.
Add route tests under the matching path in `tests/`.
Update the route table and examples in this guide after route behavior changes.
Read [AGENTS.md](../AGENTS.md) and [the specifications index](../specs/README.md) before changing repository rules.
Read [release notes](../RELEASE_NOTES.md) for changes in each version.

## Validate changes

Run the aggregate checks before you commit:

```sh
npm test
```

The aggregate command checks tests, lint, formatting, dependencies, and the browser build.
Run focused tests by passing one or more test file paths:

```sh
npm test -- tests/backend/config.test.mjs
npm test -- tests/backend/config.test.mjs tests/frontend/service/worker.test.mjs
```

Run `npm run lint`, `npm run audit`, and `npm run format:check` to run individual checks.
Run `npm run format` to apply the repository formatter.

## Troubleshooting

If the server rejects `PORT`, set an integer from `1` through `65535`.
If the server cannot open its port, stop the process that uses it or set a different port.
If `/client.js` returns HTTP 404, run `npm run build` and confirm that `dist/client.js` exists.

If an API request returns HTTP 400, check its path, query, and JSON body against the schema above.
If offline loading fails, reload after the worker controls the page and cache the app shell.
If browser checks cannot start Chrome, run `npm run puppeteer` before the checks.
If Compose reports an unhealthy container, check the server logs and both health routes.
