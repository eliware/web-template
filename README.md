# [![eliware.org](https://eliware.org/logos/brand.png)](https://discord.gg/M6aTR9eTwN)

## @eliware/web-template [![License](https://img.shields.io/github/license/eliware/web-template)](https://github.com/eliware/web-template/blob/main/LICENSE) [![CI](https://github.com/eliware/web-template/actions/workflows/ci.yaml/badge.svg)](https://github.com/eliware/web-template/actions/workflows/ci.yaml)

A Node.js web application template with explicit assets, routes, build, and deployment boundaries.

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Setup](#setup)
- [Usage](#usage)
- [Development](#development)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Security](#security)
- [Configuration](#configuration)
- [Operations](#operations)
- [Routes](#routes)
- [Assets](#assets)
- [Development server](#development-server)
- [Build](#build)
- [Deployment](#deployment)
- [Support](#support)
- [Links](#links)
- [License](#license)

## Features

Start with a Fastify server, a browser app shell, a validated API example, and Docker support. Read the [web application guide](docs/README.md) for setup and operation details.

## Requirements

Use Node.js 26 or later. Use npm to install dependencies and run repository commands.

## Setup

Create a repository from this template. Run `npm ci` from its root directory.

## Usage

Follow the [web application guide](docs/README.md) to configure, build, and run the app. Read [release notes](RELEASE_NOTES.md) for version history.

## Development

Read [AGENTS.md](AGENTS.md) and [the specifications index](specs/README.md) before changing files. Keep server code in `src/backend/` and browser code in `src/frontend/`.

## Testing

Run `npm test` for aggregate validation. Pass test file paths to run focused tests. See the [web application guide](docs/web-application.md#validate-changes) for validation commands.

## Troubleshooting

Check the [web application guide](docs/web-application.md#troubleshooting) for server, API, offline, browser, and container problems.

## Security

Keep credentials, private data, and runtime state out of Git. Store secret values in an approved secret store.

## Configuration

Set `PORT` to set the server port. It defaults to `1020` and accepts integers from `1` through `65535`. Set `LOG_LEVEL` to control application log output. It defaults to `info` and accepts `error`, `warn`, `info`, `http`, `verbose`, `debug`, or `silly`. Startup rejects an invalid `PORT` value before it opens a connection. Startup rejects other `LOG_LEVEL` values.

## Operations

Run `npm run build`, then run `node bin/web-template.mjs`. Run `docker compose up --build -d` to build and start the container on port `1020`. Run `docker compose down` to stop it.

## Routes

| Method        | Path                                    | Result                                                   |
| ------------- | --------------------------------------- | -------------------------------------------------------- |
| `GET`         | `/`                                     | Serves the app page.                                     |
| `GET`         | `/client.js`                            | Serves the browser bundle.                               |
| `GET`         | `/styles.css`                           | Serves the page styles.                                  |
| `GET`         | `/manifest.webmanifest`                 | Serves app install metadata.                             |
| `GET`         | `/service-worker.js`                    | Serves the offline worker.                               |
| `GET`         | `/icons/template.svg`                   | Serves the general app icon.                             |
| `GET`         | `/icons/template-maskable.svg`          | Serves the scalable maskable icon.                       |
| `GET`         | `/icons/template-192.png`               | Serves the 192 pixel app icon.                           |
| `GET`         | `/icons/template-512.png`               | Serves the 512 pixel app icon.                           |
| `GET`         | `/icons/template-maskable-512.png`      | Serves the maskable app icon.                            |
| `GET`         | `/screenshots/web-template-desktop.png` | Serves the desktop preview.                              |
| `GET`         | `/screenshots/web-template-mobile.png`  | Serves the mobile preview.                               |
| `GET`         | `/health`                               | Returns HTTP 503 during startup, then `{"status":"ok"}`. |
| `GET`         | `/ready`                                | Returns HTTP 503 during startup, then HTTP 200.          |
| `POST`        | `/api/examples/:exampleId`              | Validates an API example request.                        |
| Other methods | Listed page and asset paths             | Return HTTP 405.                                         |
| `GET`         | Other paths                             | Returns HTTP 404.                                        |

`/health` returns HTTP 503 during startup, then confirms that the server responds. Use `/ready` to confirm that startup has completed.

## Assets

Keep source assets in `public/`. The build creates `dist/client.js` and `dist/service-worker.js`. The app page, manifest, icons, styles, and preview images come from `public/`.

## Development server

Run `npm run puppeteer` to install Chrome before browser checks. See [browser validation](docs/web-application.md#browser-validation).

## Build

The webpack build bundles `src/frontend/client-entry.mjs` and the worker entry into `dist/`.

## Deployment

The GHCR image contains this web app. The workflow publishes `ghcr.io/eliware/web-template` for version tags that match `package.json`. Set package visibility and pull access in GitHub. The repository owner maintains the Dockerfile and the `linux/amd64` build target. Publication does not deploy the app. Use an approved version tag and its recorded SHA-256 digest for deployment.

## Support

For help, questions, or to chat with the author and community, visit:

[![Discord](https://eliware.org/logos/discord_96.png)](https://discord.gg/M6aTR9eTwN)[![eliware.org](https://eliware.org/logos/eliware_96.png)](https://discord.gg/M6aTR9eTwN)

**[eliware.org on Discord](https://discord.gg/M6aTR9eTwN)**

## Links

- [Home Page](https://eliware.org)
- [GitHub Org](https://github.com/eliware)
- [GitHub Repo](https://github.com/eliware/web-template)
- [Bug Reports](https://github.com/eliware/web-template/issues)
- [Discord](https://discord.gg/M6aTR9eTwN)

## License

[MIT © Eliware](LICENSE)
