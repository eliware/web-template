# [![eliware.org](https://eliware.org/logos/brand.png)](https://discord.gg/M6aTR9eTwN)

## @eliware/web-template [![License](https://img.shields.io/github/license/eliware/web-template)](https://github.com/eliware/web-template/blob/main/LICENSE) [![CI](https://github.com/eliware/web-template/actions/workflows/ci.yaml/badge.svg)](https://github.com/eliware/web-template/actions/workflows/ci.yaml)

Provides a Node.js web-application template with example routes, browser assets, build steps, and deployment guidance.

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

The package keywords are `docker`, `http-server`, `nodejs`, `pwa`, `routes`, `web-application`, and `web-template`.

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

Set `PORT` to set the server port. It defaults to `3000` and accepts integers from `1` through `65535`. Set `LOG_LEVEL` to control application log output. It defaults to `info` and accepts `error`, `warn`, `info`, `http`, `verbose`, `debug`, or `silly`. Startup rejects an invalid `PORT` value before it opens a connection. Startup rejects other `LOG_LEVEL` values.

## Routes

See the [web application guide](docs/web-application.md#routes-and-api-example) for routes, response codes, and the API example.

## Assets

Store source assets in `public/`. See the [web application guide](docs/web-application.md#routes-and-api-example) for served asset paths.

## Development server

Use `npm run build` to build browser assets. Start the server with `node bin/web-template.mjs`.

Open `http://localhost:3000/` to view the app. See [browser validation](docs/web-application.md#browser-validation) for browser checks.

## Build

Run `npm run build` to create the browser bundles in `dist/`.

## Deployment

The GHCR image contains this web app. The workflow publishes `ghcr.io/eliware/web-template` for version tags that match `package.json`.
Set package visibility and pull access in GitHub. The Docker build uses the runner's default architecture.

Knit sends Discord notifications for push and `v*` tag events without starting SSH deployments. Read the [web application guide](docs/web-application.md#knit-notifications) for details.

Publication does not deploy the app. Use an approved version tag and its recorded SHA-256 digest in your project's deployment process.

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
