# carbonmine knowledge base

This file is a generated, section-split snapshot of the carbonmine product documentation. It covers carbonmine, carbon-panel, carbon-desktop, and carbon-mod-registry. The Discord worker uses it for /ask retrieval.

Generated from the repository. Do not edit by hand; run `npm run build:knowledge`.


---

# Source: README.md

<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->

<div align="center">
  <img src="https://raw.githubusercontent.com/carbon-mine/carbonpanel/main/assets/readme/hero.png?v=20261220" alt="Carbon Panel. Beautiful, production-grade Minecraft server management. Self-hosted and open-source." width="100%" />

  <p><strong>A home for the worlds you make.</strong></p>
  <p>Build your modpacks, look after your servers, and keep every block on your own terms.<br />
  Free, open-source Minecraft server management. Your machines. Your data.</p>

  <p>
    <a href="#quick-start"><strong>Get started ↗</strong></a> &nbsp; · &nbsp;
    <a href="https://carbonpanel.dev/">Explore the website</a> &nbsp; · &nbsp;
    <a href="https://carbonpanel.dev/docs/">Documentation</a> &nbsp; · &nbsp;
    <a href="https://github.com/carbon-mine/carbonpanel/releases">Releases</a> &nbsp; · &nbsp;
    <a href="https://hub.docker.com/r/carbonmine/carbon-panel">Docker image</a>
  </p>

  <p>
    <a href="https://github.com/carbon-mine/carbonpanel/actions/workflows/ci.yml"><img src="https://github.com/carbon-mine/carbonpanel/actions/workflows/ci.yml/badge.svg" alt="Continuous Integration" /></a>
    <a href="https://github.com/carbon-mine/carbonpanel/releases"><img src="https://img.shields.io/github/v/release/carbon-mine/carbonpanel?include_prereleases&label=release&color=555555" alt="Latest release" /></a>
    <a href="LICENSE.MPL-2.0"><img src="https://img.shields.io/badge/license-MPL--2.0-555555" alt="License: MPL-2.0" /></a>
  </p>

</div>

[![Full Carbon Panel dashboard in dark mode with navigation, host resources and named Minecraft servers](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-dashboard-full.png)](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-dashboard-full.png)

[Open the full-resolution dashboard ↗](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-dashboard-full.png) · [View it in light mode ↗](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-dashboard.png)


---

# Source: README.md — Modpack Studio. Modpacks, made simple.

## Modpack Studio. Modpacks, made simple.

Bring your pack together, choose your export format, and get it ready to share
with your players. **Modpack Studio** keeps the workflow in one place.

- **Find your next addition.** Search Modrinth and CurseForge, choose versions,
  and work through dependencies.
- **Shape the pack.** Manage client and server sides, pin versions, and keep
  overrides and configuration alongside your mods.
- **Take it with you.** Export `.mrpack`, CurseForge or packwiz formats, share
  with friends, or deploy to a server.

[![Modpack Studio with installed mods, version and side settings, and export controls](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-studio.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-studio.png)

[Explore Modpack Studio ↗](https://carbonpanel.dev/docs/guides/modpack-studio/)


---

# Source: README.md — Look after what you build.

## Look after what you build.

Give each server its own Docker container. Keep the console, live logs, files,
backups and settings within reach. Run on a machine at home, a dedicated host,
or compatible remote Docker nodes, all through one panel.

[![Server overview in dark mode with the running status, rendered World View, resource telemetry and server tabs](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-worlds-list.png)](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-worlds-list.png)

[![Live server console with filtered startup logs and command controls](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-server-detail.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-server-detail.png)

Export a stopped server as a portable ZIP or tar.gz archive, with the prepared filename, size and credential disclosure shown before you download.

[![Export server archive dialog in dark mode for the stopped review-creative server, with ZIP and tar.gz format choices, stopped-server consistency, the prepared archive filename and size, and the credential disclosure](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-server-archive.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-server-archive.png)


---

# Source: README.md — Worlds, kept as revisions.

### Worlds, kept as revisions.

Keep a world snapshot as an immutable library revision, then review its
provenance before binding it to a server.

[![World Library list with a seeded real revision entry](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-library.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-library.png)

[![Immutable world revision with version, size and provenance](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-library-revisions.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-library-revisions.png)


---

# Source: README.md — Look inside a world.

### Look inside a world.

Open a rendered map of a world in the panel, with real terrain tiles and the renderer's own pan and zoom controls.

[![In-app World View with real rendered BlueMap terrain and renderer controls](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-world-view.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-world-view.png)

[View the full-resolution World View capture ↗](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-world-view.png)


---

# Source: README.md — Decide who connects.

### Decide who connects.

Review the players a server has observed and manage access from its Players tab.

[![Server Players tab showing the observed ReviewGuest fixture and player access controls](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-server-players.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-server-players.png)

Look up an exact Minecraft username or UUID from the panel-wide Players page.

[![Player lookup showing Notch's public Minecraft username, UUID, and skin](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-player-lookup.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-player-lookup.png)

Open a player's profile for identity details, presence, and server-scoped moderation history.

[![Notch's server-scoped player profile showing his 3D skin, identity, and presence](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-server-player-profile.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-server-player-profile.png)

Add a player to a server's allowlist before they have joined, with a typed,
auditable action.

[![Add player to allowlist dialog with a username or UUID field](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-player-allowlist.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-player-allowlist.png)


---

# Source: README.md — The next update. When you're ready.

### The next update. When you're ready.

Prepare compatible configuration and content changes in one batch. Review
them together, then choose the next restart, a scheduled time or an idle window.
Staging leaves the live files alone; applying to a running server includes a restart.

[![Server Configuration in dark mode with a staged MOTD edit and the shared Schedule changes dialog offering Next restart, When empty and Pick a time, with the unchanged live-server statement](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-schedule-dialog.png)](https://github.com/carbon-mine/carbonpanel/blob/showcase-assets/assets/showcase/showcase-schedule-dialog.png)

[Read the update guide ↗](https://carbonpanel.dev/docs/guides/staged-updates/)


---

# Source: README.md — Small additions. New adventures.

### Small additions. New adventures.

Browse and install datapacks from the panel, or upload your own ZIP. Manage
the packs in a world's datapacks directory, with pack-format warnings to help
identify compatibility issues.

[Explore datapacks ↗](https://carbonpanel.dev/docs/guides/server-datapacks/)


---

# Source: README.md — Let quiet worlds rest.

### Let quiet worlds rest.

Choose how an empty server rests:

| Mode         | What it does                                                              |
| ------------ | ------------------------------------------------------------------------- |
| Native pause | Stops ticking on supported Minecraft versions while retaining memory.     |
| Freeze       | Suspends the process in memory on supported hosts.                        |
| Deep sleep   | Stops the JVM to release its memory; a player connection triggers a wake. |

The panel and proxy continue using their own resources. Cold starts take time,
and a player may need to retry while a server becomes ready. Support and setup
depend on the server version, host and idle-mode configuration.

[How sleep and wake work ↗](https://carbonpanel.dev/docs/guides/sleep-and-wake/)

<details>
<summary><strong>A closer look: dashboard and modpack library</strong></summary>


---

# Source: README.md — Dashboard in light mode

### Dashboard in light mode

![Full Carbon Panel dashboard in light mode with navigation, server state and host resources](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-dashboard.png)


---

# Source: README.md — A home for your packs

### A home for your packs

![Modpack browser with provider filters and real catalog results](https://raw.githubusercontent.com/carbon-mine/carbonpanel/showcase-assets/assets/showcase/showcase-modpacks.png)

</details>

<sub>UI captures come from a packaged build in an isolated installation with seeded review data. Images are published to a dedicated `showcase-assets` branch so these URLs stay stable; [capture notes, manifest and source revision](assets/showcase/README.md).</sub>


---

# Source: README.md — Considered down to the controls.

### Considered down to the controls.

Quiet surfaces, clear states and a shared set of foundations.
[Explore the Carbon design system ↗](https://carbonpanel.dev/design-system/)


---

# Source: README.md — Features

## Features

| Area                   | Included capabilities                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Server management      | Vanilla, Paper, Purpur, Fabric, Quilt, Forge, NeoForge, Bedrock and more; per-server containers and resource limits. |
| Player routing         | Hostname-aware proxy routing, Velocity forwarding, PROXY protocol and Bedrock UDP support.                           |
| Modpacks and content   | Create and share modpacks in multiple formats; search for and add datapacks.                                         |
| Updates and scheduling | Staged configuration/content batches, scheduled or idle apply windows, task chains and webhooks.                     |
| Everyday operations    | Live console and RCON, file browsing/editing, archive handling and resumable transfers.                              |
| Backups                | World-aware server backups, retention and S3-compatible offsite storage.                                             |
| Your machines          | Place servers on compatible local or remote Docker nodes and manage them through one panel.                          |
| Access                 | Local accounts, roles and server-scoped permissions, OIDC, API tokens and an audit log.                              |
| Integrations           | Protocol Buffers, Connect RPC/gRPC, an API reference and Prometheus metrics.                                         |


---

# Source: README.md — Release channels

## Release channels

- **Stable** — `:stable` and `:latest` follow tested releases. Pin an exact release
  tag or digest for repeatable installs. See [Stable documentation](https://carbonpanel.dev/docs/)
  and [releases](https://github.com/carbon-mine/carbonpanel/releases).
- **Nightly** — `:nightly` follows qualified main builds and can contain changes
  ahead of Stable. See the [Nightly documentation](https://carbonpanel.dev/docs/nightly/).

Prereleases never move `stable` or `latest`.


---

# Source: README.md — Quick start

## Quick start

Use a Linux Docker host with Docker Engine and the Compose plugin.

1. Save the [Compose example](https://carbonpanel.dev/docs/getting-started/docker-compose/#compose-file) as `compose.yaml`. Review the [network mode](https://carbonpanel.dev/docs/getting-started/docker-compose/#choose-a-network-mode) and [storage paths](https://carbonpanel.dev/docs/getting-started/docker-compose/#volume-paths) before starting.
2. The example uses [Docker Hub](https://hub.docker.com/r/carbonmine/carbon-panel). Set `image` to your preferred channel and registry if you want to change it.

   - **Docker Hub** - Stable `carbonmine/carbon-panel:stable` - Nightly `carbonmine/carbon-panel:nightly`
   - **GHCR** - Stable `ghcr.io/carbon-mine/carbonpanel:stable` - Nightly `ghcr.io/carbon-mine/carbonpanel:nightly`

3. Run these commands from the directory containing `compose.yaml`.

   ```bash
   docker compose config --quiet
   docker compose up -d
   docker compose ps carbon-panel
   ```

4. Open `http://YOUR-HOST:8080` and create the first administrator.

See the Compose guide for [bridge networking](https://carbonpanel.dev/docs/getting-started/docker-compose/#choose-a-network-mode)
and [database snapshots, upgrades and rollback](https://carbonpanel.dev/docs/getting-started/docker-compose/#stopping-upgrades-and-rollback).
Other install paths include [prebuilt binaries](https://carbonpanel.dev/docs/getting-started/prebuilt-binaries/),
[Proxmox](https://carbonpanel.dev/docs/getting-started/proxmox/), and
[building from source](https://carbonpanel.dev/docs/getting-started/build-from-source/).
See [release downloads](docs/releases.md) for release tags and checksums.


---

# Source: README.md — AI assistant integration (MCP)

## AI assistant integration (MCP)

Carbon Panel includes a read-first MCP stdio gateway for self-hosted panels.
The gateway has its own versioned GHCR image and MCP Registry identity.

**Public installation is pending.** Use the setup template once the registry
has an exact version with a publicly pullable GHCR digest. The guide includes
client configuration and build compatibility. [MCP server guide](docs/carbon-panel/src/content/docs/guides/mcp-server.mdx)

The gateway mounts the generated **218-tool combined catalogue**. The
controller has 264 declared RPCs across 28 proto services and
254 mounted/reachable RPCs across 27 services. The strict gate verifies the
207 supported operations. The audit matrix documents 85 excluded operations
and their equivalents where available.

Tool availability depends on the build behind `CARBONPANEL_URL` and the grants
of the account that owns the API token. The compatibility matrix identifies
the evidence for each published panel build. [MCP server guide](docs/carbon-panel/src/content/docs/guides/mcp-server.mdx#compatibility-matrix)

Copy this into your assistant once the public package is available.

```text
Connect my assistant to an authentication-enabled Carbon Panel using the
official Carbon Panel MCP image.

1. Look up io.github.athNdev/carbon-panel in the official MCP Registry. Pin its
   exact version and GHCR sha256 digest. Stop if the listing or anonymous pull
   is unavailable. Follow the guide's Docker setup for my operating system
   (Windows, macOS or Linux).
2. Use my existing panel. If I requested a new installation, follow the
   Carbon Panel Stable installation guide and set up authentication on a
   separate instance. Preserve all existing services, worlds and databases.
   Ask before changing the installed panel version or channel.
3. Use a dedicated account with servers:read for the chosen servers. Add
   files:read or backups:read on those servers only if I need them. Use that
   account's expiring dp_ API token through CARBONPANEL_TOKEN. Keep its value
   out of arguments, logs and source control.
4. Set CARBONPANEL_URL to a panel address reachable from the MCP container.
   On a shared Compose bridge network use the service name, for example
   http://carbon-panel:8080. Container loopback reaches the MCP process's
   own container. Use no panel data mounts or Docker socket mounts.
5. From the MCP network check /healthz, /readyz and /health/detail. Call
   tools/list and then list_servers with the configured token. Report the
   actual health and tool results. Use only read-only tools during the check.
6. Use the guide's compatibility matrix for the recorded controller build.
   If a call returns error.kind=capability_unavailable in structuredContent,
   report the tool, procedure and minimum_panel_build.
```


---

# Source: README.md — Documentation and help

## Documentation and help

| You want to...               | Start here                                                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Understand the panel         | [Introduction](https://carbonpanel.dev/docs/introduction/)                                                       |
| Install it                   | [Docker Compose](https://carbonpanel.dev/docs/getting-started/docker-compose/)                                   |
| Install on Proxmox | [Proxmox guide and prepared CT preview](https://carbonpanel.dev/docs/getting-started/proxmox/#prepared-debian-13-system-ct-controller-ct) |
| Connect an AI assistant      | [MCP server guide](docs/carbon-panel/src/content/docs/guides/mcp-server.mdx) (build-bound tool compatibility)     |
| Configure it                 | [Configuration](https://carbonpanel.dev/docs/configuration/) and [config.example.yaml](config.example.yaml)      |
| Back up a server             | [Server backups](https://carbonpanel.dev/docs/guides/backups/)                                                   |
| Configure sign-in            | [OIDC guides](https://carbonpanel.dev/docs/guides/oidc/keycloak/)                                                |
| Use the API                  | [API reference](https://carbonpanel.dev/docs/api/); authenticated requests are required for protected operations |
| Resolve a problem            | [Troubleshooting](https://carbonpanel.dev/docs/troubleshooting/) and [FAQ](https://carbonpanel.dev/docs/faq/)    |
| Check what the docs describe | [Documentation version](https://carbonpanel.dev/docs/versions/)                                                  |

Operator references in this repository include
[server operations](docs/runbook-server-operations.md),
[idle-mode setup](docs/runbook-sleep-baseline.md), and
[panel database recovery](docs/runbook-panel-db-restore.md).

For help or a bug report, include the application commit/version, relevant
configuration and redacted logs in an
[issue](https://github.com/carbon-mine/carbonpanel/issues). Keep tokens, private
addresses and world data out of public reports.


---

# Source: README.md — Development

## Development

The backend is Go; the console is SvelteKit with Bun. See
[the contributing guide](https://carbonpanel.dev/docs/contributing/) for contribution and verification guidance.
Current CI uses Go 1.26 and Bun 1.4.2.

<details>
<summary><strong>Build and run from source</strong></summary>

Build the frontend before compiling a binary that embeds it:

```bash
bash scripts/web-build.sh
go build -o carbon-panel ./cmd/carbon-panel
./carbon-panel
```

For live development:

```bash
bun run dev
# Or use make dev, scripts/dev.ps1, or scripts/dev.sh.
```

The development frontend runs at <http://localhost:5174> and proxies API/RPC
requests to the backend at <http://localhost:8080>.
The default development profile binds to loopback. Use `bun run dev --lan` for
intentional LAN exposure, and Ctrl+C to stop only that session's process trees.
See [development commands](docs/development.md) for tool selection and shutdown.

</details>


---

# Source: README.md — Acknowledgments and credits

## Acknowledgments and credits

Carbon Panel (formerly MineServer) is built upon the open-source foundation of the original
[DiscoPanel](https://github.com/discohaus/discopanel) project created by
[nickheyer](https://github.com/nickheyer).


---

# Source: README.md — License

## License

Carbon Panel's own code is licensed under the **Mozilla Public License 2.0**
([LICENSE.MPL-2.0](LICENSE.MPL-2.0)).

Material inherited from DiscoPanel remains under the **MIT License**
([LICENSE](LICENSE)), Copyright (c) 2025 Nicholas W. Heyer.
[LICENSING.md](LICENSING.md) documents the file-by-file boundary between the two.


---

# Source: DESIGN.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->


# Carbon Panel System Architecture & Design Specification

The UI design contract and token source for Carbon Panel are in
[docs/design-system](docs/design-system/README.md). Existing pages are being
migrated; this architecture overview does not imply complete adoption.

---


---

# Source: DESIGN.md — 1. Executive Summary & Design Principles

## 1. Executive Summary & Design Principles

**Carbon Panel** is a modern, production-grade Minecraft server orchestration platform and intelligent TCP reverse proxy. It couples a containerized backend written in Go with an IBM Carbon Design System web interface engineered in SvelteKit 2 and Svelte 5.


---

# Source: DESIGN.md — Core Principles

### Core Principles
1. **Deterministic Isolation**: Every game server runs as an independent, sandboxed OCI/Docker container. No runtime dependencies, libraries, or JVM artifacts are shared across server environments.
2. **Zero-Friction Ingress**: Single-port TCP multiplexing (`25565`) enables hosting unlimited server domains without requiring port forwarding, manual port mapping, or multi-port firewall rules.
3. **Rigorous Design Fidelity**: The user interface strictly implements the **IBM Carbon Design System** (v11 Gray 100 theme) with 0px sharp geometry, IBM Plex typography, and 2x grid alignment.
4. **Contract-Driven APIs**: All communication between frontend, backend, and CLI utilities is defined through Protocol Buffers and Connect-RPC schemas (`proto/carbonpanel/v1`).
5. **Unified Developer Experience**: Live hotloading with Go Air and Bun/Vite HMR allows instant cross-stack development.

---


---

# Source: DESIGN.md — 2. High-Level System Architecture

## 2. High-Level System Architecture

```mermaid
flowchart TB
    subgraph ClientLayer ["Client & Player Layer"]
        MC["Minecraft Game Clients"]
        Browser["Modern Web Browsers"]
        CLI["API Clients & CLI"]
    end

    subgraph IngressLayer ["Ingress & Routing Layer"]
        Proxy["TCP Reverse Proxy (:25565)\n(Handshake Packet Inspector)"]
        WebGateway["Connect-RPC & HTTP Gateway (:8080)"]
        WSHub["WebSocket Streaming Hub (:8080/ws)"]
    end

    subgraph DaemonLayer ["Carbon Panel Core Daemon (Go 1.24+)"]
        RPC["RPC Handler Engine\n(Server, Modpack, Auth, Config)"]
        Router["Dynamic Route Registry\n(Virtual Host Mapping)"]
        Scheduler["Cron & Task Scheduler\n(Maintenance & Backups)"]
        PackwizMgr["Packwiz & Modpack Engine\n(CurseForge & Modrinth)"]
        RCONMgr["RCON & Log Ring Buffer"]
        AuthRBAC["Auth & RBAC Subsystem\n(JWT, OIDC, Permissions)"]
        DB["SQLite Storage Engine\n(Embedded Migrations)"]
    end

    subgraph ContainerLayer ["Container Infrastructure (Docker Engine)"]
        Sock["/var/run/docker.sock"]
        C1["Container: Survival (Paper)"]
        C2["Container: Modded (Fabric)"]
        C3["Container: Lobby (Velocity)"]
        Sidecars["Container: Geyser / Sidecars"]
    end

    MC -->|TCP :25565 Handshake| Proxy
    Browser -->|HTTP/REST/Connect| WebGateway
    Browser -->|Real-Time Logs| WSHub
    CLI -->|gRPC / Connect| WebGateway

    Proxy -->|Route Lookup| Router
    Proxy -->|Internal Bridge :25565..| C1
    Proxy -->|Internal Bridge :25565..| C2
    Proxy -->|Internal Bridge :25565..| C3

    WebGateway --> RPC
    WSHub --> RCONMgr

    RPC --> AuthRBAC
    RPC --> DB
    RPC --> PackwizMgr
    RPC --> Scheduler
    RPC --> Sock

    Sock --> C1
    Sock --> C2
    Sock --> C3
    Sock --> Sidecars
```

---


---

# Source: DESIGN.md — 3. Frontend Architecture: IBM Carbon Design System

## 3. Frontend Architecture: IBM Carbon Design System

The frontend application in `web/carbon-panel` is built using **SvelteKit 2**, **Svelte 5 Runes**, **Tailwind CSS v4**, and custom IBM Carbon Design System components.


---

# Source: DESIGN.md — 3.1 Architectural Foundation

### 3.1 Architectural Foundation
- **Svelte 5 Runes Mode**: Reactivity is implemented exclusively using Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`, and `{#snippet}`) eliminating legacy Svelte 3/4 stores and mutable reactive declarations (`$: ...`).
- **Tooling & Runtime**: Managed with **Bun** for fast package installation, lockfile resolution (`bun.lock`), and local execution.
- **Build Target**: Compiled via `@sveltejs/adapter-static` for zero-overhead embedding directly into the Go backend binary via `embed.FS`.


---

# Source: DESIGN.md — 3.2 IBM Carbon Design System Implementation

### 3.2 IBM Carbon Design System Implementation

```mermaid
graph TD
    Tokens["Carbon Gray 100 Tokens\n(#161616, #262626, #393939, #0f62fe)"]
    Tailwind["Tailwind CSS v4 Engine\n(@theme inline, @layer utilities)"]
    Primitives["Custom Carbon Primitives\n($lib/components/carbon/*)"]
    UI["Core UI Adapters\n($lib/components/ui/*)"]
    Views["Carbon View Surfaces\n(Dashboard, Servers, Studio, Settings)"]

    Tokens --> Tailwind
    Tailwind --> Primitives
    Tailwind --> UI
    Primitives --> Views
    UI --> Views
```

#### A. Design Tokens & Geometry
- **Zero Border Radius**: In accordance with IBM Carbon v11, every UI element enforces sharp, rectangular geometry (`--radius: 0px`, `rounded-none`). Rounded pills, soft bubbles, and floating card dropshadows are prohibited.
- **Color Palette (Carbon Gray 100 Dark Theme)**:
  - **Background (`--background`)**: `#161616`
  - **Layer 01 / Tiles (`--card`)**: `#262626`
  - **Layer 02 / Elevated Surfaces (`--popover`)**: `#393939`
  - **Layer 03 / Active Hover (`--accent`)**: `#353535`
  - **Interactive 01 / Primary Accent (`--primary`)**: `#0f62fe` (IBM Blue 60)
  - **Support Danger (`--destructive`)**: `#da1e28` (Carbon Red 60)
  - **Support Success**: `#24a148` (Carbon Green 50)
  - **Support Warning**: `#f1c21b` (Carbon Yellow 30)
- **Typography**: IBM Plex Sans for UI controls and IBM Plex Mono for code, metrics, ports, and console output.

#### B. Component Layering & CSS Cascade Strategy
To avoid CSS specificity regressions, all styling is strictly compiled inside Tailwind CSS v4's `@layer utilities` and `@theme inline`. Monolithic legacy CSS bundles (such as unlayered `g100.css`) are excluded to prevent unlayered CSS resets from overriding utility classes.

#### C. Custom Carbon Components (`$lib/components/carbon/`)
1. **`CarbonShell.svelte`**: 48px fixed top header with brand logo, cluster indicator, and 64-column collapsible navigation drawer with active blue indicator.
2. **`CarbonTile.svelte`**: Sharp `#262626` surface with `1px solid #393939` border, supporting interactive hover transitions.
3. **`CarbonButton.svelte`**: Sharp button with primary (`#0f62fe`), secondary (`#393939`), and destructive (`#da1e28`) variants.
4. **`CarbonTag.svelte`**: High-contrast, sharp status indicators (Green for Running, Gray for Stopped, Blue for Starting, Red for Error).
5. **`CarbonDataTable.svelte`**: Structured data table with `#393939` headers, `#353535` row hover states, and integrated action toolbars.
6. **`CarbonTabs.svelte`**: Flat horizontal navigation with 2px `#0f62fe` active underline indicators.
7. **`CarbonPageHeader.svelte`**: Canonical page header: 2xl light title, optional status tag, small `#8d8d8d` description, right-aligned action row, 1px bottom rule, and a responsive single-column fallback below `sm`.

#### D. Page composition rules
- Every primary route starts with one `CarbonPageHeader`; routes must not hand-roll title/description/action rows. This keeps title scale, header rule and action placement identical across the app.
- `CarbonShell` owns the page gutter (`p-4 md:p-6`). Route roots must not add another `p-6`/`p-8`; sections own their internal padding only.
- `CarbonButton` centres its icon and label with a fixed gap and never wraps the label. Icon-only buttons inherit the requested size rather than forcing a 40px square.
- A missing metric is rendered as unavailable (`—`/`IDLE`/`AWAITING SAMPLE`), never fabricated. This is a product rule as well as a visual one.

---


---

# Source: DESIGN.md — 4. Backend Service Architecture (Go)

## 4. Backend Service Architecture (Go)

The backend daemon in `cmd/carbon-panel` coordinates several loosely-coupled subsystems:

```
carbon-panel/
├── cmd/
│   ├── carbon-panel/       # Main server daemon entrypoint
│   ├── geyser/           # Bedrock translation sidecar entrypoint
│   └── status/           # CLI health probe utility
├── internal/
│   ├── alias/            # DNS and host alias resolution
│   ├── auth/             # Token issue, validation, OIDC, and password hashing
│   ├── cache/            # In-memory LRU and object caching
│   ├── command/          # Server command queue and executor
│   ├── config/           # YAML config loader and viper schema bindings
│   ├── db/               # SQLite connection pool and schema migrations
│   ├── docker/           # Docker client wrapper, container lifecycle & health
│   ├── events/           # Asynchronous in-memory pub-sub event bus
│   ├── indexers/         # CurseForge, Modrinth, and loader metadata scrapers
│   ├── metrics/          # Telemetry aggregator, TPS calculators, CPU/RAM stats
│   ├── minecraft/        # Protocol handshake decoders & server.properties parser
│   ├── module/           # Extensible sidecar module manager
│   ├── packwiz/          # Modpack compilation, loader migration & manifest sync
│   ├── proxy/            # Multi-tenant Minecraft TCP reverse proxy
│   ├── rbac/             # Role definitions and resource permission checks
│   ├── rcon/             # TCP RCON client for interactive server console
│   ├── rpc/              # Connect-RPC service implementation handlers
│   ├── scheduler/        # Automated cron task scheduler
│   ├── snapshot/         # Backup archive and restore manager
│   ├── webhook/          # Discord and HTTP alert dispatchers
│   └── ws/               # Real-time WebSocket terminal and event hub
└── pkg/                  # Shared utility libraries (logger, files, download)
```


---

# Source: DESIGN.md — 4.1 Intelligent Minecraft TCP Reverse Proxy (`internal/proxy`)

### 4.1 Intelligent Minecraft TCP Reverse Proxy (`internal/proxy`)
Minecraft clients connect over TCP using the Minecraft Protocol handshake. Standard HTTP reverse proxies (like NGINX or Traefik in HTTP mode) cannot parse Minecraft packets. 

Carbon Panel implements a high-performance raw TCP proxy:
1. **Handshake Parsing**: When a client initiates a connection on port `25565`, the proxy reads the initial variable-length `Handshake` packet (`0x00`).
2. **Server Address Extraction**: The packet contains the exact hostname string entered by the player in their Minecraft client (e.g., `survival.myserver.com`).
3. **Route Lookup**: The proxy queries `internal/proxy.Registry` to match the hostname against configured server routing rules.
4. **TCP Splice / Tunneling**: Once the target backend container port is resolved, the proxy opens an upstream TCP socket and transparently bidirectional-pipes packets with minimal latency.

```mermaid
sequenceDiagram
    autonumber
    actor Player as Minecraft Client
    participant Proxy as Carbon Panel Proxy (:25565)
    participant Router as Route Registry
    participant Container as Docker Container (Server)

    Player->>Proxy: TCP SYN & Connect
    Player->>Proxy: Minecraft Handshake Packet (0x00)
    Note over Proxy: Extracts Hostname (e.g. "skyblock.lan")
    Proxy->>Router: LookupRoute("skyblock.lan")
    Router-->>Proxy: Backend: 127.0.0.1:25571 (Server ID: abc-123)
    Proxy->>Container: TCP Connect (127.0.0.1:25571)
    Proxy->>Container: Replay Handshake Packet
    loop Bidirectional Streaming
        Player<->Proxy: Game Traffic (Raw TCP)
        Proxy<->Container: Game Traffic (Raw TCP)
    end
```


---

# Source: DESIGN.md — 4.2 Docker Container Orchestration (`internal/docker`)

### 4.2 Docker Container Orchestration (`internal/docker`)
Carbon Panel uses the official Docker Engine API (`github.com/docker/docker/client`) to orchestrate container lifecycles:
- **Base Images**: Utilizes optimized `itzg/minecraft-server` multi-architecture images.
- **Volume Binding**: Server directories are mounted into the container at `/data`, isolating world saves, configs, and plugins.
- **Resource Constraints**: Dynamically applies CPU quotas (`NanoCPUs`) and memory limits (`Memory`) defined per server.
- **JVM Optimization**: Automatically applies Aikar's optimized G1GC garbage collection flags based on allocated RAM.


---

# Source: DESIGN.md — 4.3 Modpack Studio & Packwiz Engine (`internal/packwiz`)

### 4.3 Modpack Studio & Packwiz Engine (`internal/packwiz`)
The modpack engine enables full modpack authoring and distribution:
- **Format Agnostic**: Imports CurseForge zip manifests, Modrinth `.mrpack` archives, and Packwiz `pack.toml` projects.
- **Version Matrix Engine**: Evaluates loader compatibility (Fabric, Forge, NeoForge, Quilt) against Minecraft target versions.
- **Staging & Sync**: Changes to mods and override configurations are staged into an ephemeral directory and synchronized to the server container without destructive overwrites.


---

# Source: DESIGN.md — 4.4 Multi-Node Clustering & Cluster Control Plane

### 4.4 Multi-Node Clustering & Cluster Control Plane

Carbon Panel supports a distributed, multi-node topology. The architecture distinguishes the **control plane** (users, roles, servers, tasks, node registration — the system of record) from the **data plane** (Minecraft traffic routing), and treats them very differently with respect to placement and availability:

- **Control plane — single controller with SQLite**: the system-of-record database (users, roles, servers, tasks, node registration) remains a single SQLite file on the controller node (DESIGN.md §6). The `20260307_001_multinode_default_node` migration in `internal/db/migrations.go` backfills a `node_id` column on `servers`/`modules` so control-plane records can be bound to a specific remote node.
- **Remote nodes are Docker Engine API endpoints**: `internal/docker/pool.go`'s `ClientPool` dials remote Docker daemons per `node_id`, with TLS client key/cert support, so server/module containers can be scheduled onto any registered node. Node registration and health are modeled by `node.proto` and served by `NodeService`.
- **Proxy routing sync via Valkey/Dragonfly**: `internal/proxy/valkey_sync.go` implements a Valkey/Dragonfly-backed (Redis RESP protocol) pub/sub + KV layer so the proxy route table stays consistent across nodes without round-tripping through SQLite. This means the Minecraft data plane can keep routing traffic even while control-plane writes are unavailable.

#### Known limitations and HA decision

- **Single point of failure**: the controller's SQLite file is a SPOF for the *entire cluster's control plane*. Losing it (or its disk) takes down management of every node, even though the Valkey-synced proxy layer could in principle keep routing traffic.
- **Write scaling ceiling**: SQLite's single-writer model caps concurrent control-plane writes (server CRUD, task scheduling, RBAC changes) as node/server count grows.
- **Deliberate decision (open)**: if multi-controller failover is a real near-term goal, `rqlite`/`dqlite` (Raft-replicated SQLite) are the minimal-change options, with `Litestream` continuous backup to object storage as a cheaper way to bound data loss from the existing single-writer setup; a full move to PostgreSQL is the more conventional path only if genuine multi-writer horizontal write scaling is needed. This decision is intentionally left open and should be revisited before controller HA becomes a requirement.


---

# Source: DESIGN.md — 4.5 Runtime, lifecycle and world-data seams

### 4.5 Runtime, lifecycle and world-data seams

Five internal seams concentrate node-to-daemon resolution, lifecycle ownership, idle-power policy, proxy route planning, and world-data snapshot/restore. Call sites must use these modules rather than re-implementing the same rules. The ADRs are authoritative for rationale; this table is the package map.

| Seam | Package path | Owns | ADR |
| :--- | :--- | :--- | :--- |
| Locator | `internal/docker/locator.go` | One node-addressed adapter from a logical node to a Docker client or command executor, with typed fail-closed errors (`ErrUnknownNode`, `ErrNoClient`). Never `(nil, nil)`. | [0004-docker-locator](docs/adr/0004-docker-locator.md) |
| Lifecycle handle | `internal/docker/transition.go` | One `Transition` claim: `TryBeginServerTransition` returns the handle; only that handle can `Release()`, and release is idempotent. | [0005-lifecycle-transitions](docs/adr/0005-lifecycle-transitions.md) |
| Idle-power module | `internal/docker/idle.go` | Shared idle tracker, mode data and sweep runner. Freeze and deep sleep are `idleMode` values, not a second manager copy. | [0006-idle-modes-are-data](docs/adr/0006-idle-modes-are-data.md) |
| Route PlanFor | `internal/proxy/plan.go` | Pure `PlanFor` over already-observed server, node and listener views. The proxy manager applies plans; it does not encode route policy under the lock. | [0004-proxy-route-plans](docs/adr/0004-proxy-route-plans.md) |
| Worldstore | `internal/worldstore` | Quiesce, manifest snapshot, backup and journaled restore of world data. Default scheduled backups and restores use this seam. | [0004-world-data-seam](docs/adr/0004-world-data-seam.md) |

`internal/docscheck` fails CI when a path in this table is renamed or deleted, or when DESIGN.md drops the citation.

---


---

# Source: DESIGN.md — 5. API & Protocol Contracts

## 5. API & Protocol Contracts

Carbon Panel standardizes on Protocol Buffers v3 and Connect-RPC. All schema files reside in `proto/carbonpanel/v1/`.

```
proto/carbonpanel/v1/
├── auth.proto        # Login, registration, token refresh, recovery key
├── common.proto      # Enums (ServerStatus), User, Role, Permission entities
├── config.proto      # Global and server configuration properties
├── event.proto       # System event stream schemas
├── file.proto        # File manager tree, read, write, and bulk operations
├── minecraft.proto   # Minecraft metadata, versions, and player models
├── mod.proto         # Mod search, install, and dependency models
├── modpack.proto     # Packwiz project models and import/export specs
├── module.proto      # Sidecar module descriptors
├── node.proto        # Multi-node host clustering models
├── proxy.proto       # Hostname route definitions
├── role.proto        # RBAC role definitions
├── server.proto      # Server CRUD, start, stop, restart, stats, logs
├── support.proto     # Diagnostics and bug reporting
├── task.proto        # Scheduled cron jobs and tasks
├── upload.proto      # Chunked binary file upload contracts
├── user.proto        # User management operations
└── websocket.proto   # WebSocket envelope definitions
```

---


---

# Source: DESIGN.md — 6. Data Storage & Schema Design

## 6. Data Storage & Schema Design

Persistence is handled by **SQLite** located at `data/carbon-panel.db` (or a custom path via `storage.data_dir` / `CARBONPANEL_STORAGE_DATA_DIR`).

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has
    USERS }o--o{ ROLES : assigned
    ROLES ||--o{ PERMISSIONS : grants
    SERVERS ||--o{ ROUTES : exposes
    SERVERS ||--o{ TASKS : schedules
    SERVERS ||--o{ SNAPSHOTS : owns

    USERS {
        string id PK
        string username
        string email
        string password_hash
        string auth_provider
        boolean is_active
        datetime last_login
    }

    SESSIONS {
        string id PK
        string user_id FK
        string token
        datetime expires_at
    }

    SERVERS {
        string id PK
        string name
        string loader_type
        string mc_version
        int memory_limit
        int cpu_limit
        string container_id
        string status
    }

    ROUTES {
        string id PK
        string server_id FK
        string hostname
        int target_port
        boolean active
    }

    TASKS {
        string id PK
        string server_id FK
        string cron_expression
        string action
        datetime next_run
    }
```

---


---

# Source: DESIGN.md — 7. Security Architecture & Threat Model

## 7. Security Architecture & Threat Model


---

# Source: DESIGN.md — 7.1 Docker Socket Protection

### 7.1 Docker Socket Protection
- The host `/var/run/docker.sock` is mounted into the Carbon Panel daemon container.
- Container creation enforces strict resource isolation (`NanoCPUs`, memory hard limits).
- Server containers run non-root users inside the container where supported.


---

# Source: DESIGN.md — 7.2 Authentication & Authorization (RBAC)

### 7.2 Authentication & Authorization (RBAC)
- **Local Authentication**: Argon2id/bcrypt hashed passwords with optional invite codes.
- **OIDC / SSO**: Integrates with external Identity Providers (Keycloak, Authentik, Okta, GitHub).
- **Session Tokens**: Stateless signed JWTs with expiration, stored in browser `localStorage`.
- **Granular RBAC**:
  - `*.*.*`: Super Admin (complete system control).
  - `server.*.<id>`: Operator permission restricted to specific game server IDs.
  - `server.view.*`: Read-only telemetry and log viewer.


---

# Source: DESIGN.md — 7.3 Disaster Recovery

### 7.3 Disaster Recovery
- **Recovery Key**: On first-time setup or system initialization, an offline recovery key is generated and hashed into the database, allowing admin password resets if authentication becomes inaccessible.

---


---

# Source: DESIGN.md — 8. Continuous Integration & Deployment Pipeline

## 8. Continuous Integration & Deployment Pipeline

```mermaid
flowchart LR
    Commit["Git Push / PR"] --> CI["GitHub Actions CI (ci.yml)"]

    subgraph CI ["Automated CI Suite"]
        BE["Backend Test Suite\n(Go 1.25, full go test ./... + vet + lint)"]
        FE["Frontend Quality Gate\n(Bun, check + unit tests + Vite build)"]
    end

    Commit -->|"push to main / tag v*"| CD["Docker Hub CD (cd.yml)"]

    subgraph CD ["Automated Image Publishing"]
        QEMU["Set up QEMU"]
        Buildx["Buildx Multi-Arch\n(linux/amd64, linux/arm64)"]
        Push["Push to Docker Hub\n(atharvnaphade/carbonpanel)"]
    end

    Tag["Git Tag v*"] --> REL["Release Workflow (release.yml)"]
    subgraph REL ["Binary + Docker Release"]
        Bin["Cross-compiled binaries\n(linux/darwin/windows, Go 1.24.5)"]
        RelDocker["Docker image + GitHub Release + Discord notify"]
    end
```

- **`ci.yml` — Backend Test Suite**: runs on every push to `main` and every PR into `main` against **Go 1.25.0**. It runs the full backend test suite (`make test`, i.e. `go test ./...`), so CI, the Makefile, and local dev all agree on what "the test suite" means. It also runs `go vet ./...` and `golangci-lint` (scoped to changed lines via `--new-from-rev` against the PR base SHA or the previous push commit, since the codebase has a pre-existing baseline of findings that are out of scope to fix en masse).
- **`ci.yml` — Proto Lint**: runs `buf lint` against the proto schemas.
- **`ci.yml` — Frontend Quality Gate**: runs `bun install --frozen-lockfile`, `bun run check` (SvelteKit/TS type diagnostics), `bun run test` (Bun's built-in test runner over `src/**/*.test.ts`), and `bun run build` (production Vite build).
- **`cd.yml` — Docker Hub CD**: builds and pushes a multi-arch (`linux/amd64`, `linux/arm64`) image via Buildx with GHA layer caching. For pushes to `main` it now triggers on `workflow_run` of `ci.yml` (only when the CI run was a push to `main` that **succeeded**), so a broken `:latest` image can no longer be published from a commit that failed CI. Tag pushes (`v*`) and manual `workflow_dispatch` still publish directly.
- **`release.yml` — Tag-triggered Release**: on `v*` tags, generates proto artifacts, builds the frontend, cross-compiles binaries for linux/darwin/windows (amd64/arm64) using **Go 1.25.0**, builds/pushes a Docker image, cuts a GitHub Release, and posts a Discord notification.
- **Go version**: a single version — **Go 1.25.0** — is pinned across `go.mod`, `ci.yml`, and `release.yml`, so CI, the module directive, and release binaries all use the same language/stdlib version.

---


---

# Source: DESIGN.md — 9. Developer Environment & Hotloading

## 9. Developer Environment & Hotloading

A unified development environment is configured to eliminate manual rebuild cycles:

| Layer | Technology | Tool | Port | Hotloading Mechanism |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend** | SvelteKit / Tailwind | Vite 7 | `5174` | Vite Hot Module Replacement (HMR) with automatic reverse proxy to `:8080` |
| **Backend** | Go 1.24 | Air (`.air.toml`) | `8080` | File-system watcher triggers automatic recompilation to `./tmp/carbon-panel-dev` |
| **Orchestrator** | TypeScript | `scripts/dev.ts` | — | Concurrently spawns Air and Vite with unified stdout/stderr logging and signal handling |

To launch the hotloading development environment:
```bash
bun run dev
```
Accessible at:
- Web Application: `http://localhost:5174`
- Backend API / RPC: `http://localhost:8080`

---


---

# Source: DESIGN.md — 10. Architecture Review: Risks & Proposed Improvements

## 10. Architecture Review: Risks & Proposed Improvements

*Added by an independent architecture audit, 2026-09. This section reflects a point-in-time review of the code under `internal/` and `.github/workflows/` on `main`. A follow-up resolution pass (2026-09) addressed most of the findings; the current status of each is summarized in **§10.1.1 Resolution status** and marked inline (`[Resolved]` / `[Open]`) on each finding below.*


---

# Source: DESIGN.md — 10.1.1 Resolution status (2026-09)

### 10.1.1 Resolution status (2026-09)

| # | Finding | Severity | Status |
| :- | :--- | :--- | :--- |
| 1 | RBAC route-table fail-open for unregistered procedures | high | **Resolved** — `authInterceptor` now fails closed (deny-by-default), including a nil-enforcer path; regression tests in `internal/rpc/server_test.go`; a procedure-coverage gate in `internal/rbac/mapping_test.go` asserts every registered procedure maps to exactly one table. |
| 2 | `DockerOverrides` passes capabilities/bind-mounts/AppArmor straight to Docker | high | **Resolved** — `ValidateDockerOverrides` + `IsPrivilegedDockerOverride` gate dangerous fields behind the `servers/manage_docker_privileged` action, with tests in `internal/docker/hardening_test.go`. |
| 3 | Multi-node clustering keeps a single SQLite system-of-record; undocumented | medium | **Resolved (documented)** — new §4.4 Multi-Node Clustering & Cluster Control Plane describes the model and the open HA decision. |
| 4 | CI validates a small fraction of the backend, no Go linter | medium | **Resolved** — `ci.yml` now runs `go test ./...`, `go vet`, and `golangci-lint`. |
| 5 | Frontend has no automated test coverage | medium | **Resolved (baseline)** — frontend now has a `bun test` script wired into CI with unit tests under `src/lib/utils/*.test.ts`; component-level coverage remains a future enhancement. |
| 6 | CD can push a `main` image independently of CI result | low | **Resolved** — `cd.yml` now publishes from `main` only after `ci.yml` succeeds (via `workflow_run`). |


---

# Source: DESIGN.md — 10.1 Findings

### 10.1 Findings

**1. RBAC's route-table is fail-open for unregistered procedures (high severity). `[Resolved]`**
`internal/rpc/server.go`'s `authInterceptor` (around line 315) checks a procedure against three maps in sequence: `rbac.PublicProcedures`, `rbac.AuthenticatedOnlyProcedures`, then `rbac.ProcedurePermissions` (defined in `internal/rbac/mapping.go`). If a procedure string is present in none of the three, the interceptor authenticates the caller and then falls straight through to `next(ctx, req)` — no resource/action check is performed at all. Concretely: any new Connect-RPC method added to a `.proto` file and wired into a handler is reachable by **any authenticated user**, regardless of role, until someone remembers to add a matching entry to `ProcedurePermissions`. There is no test in the (zero-coverage) `internal/rbac` package that asserts every registered procedure has a permission entry, so this can regress silently. This is the opposite of the "deny by default, allow what you recognize" posture generally recommended for RPC authorization interceptors — see the fail-closed pattern used by connect-rpc authorization libraries such as `connectrpc-authz-go` and `rbacconnect` (pkg.go.dev), and the general principle that the risk here is a handler being "ungated, not denied" when a permission entry is missing.
- The route-table approach (a hand-maintained Go map keyed by procedure path string) is also a maintainability risk independent of the fail-open bug: procedure names are free-form strings with no compile-time link back to the generated Connect service interfaces, so a typo or a renamed RPC silently drops out of enforcement rather than failing to build.

**2. `DockerOverrides` lets scoped operators pass capabilities, bind mounts, and AppArmor overrides straight to the Docker Engine API (high severity). `[Resolved]`**
`internal/docker/client.go`'s `ApplyOverrides` (around line 276) applies `overrides.GetCapAdd()`, `overrides.GetVolumes()` (including arbitrary host bind-mount sources/targets), `overrides.GetDevices()`, and `overrides.GetSecurityOpt()` (which can include `apparmor:unconfined`) verbatim onto the `container.HostConfig` used to create a per-server container, with no allowlist, denylist, or validation. `DockerOverrides` is reachable through `ConfigService/UpdateServerConfig`, which RBAC scopes to `server_config.update.<server_id>` — i.e. exactly the kind of narrowly-scoped, single-server "operator" role the RBAC model (DESIGN.md §7.2) is designed to support. In the current implementation, an operator scoped to one server can potentially request `CAP_SYS_ADMIN`/`SYS_PTRACE`, mount the host filesystem into their container, or disable AppArmor confinement for it — any of which are well-documented container-breakout primitives. Combined with the fact that the Carbon Panel daemon itself holds a mounted `/var/run/docker.sock` (DESIGN.md §7.1), a breakout from a single scoped operator's container reaches a process with full Docker Engine API access, and from there the host. The blast radius of a single compromised or malicious per-server operator is therefore effectively "the whole host and every other tenant's server," which is disproportionate to the permission they were granted. `internal/docker` has 8 test files but none assert that dangerous overrides are rejected.
- General guidance on Docker socket exposure is consistent with this: mounting `docker.sock` into a container/daemon grants the equivalent of root on the host, so the operations reachable *through* that daemon on behalf of lower-privileged users need their own allowlist — the socket access itself is not the only control point.

**3. Multi-node clustering keeps a single SQLite file as the system of record; only proxy routing has been offloaded (medium severity). `[Resolved — documented in §4.4]`**
The codebase already contains real multi-node plumbing: `internal/docker/pool.go`'s `ClientPool` dials remote Docker daemons per `node_id` (with TLS config support), and `internal/proxy/valkey_sync.go` implements a Valkey/Dragonfly-backed (Redis RESP protocol) pub/sub + KV layer so proxy route tables stay in sync across nodes without going through SQLite. However, the actual system-of-record data — users, roles, servers, tasks, node registration (see the `20260307_001_multinode_default_node` migration in `internal/db/migrations.go`, which backfills `node_id` on `servers`/`modules`) — still lives in one SQLite file on the controller node (DESIGN.md §6). Remote nodes are Docker API endpoints only; there is no replica or shard of the control-plane database. That means:
  - The controller node's SQLite file is a single point of failure for the *entire cluster's* control plane, not just one node — losing it or its disk takes down management of every node, even though the Minecraft proxy layer (via Valkey) could in principle keep routing traffic.
  - SQLite's single-writer model caps how many concurrent RPC writes (server CRUD, task scheduling, RBAC changes) the controller can absorb as node/server count grows; this is a real scaling ceiling once the cluster is large enough that control-plane writes (not proxy traffic) become the bottleneck.
  - DESIGN.md documents almost none of this: the only clustering mentions in the whole document are a UI "cluster indicator" label (§3) and one line in the proto file listing (`node.proto`, §5). The multi-node architecture that already exists in code (`ClientPool`, `valkey_sync.go`, `node_id` columns) has no corresponding architecture section.
  - This is consistent with general guidance on SQLite at scale: SQLite remains an excellent choice for single-writer, embedded workloads, but common signals for outgrowing it are multiple processes needing concurrent writes and a need for HA/failover — both of which a multi-node *controller* implies once more than one control-plane instance is expected to be able to accept writes. Tools like `rqlite`/`dqlite` (Raft-replicated SQLite) or `Litestream` (streaming backup/PITR to object storage) are natural fits if the goal is HA and durability for the existing single-writer model without a rewrite to a client/server RDBMS; a full move to PostgreSQL is the more conventional path if genuine multi-writer/horizontal write scaling is needed.

**4. CI validates a small fraction of the backend, with no Go linter (medium severity). `[Resolved]`**
As corrected in §8 above, `ci.yml` only runs tests for `internal/packwiz`, `internal/scheduler`, and a filtered subset of `internal/rpc/handlers`. Thirteen of the twenty-one `internal/` packages have zero test files at all (`alias`, `auth`, `cache`, `command`, `config`, `events`, `indexers`, `metrics`, `rbac`, `rcon`, `rpc`, `webhook`, `ws`), and none of the packages that do have tests (`docker`, `proxy`, `db`, `minecraft`, `module`, `snapshot`) are exercised in CI. Given finding #1 above, `internal/rbac` — the package enforcing every authorization decision in the system — has neither test coverage nor a CI gate. There is also no `go vet`/`golangci-lint` step; `make lint` only covers proto and frontend.

**5. Frontend has no automated test coverage (medium severity). `[Resolved — baseline]`**
`web/carbon-panel/package.json` has no Vitest, Jest, Playwright, or `@testing-library` dependency, and `ci.yml`'s frontend job only runs type-checking (`bun run check`) and a production build (`bun run build`) — neither of which exercises component behavior or catches regressions in RBAC-gated UI logic, form validation, or the WebSocket-driven realtime views.

**6. CD can push a new `main` image independently of CI's result (low severity). `[Resolved]`**
`cd.yml` triggers on the same `push` to `main` that `ci.yml` does, but the two workflows are not chained — `cd.yml` has no `needs`/`workflow_run` dependency on `ci.yml`. A backend change that fails even the narrow test scope in finding #4 can still result in a new `:latest` image being built and pushed to Docker Hub from the same commit.


---

# Source: DESIGN.md — 10.2 Recommendations (prioritized)

### 10.2 Recommendations (prioritized)

*Status as of the 2026-09 resolution pass: recommendations 1–4 and the CD half of 6 are complete; the frontend-component-test half of 6 and the controller-HA decision in 5 remain open (see §4.4).*

1. **Make RBAC fail closed, and add a CI gate that keeps it that way.** Change `authInterceptor` so that a procedure absent from all three maps is *rejected* (`connect.CodePermissionDenied`) rather than passed through — "deny by default, allow what you recognize." Then add a table-driven test in `internal/rbac` that walks every procedure registered in the generated Connect service handlers (reflection over the service descriptors, or a small codegen step) and asserts each one appears in exactly one of `PublicProcedures`, `AuthenticatedOnlyProcedures`, or `ProcedurePermissions`. Wire that test into `ci.yml` so a forgotten mapping entry fails the build instead of shipping. This is the single highest-leverage fix in this review: it closes a live authorization gap and makes the same class of bug structurally hard to reintroduce.
2. **Constrain `DockerOverrides` to a safe subset before it reaches the Docker Engine API.** Introduce an explicit allowlist (or denylist of genuinely dangerous values) for `CapAdd`, `SecurityOpt`, and `Volumes.Source` in `ApplyOverrides`, and require a separate, more privileged RBAC action (e.g. a distinct `server_config.privileged_update` scoped only to superadmins) for anything outside the safe subset. At minimum, reject `CapAdd` entries outside a small known-safe set (e.g. `SYS_NICE`, `NET_BIND_SERVICE`), reject `apparmor:unconfined`/`seccomp:unconfined`, and reject bind-mount sources outside the server's own data directory. Add tests asserting dangerous overrides are rejected — `internal/docker/hardening_test.go` already exercises `ApplyOverrides` and is the natural home for this coverage.
3. **Expand CI to cover the packages RBAC and container-isolation correctness depend on.** At minimum add `./internal/rbac/...`, `./internal/docker/...`, `./internal/auth/...`, and `./internal/proxy/...` to `ci.yml` (all but `auth` and `rbac` already have test files ready to run) — a one-line change with immediate signal, plus incentive to backfill `auth`/`rbac` tests given finding #1. Add `go vet ./...` and a `golangci-lint run` step; both are low-effort, high-signal additions to a Go CI pipeline that currently has neither.
4. **Pin one Go version and reference it everywhere.** Set `go.mod`, `ci.yml`, `release.yml`, and the dev-environment docs/`.air.toml` reference to the same version (ideally via a single source of truth, e.g. `go.mod`'s directive consumed by `actions/setup-go@v5`'s `go-version-file: go.mod` input in every workflow, so there is only one place to bump).
5. **Document the multi-node architecture that already exists, and decide deliberately whether the controller's SQLite needs HA.** Add a real "Multi-Node Clustering" section to DESIGN.md describing the current model (single controller with SQLite system-of-record + remote `ClientPool` Docker connections + Valkey-synced proxy routing) so the gap between "what's documented" and "what's built" (found in `internal/proxy/valkey_sync.go`, `internal/docker/pool.go`, and the `node_id` migration) closes. Separately, make an explicit call on controller HA: if multi-controller failover is a real near-term goal, evaluate `rqlite`/`dqlite` (Raft-replicated SQLite, minimal application changes) before a heavier move to PostgreSQL; if it isn't, `Litestream`-style continuous backup to object storage is a much cheaper way to bound data loss from the existing single-writer setup.
6. **Chain CD to CI's result and add minimal frontend test coverage.** Add a `workflow_run`/`needs` dependency (or fold both jobs into one workflow) so `cd.yml` cannot publish an image from a commit that failed `ci.yml`. Separately, introduce Vitest + `@testing-library/svelte` for at least the RBAC-gated UI components and form validation, since the frontend currently ships with zero automated coverage of user-facing behavior.


---

# Source: DESIGN.md — 10.3 Sources consulted

### 10.3 Sources consulted

- Connect-RPC interceptor authorization patterns and the "ungated, not denied" failure mode: [connectrpc-authz-go](https://pkg.go.dev/github.com/braveokafor/connectrpc-authz-go), [rbacconnect](https://pkg.go.dev/github.com/sxwebdev/rbacconnect), [Connect Go interceptors docs](https://connectrpc.com/docs/go/interceptors/).
- Docker socket exposure and blast radius of daemon access: [OWASP Docker Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html), [Docker container security vulnerabilities & fixes](https://www.aikido.dev/blog/docker-container-security-vulnerabilities), [Docker socket exposure Q&A](https://www.securityscientist.net/blog/12-questions-and-answers-about-docker-socket-exposure-misconfiguration/).
- SQLite at scale, replication, and HA options: [rqlite FAQ](https://rqlite.io/docs/faq/), [Litestream vs rqlite vs dqlite comparison](https://gcore.com/learning/comparing-litestream-rqlite-dqlite), [SQLite for production: when and how](https://daily.dev/blog/sqlite-production-guide-when-how-to-use-beyond-prototyping/).


---

# Source: docker-compose.yml

# SPDX-License-Identifier: MIT AND MPL-2.0
# This file includes DiscoPanel material under the MIT License,
# Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
# and still applies to that inherited material.
# Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
# If a copy of the MPL was not distributed with this file, You can obtain
# one at https://mozilla.org/MPL/2.0/.


services:
  carbon-panel:
    # Image and lifecycle
    image: carbonmine/carbon-panel:stable
    container_name: carbon-panel
    restart: unless-stopped

    # Networking
    # Host networking binds directly to the Docker host. Use network_mode: host
    # or published ports, never both. For bridge mode, remove network_mode and
    # uncomment the web port. Add the proxy port only if hostname routing is on.
    network_mode: host
    # ports:
    #   - "8080:8080"
    #   - "25565:25565/tcp"

    # Lets the panel reach the host gateway from a container network.
    extra_hosts:
      - "host.docker.internal:host-gateway"

    # Persistent storage and Docker access
    # Keep the data bind mount writable. Change the host paths on the left,
    # and keep the container paths on the right.
    # docker compose down leaves these host bind mounts in place.
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - /opt/carbon-panel/data:/app/data
      - /opt/carbon-panel/backups:/app/backups
      - /tmp/carbon-panel:/app/tmp
      # Optional: create config.yaml before mounting it.
      # - ./config.yaml:/app/config.yaml:ro

    # Panel settings
    environment:
      - TZ=UTC
      # Optional: change the panel port. In bridge mode, update the port
      # mapping's container port to match.
      # - CARBONPANEL_SERVER_PORT=8081

      # Authentication: local login is enabled by default.
      # - CARBONPANEL_AUTH_LOCAL_ALLOW_REGISTRATION=true
      # For single sign-on examples, see oidc/ in the repository.


---

# Source: config.example.yaml

# SPDX-License-Identifier: MIT AND MPL-2.0
# This file includes DiscoPanel material under the MIT License,
# Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
# and still applies to that inherited material.
# Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
# If a copy of the MPL was not distributed with this file, You can obtain
# one at https://mozilla.org/MPL/2.0/.


# Carbon Panel Configuration File
# This file contains all configuration options for Carbon Panel
# 
# These can all be set via env, like we do in our docker compose example(s). For example:
# 
# server:
#   port: "8080"
#
# - is the same as -
#
# CARBONPANEL_SERVER_PORT="8080"

# Server configuration for the Carbon Panel application itself
server:
  port: "8080"
  host: "0.0.0.0"
  read_timeout: 15
  write_timeout: 15
  idle_timeout: 60
  user_agent: "CarbonPanel/1.0 (github.com/carbon-mine/carbonpanel)"
  # Trust X-Forwarded-Host for the WebSocket origin check only behind a proxy you control.
  trust_proxy: false
  # Extra browser origins allowed to open the console. Empty keeps same-host only.
  # allowed_origins: ["https://panel.example.com"]
  # Reject WebSocket upgrades without an Origin header. Keep false for CLI/native
  # clients; browsers always send Origin, so browser-only installs can enable it.
  require_ws_origin: false

# Database configuration
database:
  path: "./data/carbon-panel.db"
  max_connections: 25
  max_idle_conns: 5
  conn_max_lifetime: 300
  # Daily VACUUM INTO snapshot under storage.data_dir/backups. "off" disables it.
  # Snapshots are crash-consistent (VACUUM INTO) and integrity-checked before use.
  # Restore: stop the panel, then run
  #   carbon-panel -config config.yaml -restore-panel-backup <snapshot-file>
  # The restore verifies the snapshot and purges stale WAL sidecars; the previous
  # database is kept as <db>.pre-restore. See docs/runbook-panel-db-restore.md.
  # There is no automatic restore. This is not Litestream.
  panel_backup: daily
  panel_backup_keep: 7

# Docker configuration
docker:
  host: "unix:///var/run/docker.sock"
  version: ""
  network_name: "carbon-panel-network"
  registry_url: ""
  sync_interval: 5  # Seconds between docker state sync
  # Can be configure like labels: {"your.label.key": "your_label_value", "other.label.key": "other_label_value"}
  # or
  # labels:
  #   your.label.key: "your_label_value"
  #   other.label.key: "other_label_value"
  labels: '{ }'
  # Remove containers created by this installation but unknown to the database at
  # startup. Disabled by default: they are reported and left running (quarantined),
  # and containers from another installation are never touched.
  reconcile_purge_orphans: false
  # Opt-in strict image provenance (B-09). The resolved registry digest is
  # recorded for every image regardless; enabling this makes an unpinned
  # Minecraft tag fail runtime preflight instead of only warning. Existing
  # tag-based version selection keeps working while this stays false.
  require_pinned_digests: false

# Storage configuration
storage:
  data_dir: "./data"
  backup_dir: "./backups"
  temp_dir: "./tmp"
  max_upload_size: 524288000  # 500MB in bytes
  # Caps the container writable layer with the daemon storage-opt size option.
  # It applies only when a container root filesystem is writable (an image that
  # writes outside /data). It never bounds the world: /data is a bind mount and
  # is measured, not quota-limited. Leave 0 for no cap.
  container_writable_mb: 0
  # Panel admission: refuse StartServer/create when measured world bytes meet
  # or exceed this many MiB. 0 disables. Not an xfs/project or volume quota,
  # and not the writable-layer cap above.
  world_quota_mb: 0
  # S3-compatible offsite backup upload (MINE-138). Credentials can also come
  # from env: CARBONPANEL_STORAGE_S3_ACCESS_KEY / CARBONPANEL_STORAGE_S3_SECRET_KEY.
  s3:
    enabled: false
    endpoint: ""  # e.g. https://s3.amazonaws.com or http://minio:9000 (empty = AWS)
    region: "us-east-1"
    bucket: ""
    prefix: "carbon-panel-backups"
    access_key: ""
    secret_key: ""
    force_path_style: false  # needed for MinIO / path-style endpoints
    delete_local_copy: false  # remove local archive after successful upload

# Authentication configuration
auth:
  session_timeout: 86400  # default: 24 hours
  anonymous_access: false  # Allow unauthenticated access
  jwt_secret: ""  # Leave empty to auto-generate

  # Local authentication (login via carbon-panel web ui)
  local:
    enabled: true  # Enable local
    allow_registration: false  # Allow new users to register themselves via login

  # OIDC authentication (standards-based confidential RP: Authorization Code + PKCE S256).
  # Provider profiles/examples: oidc/ and docs guides for Keycloak, Authelia, Okta, authentik, Google, Discord.
  oidc:
    enabled: false
    # Exact issuer URL as published by provider discovery; must match the ID token iss claim.
    issuer_uri: ""  # e.g. https://dev-123456.okta.com/oauth2/default or https://auth.example.com/application/o/carbon-panel/
    client_id: ""  # Client ID registered with your OIDC provider
    client_secret: ""  # Client secret registered with your OIDC provider
    # Exact redirect URI registered with the provider. Carbon Panel callback: /api/v1/auth/oidc/callback
    # (session token is redeemed via one-time POST /api/v1/auth/oidc/exchange, never placed in a URL).
    redirect_url: ""  # e.g. https://panel.example.com/api/v1/auth/oidc/callback
    scopes: ["openid", "profile", "email"]
    # Role claim value may be a string, string array, or JSON-encoded string array.
    role_claim: "groups"  # Claim containing group/role values to evaluate (usually "groups")
    # Mapping keys are matched case-insensitively against claim values.
    role_mapping: {}  # e.g. {"carbon-admins": "admin", "carbon-users": "user"}
    reject_unmapped: false  # If true, deny login when no mapped roles are resolved
    skip_tls_verify: false  # Development only with explicit process escape hatch; prefer valid TLS
    # Optional hardening defaults (do not put real secrets here)
    allowed_signing_algs: ["RS256", "ES256"]  # HS256 requires explicit opt-in; verify JWKS-less/client-secret verification separately
    default_roles: []  # Roles for a brand-new SSO identity or defaults_only policy; never admin
    absent_claim_policy: "deny"  # deny (revoke OIDC-sourced roles) or defaults_only; no keep_previous
    # Raw claim values only apply with explicit opt-in and never grant privileged role names.
    allow_raw_claim_roles: false
    cookie_secure: false  # Set true behind a TLS-terminating proxy; forwarded headers are never trusted as proof of TLS

# Upload configuration
upload:
  session_ttl: 240  # Upload session time-to-live in minutes (default: 4 hours)
  default_chunk_size: 5242880  # 5MB default chunk size (client can override)
  max_chunk_size: 10485760  # 10MB max chunk size (server enforced)
  max_upload_size: 0  # Max total upload size in bytes (0 = unlimited)

# Outbound egress policy. Provider APIs use a fixed provider allowlist and
# webhook receivers are an operator-managed list; neither is affected here.
# Remote archive URLs are user-supplied, so private RFC1918 targets are refused
# by default. Set the flag only for a trusted LAN archive host you control.
# Loopback and cloud-metadata (link-local) targets stay blocked regardless.
security:
  allow_private_archive_egress: false

# Explicit opt-in HTTP(S) proxy for the ModOnlineManager provider clients:
# Modrinth/Hangar/CurseForge browse and plugin/mod downloads. Leave empty to
# keep the historical direct provider client, which still honours
# HTTP_PROXY/HTTPS_PROXY exactly as it did before this key existed. When set,
# those clients use only this endpoint and do not consult the environment proxy
# variables. The URL may contain proxy credentials and is never logged. Only
# this endpoint is exempt from the dial guard; every destination still passes
# the provider egress policy. The proxy resolves each destination again, so use
# a proxy and resolver that return stable addresses for the same hostname.
# Other provider-adjacent clients (Fabric optimization lookup, packwiz,
# loader metadata, datapack downloads) are not routed by this key yet; see
# ADR 0043.
# Environment: CARBONPANEL_PROVIDER_EGRESS_PROXY_URL
provider_egress_proxy_url: ""

# Module configuration
module:
  enabled: true
  port_range_min: 8100
  port_range_max: 8199

# Proxy configuration - ENABLE THIS FOR MINECRAFT ROUTING
proxy:
  enabled: true
  bind_host: "" # Empty = all interfaces. Local development uses 127.0.0.1.
  base_url: "mc.example.com" # Your domain for Minecraft servers
  listen_port: 25565 # Primary port to listen on (can also use 443)
  listen_ports: [25565] # Multiple ports to listen on (listen_port will be added if not present)
  port_range_min: 25565
  port_range_max: 25665
  # Handshake NextState=3 (Transfer) is treated as login. Velocity defaults
  # accepts-transfers to false; Carbon defaults to true so a transferred
  # player still reaches the hostname route. Set false to disconnect them.
  accepts_transfers: true
  # Minimum gap between handshakes from one IP on the Gate listen port.
  # Status and login share the budget. 0 disables. Play sessions stay up.
  login_ratelimit_ms: 3000
  # Only these source ranges may send inbound PROXY protocol v2 headers with a
  # real player IP. Empty trusts no one; configure your load balancer's CIDR.
  trusted_proxy_cidrs: []

# Example usage:
# With proxy enabled and base_url set to "mc.example.com":
# - Server named "survival" â†’ Connect via: survival.mc.example.com:25565
# - Server named "creative" â†’ Connect via: creative.mc.example.com:25565
# - Server named "modded" â†’ Connect via: modded.mc.example.com:25565
#
# All servers use the same port (25565) and are routed based on hostname!
# 
# DNS Setup Required:
# Add a wildcard DNS record: *.mc.example.com â†’ Your server's IP
# Or add individual A records for each server subdomain


# Minecraft server global configuration defaults
minecraft:
  # Direct moderation connections are scoped to a server ID and its current node.
  # Use the panel's server ID as the key. Set the named secret in the controller
  # environment. Unconfigured servers use their node-scoped exec fallback.
  # player_endpoints:
  #   your-server-id:
  #     node_id: default
  #     management_url: wss://minecraft-node.example.invalid:25585
  #     management_secret_env: EXAMPLE_SERVER_MANAGEMENT_SECRET
  #     rcon_host: minecraft-node.example.invalid  # optional direct RCON
  reset_global: false
  global_config: # Specifying any of these settings will override the global config default when it is first made, or existing if `reset_global` is `true`
    # JVM Configuration
    uid: 1000
    gid: 1000
    memory: "1G"
    initMemory: "1G"
    maxMemory: "1G"
    tz: "UTC"
    enableRollingLogs: false
    enableJmx: false
    jmxHost: ""
    useAikarFlags: false
    useMeowiceFlags: false
    useMeowiceGraalvmFlags: true
    jvmOpts: ""
    jvmXxOpts: ""
    jvmDdOpts: ""
    extraArgs: ""
    logTimestamp: false

    # Server Configuration
    type: "VANILLA"
    eula: "TRUE"
    version: "LATEST"
    motd: ""
    difficulty: "easy"
    icon: ""
    overrideIcon: false
    maxPlayers: 20
    maxWorldSize: 0
    allowNether: true
    announcePlayerAchievements: true
    enableCommandBlock: false
    forceGamemode: false
    generateStructures: true
    hardcore: false
    snooperEnabled: true
    maxBuildHeight: 256
    spawnAnimals: true
    spawnMonsters: true
    spawnNpcs: true
    spawnProtection: 0
    viewDistance: 0
    seed: ""
    mode: "survival"
    pvp: true
    levelType: "minecraft:default"
    generatorSettings: ""
    level: "world"
    onlineMode: true
    allowFlight: false
    serverName: ""
    serverPort: 0
    playerIdleTimeout: 0
    syncChunkWrites: false
    enableStatus: false
    entityBroadcastRangePercentage: 0
    functionPermissionLevel: 0
    networkCompressionThreshold: 0
    opPermissionLevel: 0
    preventProxyConnections: false
    useNativeTransport: false
    simulationDistance: 0
    execDirectly: false
    stopServerAnnounceDelay: 0
    proxy: ""
    console: true
    gui: true
    stopDuration: 60
    setupOnly: false
    useFlareFlags: false
    useSimdFlags: false

    # Custom Resource Pack
    resourcePack: ""
    resourcePackSha1: ""
    resourcePackEnforce: false

    # Whitelist
    enableWhitelist: false
    whitelist: ""
    whitelistFile: ""
    overrideWhitelist: false

    # RCON
    enableRcon: true
    rconPassword: ""  # MUST be changed for security
    rconPort: 25575
    broadcastRconToOps: false
    rconCmdsStartup: ""
    rconCmdsOnConnect: ""
    rconCmdsFirstConnect: ""
    rconCmdsOnDisconnect: ""
    rconCmdsLastDisconnect: ""

    # Forge Configuration
    forgeVersion: ""
    forgeInstaller: ""
    forgeInstallerUrl: ""

    # CurseForge Configuration
    cfApiKey: ""
    cfApiKeyFile: ""
    cfPageUrl: ""
    cfSlug: ""
    cfFileId: ""
    cfModpackZip: ""
    cfFilenameMatcher: ""
    cfExcludeIncludeFile: ""
    cfExcludeMods: ""
    cfForceIncludeMods: ""
    cfForceSynchronize: false
    cfSetLevelFrom: ""
    cfParallelDownloads: 4
    cfOverridesSkipExisting: false
    cfForceReinstallModloader: false

    # Modrinth Configuration
    modrinthModpack: ""
    modrinthModpackVersionType: "release"
    modrinthVersion: ""
    modrinthLoader: ""
    modrinthIgnoreMissingFiles: ""
    modrinthExcludeFiles: ""
    modrinthForceIncludeFiles: ""
    modrinthForceSynchronize: false
    modrinthDefaultExcludeIncludes: ""
    modrinthOverridesExclusions: ""
    modrinthProjects: ""
    modrinthDownloadDependencies: "none"
    modrinthProjectsDefaultVersionType: "release"
    versionFromModrinthProjects: false

    # Custom Server Configuration
    customServer: ""
    customJarExec: ""

    # Query Protocol Configuration
    enableQuery: false
    queryPort: 25565

    # Advanced Server Properties
    serverPropertiesEscapeUnicode: false
    acceptsTransfers: false
    broadcastConsoleToOps: true
    bugReportLink: ""
    enforceSecureProfile: true
    hideOnlinePlayers: false
    logIps: true
    maxChainedNeighborUpdates: 1000000
    pauseWhenEmptySeconds: 0
    rateLimit: 0
    regionFileCompression: "deflate"
    resourcePackId: ""
    resourcePackPrompt: ""
    statusHeartbeatInterval: 0
    customServerProperties: ""

    # Ops / Admins
    userApiProvider: "playerdb"
    ops: ""
    opsFile: ""
    existingOpsFile: "SYNC_FILE_MERGE_LIST"

    # Additional Whitelist Options
    existingWhitelistFile: "SYNC_FILE_MERGE_LIST"
    enforceWhitelist: false

# First-class world viewing (ADR 0015).
# Empty by default: every world reports ABSENT/onboarding rather than probing a
# guessed renderer port. The panel proxies renderer assets on its own origin;
# never publish a renderer port publicly or widen container privileges.
# world_view:
#   allowed_hosts: []  # node-local hosts permitted for REMOTE nodes only
#   endpoints:
#     # Local node: host must be 127.0.0.1 or ::1 (sidecar, loopback only).
#     - node_id: ""
#       server_id: ""
#       kind: "bluemap"          # bluemap | squaremap | dynmap | static
#       host: "127.0.0.1"
#       port: 8100
#       base_path: "/"
#       health_path: "/"
#       player_feed: false       # opt-in; only then is the players capability advertised
#     # Remote node: host must be in allowed_hosts and be local to that node.
#     - node_id: "node-2"
#       server_id: ""
#       kind: "bluemap"
#       host: "node-2.internal"
#       port: 8100
#       base_path: "/"

# Logging configuration
logging:
  enabled: true
  file_path: "./data/carbon-panel.log"
  max_size: 10
  max_backups: 5
  max_age: 30
  compress: true


---

# Source: docs/design-system/README.md

# Carbon design system

This is the design contract for Carbon Panel. It is grounded in the panel's
existing IBM Carbon-derived visual language, not Claude's branding. The goal is
to let people and coding agents inspect, use and evolve the same foundations
across the application. The [research](research.md) explains the reference
workflow and source evidence.


---

# Source: docs/design-system/README.md — Start here

## Start here

1. Read the foundations and the relevant interaction patterns below before
   designing a screen. Use existing components before adding new ones.
2. The canonical machine-readable values are in
   [tokens.css](../../web/carbon-panel/src/lib/design-system/tokens.css).
   The panel application and the standalone homepage load those values.
3. Open the standalone [design-system homepage](index.html), or serve the
   repository root with a static HTTP server and visit /docs/design-system/.
   It is independent of the application's runtime and authentication.
   Its example controls are illustrative, not the actual Svelte components.
4. For a new design, record the screen's purpose, primary task, users and
   permissions, content, states, responsive behavior and keyboard path. Review
   the resulting implementation, not just a screenshot.


---

# Source: docs/design-system/README.md — Principles

## Principles

- **Operational clarity:** show what exists, its current state, and what an
  action will do. Never invent values for failed or unavailable requests.
- **Control with consequences:** make the primary next step clear; explain
  destructive, long-running, billable and permission-sensitive operations.
- **Consistent foundations, appropriate density:** use the same roles and
  interaction rules across the panel. A compact table and a mobile form can
  use different layouts.
- **Accessible by default:** keyboard, contrast, text alternatives, reduced
  motion and understandable feedback are requirements, not a final polish.
- **Earn complexity:** reuse a primitive when its behavior fits; extend the
  system when a recurring need cannot be expressed without a local workaround.


---

# Source: docs/design-system/README.md — Color and theme

### Color and theme

Use semantic roles rather than literal hex values. Background is the page;
card is the first surface; popover is an elevated surface. Foreground and
muted-foreground are text roles; border is structural, input is a visible
control boundary, and ring is for focus. Primary and destructive are fills;
primary-text and destructive-text are their text-safe counterparts. Success
and warning also have text roles. Status tags have dedicated foreground and
background pairs. Do not convey meaning by color alone. Charts must use labels
or patterns as well as color and provide a text alternative.

Text fields and selects use a quiet field surface and a two-pixel gray edge.
Hover strengthens the edge. Keyboard focus adds an outer outline that remains
visible alongside an invalid field’s error edge. Read-only fields retain a
dashed outline and selectable text. Disabled fields use the secondary surface.

The system preference follows the operating system on first use and when its
appearance changes. Explicit Light and Dark choices persist in this browser
and take precedence over the OS. The panel's display preference owner applies
the effective palette to both the root dark class and `data-carbon-theme`.
Without JavaScript or a system color preference the underlying tokens use
dark. Themes can also be previewed on a container with `data-carbon-theme`.
The CSS fallback is written as `:where(:root)` to yield to those previews.
Test contrast in the actual adjacent surfaces, including hover, selection and
focus states.


---

# Source: docs/design-system/README.md — Status pie

### Status pie

Use the [status pie stylesheet](../../landing/roadmap/status-pie.css) for three
mutually exclusive statuses in one population. The circle shows shares and
the adjacent definition list shows the exact counts. Keep category order and
colour consistent. Set `--planned-share` to the first category's percentage and
`--active-end` to the cumulative percentage of the first two. Hide the circle
when the total is zero and keep the known zero counts visible. If a snapshot
is unavailable, show the failure and omit unknown values. Forced-colours mode
uses the text legend.


---

# Source: docs/design-system/README.md — Type, spacing and geometry

### Type, spacing and geometry

Inter is the interface face and JetBrains Mono is for code, addresses,
logs and stable-width technical values. Keep prose in sans and use tabular
figures for changing metrics. Use normal case for labels; do not put long
descriptions in all caps. Provide sensible system fallbacks.

Eyebrow kickers are the one place all-caps is correct: 12 px JetBrains Mono,
uppercase, 0.04em tracking (the `.mono-label` utilities, with `-strong` and
`-accent` variants). Use them to name sections, tiles and table groups, never
for sentences.

The shared spacing steps are 4, 8, 12, 16, 24, 32 and 48 CSS pixels
(expressed as rem). Group related items more tightly than unrelated sections.
Control heights are 32, 40, 48 and 64 pixels. Prefer the 40-pixel default; a
compact control must still satisfy the target-size and spacing rules. The
stored compact-density preference tightens the control-height and spacing
tokens (`data-carbon-density`); layouts must survive both densities. The
current system uses square corners, thin structural borders and restrained
elevation. Match nested spacing and avoid decoration that competes with status
or actions. These are current defaults and may be revised centrally.


---

# Source: docs/design-system/README.md — Icons, imagery and layers

### Icons, imagery and layers

Use existing product artwork and the icon set already used on the surface.
Icons inherit the text color and state; give icon-only controls an accessible
name. Use a consistent optical weight and align icons with their labels. Do not
use color or an icon as the sole explanation of an important state. User or
third-party imagery retains its own attribution and must have appropriate
alternative text. Layer popovers, menus, dialogs and toasts so they do not
obscure their trigger or required task, and test clipping and focus order.
The existing icon sets are not yet fully consolidated.


---

# Source: docs/design-system/README.md — Layout and responsive behavior

### Layout and responsive behavior

Maintain a clear page heading, short explanatory text where needed, then the
primary task. Use a consistent content width and section rhythm. At narrow
widths stack fields and actions, preserve readable line lengths, and let dense
tables scroll inside a named region or offer a tested alternative. Do not hide
critical data or actions solely because the screen is small. Test at 320 CSS
pixels, common desktop widths, 200% zoom and with long translated labels.


---

# Source: docs/design-system/README.md — Motion and feedback

### Motion and feedback

The detailed [motion and elevation reference](motion-and-elevation.md) defines
timing, easing, transition, animation, shadow and reduced-motion contracts.

Shared duration and easing tokens define the existing fast, restrained motion
language. Animate only properties that change; feedback should remain clear
without animation. Respect prefers-reduced-motion, including route transitions,
spinners and loading skeletons. A user should never have to wait for a
decorative animation before proceeding. The stored reduced-motion preference
(`data-carbon-motion`) mirrors the media-query kill-switch; test both paths.


---

# Source: docs/design-system/README.md — Accessibility contract

## Accessibility contract

- Use semantic HTML, a logical heading hierarchy and an accessible name for
  every control, including icon-only actions. Associate labels, hints and
  errors with their fields; indicate required fields in text as well as code.
- All functionality must be keyboard reachable and operable. Show a visible
  focus indicator with sufficient contrast against adjacent colors; never
  remove focus styling without an equivalent. Do not rely on hover alone.
- Aim for WCAG 2.2 AA: normal text contrast at least 4.5:1, large text and
  required non-text boundaries at least 3:1, subject to the standard's
  exceptions. Targets must satisfy the 24-by-24 CSS-pixel minimum or its
  spacing/other exceptions; aim for 44 by 44 on touch-heavy actions.
- Dialogs need a meaningful name, focus placement and containment, Escape
  behavior where appropriate, inert background and focus restoration. For
  tabs, use the selected state, associated panel and arrow-key behavior.
- Announce meaningful async changes using an appropriate status or alert live
  region; do not repeatedly announce polling updates. Give errors in text and
  offer a recovery path. Test with keyboard and a screen reader.
- Reduced motion, browser zoom, text enlargement, high-contrast/forced colors,
  translation, RTL and narrow screens are review dimensions; their inclusion
  here does not certify every existing surface.


---

# Source: docs/design-system/README.md — Component inventory

## Component inventory

| Need | Implementation | Contract |
| --- | --- | --- |
| Action | CarbonButton | One primary action per task; distinguish secondary and destructive actions. Kinds are primary, secondary, tertiary, ghost and danger. Tertiary and ghost stay quiet: accent text, transparent border, hover layer. A disabled/loading control must not execute. Labels stay on one line; every direct child (leading icon, spinner, label, trailing icon) is centred with the fixed logical `--carbon-button-icon-gap` (0.5rem, 8 px at the default root). Callers add no icon margins or local gaps. While loading (`aria-busy`), a direct leading icon is hidden so the spinner replaces it. |
| Page header | CarbonPageHeader | One title, optional tag, short description and right-aligned actions. The page shell owns the outer gutter; routes do not add their own page padding. |
| Surface | CarbonTile | Group related content; a whole tile is interactive only when its destination is clear and keyboard-operable. Metric tiles share one hierarchy: sans semibold uppercase label, one large value, footer strip above a divider. Dividers sit above footers, never under headers. |
| Status | CarbonTag | Include a readable state label; color is supplemental. |
| Runtime status | ServerRuntimeStatus | State-shaped aperture with a readable label and reason. Stable states are still; transitional states orbit slowly without implying progress, and one stroke contour marks a change. Both reduced-motion paths freeze the orbit and omit the contour. |
| Text input | CarbonTextInput / CarbonSelect | Label, hint, invalid state and error association; retain entered data on recoverable errors. |
| Table | CarbonDataTable | Semantic headers, responsive overflow, honest loading/empty/error states, raw-value sorting. |
| Dialog | CarbonModal / CarbonConfirm | Name, focus lifecycle, keyboard support and an explicit cancellation path. Confirm irreversible actions. |
| Navigation | CarbonShell / CarbonTabs / CarbonBreadcrumbs | Identify current location and keep navigation predictable; do not expose inaccessible actions as usable. Tab selection uses an accent bar that paints above the active tab background; tabs support arrow-key travel. |
| Feedback | CarbonInlineLoading / CarbonSpinner / CarbonErrorState / CarbonEmptyState | Explain what happened, whether data may be stale, and the next available step. |
| Pending changes | CarbonFloatingActionBar | Use one bar across a page of unsaved edits. Enable Save for eligible fields and use Save available when other drafts remain. Use Schedule changes or Add to scheduled batch for eligible deferred writes. The bar announces lifecycle refusals and skips the shake under reduced motion. |

These are separate Svelte implementations, not a shared component package.
Their props and behavior are not interchangeable. The tokenized button, tile,
input and tag are initial adoption points. Many older views and primitives still
contain literal colors; changing a token will not yet update those literals.
Known remaining literals include the ServerLifecycleActions landing fragment's
deepsleep purple (`#8a3ffc`, hover `#6929c4`), its start-server green
(`#198038`, hover `#0e6027`) and its warning hover (`#d2a106`) — none of
which have a both-theme token equivalent — plus the terminal palettes in the
console and module-log views. Audit and migrate each surface before claiming
complete propagation or theme/accessibility conformance.


---

# Source: docs/design-system/README.md — Interaction patterns

## Interaction patterns

- **Navigation:** group by user goals, highlight the current destination and
  preserve a route back. Permission-aware navigation supplements server-side
  authorization; it never replaces it.
- **Forms:** state units and constraints before submission. Validate near the
  field, preserve edits, move or announce focus to an error summary for large
  forms, and provide an explicit save/cancel path. Do not expose secrets after
  their one-time reveal.
- **Tables and lists:** separate initial loading, no results, a truly empty
  collection, partial results and a failed request. Explain truncation,
  pagination and stale data. Keep per-row actions labelled.
- **Selection and context menus:** reserve the accent-border space so selecting
  a row never shifts the layout. Selection survives hover with a distinct shade,
  right-clicking a row selects it before the menu opens, and menu actions apply
  to the visible selection. A row click moves keyboard focus to the list so
  arrow keys work immediately; keep the focused row in view and let Escape
  dismiss the menu.
- **Search and filtering:** label the field, describe active filters and allow
  each filter to be removed. Distinguish no matches from a failed request and
  avoid changing focus unexpectedly as results update.
- **Menus, tooltips and disclosure:** use a menu for actions, a tooltip for a
  brief supplementary explanation and a disclosure for optional content. Make
  each usable with a keyboard and do not hide required instructions in hover.
- **Console and logs:** use monospace for output, preserve meaningful line
  breaks, expose connection and reconnect states, and avoid moving the user's
  scroll position while they inspect older output. Never leak secrets in logs.
- **File transfers:** state the selected file, progress when measurable,
  failure and retry options. Respect size limits and retain user data when an
  upload, download or connection is interrupted.
- **Async operations:** distinguish submitted, pending, running, complete,
  failed and unknown. Show progress only when measured. Indicate whether an
  action can be retried safely and preserve the operation's real server state.
- **Destructive or expensive actions:** name the affected resource and
  consequences, require proportionate confirmation and make cancellation easy.
  Do not imply completion until the backend confirms it.
- **Blocked actions:** refuse a gated action in one motion — shake the floating
  action bar, announce the reason politely, and toast the sections that must be
  saved or undone. Shake is reserved for that refusal; it never decorates
  validation errors, and under reduced motion it is inert while the toast and
  announcement carry the reason.
- **Server health and metrics:** label units, timestamps and source. A missing
  metric is unavailable, not zero; distinguish disconnected, stale and
  stopped. Use shape/text in addition to color for state.
- **Files, worlds and backups:** explain overwrite, restore and deletion
  consequences; preserve user data and surface errors without hiding partial
  results. Follow the product's actual data-safety rules.
- **Content:** use direct sentence-case labels and verbs; avoid unexplained
  acronyms. Dates, numbers and units must be localizable. Keep error detail
  useful without revealing credentials or private infrastructure.


---

# Source: docs/design-system/README.md — Change and propagation workflow

## Change and propagation workflow

1. Propose a change here and in the source tokens or component contract. Review
   both light and dark implications, all states, responsive behavior and
   compatibility. Avoid changing meanings behind an existing token silently.
2. Update the Panel source and standalone homepage, run its frontend checks and tests,
   and review the result. Record a breaking change and migration instructions
   when a role or component contract changes.
3. Verify affected screens in the application, including keyboard, error,
   loading, reduced-motion, theme and narrow-screen states. Tokens alone do
   not propagate through hard-coded colors or prove behavioral equivalence.
4. Review changes against the repository's build and deployment boundaries.


---

# Source: docs/design-system/README.md — Claude Design handoff

## Claude Design handoff

The guide, source tokens and real components provide a portable starting point
for a design system imported into a design tool. Anthropic documents a
React-oriented code sync; Svelte support and a live round trip have not been
verified for this repository. If importing, inspect the resulting colors,
components and states, validate edits against this source, and bring approved
changes back through the workflow above. Do not treat an imported or generated
design as proof that the running applications have changed.


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->

# ADR 0008 — Carbon Panel brand identity

- Status: accepted
- Date: 2026-10-28


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md — Context

## Context

The landing page, application, documentation and repository artwork currently
use different marks. A consistent identity needs to work as a small application
icon as well as a complete product wordmark, and must be portable across
deployment environments.


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md — Decision

## Decision

- The approved Carbon Panel symbol is the single, solid lower-cut block in
  `assets/branding/`. The opening can suggest a doorway into a Minecraft
  world.
- The approved wordmark is the technical-capitals design. The asset directory
  contains horizontal, stacked, symbol-only and wordmark-only versions in dark
  and light artwork, plus size-specific exports and the editable VectorCraft
  source.
- Treat the outlined SVGs in `assets/branding/` as the portable artwork
  masters when integrating the brand. Their geometry must not depend on the
  presence of a workstation font or a network font service.
- The user interface can continue using IBM Plex for ordinary text; accepting
  the logo does not require a site-wide font change.


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md — Consequences

## Consequences

- Future product-owned logo replacements should use the approved artwork and
  preserve its proportions, opening and recognisability at the target size.
  Minecraft server favicons and third-party logos remain their own assets.
- VectorCraft's editable source uses Bahnschrift SemiBold for the wordmark and
  Inter for sheet labels. These fonts are not bundled; the exported, outlined
  SVGs retain the approved appearance without them.
- Adding the artwork does not by itself update the deployed landing page,
  console, documentation or external social profiles. Adoption and
  verification are planned separately.


---

# Source: docs/adr/0009-shared-design-system.md

# ADR 0009: Shared design-system foundations

Status: Proposed


---

# Source: docs/adr/0009-shared-design-system.md — Context

## Context

Carbon Panel's Svelte interface needs one maintained source for its color and
interaction foundations. The design-system guide, canonical tokens, component
source and standalone homepage serve different purposes and must not make the
application build depend on a separate checkout or service.


---

# Source: docs/adr/0009-shared-design-system.md — Decision

## Decision

The Panel repository owns the design-system guide and canonical CSS tokens in
its frontend source. The design-system homepage is a standalone repository
asset, separate from the application and its authentication or runtime builds.
Components remain product-owned Svelte implementations until a separately
reviewed shared-component distribution is justified. The guide documents their
contracts and adoption gaps; a changed token affects only consumers that use it.
Existing direct color literals are migration debt, not evidence of propagation.


---

# Source: docs/adr/0009-shared-design-system.md — Consequences

## Consequences

- A reviewed token change must be verified in the affected application surfaces
  and standalone homepage examples.
- No package registry, sibling checkout, network access, or moving branch is a
  dependency of a production build.
- Token and guide updates do not by themselves prove accessibility, visual or
  behavioral parity. Review actual affected screens and states.


---

# Source: docs/research/staged-update-application.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->

# Staging and applying Minecraft server changes

Date: 2026-10-28. Branch read: `feat/lifecycle-reliability` (includes `origin/main`). Primary sources are this tree's Go, proto, and Svelte. `docs/research/minecraft-sleep-deep-sleep.md` (2026-09-17) and `docs/runbook-sleep-baseline.md` are cited where they still match the code, and called out where this branch has moved on.


---

# Source: docs/research/staged-update-application.md — Question

## Question

How can an admin stage updates to a Minecraft server's config, mods, datapacks, and other mutable server state without accidentally restarting, and later apply them on a schedule or after the server has been idle for X minutes, including while the server is in deep sleep or freeze mode?


---

# Source: docs/research/staged-update-application.md — 1. Staged ServerConfig records

### 1. Staged ServerConfig records

`StagedConfigChange` is a SQLite row (`internal/db/migrations.go` auto-migrates `&StagedConfigChange{}`). The model is `internal/db/models.go` `StagedConfigChange`:

- `Payload` is a JSON object of `ServerConfig` JSON names to new values. The struct comment says it is the diff against the live config at stage time, one-shot.
- `PreviousPayload` is filled at apply time with the previous values of those keys (`Store.ApplyStagedConfigChange` in `internal/db/staged_config.go`). `RolledBackAt` records a later rollback. This is the SCH-1 snapshot described in `docs/issues/016-SCH-1-staged-config-rollback.md`.
- `ApplyMode` is only `on_restart` (`StagedApplyOnRestart`) or `scheduled` (`StagedApplyScheduled`).
- `CronExpr` is required for `scheduled`. `ValidateCronExpr` accepts a 5-field cron expression (`internal/db/staged_config.go`).
- `Status` constants are `staged`, `applied`, `discarded`, and `rolled_back`. Apply and rollback also write the literals `"applying"` and `"rolling_back"` as in-transaction claims. Those two strings are not `StagedStatus` constants. The claim and the config merge share one GORM transaction, so a failed apply returns the row to `staged` (`TestStagedConfigChange` corrupt-payload case in `internal/db/staged_config_test.go`).

`Store.StageConfigChange` inserts the diff and returns. Its comment says it works regardless of operational state and applies nothing. It rejects an empty diff, an unknown mode, a bad cron expression, a missing server, unknown keys, and the identity keys `id` and `serverId` (`validateStagedConfigFields`). Any other key present on a JSON rendering of `ServerConfig` is allowed. That includes MOTD, difficulty, JVM flags (`jvmOpts`, `jvmXxOpts`, `jvmDdOpts`), memory env fields, `serverPort`, CurseForge and Modrinth fields, `pauseWhenEmptySeconds`, whitelist, and RCON. It does not include `Server` columns (Docker image, host port, mod loader, memory allocation, Docker overrides).

The only production caller of `StageConfigChange` is `StagedConfigHandler.handleStage` (`internal/rpc/handlers/staged_config.go`). Routes, mounted in `internal/rpc/server.go` at `/api/v1/staged-config/`:

| Method | Path | Store call |
| --- | --- | --- |
| GET | `/{serverID}/staged` | `ListStagedConfigChanges` |
| POST | `/{serverID}/staged` | `StageConfigChange` (default mode `on_restart`) |
| POST | `/{serverID}/staged/{id}/apply` | `ApplyStagedConfigChange` |
| POST | `/{serverID}/staged/{id}/rollback` | `RollbackStagedConfigChange` |
| DELETE | `/{serverID}/staged/{id}` | `DiscardStagedConfigChange` (only from `staged`) |

There is no staged-config message in `proto/`. A search of `proto/**/*.proto` for `staged` returns no matches. Auth on the HTTP handler, when any auth is enabled, checks `rbac.ResourceServerConfig`: read for GET, create for every other method. The model comment lists RBAC-gated approvals and audit linkage as remaining work. The handler does not write an activity-log event.

`ApplyStagedConfigChange` merges the payload onto the live `ServerConfig` and sets `applied`. The comment says container recreation stays the caller's job. Rollback restores `PreviousPayload` onto the live row and sets `rolled_back`. Rollback's HTTP handler does not call Docker. The model comment says per-field conflict detection (live config moved since staging) is remaining work: apply overwrites the keys in the payload with no comparison against the values observed at stage time. `PreviousPayload` is the live values at apply time, not a copy taken at stage time.

`ListStagedConfigChanges` orders `created_at DESC`. `applyStagedByMode` (`internal/scheduler/staged_config.go`) walks that list and applies each matching mode in turn, stopping on the first error. When two `on_restart` rows touch the same key, the older row is merged last.

`StagedConfigView` (`web/carbon-panel/src/lib/components/staged-config-view.svelte`) posts those HTTP routes. Its own comment says it is not wired by default. A search of `web/**/*.{svelte,ts}` for `StagedConfigView` and `staged-config-view` hits only that file. The settings editor (`server-configuration.svelte` `handleSave`) calls `ConfigService.UpdateServerConfig` instead.


---

# Source: docs/research/staged-update-application.md — What triggers an apply

### What triggers an apply

`on_restart` rows are applied by `ApplyOnRestartStagedConfigRecords`, which calls `applyStagedByMode` for that mode only. Call sites:

- `ServerService.StartServer` and `RestartServer` (`internal/rpc/services/server.go`). If any row was applied, or `HasPendingRestartStagedConfigRecreate` is true, and a container id exists, they call `RecreateContainer`. `HasPendingRestartStagedConfigRecreate` is true when an `on_restart` row is `applied` with `AppliedAt` after `Server.LastStarted` (or `LastStarted` is nil). It ignores `scheduled` rows.
- Scheduler `executeStartTask`, `executeRestartTask`, and `StartServerForBoot` call `recreateForPendingStagedConfig` (`internal/scheduler/scheduler.go`). That helper applies `on_restart` rows, and if any were applied or a pending recreate remains, recreates. `startReplacement` and `markStarted` are true for those three callers, so a stopped replacement is started and `LastStarted` advances.
- `DeepSleepManager.WakeServer` calls the installed `WakePreparer` before `StartContainer`. `cmd/carbon-panel/main.go` sets that to `Scheduler.PrepareDeepSleepWake`, which calls `recreateForPendingStagedConfig` with both flags false: replace the stopped container, do not start it, do not advance `LastStarted`. `WakeServer` then starts it and sets `LastStarted`.

`ServerService.RecreateServer` recreates from the current `ServerConfig` and does not call `ApplyOnRestartStagedConfigRecords`. A recreate therefore leaves `on_restart` rows staged. The next start or restart applies them and can recreate again.

`scheduled` rows are applied by `Scheduler.applyDueStagedConfigs`, invoked at the start of every `checkAndRunDueTasks` tick (`internal/scheduler/scheduler.go`). `ListDueScheduledStagedChanges` selects `staged` + `scheduled` rows whose first cron fire after `CreatedAt` is not after now. The tick calls `ApplyStagedConfigChange` and releases a process-local transition. It does not recreate, start, or restart. The struct comment says a scheduled change applies once, then stays `applied`. Recurring schedules are listed as remaining work.

`ConfigService.UpdateServerConfig` (`internal/rpc/services/config.go`) is a different path. It writes the live `ServerConfig` immediately. If `Server.ContainerID` is non-empty it calls `recreateContainer` in the same RPC. `CreateContainer` (`internal/docker/client.go`) builds the process environment with `buildEnvFromConfig`, which emits every `ServerConfig` field that has an `env` tag, and always sets `DUMP_SERVER_PROPERTIES=true`. A plain `RestartContainer` stops and starts the same container id. It does not read `ServerConfig`.

The settings UI disables edits and save while `server.status === RUNNING` and shows "Server must be stopped to modify configuration. Changes will take effect after restart." (`server-configuration.svelte`). The RPC itself has no running-status guard: any caller that hits `UpdateServerConfig` while a container id exists recreates. Paused and deep-sleep statuses are not `RUNNING`, so the form allows save. `statusAfterContainerRecreation` (`internal/rpc/services/server.go`) keeps `deepsleep` when the replacement was not running, and maps every other non-running previous status, including `paused`, to `stopped`.

Auto-rollback of the rows just applied runs when recreate or the following start fails, in `StartServer`, `RestartServer`, and `recreateForPendingStagedConfig`. A successful recreate is not rolled back by those paths. A later HTTP rollback restores the database row only.

`ClearEphemeralConfigFields` (`internal/db/store.go`) clears only `CFForceReinstallModloader`, and the start/restart/recreate-for-staged paths call it after a successful start. The `ServerConfig` tag marks that field `ephemeral:"true"`.


---

# Source: docs/research/staged-update-application.md — 2. Restart, recreate, start, stop, freeze, deep sleep, wake

### 2. Restart, recreate, start, stop, freeze, deep sleep, wake

ADR 0006 (`docs/adr/0006-idle-modes-are-data.md`, accepted 2026-10-25) says freeze and deep sleep share `idleTracker`, `idleMode`, and `idleRunner` (`internal/docker/idle.go`). The modes differ in which column opts in, the timeout, and the container action: pause/unpause versus stop/start. It explicitly did not merge those container operations.

| Word in this code | What the function does |
| --- | --- |
| Start | `StartServer`: unpause in place when status is `paused` and no `on_restart` recreate is needed; otherwise start the existing container, or recreate first when staged `on_restart` work is pending. Panel boot skips servers already in `deepsleep` (`main.go`) and uses `StartServerForBoot`, which unpauses a Docker-paused container or starts a stopped one, after the staged recreate check. |
| Stop | `StopServer`: if status is `paused`, unpause, persist `stopping`, then `StopContainerWithin`. End status is `stopped`, not `deepsleep`. |
| Restart | `RestartServer`: if status is `paused`, unpause before the staged-recreate branch. With pending `on_restart` work, `RecreateContainer`. Otherwise `RestartContainer`, which is stop then start of the same id (`Client.RestartContainer`). |
| Recreate | `RecreateContainer` (`internal/docker/client.go`): preflight ports and image, stop a running, unhealthy, or paused container, rename the old container aside, `CreateContainer` from the current `Server` and `ServerConfig`, start the replacement only when the old one was running or unhealthy. A paused container is treated as not-running, so the replacement stays stopped. `RecreateServer` always starts a stopped replacement afterward. |
| Freeze | `HibernationManager.HibernateServer`: `PauseContainer` (Docker cgroup freeze), require Docker status `paused`, persist `StatusPaused`. `WakeServer` unpauses and persists `running`. It does not call `PrepareDeepSleepWake`. Sweep interval in `main.go` is 30s. Eligible when `Server.AutoHibernate` is set. Timeout is `IdleTimeoutMinutes`, default 10 (`HibernationManager.idleMode`). |
| Deep sleep | `DeepSleepManager.SleepServer`: persist `StatusDeepSleep` and refresh the proxy route before the stop, set Docker restart policy to `no`, RCON `save-all` then RCON `stop`, wait, then `StopContainer` if still running. `WakeServer` runs `WakePreparer`, restores `DefaultRestartPolicy` (`on-failure`, maximum 5, `internal/docker/restart_policy_test.go`), starts, waits until Docker reports running, persists `running` and `LastStarted`. Sweep interval in `main.go` is 60s. Eligible when `AutoDeepSleep` is set. Timeout is `DeepSleepTimeoutMinutes`, default 30. |

`docs/runbook-sleep-baseline.md` says status becomes `deepsleep` only after the container exits. `SleepServer` writes `StatusDeepSleep` before the stop so the reconciler will not treat the exit as an unexpected stop (comment in that function). The same runbook says auto-hibernate and auto-deep-sleep have no UI toggle. `web/carbon-panel/src/lib/components/server-settings.svelte` has checkboxes and timeout fields for both, and `UpdateServer` persists them without setting `needsRecreation`.

`docs/research/minecraft-sleep-deep-sleep.md` describes an earlier tree: wake on any handshake, `RecordActivity` with no callers, and `NewHibernationManager` unwired. On this branch `main.go` constructs both managers, points their player-count providers at the metrics collector, and registers proxy wake and activity handlers. `internal/proxy/minecraft.go` wakes and records activity only for login intent (`isLoginIntent`: handshake next-state 2 or 3). Status pings (next-state 1) get a cached MOTD and do not wake. `TCPProxy.SetRouteHibernated` and `UDPProxy.SetRouteHibernated` are no-ops (`internal/proxy/tcp.go`, `udp.go`).

Native tick pause is a third mechanism. `ServerConfig.PauseWhenEmptySeconds` is env `PAUSE_WHEN_EMPTY_SECONDS`, default 60 (`internal/db/models.go`). The runbook says new servers receive that value and that it is the JVM pausing itself, not a cgroup freeze. The September research note's `ENABLE_AUTOPAUSE` / `AUTOSTOP` passthrough is gone from Go sources: a search of `*.go` for `ENABLE_AUTOPAUSE` and `AUTOSTOP` returns no matches. The runbook says that family was removed.

ADR 0005 (`docs/adr/0005-lifecycle-transitions.md`) is the in-process lease `docker.TryBeginServerTransition`. It is not the database operation journal. Freeze, deep sleep, start/stop/restart RPCs, config update, and `applyDueStagedConfigs` take that lease. Claims are process-local.


---

# Source: docs/research/staged-update-application.md — 3. Mods, datapacks, files, properties, JVM flags, image, port, env, modules

### 3. Mods, datapacks, files, properties, JVM flags, image, port, env, modules

`StageConfigChange` is not called from mod, datapack, file, module, or `UpdateServer` code. A search of `*.go` for `StageConfigChange` hits the store, the HTTP handler, and tests.

| Mutation | What the code does | Restart? |
| --- | --- | --- |
| `ServerConfig` via `UpdateServerConfig` | Saves the row. Recreates when a container id exists. Env is applied only by `CreateContainer` / `buildEnvFromConfig`. | Recreate, and the replacement is started when the old container was running or unhealthy. |
| `ServerConfig` via stage + `on_restart` | DB diff until start, restart, boot, scheduler start/restart, or deep-sleep wake preparation, which then recreate. | One recreate on that path when a container id exists. |
| `ServerConfig` via stage + `scheduled`, or HTTP "apply now" | DB merge on the cron tick or on POST `.../apply`. | No Docker call. |
| JVM flags | `jvmOpts` / `jvmXxOpts` / `jvmDdOpts` are `ServerConfig` fields. `applyConfigUpdates` rejects values that fail `docker.ValidateJVMOptions`. They become container env at create time. | Same as other `ServerConfig` env: recreate, not an in-place restart. |
| Properties file | `server-configuration.svelte` labels the screen "Minecraft server environment variables". The image is told `DUMP_SERVER_PROPERTIES=true` at create. `FileService.UpdateFile` writes bytes through the node storage accessor and returns. No status check, no RCON, no recreate. | The file RPC does not restart. Whether the running JVM reloads `server.properties` is not decided in this code. |
| Docker image, host port, memory, mod loader, MC version, extra ports, Docker overrides (including `environment` on `DockerOverrides` in `proto/carbonpanel/v1/common.proto`) | `UpdateServer` sets `needsRecreation` and calls `RecreateContainer` in the same RPC. Proxy-enabled servers cannot change port. | Recreate now. Not stageable: these are `Server` fields, not `StagedConfigChange` keys. Idle flags and timeouts on `UpdateServer` do not set `needsRecreation`. |
| Mods and plugins | `ModService.ImportUploadedMod`, `UpdateMod`, and `DeleteMod` (`internal/rpc/services/mod.go`) move or delete files under `minecraft.GetModsPath`. `GetModLoaderInfo` (`internal/minecraft/modloader.go`): vanilla has an empty mods directory and the import rejects that; Forge, NeoForge, Fabric, and Quilt use `mods/` and `.jar`; Bukkit, Spigot, Paper, Purpur, Pufferfish, and Folia use `plugins/` and `.jar`. `InspectModSide` reads Fabric/Quilt `environment` and rejects `client`. Its comment says Forge and NeoForge have no reliable equivalent, so those return `SideUnknown` and are installed anyway. | No restart and no RCON in these RPCs. |
| Datapacks | `DatapackService.InstallDatapack`, `UploadDatapack`, and `DeleteDatapack` write or remove a zip under `GetDatapacksPath`, which is `{data}/{level}/datapacks` (default level `world`). The comment says datapacks are world data, not mods. | No restart and no reload command in `datapack.go`. |
| Modpack file sync | `executeModpackUpdateTask` rsyncs (or copies) the git tree into `server.DataPath` before it decides whether to restart. `StageConfigUpdates` writes `.carbon-panel_modpack_staged/staged_manifest.json` and then still syncs. A search for `staged_manifest` hits that writer, the snapshot exclude list, and `modpack_update_test.go` (which expects the synced file on disk and the manifest). Restart is `RestartImmediately`, or a maintenance cron if `isWithinMaintenanceWindow` (the previous fire of that cron within 30 minutes). Graceful restart sends `say` warnings and `save-all` at the 5-second mark, then `executeRestartTask`. | Optional restart after the files are already copied. |
| Modules | `ModuleService.CreateModule` starts a module container in the background. `UpdateModule` recreates the module container when env, volumes, memory, ports, command, uid, or gid change. | The module container, not the Minecraft server, and not via `StagedConfigChange`. |


---

# Source: docs/research/staged-update-application.md — 4. Scheduler tasks

### 4. Scheduler tasks

`TaskType` (`internal/db/models.go`) is `command`, `backup`, `restart`, `start`, `stop`, `script`, `webhook`, `modpack_update`, and `chunky_pregen`. `Scheduler.runTaskType` switches on those and returns an error for anything else. There is no "apply staged changes" task type.

`ScheduleType` is `cron`, `interval`, `once`, and `event`. That is separate from a staged row's cron. A staged `scheduled` row is not a `ScheduledTask`.

`executeTaskAtDepth` skips the executor when `RequireOnline` is set and `Server.Status != running`, and records `skipped` / `server offline`. `TaskService` create forces `RequireOnline` for `TASK_TYPE_COMMAND` only (`internal/rpc/services/task.go`). Other types keep the request's bool, which is false when unset. Paused and deep-sleep statuses are not `running`, so a require-online task is skipped for both. A restart or start task with `RequireOnline` false still runs `executeRestartTask` / `executeStartTask`. Those functions do not branch on `deepsleep` or `paused` (the only `StatusPaused` check in `internal/scheduler/scheduler.go` is inside `StartServerForBoot`). A restart task with pending `on_restart` config recreates. Without it, the task stop-then-starts the same container. `executeStopTask` persists `stopped`, including over a server that was `deepsleep`.

`applyDueStagedConfigs` does not read server status. It takes `TryBeginServerTransition` per row and skips the row until the next tick if the lease is held. It does not start or unpause the container.

A restart task is the closest existing "apply then restart": `executeRestartTask` calls `recreateForPendingStagedConfig`, which applies every pending `on_restart` row and recreates once. `scheduled` rows are not part of that call. If none are pending, the task does not recreate, so a `ServerConfig` that was merged earlier by the cron tick stays out of the container environment.

While the server is deep sleeping, the cron tick can still merge `scheduled` rows into the database. The container stays stopped. The next cold wake recreates only when an `on_restart` row is pending (`PrepareDeepSleepWake`). A `scheduled` row that is already `applied` does not make that helper recreate. Freeze wake never calls `PrepareDeepSleepWake`; `HibernationManager.WakeServer` only unpauses.


---

# Source: docs/research/staged-update-application.md — 5. How the panel decides a server is idle

### 5. How the panel decides a server is idle

There is no `last_join`, `idle_since`, or similar column. A search of `*.go` and `*.proto` for `last_join`, `LastJoin`, `idle_since`, `IdleSince`, and `last_player` hits only `idleTracker.markIdleSince`, whose comment says tests use it to backdate the clock.

`Server.PlayersOnline` is `gorm:"-"`. The idle sweep does not read a stored count. `idleTracker.OnlinePlayers` uses the provider installed in `main.go`: `metrics.Collector.GetMetrics`, or 0 when metrics are missing. The collector's RCON loop (`collectRCONData`) skips containers whose Docker status is not `running`. When a recent SLP sample exists it keeps that player count; otherwise it sends RCON `list`. SLP ping (`collectSLPData`) also writes `PlayersOnline`. `collectLifecycleEvents` emits `PLAYER_JOIN` / `PLAYER_LEAVE` from the metrics roster and clears that baseline when Docker status is not running, unhealthy, or starting. Nothing in the idle managers subscribes to those events. `RecordActivity` callers are the proxy activity handler and the ends of hibernate, freeze-wake, deep-sleep, and deep-wake.

`idleTracker.sweep` forgets the clock unless status is `running`, a container id is set, and the mode's `Eligible` is true. A positive player count also forgets the clock. The first zero-player observation only starts the clock (`idleFor` returns false). A later observation sleeps when the duration reaches the mode timeout. `RecordActivity` deletes the clock. Proxy login intent therefore resets both managers; a status ping does not (`minecraft.go`).

`ServerConfig.PlayerIdleTimeout` is env `PLAYER_IDLE_TIMEOUT` (Minecraft's own kick-idle-players setting, default 0). It is not read by `idleTracker`.

So "idle for X minutes" exists only as this in-memory clock, and only for a running server that opted into freeze or deep sleep. It is not consulted by the scheduler. It does not advance while the server is paused or deeply asleep, because those statuses fail the `StatusRunning` check and the clock is deleted. A missing metrics snapshot counts as zero players, which starts the clock.


---

# Source: docs/research/staged-update-application.md — 6. Lifecycle journal and the operation lock

### 6. Lifecycle journal and the operation lock

`operation.RunJournaled` (`internal/operation/journal.go`) persists a `ServerOperation` before the mutation. `BeginServerOperation` (`internal/db/server_operation.go`) stores `request_id` plus kind as `RequestKey` (`StorageKey`). A completed key does not run the mutation again. A failed key requires a new id. An empty request id is unique per call. `ActiveServer` is a unique index, so one server has one active journal row. The function comment says that lock is the coordinator: two lifecycle mutations of one world must not interleave, and a failure to store the intent means the mutation must not run.

`ServerService.runJournaledMutation` wraps that. Kinds used from `server.go` include `create`, `start`, `start_unpause`, `stop`, `restart`, `restart_create`, `restart_start`, `delete`, and `migrate`. Backup restore uses kind `restore`. Snapshot rollback uses `snapshot-rollback`.

The staged recreate inside `StartServer` calls `RecreateContainer` and, when the replacement was not running, `StartContainer` without `runJournaledMutation`. The following plain start is journaled only when `stagedContainerStarted` is false. `RestartServer` journals `restart_start` for a staged replacement that was not already running, and journals `restart` for the non-staged `RestartContainer` path. `recreateForPendingStagedConfig`, `applyDueStagedConfigs`, `UpdateServerConfig`'s recreate, and `RecreateServer` do not call `RunJournaled`. They do take the ADR 0005 process-local transition when they run under `beginServerLifecycleTransition` or their own `TryBeginServerTransition` (the scheduled-apply tick and the scheduler start/restart/boot helpers). `ApplyStagedConfigChange` itself is a database transaction with no journal row and no `request_id`.

`knowledge/operations/lifecycle-journal.md` states the same rules: persist intent before Docker, do not release the lock when the container cannot be read, and do not let `-operations resolve` stop or remove containers. It does not mention staged config.


---

# Source: docs/research/staged-update-application.md — 8. Minecraft-specific behavior the code and the sleep docs already state

### 8. Minecraft-specific behavior the code and the sleep docs already state

- Mods and plugins are files dropped into a loader-specific directory while the panel does not restart the JVM or send a reload (`ModService`). Datapacks are files dropped into the world directory with the same absence of reload (`DatapackService`). Doing that while the world is running is whatever the write does; this repo does not add a flush or a restart around it.
- Loader split that the code states: Forge, NeoForge, Fabric, and Quilt jars under `mods/`; Paper, Spigot, Bukkit, and the Paper forks under `plugins/`; vanilla has no mods directory. Fabric and Quilt client-only jars are rejected. Forge and NeoForge side metadata is treated as unknown (`InspectModSide`).
- World save before a panel stop is not one shared helper. `applyStopLadder` (`internal/docker/stop.go`) runs `rcon-cli stop` (or the injected game-stop hook), then Docker stop, waiting `StopDuration` seconds (default 60, cap 180) before SIGKILL. It does not send `save-all`. Deep sleep does send RCON `save-all` and then RCON `stop` before the Docker backstop (`SleepServer`). The modpack graceful restart sends `save-all` once, at five seconds remaining. Snapshot quiesce (`internal/snapshot/quiesce.go`) sends `save-off`, `save-all flush`, and later `save-on`. Migrate sends `save-all flush` (`migrate_transfer.go`).
- Freeze is a paused container: RAM stays resident. The September research note and `docs/runbook-sleep-baseline.md` say a freeze makes one tick span the pause, and that Paper/Purpur need `max-tick-time=-1` and `JVM_DD_OPTS=disable.watchdog:true` or the watchdog can kill the server on resume. Those flags are operator `ServerConfig` values, not something `HibernateServer` sets. The runbook also says not to freeze while players are online. The sweep enforces that by player count. `HibernateServer` itself does not send `save-all` before `PauseContainer`.
- Deep sleep is a stopped container. The runbook calls that zero RAM and CPU. `SleepServer` refuses a status other than `running`. The sweep will not select a server with a positive player count. Players already online therefore block the automatic transition. A direct TCP or UDP route does not carry hibernation or the activity callback, so a join that never hits `MinecraftProxy` resets the idle clock only when a later RCON or SLP sample reports players.
- `PAUSE_WHEN_EMPTY_SECONDS` is inside the JVM and is independent of both panel idle modes. The runbook says it pauses ticking about 60 seconds after the last player leaves, keeps RAM, and does not involve the watchdog.


---

# Source: docs/research/staged-update-application.md — What is explicitly absent

## What is explicitly absent

Searches below were run on this branch. "No matches" means the search returned none.

- No staged record for mods, datapacks, plugins, loose files, modpack file trees, Docker image, host port, `Server.Memory`, mod loader, MC version, Docker overrides, or modules. `StageConfigChange` callers are the HTTP handler and tests. `ModService`, `DatapackService`, `FileService`, `ModuleService`, and `UpdateServer` do not call it.
- No proto RPC for staging. `proto/**/*.proto` has no `staged`.
- `StagedConfigView` is not imported by another Svelte file. The settings screen saves through `UpdateServerConfig`.
- No apply mode other than `on_restart` and `scheduled`. `StageConfigChange` rejects any other mode string (test `"sometimes"`).
- No task type that means "apply staged changes then restart". `runTaskType` has no such case. A restart task only recreates when `on_restart` rows are pending.
- No idle-duration predicate on `ScheduledTask` or on `StagedConfigChange`. No persisted last-join or idle-since column (`Server` struct in `internal/db/models.go`; the `last_join` / `idle_since` search above).
- `scheduled` apply does not recreate. `applyDueStagedConfigs` has no `RecreateContainer` call. `HasPendingRestartStagedConfigRecreate` requires `ApplyMode == on_restart`.
- HTTP apply and HTTP rollback do not recreate. `handleApply` and `handleRollback` call the store only.
- Freeze wake does not apply staged config. `HibernationManager.WakeServer` has no `WakePreparer`.
- `RecreateServer` does not apply `on_restart` rows.
- The modpack manifest is not an apply queue. Nothing reads `staged_manifest.json` except the test that checks it was written. The file sync always follows the write.
- `knowledge/` does not describe staging. A search of `knowledge/**/*.md` for `staged`, `StageConfig`, and `on_restart` returns no matches. `knowledge/architecture/scheduler.md` lists cron and start, stop, restart, and backup. `knowledge/operations/deep-sleep.md` points at `freezer.go`, `sleep.go`, `idle.go`, and the sleep runbooks. `knowledge/operations/lifecycle-journal.md` describes the operation lock and does not mention staged config. `knowledge/glossary/terms.md` does not define a staged change or an idle mode.
- The September research note's "hibernation unwired" and "autopause env still passed through" claims are not true of this branch (`main.go` wiring; no `ENABLE_AUTOPAUSE` in `*.go`). The runbook's "no UI toggle" and "deepsleep status only after exit" sentences do not match `server-settings.svelte` and `SleepServer`.


---

# Source: docs/research/staged-update-application.md — Constraints the code already enforces

## Constraints the code already enforces

- A stage insert does not start, stop, unpause, or recreate. `StageConfigChange` only writes a row after checking the server exists.
- Only `ServerConfig` JSON fields can be staged, and not `id` or `serverId`. The diff must differ from the live row.
- `on_restart` rows in `staged` stay staged until start, restart, scheduler start/restart, panel boot, or deep-sleep wake preparation. Those paths recreate when a container id exists, and they roll the newly applied rows back if that recreate or the following start fails.
- `scheduled` rows become live `ServerConfig` at the first cron fire and are not re-applied. They do not by themselves replace the container.
- Container env and `DUMP_SERVER_PROPERTIES` are fixed at `CreateContainer`. `RestartContainer` reuses the container.
- Automatic freeze and deep sleep run only for `StatusRunning`, opted-in servers, with a zero player count from the metrics provider, after a full timeout measured from the second consecutive idle observation.
- Login intent on the Minecraft proxy resets both idle clocks and is the only handshake state that wakes. Status pings do not.
- Deep sleep sets restart policy to `no` before stopping and restores `on-failure:5` only inside `WakeServer`. Other start paths do not call `SetRestartPolicy`.
- One process-local transition per server (`TryBeginServerTransition`). One active database operation row per server (`ActiveServer`). Staged database apply takes the first and not the second. Several container replacements that exist to publish staged config also skip the database journal (listed in section 6).
- The journal's own rule is that a Docker lifecycle mutation persists intent first and holds the per-server lock until the outcome is known (`RunJournaled`).


---

# Source: docs/research/staged-update-application.md — Implications for a later plan

## Implications for a later plan

These are consequences of the paths above, not a design.

- An admin can record a `ServerConfig` diff during deep sleep or freeze without the stage call waking the server, because that call does not touch Docker. Publishing that diff into the running or stopped container is a different call, and today only the `on_restart` apply sites recreate.
- A cron fire of a `scheduled` row changes the database while the existing container keeps the environment it was created with. A later stop/start restart does not reload that environment. Deep-sleep wake recreates only for pending `on_restart` rows. Freeze wake does not recreate at all.
- Mods, datapacks, plugins, and file edits are already on disk when their RPCs return. There is no holding area that a single later restart could apply as a batch. The modpack task copies first and may restart after, including while a require-online-false task runs against a non-running server.
- `on_restart` rows that are still `staged` are applied together, in `created_at DESC` order, inside one recreate on the start/restart/wake-preparer paths. `scheduled` rows, file writes, and `UpdateServer` recreates are not in that batch. `RecreateServer` can restart once and leave the staged rows for a second recreate.
- There is no stored "idle for X minutes" that remains valid while the server is frozen or deeply asleep. The only duration is the in-memory sweep clock, and the sweep deletes it when status is not `running`. Player-count samples are also not refreshed while Docker status is not `running`.
- A container replacement that publishes config is a lifecycle mutation of the same world the journal comment says must take the active lock. The current staged recreate paths do not all take it. The process-local transition is the lock they do take, and ADR 0005 says that lease does not coordinate multiple controllers.
- Rollback after a successful apply restores `ServerConfig` in the database and leaves the container that was created from the applied values in place, until some other recreate runs.
- `PrepareDeepSleepWake` is the existing hook that runs before a cold start and can replace the container without the stage call itself having woken the server. `HibernationManager.WakeServer` has no equivalent hook. `SleepServer` already issues `save-all` before a deep-sleep stop. `HibernateServer` and the generic stop ladder do not.


---

# Source: docs/research/staged-update-application.md — Implementation note

## Implementation note

2026-10-28, after the notes above. On `feat/staged-config-batch`, `UpdateServerConfig` with `stage=true` records the diff on one open `ServerUpdateBatch` and does not recreate the container. `at_time` and `idle` rows stay staged across start and restart. `Scheduler.applyDueStagedConfigs` no longer merges a due cron row into the live config.

On `feat/stage-content-files`, `ImportUploadedMod`, `UploadDatapack`, `InstallDatapack`, `UpdateFile`, and `DeleteFile` accept `stage=true`. Install and replace bytes are written through node storage at `.carbon-panel/staged/<id>/`. The live mods directory, datapacks directory, world, and server status stay as they are, including while the server is frozen or in deep sleep. A staged delete records the path and does not remove the live file. Discard removes the staged bytes. Client-only jars and non-datapack archives are rejected before a staged file is kept. A remote node without reachable storage refuses the stage. The sentences above that say mods, datapacks, and files land on the live tree describe the code before this branch.

On `feat/stage-apply-window`, the scheduler publishes an open batch when its UTC timestamp has passed, including a timestamp missed while the panel was down, or when the stored idle stretch reaches its minutes with zero players. A missing player-count provider does not start or fire that stretch. An incidental restart publishes only a next-restart batch. Deep sleep does not start the JVM. Running and frozen servers are restarted once, after `save-all` when the server is running and RCON accepts it. A failed publish restores the previous files and config. Modpack and module updates are still outside the batch (OSS-287).

On `feat/stage-batch-ui`, the server configuration screen lists the open batch, discards one item or the whole batch, and sends the chosen window with a staged config save: next restart, a UTC timestamp taken from the admin's local time, or a number of idle minutes.

On `feat/stage-modpack-batch`, a modpack task with `stage_into_batch` copies the fetched tree into the open batch and does not write the live pack or restart. A module config or container-spec change can join that same batch and leaves the live module row alone until the window. The window still publishes the rest of the batch once. A task or module update that does not ask to stage keeps the immediate behavior.

On `codex/stable-220-scheduling-flow`, the Configuration form has no scheduling entry point of its own: it keeps immediate apply and reset, while scheduling lives only in the server-view unsaved-changes dialog. That dialog is offered only after the open-batch read has settled and reports no open batch; a failed read renders a visible error with Retry instead of offering scheduling. The single Carbon modal asks one decision: next restart, idle minutes, or a local date and time. The time is stored as UTC, the dialog names the scheduler consequences, and no unsupported option is offered. With an open batch, the bar offers only immediate apply or discard, and Overview shows the Scheduled changes section for review, confirmed item or batch deletion, window edits, and adding eligible unsaved configuration edits to the same batch. The window edit reuses `UpdateServerConfig` with `update_batch_window`, refuses config values in that call, and always enforces `expected_batch_revision` from `GetUpdateBatch`, including revision zero for a legacy batch. Adding unsaved edits carries the reviewed revision too: a stale or differently windowed add is refused and joined only when the batch still matches, so it cannot silently retarget a concurrent window. A second config edit merges into the newest staged row that owns the same key, so deleting or applying the batch cannot leave a dependent row expecting a value that never lands. Keys not already in the batch get one new row based on the live value. The unique `open_key` remains the one-batch guard; a legacy cron row still refuses retargeting or sharing. Focus returns to a persistent Overview or bar anchor after a schedule dialog closes, an add succeeds, or a confirmed delete removes its trigger.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->


# Sleep vs Deep Sleep for Minecraft servers — research + proposal

Date: 2026-09-17. Context: DiscoPanel `autopause` wake-loop log + carbon-panel `MINE-18` cgroup-freezer hibernation (`internal/docker/freezer.go`, `internal/proxy/minecraft.go`).


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — TL;DR proposal

## TL;DR proposal

- **Sleep = stay in RAM, burn ~0 CPU, wake in ms.** Implement as: vanilla `pause-when-empty-seconds` (cooperative tick-freeze, free) + optional cgroup-freeze **only** as a CPU saver, woken **only on real login intent** (handshake `next-state=2` / Login Start), never on status pings. Do not sell freezer as RAM saving — it saves no RAM.
- **Deep sleep = zero RAM, wake in seconds from disk.** Implement as: full graceful `docker stop` + always-on tiny Go proxy on :25565 that answers pings from cache, starts the container on login intent (single-flight), and holds/kicks the client with a "starting…" message until the backend health-gates green. This is the only design that hits "ideally not use any RAM".
- Drop the `knockd`-on-any-SYN wake model (the root cause of the log loop). Discriminate at L7 in the proxy you already own.
- Skip CRIU checkpoint/restore for HotSpot Minecraft (experimental, no RAM/latency win in practice). Treat JVM heap-shrink flags as hygiene, not a sleep mechanism.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 1. What the DiscoPanel log is actually showing

## 1. What the DiscoPanel log is actually showing

Repeating 2-minute cycle, verbatim pattern from the report:

```
[Autopause loop] Server was knocked - waiting for clients or timeout
[Autopause loop] No client connected since startup / knocked - pausing
[Server thread/INFO]: System chat: [Rcon: Saved the game]
[Autopause] Pausing Java process
[Server thread/WARN]: Can't keep up! Is the server overloaded? Running 12275ms or 245 ticks behind
```

Plus the screenshot: `MEMORY 1.92 / 2.0 GB, 96.0% used` while "paused", `CPU 0.2%`.

Diagnosis, confirmed against itzg upstream docs/discussions:

1. **Wake happens on any TCP knock, including server-list pings and internet scanners.** itzg autopause wakes via `knockd` at the network-interface level (`AUTOPAUSE_KNOCK_INTERFACE`, default `eth0`); the knocked timeout (`AUTOPAUSE_TIMEOUT_KN`, default 120s) exists precisely because "knocking of the port (e.g. by the main menu ping)" is a known false-wake source. A public 25565 receives constant background scanning, so pause → knock → pause loops every ~2 min forever. A parallel upstream report (#3873, GTNH + `itzg/minecraft-server:java25`) shows the identical loop shape and concludes autopause "wakes the server on any inbound TCP activity, including unauthenticated status/handshake probes, even when no player actually joins", making it "ineffective for publicly exposed servers".
2. **`Can't keep up! N ticks behind` on every resume is inherent to STOP/freeze.** itzg docs state pausing "causes a single tick to take as long as the process is stopped", so the watchdog must be disabled (`MAX_TICK_TIME=-1`, and `-Ddisable.watchdog=true` / `JVM_DD_OPTS=disable.watchdog:true` on Paper). The shrinking-then-growing behind-values in the log (12275ms → 9641ms → 14379ms sawtooth) are the wall-clock debt accumulated while frozen being observed on unfreeze.
3. **RAM never drops because freezer/SIGSTOP cannot free RAM.** `docker pause` (cgroup freezer v1 `freezer.subsystem` / v2 `cgroup.freeze`) only stops scheduling threads so quiesced tasks can be checkpointed; pages stay resident. Swap-out happens only under host memory pressure, slowly. So `1.92/2.0 GB` while paused is expected, not a bug.
4. **The pre-pause `Rcon: Saved the game` line is the autopause flush, not the waker.** In #3873 the maintainer clarifies "Rcon is used immediately before pausing to flush the world data to disk" — the reporter saw `Rcon connection from: /::1` + `Saved the world` immediately before each pause. If panel-side RCON polling (`list`, `save-all`) runs against a frozen JVM it can additionally look like "activity" to naive idle detectors.
5. **`pause-when-empty` deprecation context.** itzg docs now state: "As of 1.21.2 it is not recommended to use this feature since Minecraft server natively auto-pauses when the server is empty… configured via `PAUSE_WHEN_EMPTY_SECONDS`". Carbon-panel still passes the old `ENABLE_AUTOPAUSE/AUTOSTOP` env set through (`internal/db/models.go:261-274`, `internal/rpc/services/config.go:609-614`) — running both layers invites stop→start→freeze flapping ("auto-stop servers keep restarting" symptom: a stopped container that still has a proxy route + a watchdog that sees "no ping response" as "should start", or overlapping autostop/autopause timers fighting).


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 2. Why the same symptoms transfer to carbon-panel's current code

## 2. Why the same symptoms transfer to carbon-panel's current code

From in-repo inspection (no changes made):

- **Wake on any handshake.** `internal/proxy/minecraft.go:235-251` fires the wake callback for any valid handshake with a matching `ServerAddress` **before any `NextState` check**, and the hibernation test itself wakes on `NextState: 1` (status ping). So server-list refreshes and scanners unfreeze the container — same flaw as `knockd`, one layer up the stack.
- **Idle signal is not yet trustworthy.** `HibernationManager.CheckIdleServers` (`freezer.go:99-157`) gates on `srv.PlayersOnline == 0`, but `PlayersOnline` is `gorm:"-"` (never persisted) and the freezer's `ListServers` path returns raw DB rows; real counts live in `internal/metrics/collector.go` (RCON `list` + SLP ping) and are overlaid only in the RPC layer. `RecordActivity()` has zero callers and `NewHibernationManager` has no production caller outside tests — the loop is scaffolded but unwired, which is actually good news: fix the policy *before* wiring it.
- **Only `MinecraftProxy` honors hibernation.** `TCPProxy`/`UDPProxy.SetRouteHibernated` are no-ops; direct-port connections neither track nor trigger wake. Any deep-sleep design must route everything through the hostname-aware proxy or track TCP connection counts per backend.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3. Surveyed approaches (with RAM / wake / stability)

## 3. Surveyed approaches (with RAM / wake / stability)


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3a. itzg autopause/autostop (STOP/CONT + knockd) — the status quo to move off

### 3a. itzg autopause/autostop (STOP/CONT + knockd) — the status quo to move off

- RAM while paused: **~100% retained**. Wake: ms. Requires `max-tick-time=-1` + Paper watchdog disable + `AUTOPAUSE_KNOCK_INTERFACE` correct + `CAP_NET_RAW` when rootless.
- Verdict: CPU saver only; deprecated upstream for ≥1.21.2 in favor of native pause-when-empty. Keep the env passthrough for legacy images, but do not build new sleep on it.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3b. Vanilla `pause-when-empty-seconds` (1.21.2+, default 60) — the free Sleep baseline

### 3b. Vanilla `pause-when-empty-seconds` (1.21.2+, default 60) — the free Sleep baseline

- Mojang-native: after N s with zero players the server stops ticking (entities/redstone/daylight) but stays up, keeps answering pings/joins; first join resumes in a tick or two. No watchdog issue (cooperative, not a freeze). `server.properties` default file confirms `pause-when-empty-seconds=60`.
- RAM: unchanged. CPU: ~idle. Wake: ~instant. Verdict: **enable everywhere** (`PAUSE_WHEN_EMPTY_SECONDS`); it composes with everything below and is the only "sleep" that needs no proxy work.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3c. `itzg/mc-router` autoscale (Go, closest prior art to carbon-panel's proxy)

### 3c. `itzg/mc-router` autoscale (Go, closest prior art to carbon-panel's proxy)

- Raw TCP proxy routing by handshake hostname; `IN_DOCKER` discovery via the Docker event stream (`mc-router.host` label); `-auto-scale-up` starts/unpauses stopped containers on access, `-auto-scale-down` gracefully stops after `-auto-scale-down-after` (default 10m); `-auto-scale-asleep-motd` / `-auto-scale-loading-motd` answer pings while down/booting; `-auto-scale-wait-timeout` default 60s **with the explicit caveat "Since the Minecraft Java client has a strict connection timeout of 30 seconds, configuring this value above 30s is not recommended for player join connections"**.
- Webhook scaler mode (`-auto-scale-webhook-url`, `{"action":"up/down"}`, optional `{"backend":...}` override) lets a **separate control plane own Docker** while the proxy stays least-privilege (no socket/mount) — the exact shape carbon-panel wants (proxy → Go backend → Docker). `-webhook-require-user` = scale only on real logins, not pings; `-webhook-wake-timeout` default 60s; `-connection-rate-limit` default 1/s; allow/deny lists per server.
- RAM scaled-to-zero: **0**. Wake: full cold boot. Verdict: **copy this contract** (asleep/loading MOTD, wait-timeout ≤30s for joins, webhook split, rate-limit, require-user).


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3d. `timvisee/lazymc` (Rust, second-closest prior art) — the hold-pattern reference

### 3d. `timvisee/lazymc` (Rust, second-closest prior art) — the hold-pattern reference

- Proxy binds the public port, "handles all incoming status connections until the server is started and then transparently relays/proxies the rest. All without them noticing"; ~3 KB idle; client-occupation modes **Hold** (hold clients while the server starts, relay when ready), Kick (starting message), Forward, experimental Lobby; graceful sleep via RCON/`SIGTERM`; `PROXY`-header real-IP support.
- Verdict: **read its protocol handling before writing Go equivalents**; Hold ≤30s covers vanilla/Paper boots with zero extra RAM.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3e. Velocity + Limbo hold (for slow/modded boots past the 30s client timeout)

### 3e. Velocity + Limbo hold (for slow/modded boots past the 30s client timeout)

- `LimboAutoServer` (Velocity plugin on `LimboAPI`): on login, ping backend; if offline, park the fully-logged-in player in a proxy-side virtual world ("waiting room"), run the backend `start` command, release all waiters together when responsive; `autoShutdownDelay` stops the backend after last leave. Fixes `AutoServer`'s flaw of denying the first connection (client stuck in login timeout on slow Fabric starts).
- Independent field report (spelk.de "Minecraft Server on Demand", 2025-09): always-on Limbo lobby + Velocity `try=[limbo, main]` + 1s transfer check + Python `mcstatus`/`mcrcon` power loop with `save-all` → `stop` → power-off and grace periods — seamless to players, hardware fully off when idle.
- Cost: one shared always-on proxy JVM (~200–400 MB), not per-server. Per-backend idle RAM: **0**. Verdict: **optional Tier-B hold** for modpacks; not needed for vanilla/Paper ≤30s.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3f. Distinguishing ping from login (the core proxy policy fix)

### 3f. Distinguishing ping from login (the core proxy policy fix)

- Java handshake carries `protocol version, server address, port, next-state`: **1 = status, 2 = login**. List refresh = handshake(1) + Status Request (+Ping/Pong), then disconnect. Join = handshake(2) → Login Start (username/UUID → encryption/profile).
- Policy every reference implementation converges on: **next-state 1 → answer from cache/config, never touch Docker; next-state 2 / Login Start → start/unpause, hold, forward when healthy.** mc-router (`-webhook-require-user`), lazymc (status handled while down), LimboAutoServer (act on login path) all do this. Carbon-panel's proxy already parses the handshake — the work is purely this branch + a ping cache.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3g. JVM heap shrink (hygiene, not sleep)

### 3g. JVM heap shrink (hygiene, not sleep)

- Collectors can uncommit free heap after GC (G1 periodic GC/JEP 346 Java 12+, ZGC/JEP 351, Shenandoah; Serial needs full GCs; Parallel reluctant). Knobs: `-XX:MaxHeapFreeRatio/MinHeapFreeRatio`, `-XX:-ShrinkHeapInSteps`, `G1PeriodicGCInterval`, or `jcmd <pid> GC.run`. Native `malloc_trim`/jemalloc threads are marginal (heap dominates).
- Hard limits: only heap uncommits (Metaspace/stacks/code-cache/direct buffers stay); **if `-Xms == -Xmx`, shrinking is disabled by construction** — set `-Xms` low (e.g. 512M) with `-Xmx` high. Realistic idle floor for Paper: still hundreds of MB. Verdict: combine with pause-when-empty for running servers; never call it sleep.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3h. CRIU checkpoint/restore ("wake from disk") — not viable for MC Java now

### 3h. CRIU checkpoint/restore ("wake from disk") — not viable for MC Java now

- CRIU dumps anon memory/fds/threads to image files; `docker checkpoint create / docker start --checkpoint` remains **experimental** (daemon `experimental:true`, host CRIU, `--security-opt seccomp:unconfined`, no TTY, established-TCP restore needs out-of-band `tcp-established` config; Podman is the recommended frontend). The freezer's documented purpose is exactly to quiesce tasks *so checkpoint code can walk /proc* — freeze and checkpoint are companions, not alternatives.
- HotSpot reality: fails on eventpoll/timers/sockets/JNI-mapped natives; images ≈ heap size (GBs) so restore page-faults everything back in — barely faster than boot. The viable branch is **CRaC** (checkpoint at a defined point, e.g. post-boot pre-accept; cooperative socket close/reopen) on CRaC-enabled JDKs — no mainstream Paper/Purpur support. Player TCP cannot usefully survive across stop/start anyway (new netns/ports); the proxy must re-accept regardless. Verdict: **skip**; full-stop + proxy-hold dominates on simplicity.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3i. Full-stop + on-demand start behind a holding proxy (the Deep Sleep)

### 3i. Full-stop + on-demand start behind a holding proxy (the Deep Sleep)

- Idle RAM: **0** (no process; only world files + image layers on disk). CPU 0. Cold start reality (vanilla/Paper, SSD, warm image): **10–30s** JVM + world + plugins; heavy modpacks 1–3+ min; first-join chunk I/O adds seconds.
- Two hold tiers (from §3c–3e): **Tier A** (Go proxy, zero extra RAM): asleep/loading MOTD + hold-or-kick-with-retry for ≤30s boots. **Tier B** (Velocity+Limbo, ~300 MB shared): completes login at proxy, parks players, transfers on ready — only tier that hides slow boots.
- Stability non-negotiables: graceful stop (`save-all` → `stop` via RCON or `docker stop` with adequate `stop_grace_period`; verify `session.lock` release) or trade RAM for corruption; never auto-stop with any connection (including RCON/query) active; single-flight start per server (concurrent joiners share one boot); forward only on SLP/health success, not TCP-open; serialize start/stop; cap wait-timeout at 30s for Tier A.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 4. Recommended architecture for carbon-panel

## 4. Recommended architecture for carbon-panel

```
                    ┌─ ping (next-state 1) → cached MOTD, never wakes ─┐
Internet → :25565 → Go proxy ─┤                                         ├→ per-server backend
 (single port)      (handshake parse,   └─ join (next-state 2/Login) → control plane ─┘   (docker run/
                     rate-limit, ping                               single-flight docker start,    pause/full-stop,
                     cache, hold/kick)                              health-gate, then relay)       RCON save+stop)
```

- **Sleep (default on, per server):** `pauseWhenEmptySeconds=60` on every server + `-Xms` low hygiene. Optionally cgroup-freeze after N min idle for CPU, woken only by §3f login intent. Expected: CPU ~0, RAM full, wake ms, no `Can't keep up` if native pause is the primary (freeze still needs `max-tick-time=-1` + Paper watchdog off while frozen).
- **Deep sleep (opt-in per server):** `docker stop` (graceful) after M min with zero *join-intent* connections; proxy serves asleep MOTD ("Server is asleep — join to wake"); on login intent: `docker start` (single-flight), loading MOTD, hold ≤30s (Tier A). Optional Tier-B Velocity+Limbo sidecar for modded fleets.
- **Idle source of truth:** proxy connection/join counts + RCON `list`, not container pingability. A frozen/stopped server being unreachable must mean "asleep", never "dead → restart" (kills the auto-stop restart loop). Remove or gate the legacy itzg `AUTOPAUSE/AUTOSTOP` env passthrough so only one layer owns lifecycle.
- **Stop/start serialization:** one in-flight transition per server; joiners during boot share it; stop requires zero players *and* zero in-flight logins *and* expired grace; health-gate = successful SLP status (or RCON `list`) before relay.
- **What not to build:** RAM-saving freezer, HotSpot CRIU, heap-shrink-as-sleep, knockd/SYN wake, wake-on-ping.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 5. Suggested build order (small, stable increments)

## 5. Suggested build order (small, stable increments)

1. Proxy policy (§3f): ping-cache + wake-only-on-login-intent + rate-limit/debounce. Fixes the log loop even before any lifecycle change.
2. Baseline Sleep: default `pauseWhenEmptySeconds`, `-Xms` guidance, `max-tick-time`/watchdog runbook for any remaining freeze path.
3. Deep sleep Tier A: graceful stop + single-flight start + asleep/loading MOTD + 30s hold/kick + health-gate. One server type first (vanilla/Paper).
4. Idle-truth + anti-flap: proxy/RCON-sourced idleness, stopped ≠ dead, legacy env passthrough gated off.
5. Tier-B limbo sidecar only if modded boots exceed 30s in practice. Revisit CRaC only when Paper-family ships support.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — Sources (primary first)

## Sources (primary first)

- itzg autopause doc (timeouts KN/EST/INIT, knock interface, watchdog `MAX_TICK_TIME=-1`, Paper `-Ddisable.watchdog=true`, 1.21.2 native-pause note): https://github.com/itzg/docker-minecraft-server/blob/master/docs/misc/autopause-autostop/autopause.md
- itzg discussion #3873 (pause/knock loop, RCON flush-before-pause, any-inbound-TCP wakes, public-server ineffectiveness): https://github.com/itzg/docker-minecraft-server/discussions/3873
- itzg/mc-router (autoscale up/down, asleep/loading MOTD, wait-timeout + 30s client-timeout caveat, webhook scaler `{"action":"up/down"}`, `-webhook-require-user`, rate-limit, Docker event discovery): https://github.com/itzg/mc-router
- timvisee/lazymc (status-handling while down, Hold/Kick/Forward/Lobby occupation, RCON/SIGTERM graceful sleep): https://github.com/timvisee/lazymc
- LimboAutoServer (login-path lazy start, limbo waiting room, shared startup, `autoShutdownDelay`): https://modrinth.com/plugin/limboautoserver
- Velocity on-demand field report (limbo → main transfer, `try=[limbo, main]`, mcstatus/RCON power loop, save-all → stop → power-off): https://blog.spelk.de/posts/2025-09-22-minecraft-mcboot/
- `server.properties` / `pause-when-empty-seconds=60` default: https://minecraft.wiki/w/Server.properties
- Kernel cgroup freezer purpose (quiesce tasks so checkpoint code can inspect them; SIGSTOP sequences "not always sufficient"): https://www.kernel.org/doc/Documentation/cgroup-v1/freezer-subsystem.txt
- CRIU checkpoint/restore design + Docker-experimental status (host CRIU, unconfined seccomp, no TTY, established-TCP caveats): https://criu.org/Checkpoint/Restore and https://forums.docker.com/t/using-criu-for-checkpointing-docker-containers/149448


---

# Source: docs/runbook-server-operations.md

# Server lifecycle operations

The panel records a journal row before it creates, starts, stops, restarts,
deletes, or migrates a server container. The row holds a per-server lock until
the mutation finishes or startup has observed the container.

A repeat of the same client `request_id` for the same server and action does
not run that mutation twice. A new attempt after a failure uses a new
`request_id`. The same id is stored on the matching activity-feed row so the
journal and the audit trail join.

Open the server’s **Activity** tab to see both sources. **Lifecycle operations**
shows operation outcomes and recovery steps. **Audit log** shows recorded
actions, actors and any explicit outcomes. Expand **Details** to see the
request ID when present. An entry labeled **Recorded** carries no explicit
result. The log includes server-scoped player activity written after the
server ID was added to those audit records. Older player audit entries with
no server ID remain in the global audit API.

Each lifecycle row also shows its node, endpoint generation, request key and
durable phase, so it can be joined to a server or node. Where daemon identity
matters the row shows a derived correlation state: **matched**, **unmatched**
or **unknown**. A raw Docker daemon id is never shown. Recorded error text can
include a host or socket as evidence; credentials in it are still redacted. An
**unknown** correlation means the panel could not compare daemon identity, not
that the operation failed.

An **unknown** outcome with reason code `executing_stale` or
`uncertain_external_effect` may already have changed the world. Do not retry it
blindly. Check the container and world on the node first, then use **Release
lock** (or `-operations resolve`) if the lock still needs releasing.


---

# Source: docs/runbook-server-operations.md — When a server stays locked

## When a server stays locked

If the panel restarts while a mutation is in progress, startup reads the
container from Docker and releases the lock when that read succeeds. If the
daemon cannot be reached, the lock stays and the panel retries the read until
the daemon answers. Nothing is deleted while the outcome is unknown.


---

# Source: docs/runbook-server-operations.md — List and release a lock

## List and release a lock

Both commands open the panel database and exit. They do not start the API and
they do not change containers.

```sh
carbon-panel -config config.yaml -operations list
carbon-panel -config config.yaml -operations resolve -operation-id <id> -operation-note "container was already stopped"
```

`list` prints the node, generation, request key and derived correlation state.
It never prints the Docker daemon id.

`resolve` is the operator escape hatch when the daemon will not return and the
container has been checked by hand. It records the note, marks the row
recovered, and clears the lock. It does not stop, remove, or prune containers.

An active staged discard (`discard-update-batch`) is the exception. Every
resolve surface refuses it: the CLI, the operation RPC and UI, and the world
RPC, UI and MCP tool. Clearing the lock cannot finish the discard or sweep the
bytes it left staged, so restart the panel and let startup reconciliation
finish the discard. If you have checked the batch by hand and accept releasing
without reconciliation, use the CLI force override:

```sh
carbon-panel -config config.yaml -operations resolve \
  -operation-id <id> -operation-note "checked the discarded batch by hand" -force
```

The RPC, UI and MCP paths have no force option.


---

# Source: docs/runbook-server-operations.md — Release a port left by detach

## Release a port left by detach

Detaching a server removes its panel row and leaves the container, the world,
and the host port lease. After the container is stopped by hand, release the
lease so another server can use the port:

```sh
carbon-panel -config config.yaml -operations ports
carbon-panel -config config.yaml -operations release-port -server-id <server-id>
```

`release-port` refuses while that server row still exists. It does not stop
the container or delete the world.

Finished rows are deleted after 30 days. A row that still holds a lock is kept.


---

# Source: docs/runbook-sleep-baseline.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->


# Sleep baseline runbook — pause-when-empty + freeze watchdog (MINE-119)


---

# Source: docs/runbook-sleep-baseline.md — Sleep baseline (default on for new servers)

## Sleep baseline (default on for new servers)

- New servers get `PAUSE_WHEN_EMPTY_SECONDS=60` (`internal/db/store.go`
  `CreateDefaultServerConfig`, UI default in `internal/db/models.go`).
  Vanilla 1.21.2+ then stops ticking ~60s after the last player leaves:
  ~0 CPU, full RAM, instant wake on join, no watchdog involvement
  (cooperative pause, not a freeze).
- Override per server (`pauseWhenEmptySeconds`) or fleet-wide via global
  settings; `0` disables native pause.
- Keep `-Xms` low (e.g. 512M) with `-Xmx` high so the JVM can uncommit idle
  heap; `Xms == Xmx` disables shrinking by construction.


---

# Source: docs/runbook-sleep-baseline.md — Freeze path watchdog (only if cgroup-freeze hibernation is used)

## Freeze path watchdog (only if cgroup-freeze hibernation is used)

Freezing stops the JVM clock while wall-clock advances, so on resume the
tick loop observes one giant delta. Without these, the watchdog treats the
freeze as a crashed tick and force-kills the server (exit 1) — surfacing as
`Can't keep up! … ticks behind` followed by restarts:

- `MAX_TICK_TIME=-1` (`max-tick-time` in `server.properties`).
- Paper/Purpur: `-Ddisable.watchdog=true` (`JVM_DD_OPTS=disable.watchdog:true`
  on itzg images).
- Never freeze while players are online; never run freeze timers and native
  pause against each other — native pause is the primary, freeze is CPU garnish.

Background: `docs/research/minecraft-sleep-deep-sleep.md`.


---

# Source: docs/runbook-sleep-baseline.md — Deep sleep (MINE-121, opt-in per server)

## Deep sleep (MINE-121, opt-in per server)

Zero RAM/CPU idle: the container is fully stopped, the proxy retains the
route and serves a cached MOTD (`Server is asleep - join to wake it up!`,
`Server is waking up - join to connect!` while booting). Status pings never
boot; a real join boots the container (single-flight, concurrent joiners
share one boot), holds the client up to ~25s, and relays once the SLP health
gate passes. Past the budget the client is hung up and retries (pings show
the loading MOTD meanwhile).

- Opt in: `auto_deep_sleep=true`, `deep_sleep_timeout_minutes` (default 30).
  Like `auto_hibernate`, these are operator/DB-set (no UI toggle yet).
- Sleep is graceful: RCON `save-all` → RCON `stop` → wait for JVM exit
  (`session.lock` released) → docker-stop backstop. Status becomes
  `deepsleep` only after the container exits.
- Wake: container start → Docker running → status `running` → route refresh
  → proxy SLP gate → relay. The reconciler treats `deepsleep` as stable and
  never heals it; `stopped` still means "operator-stopped, no route".
- Slow/modded boots past ~25s need Tier-B limbo hold (MINE-123); Tier A
  covers vanilla/Paper. On hold timeout the client gets a Login Disconnect
  message ("still waking up, join again") instead of a bare hangup.


---

# Source: docs/runbook-sleep-baseline.md — Tier-B limbo: deferred, with trigger criteria (MINE-123)

## Tier-B limbo: deferred, with trigger criteria (MINE-123)

A Velocity+Limbo sidecar (LimboAutoServer pattern) would hold logins past
the ~30s client timeout for slow boots, but costs an always-on JVM (~300MB
shared), forwarding-secret trust changes on every backend
(`online-mode=false` behind the proxy), and a new container type to operate.
Deferred: no measured slow-boot need in this fleet, and Tier A (25s hold +
loading MOTD + messaged retry) covers vanilla/Paper boots. Revisit when
p95 cold boots exceed ~20s for two consecutive releases or a modded fleet
lands — the proxy's `SleepWakeHandler` seam is where a limbo backend would
plug in (hold there instead of hang up).


---

# Source: docs/runbook-sleep-baseline.md — Anti-flap (MINE-122)

## Anti-flap (MINE-122)

- **Restart policy is `on-failure:5`, not `unless-stopped`.** Docker
  resurrects every clean exit (code 0) under `unless-stopped` — operator
  stops, RCON stops, itzg autostop, deep-sleep stops all came back as
  stop→boot→stop loops. Now Docker restarts only real crashes (≤5 tries);
  intentional states belong to the panel: the reconciler self-heals
  *missing* containers and reports exited ones. Override per server via
  DockerOverrides if you truly need different semantics.
- **Legacy itzg autopause/autostop is removed, not gated.** The
  `ENABLE_AUTOPAUSE/AUTOSTOP` family of ServerConfig fields, their
  Auto-Pause/Auto-Stop UI categories, and the example YAML block are gone:
  one layer owns idleness now (native pause + panel sleep). Containers
  created before the removal keep stale env vars until recreated, which is
  harmless (the image flags default off).
- **Asleep is stable, not dead.** `paused` (freezer) and `deepsleep`
  (stopped) never trigger restart/heal: the reconciler treats `deepsleep`
  as terminal-by-design, and the metrics collector skips non-running
  containers instead of marking them failed.


---

# Source: docs/runbook-panel-db-restore.md

# Panel database backup and restore

How to back up and restore the Carbon Panel database (`database.path`, the
SQLite file that holds servers, nodes, users and operation state).

`database.path` is independent of `storage.data_dir`: the database may live
outside the data directory, and daily snapshots are written under
`storage.data_dir/backups`. Resolve the path first and use it for every
copy, rollback and WAL/SHM cleanup.


---

# Source: docs/runbook-panel-db-restore.md — Durability model

## Durability model

What the panel promises, and what it does not:

- The database runs in **WAL mode with `synchronous=NORMAL`**. A hard crash
  (power loss, kernel panic) may lose the most recent writes. This is a
  deliberate durability/throughput trade-off.
- **Daily snapshots** (`database.panel_backup: daily`) are taken with
  `VACUUM INTO`, so each snapshot is a *crash-consistent* copy of a live
  database, integrity-checked before it replaces the previous snapshot. A
  restore therefore bounds data loss to the last snapshot.
- In-flight Docker operations are journaled separately: after any restore or
  crash, startup recovery reconciles interrupted mutations before releasing
  server lifecycle locks.

There is **no automatic restore**. Snapshots are not shipped off the host by
this mechanism (this is not Litestream); use the encrypted offsite backup
system for worlds, and ship panel snapshots with your own tooling if needed.


---

# Source: docs/runbook-panel-db-restore.md — Find the database path

## Find the database path

Use the `database.path` the panel actually loads, not an assumed
`<data-dir>/carbon-panel.db`:

- Read `database.path` from the config file the panel starts with
  (`config.yaml`) or the `CARBONPANEL_DATABASE_PATH` environment variable.
- In Docker, that value is the path **inside the container**. Translate it
  through the bind mount to the host path before copying files. With the
  shipped Compose file (`/opt/carbon-panel/data:/app/data`),
  `/app/data/carbon-panel.db` in the container is
  `/opt/carbon-panel/data/carbon-panel.db` on the host.
- `storage.data_dir` is where daily snapshots go
  (`<storage.data_dir>/backups`); it does not override `database.path`.

The examples below use these host paths:

```sh
DB=/opt/carbon-panel/data/carbon-panel.db   # host path for database.path
DATA_DIR=/opt/carbon-panel/data             # host path for storage.data_dir
SNAPSHOT=/opt/carbon-panel/carbon-panel-db-YYYYMMDDTHHMMSSZ.sqlite  # file to restore
```


---

# Source: docs/runbook-panel-db-restore.md — Upgrade snapshot (named operator script)

## Upgrade snapshot (named operator script)

Daily `VACUUM INTO` snapshots are the in-process durability mode (ADR 0007).
Before a controller image or schema upgrade, take an extra on-demand copy with
the named operator script. Ordinary `make test`, `scripts/web-build.sh`,
`make clean`, `docker compose up` and `docker compose down` never invoke it.
The named Compose image recreate is `scripts/compose-upgrade.sh` (see
`docs/deployment-modes.md`); that script snapshots first when you pass `--apply`.

```sh
bash scripts/snapshot-panel-db.sh --data-dir "$DATA_DIR" --db "$DB"
```

`--db` defaults to `<data-dir>/carbon-panel.db`; pass it whenever
`database.path` is somewhere else (for example when `storage.data_dir` is a
separate directory). From a repo checkout with the default `./data` layout:

```sh
make snapshot-panel-db
```

`make snapshot-panel-db` uses those same defaults, so it is only correct when
`database.path` is `./data/carbon-panel.db`.

The script writes `carbon-panel-db-<UTC timestamp>.sqlite` **beside** the data
directory (sibling of `data/`, not inside it). Worlds, backups and other bind
mounts are not read or written.

`scripts/compose-upgrade.sh --apply` snapshots `<data-dir>/carbon-panel.db`
only (it has no `--db` option). If `database.path` is elsewhere, take the
snapshot above with `--db` first, then recreate with
`docker compose up -d --pull always`; never use a volumes-delete flag.


---

# Source: docs/runbook-panel-db-restore.md — Restoring an upgrade snapshot

## Restoring an upgrade snapshot

1. **Stop the panel** (`docker compose stop`, or `docker compose down` without
   a volumes-delete flag). Bind mounts and world directories stay on the host.

2. **Verify the snapshot** before copying it (see
   [Verifying snapshots without restoring](#verifying-snapshots-without-restoring)).
   Do not restore a file that does not report `ok`.

3. **Copy the snapshot over `database.path` only** with the named rollback
   script (preferred; it is dry-run unless you pass `--apply`) or by hand:

   ```sh
   bash scripts/compose-upgrade-rollback.sh \
     --data-dir "$DATA_DIR" \
     --db "$DB" \
     --snapshot "$SNAPSHOT"
   # review the printed copy-back, then repeat with --apply
   ```

   Equivalent copy-back:

   ```sh
   cp "$SNAPSHOT" "$DB" && rm -f "$DB-wal" "$DB-shm"
   ```

   Keep the panel stopped if copying the snapshot or removing the stale sidecars fails.
   The sidecars are named after the full database path
   (`<database.path>-wal`, `<database.path>-shm`), so a database named
   `panel.db` has `panel.db-wal` and `panel.db-shm`. Do not copy the snapshot
   onto worlds, `servers/`, or the backups mount. Do not `docker volume prune`.
   Rollback is this copy-back, not a destructive compose down.

4. **Start the panel** and confirm the server list matches the snapshot.

Interrupted upgrade / disk-full: `scripts/compose-upgrade.sh --apply` does not
run `compose up` if the snapshot failed. The previous panel image is still the
one that is running (or last running). Use copy-back only if the live SQLite
file is damaged; worlds stay on the bind mount either way.

You can also feed the same file to `carbon-panel -restore-panel-backup` if the
binary is available; that path keeps the previous database at
`<database.path>.pre-restore`. Run it with the same config (and mounts) as the
panel so it resolves the same `database.path`. Copy-back is the documented
rollback when you only have the snapshot file.


---

# Source: docs/runbook-panel-db-restore.md — Restoring a daily snapshot

## Restoring a daily snapshot

1. **Stop the panel.** The restore swaps database files and must not race a
   running process.

2. **Verify the snapshot, then restore it:**

   ```sh
   SNAP="$DATA_DIR/backups/panel-YYYYMMDD.sqlite"
   test -s "$SNAP" || { echo "missing or empty: $SNAP" >&2; exit 1; }
   sqlite3 -readonly "$SNAP" "PRAGMA integrity_check;"
   # or the Python 3 form in
   # "Verifying snapshots without restoring" below
   carbon-panel -config /opt/carbon-panel -restore-panel-backup "$SNAP"
   ```

   The integrity check must print `ok` before you restore. `-config` takes the
   panel's configuration file or the directory that contains `config.yaml`
   (here `/opt/carbon-panel`). If nothing is found at that path the command
   stops with an error, so a mistyped path cannot restore into the default
   `database.path`.
   Run the restore with the same working directory and environment as the
   panel, so relative paths and `CARBONPANEL_*` overrides resolve to the same
   `database.path`. When the panel runs in Docker, the configured path is the
   container path: run the restore in an equivalent container with the same
   config and bind mounts, or set `CARBONPANEL_DATABASE_PATH` to the host path.

   The command:
   - refuses to install a snapshot that fails `PRAGMA integrity_check`;
   - keeps the previous database at `<database.path>.pre-restore`;
   - removes stale `-wal` / `-shm` sidecars left by the previous database
     (a leftover `-wal` would be replayed over the restored file and corrupt
     it on the next start);
   - re-checks the installed file before exiting.

3. **Start the panel** and verify: log in, check the dashboard loads and the
   server list matches the snapshot date.

If the restore command reports that a stale sidecar could not be removed,
delete `<database.path>-wal` and `<database.path>-shm` manually **before**
starting the panel.


---

# Source: docs/runbook-panel-db-restore.md — Manual fallback

### Manual fallback

If the binary cannot run on the host: stop the panel, verify the snapshot
first (see [Verifying snapshots without restoring](#verifying-snapshots-without-restoring)),
use the same verified `$SNAP` path from the daily restore steps. Move the current
database aside, install the snapshot, then remove the stale sidecars:

```sh
test -s "$SNAP" && test ! -e "$DB.pre-restore" &&
  mv "$DB" "$DB.pre-restore" &&
  cp "$SNAP" "$DB" &&
  rm -f "$DB-wal" "$DB-shm"
```

If `$DB.pre-restore` already exists, preserve it under a separate name before
retrying. Keep the panel stopped until the snapshot is installed and stale
sidecar cleanup succeeds.


---

# Source: docs/runbook-panel-db-restore.md — Rolling back a mistaken restore

## Rolling back a mistaken restore

The replaced database is kept at `<database.path>.pre-restore`. Stop the
panel, move it back to `database.path`, and remove any
`<database.path>-wal` / `<database.path>-shm` sidecars again:

```sh
mv "$DB.pre-restore" "$DB" && rm -f "$DB-wal" "$DB-shm"
```

Keep the panel stopped if either command fails. A failed move leaves the
current database and its sidecars in place.


---

# Source: docs/runbook-panel-db-restore.md — Verifying snapshots without restoring

## Verifying snapshots without restoring

Both forms below open the snapshot read-only, and both refuse a missing or
empty file: SQLite treats an empty file as an empty database and
`integrity_check` would print `ok`.

With the `sqlite3` CLI:

```sh
snapshot=/path/to/snapshot.sqlite
test -s "$snapshot" || { echo "missing or empty: $snapshot" >&2; exit 1; }
sqlite3 -readonly "$snapshot" "PRAGMA integrity_check;"
```

Or with Python 3's built-in `sqlite3` module (no CLI install needed):

```sh
python3 - /path/to/snapshot.sqlite <<'PY'
import sqlite3, sys
from pathlib import Path
path = Path(sys.argv[1])
if not path.is_file() or path.stat().st_size == 0:
    sys.exit(f"error: missing or empty: {path}")
uri = path.resolve().as_uri() + "?mode=ro"
con = None
try:
    con = sqlite3.connect(uri, uri=True)
    print(con.execute("PRAGMA integrity_check").fetchone()[0])
except sqlite3.DatabaseError as err:
    print(f"error: {err}")
finally:
    if con is not None:
        con.close()
PY
```

`ok` means the snapshot is readable and consistent. Any other output
(including an `error:` line) means do not restore it: keep the current
database and the snapshot for inspection.

Snapshots older than `database.panel_backup_keep` days are pruned
automatically at the next backup.


---

# Source: docs/deep-sleep-tier-b.md

# Deep sleep Tier-B limbo hold (MINE-120)

Optional. Only if modded boots exceed the 30s Java client timeout. Uses a shared
Velocity+Limbo hold (LimboAutoServer pattern) that completes login at the proxy
and parks players until the backend is ready. Tier A (current) remains default.


---

# Source: docs/carbon-panel/src/content/docs/api.mdx

---
title: API Reference
description: Interactive Carbon Panel API documentation powered by Scalar.
tableOfContents: false
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


This spec is auto-generated from the protobuf definitions and stays in sync with the latest release.

<style>{`
  :root {
    --sl-content-width: 100%;
  }
  .api-frame-wrapper {
    width: 100%;
    height: 85vh;
    min-height: 600px;
    overflow: hidden;
    border-radius: 8px;
    border: 1px solid hsl(0 0% 50% / 0.2);
  }
  .api-frame-wrapper iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`}</style>

<div class="api-frame-wrapper">
  <iframe src="/api-reference.html" title="Carbon Panel API Reference"></iframe>
</div>


---

# Source: docs/carbon-panel/src/content/docs/changelog.md

---
title: Changelog
description: Release history for Carbon Panel.
---

# Changelog

See the project [CHANGELOG.md](https://github.com/carbon-mine/carbonpanel/blob/main/CHANGELOG.md) for the full release history.

:::note[Versioned documentation]
Published `/docs/` and `/docs/versions/<version>/` pages are built from the exact
peeled commit named in the shared version index; this working-tree changelog is
a development preview only. `v3.0.0-beta.4` is an excluded upstream name collision (not a Carbon Panel release) and `v1.0.38` is excluded because its
local and authoritative remote tag ancestry differ. The verified stable is
`1.0.40` (`v1.0.40`).
:::


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — 3.0.0-beta.4 - 2026-11-07

## 3.0.0-beta.4 - 2026-11-07

- Modpack Studio tabs for datapacks, resource packs and shader packs, with Modrinth search, direct URLs, validated uploads, and every packwiz metafile option.
- Server bakes install datapacks into the world and report client-only content; CurseForge export refuses a partial pack instead of dropping entries.
- Fullscreen server console fills the viewport and keeps its toolbar and command bar.
- Creating a server from a modpack keeps the RAM value you enter; the pack recommendation is a hint.
- Open Graph and Twitter previews on every website page, with dedicated cards for the main entry points.
- New guides for Modpack Studio, server datapacks, staged updates, sleep and wake, and proxy routing.
- Global error boundary with retry and home affordances, plus accessibility and robustness fixes.


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — 3.0.0-beta.3

## 3.0.0-beta.3

- Deep-sleep / wake-on-connect.
- Scheduler backup pruning and snapshot rollback safety.
- Remote node and proxy hardening.


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — 2.0.15

## 2.0.15

- Multi-node clustering and remote Docker management.
- OIDC authentication.
- Modpack import/export.


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — 1.0.38

## 1.0.38

- Initial single-node server management.
- Carbon Design System web UI.


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx

---
title: Configuration
description: Carbon Panel settings, config files, and environment variables.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import YamlExample from '../../components/YamlExample.astro';
import configExample from '../../../../../config.example.yaml?raw';


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — Choose how to configure the panel

## Choose how to configure the panel

Use defaults for an initial install. For a few overrides, set environment variables under `environment` in the Compose file. For settings you want to manage together, create a `config.yaml` and mount it read-only as shown in the [Docker Compose guide](/getting-started/docker-compose/#configure-the-panel). Environment variables override values from the file.

For Minecraft-specific settings such as server properties, JVM flags and loader options, see the [itzg Minecraft server image documentation](https://docker-minecraft-server.readthedocs.io/).


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — Config file

## Config file

Without `-config`, Carbon Panel checks these locations for `config.yaml` in order:

1. The working directory.
2. The `config/` subdirectory in the working directory.
3. `/etc/carbon-panel/`.

`-config` names a configuration file, or a directory containing `config.yaml`. When it is given, the panel reads only that location and stops with an error if nothing is found there. The startup log names the file that was loaded.

In Compose, [mount the file at `/app/config.yaml`](/getting-started/docker-compose/#configure-the-panel). Without a config file, the panel uses its defaults.


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — Environment variables

## Environment variables

Use the `CARBONPANEL_` prefix and join nested keys with underscores. For example, `server.port` becomes `CARBONPANEL_SERVER_PORT`. These snippets both set the panel listener to port 8081:

**In `config.yaml`**

```yaml
server:
  port: "8081"
```

**In the Compose service**

```yaml
environment:
  - TZ=UTC
  - CARBONPANEL_SERVER_PORT=8081
```

Add the override to your existing list of environment values. In bridge mode, align the container side of the published port with the listener. See [Choose a network mode](/getting-started/docker-compose/#choose-a-network-mode) for the difference between changing the listener and changing only the host port.


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — Settings to review before changing defaults

## Settings to review before changing defaults

| Setting | When to change it |
| --- | --- |
| `server.trust_proxy`, `server.allowed_origins`, `server.require_ws_origin` | Trust forwarded host headers only behind a reverse proxy you control. Add explicit browser origins when needed. Keep the Origin header optional for CLI and native clients. |
| `database.panel_backup` | The daily job writes a checked, crash-consistent SQLite snapshot under `storage.data_dir/backups`. Use `off` to disable it. Follow the [database restore runbook](https://github.com/carbon-mine/carbonpanel/blob/main/docs/runbook-panel-db-restore.md) to restore a snapshot with the panel stopped. |
| `docker.sync_interval`, `docker.labels` | The state-sync interval is in seconds. Supply labels as a key-value map in YAML or a JSON object in the environment variable. |
| `docker.reconcile_purge_orphans`, `docker.require_pinned_digests` | Enable orphan removal only if you want this installation to delete its untracked containers at startup. Enable digest enforcement if every Minecraft image should be pinned. |
| `storage.container_writable_mb`, `storage.world_quota_mb` | The first limits the writable container layer. The second blocks server start or creation at the measured world size threshold. Values are in MiB. Set either value to `0` to disable its limit. World files remain on their bind mount. |
| `storage.s3` | Set an endpoint for a compatible service such as MinIO and enable `force_path_style` if the service requires it. An empty endpoint uses AWS. Supply credentials through `CARBONPANEL_STORAGE_S3_ACCESS_KEY` and `CARBONPANEL_STORAGE_S3_SECRET_KEY`. Enable `delete_local_copy` only if you want successful uploads to remove local backups. |
| `auth.session_timeout`, `upload.session_ttl` | Session timeout is in seconds. Upload session TTL is in minutes. Upload sizes are in bytes. |
| `security.allow_private_archive_egress` | Enable only for a trusted LAN archive host and a destination on a configured node. Loopback and link-local targets stay blocked. |
| `provider_egress_proxy_url` | Routes Modrinth, Hangar and CurseForge requests handled by the provider clients through an explicit proxy. See the [provider proxy decision](https://github.com/carbon-mine/carbonpanel/blob/main/docs/adr/0043-egress-policy-enforcement.md#addendum--explicit-proxy-egress-oss-493) for its scope. |
| `minecraft.reset_global` | Listed Minecraft defaults apply when the global settings are created. Set this only if you intend to replace existing global defaults. |

For world renderer settings, see the [renderer configuration boundary](https://github.com/carbon-mine/carbonpanel/blob/main/docs/adr/0015-world-viewing-renderer-proxy.md). Keep the renderer on the node or loopback and publish the panel URL.

For sign-in, start with [OIDC administrator linking](/guides/oidc/admin-linking/) and the provider-specific guides. Use [Proxy routing](/guides/proxy-routing/) for hostname setup, DNS and trusted load balancers.


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — All options

## All options

The reference file includes settings for several deployment modes. Copy the keys you need and keep the defaults for the rest.

<details>
<summary>Show the full configuration example</summary>

<YamlExample code={configExample} title="config.example.yaml" />

</details>


---

# Source: docs/carbon-panel/src/content/docs/contributing.md

---
title: Contributing
description: Build, test and submit changes to Carbon Panel.
---
<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->


Carbon Panel is an open-source project. Contributions, bug reports and
documentation fixes are welcome.


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — Prerequisites

## Prerequisites

- Go 1.26 for the backend.
- Node.js and Bun 1.4.2 for the console.
- Docker for anything that starts a server container or exercises the daemon.
- Buf 1.50.0 for protobuf changes.


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — Repository layout

## Repository layout

| Path | Contents |
| --- | --- |
| `cmd/`, `internal/`, `pkg/` | Go backend: RPC services, Docker runtime, storage, scheduler, proxy. |
| `proto/` | Protobuf definitions and the generated Connect surface. |
| `web/carbon-panel/` | SvelteKit console (Svelte 5, Bun, Carbon design tokens). |
| `landing/`, `docs/` | Website and documentation sources. |
| `knowledge/` | Agent-facing context base. |
| `scripts/` | Build, review and verification tooling. |


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — Build and verify

## Build and verify

Run the narrowest check while iterating, then every affected surface before
opening a pull request.

```bash
go build ./...
go vet ./...
make test

cd web/carbon-panel
bun install --frozen-lockfile
bun run check
bun run test
```

Build the embedded console before producing a binary:

```bash
bash scripts/web-build.sh
go build -o carbon-panel ./cmd/carbon-panel
```

Protobuf changes also need `make proto` and `make proto-lint`. The knowledge
base has its own lint:

```bash
make knowledge-index
make knowledge-lint
```


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — Development loop

## Development loop

`make dev` (or `bun run dev`, `scripts/dev.sh`, `scripts/dev.ps1`) starts the
backend and the console together. The frontend runs at
<http://localhost:5174> and proxies API and RPC requests to the backend at
<http://localhost:8080>. `make clean`, the production web build, and Compose
up/down keep `./data` (worlds and the controller database). Resetting a
disposable review stack is the separately named
`scripts/review/devstack.sh clean`. Snapshot the controller database before an
upgrade with `make snapshot-panel-db`.

The default development profile binds controller, proxy and Vite listeners to
loopback. Use `bun run dev --lan` only for intentional LAN exposure. Ctrl+C
stops the owning session's process trees; child startup/exit failure stops its
peer and returns failure. `make kill-dev` no longer kills tools by process name
across unrelated checkouts. Test the launcher with `bun test scripts/dev.test.ts`.


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — What a change needs

## What a change needs

- A regression test at the closest practical seam for any fixed bug.
- Authentication and authorization fail closed. A new RPC without a permission
  mapping is incomplete.
- No secrets, credentials, generated state, customer data, server worlds or
  workstation paths in tracked source.
- Container privileges stay at what the server image needs, including operator
  overrides.
- Configuration instead of machine-specific paths or addresses.
- Compose, Docker, Helm, Terraform and release documentation updated when their
  behavior changes. OSS does not currently ship Helm or Terraform; see
  `docs/deployment-modes.md`.


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — Documentation

## Documentation

- Stable architectural decisions go in `docs/adr/`; user-facing operations go in
  `docs/`.
- Agent-facing context lives in `knowledge/`. Update the governing concept in the
  same commit as a behavior change, then run the knowledge lint.
- The published documentation under `docs/carbon-panel/src/content/docs/` is
  pinned to an application commit in `docs/website-source.json`. The site build
  takes most documentation content from that commit and the presentation from
  the current branch, so a content change needs the pin advanced by a
  maintainer. Website changes are validated with:

```bash
python3 -m unittest scripts.test_website scripts.test_landing_page scripts.test_design_system_page
python3 scripts/build_website.py
python3 scripts/check_website.py
```


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — Pull requests

## Pull requests

- Keep commits focused and use an imperative subject line.
- Say what changed for users and how you verified it.
- Let CI finish; backend, frontend, prototype and website checks all gate the
  merge.


---

# Source: docs/carbon-panel/src/content/docs/contributing.md — License

## License

Carbon Panel is licensed under the Mozilla Public License 2.0. Parts inherited
from the DiscoPanel project remain under the MIT License; see `LICENSE` and
`LICENSING.md`. New source files carry an SPDX header.


---

# Source: docs/carbon-panel/src/content/docs/faq.mdx

---
title: FAQ
description: Frequently asked questions.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


Quick answers for installing, updating and operating Carbon Panel.

<details>
  <summary>How do I update Carbon Panel?</summary>

  <details>
    <summary>Docker Compose</summary>

Use the [Compose upgrade steps](/getting-started/docker-compose/#upgrade-the-image) to snapshot the controller database and recreate the panel with the image selected in your Compose file. Keep your data and backup bind mounts. If you built a local image, see [Building from source](/getting-started/build-from-source/) before switching your image reference.

  </details>

  <details>
    <summary>Proxmox (existing guest, first-party script)</summary>

If you installed the controller inside an existing Proxmox guest using Carbon Panel's [first-party installer script](/getting-started/proxmox/), run from the guest in the directory that holds the script:

```bash
curl -fsSLO https://raw.githubusercontent.com/carbon-mine/carbonpanel/main/scripts/proxmox/install-carbon-panel.sh
less install-carbon-panel.sh
sudo bash install-carbon-panel.sh update --dir /opt/carbon-panel
```

`--dir` defaults to `/opt/carbon-panel` (or `$CARBON_PANEL_DIR`), so it can be omitted for a default install. The script detects the standard Compose names (`compose.yml`, `compose.yaml`, `docker-compose.yml`, `docker-compose.yaml`), verifies that the selected file defines `carbon-panel`, and pulls/recreates only that service while preserving bind-mounted data, backups, tmp, and your existing compose/config. If detection is ambiguous or your file lives elsewhere, pass `--compose FILE` (relative paths resolve from `--dir`). If no Compose config is found but a native systemd unit is evidenced, the script gives a safe native diagnostic instead of installing or migrating anything. The older third-party Proxmox VE Community Scripts `carbon-panel.sh` helper now returns HTTP 404; do not download or execute it. See the [Proxmox guide](/getting-started/proxmox/) for the full update path.

For a prepared Debian 13 system CT, verify the archive with `sha256sum -c carbonpanel-controller-ct.tar.zst.sha256`, then create an unprivileged CT with `--ostype debian`, `nesting` and `keyctl` enabled. The `carbon-panel-ct-firstboot.service` unit installs the controller and pins the Stable image digest from the release receipt/manifest in `compose.yml`; check readiness with `docker compose -f /opt/carbon-panel/compose.yml ps carbon-panel`. To change that pin, back up `compose.yml`, edit its image value to the newly verified digest, then run the bundled `/usr/local/share/carbon-panel/install-carbon-panel.sh update --dir /opt/carbon-panel` — the updater itself preserves the existing compose file. The CT assets are attached to the matching Stable product release; see the [Proxmox guide](/getting-started/proxmox/) for the exact archive/checksum links, the receipt command, full commands and a VM-isolation note.

  </details>

  <details>
    <summary>Source or prebuilt binary</summary>

Follow the [binary upgrade steps](/getting-started/prebuilt-binaries/#keep-your-data-during-upgrades) to snapshot and verify the configured database. Then stop the panel, replace the binary, and restart from the same working directory. See [Building from source](/getting-started/build-from-source/) if you build your own executable.

  </details>
</details>

<details>
  <summary>I'm using host networking but something is already on port 8080. How do I change the port?</summary>

Set `CARBONPANEL_SERVER_PORT=8081` in the Compose service or set `server.port` to `"8081"` in your configuration file. Recreate the panel with `docker compose up -d --force-recreate carbon-panel` and open port 8081 on the Docker host. For bridge deployments, see [Choose a network mode](/getting-started/docker-compose/#choose-a-network-mode).

</details>

<details>
  <summary>How do I set up the proxy for my servers?</summary>

Enable the proxy block in `config.yaml`, point `base_url` at your domain, and add a wildcard DNS record for it. Each server then gets `<server-name>.<base_url>` on the proxy port, which you can change on its **Routing** tab.

```yaml
proxy:
  enabled: true
  base_url: "mc.example.com"
  listen_port: 25565
```

See [Proxy routing](/guides/proxy-routing/) for DNS, transfers, rate limiting and troubleshooting.

</details>

<details>
  <summary>How do I add datapacks, resource packs or shaders to a modpack?</summary>

Open the pack in [Modpack Studio](/guides/modpack-studio/) and use the **Datapacks**, **Resource Packs** or **Shaders** tab. Each tab can search Modrinth, take a direct URL, or accept an uploaded archive. Installed entries expose the full packwiz option set: side, pin, optional, default and description.

To install a datapack into one server without a pack, use the server's **Datapacks** tab instead. See [Server datapacks](/guides/server-datapacks/).

</details>

<details>
  <summary>What is the difference between sync and bake when deploying a pack?</summary>

- **Sync** sets `PACKWIZ_URL` on the server; the server image fetches the pack on every start. Mods, datapacks, resource packs, shaders and overrides all arrive, and `side` is honored.
- **Bake** downloads the pack into the server's data directory. Mods go to `mods/` and datapacks to `<world>/datapacks/`. Client-side content is not written to the server.

See [Deploy to a server](/guides/modpack-studio/#deploy-to-a-server).

</details>

<details>
  <summary>Why did CurseForge export refuse to build?</summary>

CurseForge manifests need numeric project and file IDs. If any mod or content entry has no CurseForge ID, Carbon Panel refuses instead of shipping a partial pack and lists every item it cannot carry. Remove those entries or export as `.mrpack`, packwiz or an instance archive, which do not need CurseForge IDs.

</details>

<details>
  <summary>Why does my empty server freeze or stop?</summary>

That is the sleep configuration on the server's **Settings** page. **Freeze on Idle** suspends the container in memory; **Deep Sleep on Idle** stops it and releases the memory. Both wake on a player join through the proxy. Disable the option or raise the timeout if you want the server to stay up. See [Sleep and wake](/guides/sleep-and-wake/).

</details>

<details>
  <summary>How do I back up my servers?</summary>

Create a **Backup** task in your server's Tasks tab. It archives your world data on a schedule (safely, even while the server is running) and prunes old backups based on the retention rules you set. See the [Server Backups guide](/guides/backups/) for full details, including how to restore.

</details>

<details>
  <summary>How do I get an API key from Curseforge?</summary>

Go to https://console.curseforge.com/#/api-keys

</details>

<details>
  <summary>Why can't I change my RAM allocation in the server JVM config?</summary>

RAM maximums are adjusted via the Memory field in the overview section. It is done this way so that the minecraft docker container can have some amount of RAM available to handle all the other things it needs to do other than just run a minecraft server. The JVM allocation is then computed from the Memory value it is given to have enough space.

</details>

<details>
  <summary>Where do I find my logs?</summary>

In Settings → Logs.

</details>

<details>
  <summary>I'm using Simple Voice Chat or Square/Dynmap and I want to expose that port. How do I do that?</summary>

This is best done using the 'Additional Ports' section of the overview tab of the server you want to adjust. At current there is no reverse proxy built into Carbon Panel for these, but Simple Voice Chat does have its own implementation that you should check out.

</details>

<details>
  <summary>How do I stop Carbon Panel from updating my servers?</summary>

  <details>
    <summary>Curseforge</summary>

Jump to the Curseforge config options of the desired server and edit the `CF_URL`, `CF_FILE_ID`, or `CF_FILENAME_MATCHER` fields to pin a specific version.

For example, to pin ATM10 to v2.42:
- `CF_URL`: `https://www.curseforge.com/minecraft/modpacks/all-the-mods-10/files/6378501`
- `CF_FILE_ID`: `6378501`
- `CF_FILENAME_MATCHER`: `2.42`

More info in the [itzg/docker-minecraft docs](https://docker-minecraft-server.readthedocs.io/en/latest/).

  </details>

  <details>
    <summary>Modrinth</summary>

Refer to the [itzg/docker-minecraft docs](https://docker-minecraft-server.readthedocs.io/en/latest/types-and-platforms/mod-platforms/modrinth-modpacks/#modpack-version).

  </details>
</details>

<details>
  <summary>Carbon Panel keeps deleting the mods I upload. How do I stop it?</summary>

  <details>
    <summary>Curseforge</summary>

If you're uploading a new mod, you can do it via:

- A download repo via the `CF_DOWNLOADS_REPO` environment variable — just download the mods you want to that folder.
- The `CURSEFORGE_FILES` environment variable using the project ID and file ID for the mod you want.
  - For example, to add Distant Horizons v2.45-b, you would set `508933:7375285`.

Both options are configured in the **Docker Container Overrides** section of the Overview tab. They are not currently exposed in the normal config options but are useful nonetheless.

  </details>

  <details>
    <summary>Modrinth</summary>
    Check [here](https://docker-minecraft-server.readthedocs.io/en/latest/types-and-platforms/mod-platforms/modrinth-modpacks/).
  </details>
</details>

<details>
  <summary>Failed to start server: [failed_precondition] ... etc</summary>

This is usually a permissions issue. Carbon Panel runs Minecraft server containers as `PUID:GID 1000:1000` by default, so if that user/group doesn't have access to Carbon Panel's install directory, you'll hit this error. Use `ls -la` to check permissions, `chown` to change ownership, and `chmod` to adjust permissions.

</details>

<details>
  <summary>Issues related to Fuego, Curseforge API, or download errors in the server console</summary>

These are likely not something we can help with. Either your DNS isn't working properly, Curseforge's API is having issues, or your connection to Curseforge is otherwise blocked (e.g. by a firewall).

</details>

<details>
  <summary>My curseforge API key isn't working.</summary>

Sometimes it takes a day or two for the key to start working in Carbon Panel when it works fine via curl or Postman. Sometimes it helps remaking the key once or twice too.
</details>

<details>
  <summary>Carbon Panel ran out of memory or failed when uploading a file</summary>

Try uploading the file using `scp` or `ftp` to move it directly into the folder it needs to be in.

**Make sure the file has the right permissions so Carbon Panel can read and write to it.**

</details>

<details>
  <summary>Does Carbon Panel have a widget?</summary>

Yep! We have a Glance widget. It's in the community repo but not yet merged at time of writing.

[Found here](https://github.com/glanceapp/community-widgets/pull/263)

See the community widget link above for its current appearance and setup instructions.

</details>


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx

---
title: Building from Source
description: Build Carbon Panel from source code.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Prerequisites

## Prerequisites

Carbon Panel manages Minecraft servers as Docker containers, so Docker is required both at build time and runtime.

- **Go** at the version declared by `go.mod`
- **Bun** at the version recorded in `toolchain-versions.json`
- **Docker** (also used to run [buf](https://buf.build/) for protobuf code generation)
- **Make**


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Build steps

## Build steps

```bash
# Clone the repo
git clone https://github.com/carbon-mine/carbonpanel.git
cd carbonpanel

# Install the pinned frontend dependencies used to format generated code
cd web/carbon-panel && bun install --frozen-lockfile && cd ../..

# Generate protobuf code (Go + TypeScript) via Docker buf, then build frontend
make gen
cd web/carbon-panel && bun run build && cd ../..

# Build the Go binary with embedded frontend
go build -o carbon-panel ./cmd/carbon-panel
```

The `//go:embed` directives bake the frontend build into the binary so it serves the UI without a separate web server.

The container build defaults to the Go, Bun and Buf versions recorded in
`toolchain-versions.json`. Operators can explicitly select compatible images
using the `GO_IMAGE`, `BUN_IMAGE` and `BUF_IMAGE` Docker build arguments.
Version tags are not immutable digests; use digest-pinned image references when
your deployment requires immutable inputs.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Run a locally built image with Compose

## Run a locally built image with Compose

From the repository root, build the image:

```bash
docker build -f docker/Dockerfile.carbon-panel -t carbon-panel:local .
```

In `docker-compose.yml`, set `image: carbon-panel:local`. Review the [network and storage settings](/getting-started/docker-compose/) before starting it with `docker compose up -d --pull never`.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Live development (hot reloading)

## Live development (hot reloading)

For active development with live reload for both backend and frontend:

```bash
# Using Bun (Recommended):
bun run dev

# Or using Make:
make dev

# Or Windows (PowerShell):
.\scripts\dev.ps1

# Or Linux/macOS (Bash):
./scripts/dev.sh
```

- **Frontend (Vite HMR)**: `http://localhost:5174`
- **Backend API**: `http://localhost:8080`

The development profile binds to loopback by default. Select `bun run dev --lan`
explicitly to expose development listeners to the LAN. Ctrl+C stops only the
process trees owned by that session; a child failure stops its peer.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Running

## Running

```bash
# Using default config (config.yaml in the working directory, ./config or
# /etc/carbon-panel if it exists, otherwise defaults)
./carbon-panel

# Or name a config file, or a directory containing config.yaml
./carbon-panel -config /path/to/config.yaml
./carbon-panel -config /path/to/config-directory
```

When `-config` is given, the panel reads only that location and stops with an error if the file, or the directory's `config.yaml`, is missing. It does not fall back to defaults.

All config options can also be set via environment variables with the `CARBONPANEL_` prefix. For example, `server.port` becomes `CARBONPANEL_SERVER_PORT`. Environment variables take precedence over the config file.

:::tip[Host path mapping]
When running the binary directly on a host (not in a Docker container), no path translation is needed: the Docker daemon sees the same filesystem the panel does, and the directories are used as-is. `CARBONPANEL_DATA_DIR` and `CARBONPANEL_HOST_DATA_PATH` are legacy overrides and are not required.

The default data directory is `./data` relative to the working directory. To change it, set `CARBONPANEL_STORAGE_DATA_DIR` or add this setting to `config.yaml`:

```yaml
storage:
  data_dir: /your/path
```
:::

For all available configuration options, see [Configuration](/configuration/).


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx

---
title: Docker Compose
description: Deploy Carbon Panel using Docker Compose.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Steps } from '@astrojs/starlight/components';
import YamlExample from '../../../components/YamlExample.astro';
import dockerCompose from '../../../../../../docker-compose.yml?raw';

<span id="prerequisites" />

Run Carbon Panel on a Linux Docker host with [Docker Engine](https://docs.docker.com/engine/install/) and the [Docker Compose plugin](https://docs.docker.com/compose/install/linux/). The example pulls the published Stable image and uses host networking. You can change the paths and networking before starting it.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Install and start

## Install and start

Save the example as `compose.yaml` in a dedicated directory. Run the Compose commands from that directory.

<span id="compose-file" />
<YamlExample code={dockerCompose} title="compose.yaml" />

<Steps>
1. Check the host paths under `volumes`. The defaults store server worlds and the panel database in `/opt/carbon-panel/data` and backups in `/opt/carbon-panel/backups`. See [Volume paths](#volume-paths) if you need to change them.

2. Validate the file, start the panel, and check its status.

   ```bash
   docker compose config --quiet
   docker compose up -d
   docker compose ps carbon-panel
   ```

3. Open `http://YOUR-HOST:8080` in a browser, using the Docker host's address, and create the first local administrator. If the panel does not start, run `docker compose logs --tail 100 carbon-panel` and see [Troubleshooting](/troubleshooting/#the-panel-does-not-start).
</Steps>

The Docker socket gives the panel control of the daemon so it can manage Minecraft containers. Run the panel on a Docker host you trust. Restrict access to a trusted network for first-time setup and serve the admin UI over HTTPS before exposing it externally.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Choose an image

## Choose an image

The example uses Docker Hub. To use GHCR, replace the `image` value with the matching reference.

- **Docker Hub**
  Stable `carbonmine/carbon-panel:stable`
  Nightly `carbonmine/carbon-panel:nightly`
- **GitHub Container Registry**
  Stable `ghcr.io/carbon-mine/carbonpanel:stable`
  Nightly `ghcr.io/carbon-mine/carbonpanel:nightly`

Use an exact release tag or digest to keep a deployment on one build. The [release guide](https://github.com/carbon-mine/carbonpanel/blob/main/docs/releases.md#container-channels) explains moving aliases.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Choose a network mode

## Choose a network mode

Host mode binds directly to the Docker host. For bridge mode, replace `network_mode: host` on the `carbon-panel` service with this block at the same indent.

```yaml
ports:
  - "8080:8080"
```

The panel joins its managed Docker network so it can reach Minecraft containers. It publishes their direct game ports itself. If the [hostname proxy](/guides/proxy-routing/) listens on TCP 25565 in the panel, add `"25565:25565/tcp"` to the `ports` list. Publish the port your proxy actually listens on.

If host port 8080 is in use, set `CARBONPANEL_SERVER_PORT=8081` in host mode. In bridge mode, publish `"8081:8080"` to change the host port and keep the panel listener at 8080.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Volume paths

## Volume paths

| Container path | Example host path | What it holds |
| --- | --- | --- |
| `/app/data` | `/opt/carbon-panel/data` | Panel database and managed Minecraft server data. Keep this on persistent, writable storage. |
| `/app/backups` | `/opt/carbon-panel/backups` | Backup output in the shipped configuration. |
| `/app/tmp` | `/tmp/carbon-panel` | Temporary files. |

Change the **left** side of a bind mount to use a different directory on the Docker host. Keep the container path on the right. For example, with `/srv/minecraft/data:/app/data`, the panel sees `/app/data/servers/x` and requests `/srv/minecraft/data/servers/x` from the Docker daemon.

The panel normally detects this mapping at startup. It refuses a missing, read-only, tmpfs, or unwritable data mount. `CARBONPANEL_HOST_DATA_PATH` and `CARBONPANEL_DATA_DIR` are legacy fallbacks for deployments where the panel cannot inspect its own mount table. If you are using SELinux, see the [bind-mount labeling guidance](https://docs.docker.com/engine/storage/bind-mounts/#configure-the-selinux-label) before changing labels on dedicated data directories.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Configure the panel

## Configure the panel

Set individual settings under `environment`. To use a config file, create `config.yaml` beside `compose.yaml` and add `./config.yaml:/app/config.yaml:ro` under the panel service's existing `volumes`. Environment variables take precedence.

Local sign-in is enabled by default. To enable self-registration, set `CARBONPANEL_AUTH_LOCAL_ALLOW_REGISTRATION=true` in the service's environment. See [Configuration](/configuration/) for the file format and [OIDC administrator linking](/guides/oidc/admin-linking/) before adding single sign-on to an existing installation.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Stopping, upgrades and rollback

## Stopping, upgrades and rollback

Use `docker compose stop carbon-panel` to stop the panel, or `docker compose down` to remove its container. Both leave the host bind mounts in place. Avoid the volume-removal option for ordinary shutdown, since it removes named volumes you may add to the project.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Upgrade the image

### Upgrade the image

Keep a backup of your Compose file. Before pulling, record the running image’s repository digest or exact release tag so you can roll back. Moving aliases such as `stable` can point to a different image after the upgrade. Before upgrading, use the upgrade script from a Carbon Panel repository checkout. If you saved just the Compose example above, pass the path to that file with `--compose`. Pass the **host** source of `/app/data` with `--data-dir`. Install `sqlite3` or Python 3 with SQLite support on the host for an online database snapshot.

The helper expects the database at `<data-dir>/carbon-panel.db`. If you set a custom `database.path`, take an explicit snapshot with `bash scripts/snapshot-panel-db.sh --data-dir <host-data-directory> --db <host-database-path>` using the [database runbook](https://github.com/carbon-mine/carbonpanel/blob/main/docs/runbook-panel-db-restore.md#upgrade-snapshot-named-operator-script), then follow the target release’s upgrade steps.

```bash
# From the repository checkout. Change both paths to match your installation.
bash scripts/compose-upgrade.sh --compose /srv/carbon-panel/compose.yaml --data-dir /opt/carbon-panel/data
bash scripts/compose-upgrade.sh --compose /srv/carbon-panel/compose.yaml --data-dir /opt/carbon-panel/data --apply
```

The first command previews the steps. The second snapshots the controller database and then pulls the image selected by the Compose file. For an install pinned to a version or digest, update the image reference to the intended release before applying. If a snapshot fails, the script stops before recreating the container.

After startup, verify the server list and check that an existing server can still start and load its world. Check [the release notes](https://github.com/carbon-mine/carbonpanel/releases) for version-specific upgrade requirements.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Roll back deliberately

### Roll back deliberately

To revert an image change, set the image to the previous release tag or digest you recorded and follow the applicable release guidance. If database recovery is also needed, stop the panel and follow the [database restore runbook](https://github.com/carbon-mine/carbonpanel/blob/main/docs/runbook-panel-db-restore.md). The rollback helper previews the copy by default. Review the source snapshot and destination before applying it. Restore the controller database separately from worlds and server backups.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx

---
title: Prebuilt Binaries
description: Install Carbon Panel from prebuilt release binaries.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}

<span id="prerequisites" />
<span id="download" />


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx — Choose and verify a download

## Choose and verify a download

The panel uses Docker to manage Minecraft servers. Install [Docker Engine](https://docs.docker.com/engine/install/) and make sure the user running the panel can reach it. Linux is the fully supported and tested deployment platform.

1. Open [GitHub Releases](https://github.com/carbon-mine/carbonpanel/releases) and choose a Carbon Panel release.
2. Download its `checksums.txt` and the archive for your operating system and CPU.

   | Platform | Archive name |
   | --- | --- |
   | Linux (x86-64 or ARM64) | `carbon-panel_v<VERSION>_linux_<ARCH>.tar.gz` |
   | macOS (Intel or Apple silicon) | `carbon-panel_v<VERSION>_darwin_<ARCH>.tar.gz` |
   | Windows (x86-64) | `carbon-panel_v<VERSION>_windows_amd64.zip` |

   Use `amd64` for x86-64 and Intel, or `arm64` for ARM64 and Apple silicon. Replace `<VERSION>` with the chosen release version.
3. [Verify the archive checksum](https://github.com/carbon-mine/carbonpanel/blob/main/docs/releases.md#downloads) before extracting it.

<span id="running" />


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx — Start the panel

## Start the panel

Run the executable from the extracted directory. Use the same working directory on subsequent starts so the panel can find existing data.

```bash
./carbon-panel
```

On Windows, run `.\carbon-panel.exe` from PowerShell. Open `http://localhost:8080` on the host and create the first administrator.

The panel reads `./config.yaml` when present. You can name another file with `-config /path/to/config.yaml`, or a directory containing `config.yaml` with `-config /path/to/config-directory`. If nothing is found at the `-config` path, the panel stops with an error instead of starting on defaults. See [Configuration](/configuration/) for environment overrides.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx — Keep your data during upgrades

## Keep your data during upgrades

The server data directory (`storage.data_dir`) defaults to `./data`. The controller database has a separate setting, `database.path`, which defaults to `./data/carbon-panel.db`. Resolve relative paths from the panel's working directory and check both settings before upgrading.

Read the target release's upgrade notes. Obtain the snapshot helper from a Carbon Panel checkout at the installed version. On the install host, run it with Bash and SQLite or Python 3 with SQLite support. Pass the real data directory and database file as absolute paths:

```bash
bash scripts/snapshot-panel-db.sh --data-dir /absolute/path/to/data --db /absolute/path/to/carbon-panel.db
```

Before replacing the executable, [verify the snapshot](https://github.com/carbon-mine/carbonpanel/blob/main/docs/runbook-panel-db-restore.md#verifying-snapshots-without-restoring) with SQLite or Python 3. Proceed only if the integrity check prints `ok`.

Stop the panel, replace the executable, then restart from the same working directory with the existing config. Keep the verified snapshot, data and backups. For recovery, see the [database runbook](https://github.com/carbon-mine/carbonpanel/blob/main/docs/runbook-panel-db-restore.md).


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx

---
title: Proxmox (prepared CT or existing guest)
description: Install the Carbon Panel controller in an existing Proxmox LXC or VM or in a prepared Debian system CT, using the first-party installer script.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}

This guide covers two paths: a **prepared Debian 13 system CT** that you import and boot, and an **existing Linux guest** (Proxmox LXC or VM, including Ubuntu) where you run Carbon Panel's first-party installer script yourself. Both use the same installer and the same data-preserving update flow. This guide does **not** provision a Proxmox host, create the guest, or change host security settings; you prepare and secure the guest yourself.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Prerequisites

## Prerequisites

- A [Proxmox VE](https://www.proxmox.com/en/proxmox-virtual-environment/overview) host where you can create and manage a guest
- For the existing-guest installer, a compatible Linux LXC or VM (such as Debian or Ubuntu) with:
  - [Docker Engine](https://docs.docker.com/engine/install/) and Docker Compose v2 (`docker compose`)
  - Network access to [Docker Hub](https://hub.docker.com/r/carbonmine/carbon-panel) or [GitHub Container Registry](https://github.com/orgs/carbon-mine/packages/container/package/carbonpanel)
  - Persistent storage for `/opt/carbon-panel` (or your chosen install directory)
  - Permission to run Docker commands (typically root or a user in the `docker` group)

:::note[Docker inside LXC]
Running Docker inside an LXC depends on your Proxmox/LXC configuration and kernel features. Carbon Panel does not require or apply privileged LXC settings, nesting changes, or AppArmor/seccomp relaxations. Use a guest configuration that meets your security requirements and supports Docker.
:::

:::caution[Guest-local Docker socket]
The generated `compose.yml` mounts `/var/run/docker.sock` because Carbon Panel manages Minecraft server containers through the guest-local Docker daemon. Control of the panel container therefore implies control of Docker on that guest. Keep the panel on a trusted network, set strong credentials, and treat the guest as dedicated to Carbon Panel.
:::


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Prepared Debian 13 system CT (controller-ct)

## Prepared Debian 13 system CT (controller-ct)

A prebuilt **system container template** is an ordinary Debian 13 amd64 LXC root filesystem archive, not an OCI application image. The current controller CT ships with a **pinned Stable controller image**, not a moving tag. The embedded `metadata.json` records the exact controller image digest and the CT artifact version; it does not declare a Stable release number field. Read that receipt for the build you downloaded instead of relying on a digest copied into a guide. A VM remains the stronger-isolation choice when you need live migration, a different kernel or storage layout, or maximum separation. Docker and Proxmox configurations vary — verify the feature requirements below against your own host rather than assuming every combination is supported.

:::note[Template availability]
The prepared template is a **preview** that pins the Carbon Panel 2.2.1 Stable controller. The build verifies the archive and first-boot behavior in fixtures. Native Proxmox import and boot qualification is pending. Download the template files from the [Carbon Panel 2.2.1 release](https://github.com/carbon-mine/carbonpanel/releases/tag/carbonpanel-v2.2.1):

- [Template archive](https://github.com/carbon-mine/carbonpanel/releases/download/carbonpanel-v2.2.1/carbonpanel-controller-ct.tar.zst)
- [SHA-256 sidecar](https://github.com/carbon-mine/carbonpanel/releases/download/carbonpanel-v2.2.1/carbonpanel-controller-ct.tar.zst.sha256)
- [Package receipt](https://github.com/carbon-mine/carbonpanel/releases/download/carbonpanel-v2.2.1/package-receipt.json) for Debian and Docker package provenance

To fetch the template from GHCR, pull the verified CT attachment.

```bash
oras pull ghcr.io/carbon-mine/carbonpanel@sha256:bf624c9b08884dffccae3c20e7e36b35f1e7d2681794bdecb444c3cf04170657
```
:::


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Verify and import the template

### Verify and import the template

Check the archive against its sidecar on the Proxmox host before importing anything. Run this from the directory containing both files; do not import a template whose checksum is missing or disagrees.

```bash
sha256sum -c carbonpanel-controller-ct.tar.zst.sha256
```

Read the embedded receipt to confirm the exact controller pin this build ships. This reads one file from the archive without extracting it:

```bash
tar --zstd -xOf carbonpanel-controller-ct.tar.zst ./usr/share/carbon-panel/metadata.json
```

Import the archive into a Proxmox storage. The easiest GUI path is *Datacenter → storage → CT Templates → Download from URL*: paste the verified release asset URL

```text
https://github.com/carbon-mine/carbonpanel/releases/download/carbonpanel-v2.2.1/carbonpanel-controller-ct.tar.zst
```

Expand the advanced options, select **SHA-256**, and paste the digest from the sidecar (for example, `cut -d' ' -f1 carbonpanel-controller-ct.tar.zst.sha256`) rather than a digest copied from prose. Proxmox implements URL download for CT template content and the SHA-256 checksum field in its storage UI/API ([ContentView.js](https://github.com/proxmox/pve-manager/blob/master/www/manager6/storage/ContentView.js), [Storage/Status.pm](https://github.com/proxmox/pve-storage/blob/master/src/PVE/API2/Storage/Status.pm)). If manual transfer is required, use *CT Templates → Upload* with the same archive and sidecar instead. There is no `pvesm download-url` CLI subcommand.

In the GUI create a CT from that template with **Unprivileged** enabled and **Nesting** and **keyctl** enabled in *Options → Features* before first start, set an SSH public key for root, attach the network, then start the CT. These two features are required for Docker inside an unprivileged LXC; do not enable privileged mode, do not disable AppArmor or seccomp, and do not add broad mount or FUSE permissions.

Equivalent CLI. Assign the four variables for your site, then the commands are pasteable:

```bash
CTID=100                       # your unique, cluster-wide CT ID (>= 100)
CT_STORAGE=local-lvm           # storage that holds the CT root disk
CT_BRIDGE=vmbr0                # your Proxmox host bridge
CT_SSH_KEY=/root/.ssh/id_rsa.pub   # public key installed for root

pct create "$CTID" local:vztmpl/carbonpanel-controller-ct.tar.zst \
  --ostype debian --unprivileged 1 \
  --features keyctl=1,nesting=1 \
  --ssh-public-keys "$CT_SSH_KEY" \
  --rootfs "${CT_STORAGE}:16" --memory 2048 --swap 512 \
  --net0 "name=eth0,bridge=${CT_BRIDGE},ip=dhcp" \
  --hostname carbon-panel --start 1
pct status "$CTID"
```

`--ostype debian` must match the guest's `/etc/os-release`; Proxmox refuses to start a CT when the configured OS type disagrees with the detected one.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — First boot and readiness

### First boot and readiness

The built CT's first boot runs `carbon-panel-ct-firstboot.service`, which installs the controller from the bundled first-party installer and pins the verified Stable image reference in `/opt/carbon-panel/compose.yml`. Check the unit, then the controller:

```bash
pct exec "$CTID" -- systemctl status carbon-panel-ct-firstboot.service
pct exec "$CTID" -- journalctl -u carbon-panel-ct-firstboot.service -n 50 --no-pager
pct exec "$CTID" -- docker compose -f /opt/carbon-panel/compose.yml ps carbon-panel
curl -fsS "http://${CT_GUEST_IP}:8080/"   # set CT_GUEST_IP to the CT address
```

Confirm that the `image:` value in `compose.yml` matches the digest in the receipt you verified before first boot. Keep the controller's data on the CT's storage-backed root filesystem or a managed mount point with `backup=1`. Proxmox `vzdump` does not back up bind or device mount points, and their host source paths must not contain symlinks.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Upgrade and preservation

### Upgrade and preservation

Controller upgrades stay version-neutral and data-preserving, but the first-party updater **preserves an existing `compose.yml`** and only pulls/recreates the `carbon-panel` service. To move to a newer verified pin, you must intentionally replace the image reference yourself. Take a controller database snapshot first, then:

```bash
pct exec "$CTID" -- cp /opt/carbon-panel/compose.yml /opt/carbon-panel/compose.yml.bak
# Edit /opt/carbon-panel/compose.yml inside the CT: set image: to the verified pin in the new receipt.
pct exec "$CTID" -- sudo bash /usr/local/share/carbon-panel/install-carbon-panel.sh update --dir /opt/carbon-panel
```

The bundled installer is the same first-party script used by the existing-guest path; the prepared CT ships it at `/usr/local/share/carbon-panel/install-carbon-panel.sh`. The updater preserves `data/`, `backups/`, `tmp/`, your compose file and `config.yaml`; only the `carbon-panel` service is recreated. If the edited pin is wrong, restore `compose.yml.bak` and re-run the updater. For a guest-level rollback, take a Proxmox snapshot when the storage supports it (`pct snapshot "$CTID" <name>`, `pct rollback "$CTID" <name>`). Do not delete volumes or bind mounts to "reset" an install.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Install (inspect, then run)

## Install (inspect, then run)

Run these commands **inside the guest**, not on the Proxmox host shell. Download the script, inspect it, then run it:

```bash
curl -fsSLO https://raw.githubusercontent.com/carbon-mine/carbonpanel/main/scripts/proxmox/install-carbon-panel.sh
less install-carbon-panel.sh
sudo bash install-carbon-panel.sh --image carbonmine/carbon-panel:stable
```

By default the script:

- Installs to `/opt/carbon-panel`
- Creates `data`, `backups`, and `tmp` directories if they do not exist
- Writes `compose.yml` **only if no standard Compose file already exists** in the install directory (`compose.yml`, `compose.yaml`, `docker-compose.yml`, `docker-compose.yaml`); existing compose/config are preserved
- Uses host networking and bind mounts for `/app/data`, `/app/backups`, and `/app/tmp`
- Pulls the image and starts the `carbon-panel` container with `docker compose pull` then `docker compose up -d`

Once complete, Carbon Panel is accessible at **http://\<guest-ip\>:8080** (default port).

Use `--dir /srv/carbon-panel` to change the install directory, or `--image ghcr.io/carbon-mine/carbonpanel:stable` to pull Stable from GHCR.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Update

## Update

To update the controller while preserving existing deployment data, compose customizations, and config, run in the guest from the directory that holds the script:

```bash
curl -fsSLO https://raw.githubusercontent.com/carbon-mine/carbonpanel/main/scripts/proxmox/install-carbon-panel.sh
less install-carbon-panel.sh
sudo bash install-carbon-panel.sh update --dir /opt/carbon-panel
```

The script detects the standard Compose names in `--dir` (`compose.yml`, `compose.yaml`, `docker-compose.yml`, `docker-compose.yaml`), including the `docker-compose.yml` shipped in this repository. It requires the `carbon-panel` service to be defined in the selected file before pulling or recreating it, and refuses when several standard names are present rather than guessing which deployment to touch.

If your Compose file lives elsewhere, select it explicitly; the config may sit outside the data directory and relative paths resolve from `--dir`:

```bash
sudo bash install-carbon-panel.sh update --dir /opt/carbon-panel --compose /etc/carbon/docker-compose.yml
```

`--dir` defaults to `/opt/carbon-panel` or `$CARBON_PANEL_DIR`.

The update path pulls the selected image and recreates only the `carbon-panel` service (`docker compose pull && docker compose up -d`) without deleting bind-mounted data, backups, or tmp files. Before upgrading, consider a controller database snapshot as described in [Docker Compose](/getting-started/docker-compose/).

If no Compose config is found but a native `carbon-panel` systemd unit is evidenced, the script stops with a diagnostic pointing to the controller's [Prebuilt binaries](/getting-started/prebuilt-binaries/) guide and the repository [Releases](https://github.com/carbon-mine/carbonpanel/releases) page. It does not install, migrate, or run a third-party updater for a native install. The former third-party Proxmox VE Community Scripts `carbon-panel.sh` helper is no longer available (its download returns HTTP 404); do not download or execute it.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Existing deployments and data

## Existing deployments and data

- **Preserved:** `data/`, `backups/`, `tmp/`, and any existing standard-name Compose file (`compose.yml`, `compose.yaml`, `docker-compose.yml`, `docker-compose.yaml`) or `config.yaml` in the install directory.
- **Not overwritten:** re-running `install` leaves an existing standard-name Compose file unchanged.
- **Not touched:** this script does not delete Docker volumes or bind mounts, and does not modify Proxmox host configuration.

If you previously used the third-party Proxmox VE Community Scripts helper, your existing container/data remain where that helper placed them. Its `carbon-panel.sh` download now returns HTTP 404, so do not fetch or run it. This first-party script is a supported path for **existing prepared guests** and for future installs you manage with this repository's script; a native systemd install is updated through the controller's Prebuilt binaries guide and repository Releases instead.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Sizing guidance

## Sizing guidance

**CPU** — A single Minecraft server (vanilla or modded) rarely exceeds 400% (4 cores). While up to 4 cores per server is recommended for optimal performance, you can start with 4 cores and increase as needed.

**RAM** — Vanilla servers may only need a few GB, but heavily modded servers average 10 GB+ per instance, especially with multiple players. Size the guest for the panel plus the Minecraft servers you plan to run.

**Disk** — Depends on what you plan to run and for how long. 40–80 GB is a reasonable starting point for a small setup and can be expanded later.

For all available configuration options, see [Configuration](/configuration/).


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx

---
title: Server Backups
description: Schedule automatic world backups with retention policies using the built-in Backup task.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Aside } from '@astrojs/starlight/components';

Use a **Backup** task to archive a Minecraft world on demand or on a schedule. Retention settings control when old archives are removed.

Backups cover the server files your task selects. Before a panel upgrade, also [snapshot the controller database](https://github.com/carbon-mine/carbonpanel/blob/main/docs/runbook-panel-db-restore.md#upgrade-snapshot-named-operator-script).


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Creating a backup task

## Creating a backup task

1. Open your server and go to the **Tasks** tab.
2. Click **New Task** and select the **Backup** task type.
3. Configure what to back up and how long to keep backups (see below).
4. Pick a schedule — a cron expression (e.g. `0 0 * * *` for daily at midnight), a fixed interval, or a one-time run.
5. Create the task. You can also trigger it immediately with the **Run Now** button.

Every run is recorded in the task's execution history, including the archive name, file count, size, duration, and how many old backups were pruned.


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — What gets backed up

## What gets backed up

Leave **Paths to Include** empty to back up the server directory, subject to backup exclusions. This includes the world and its dimension files, including separate `world_nether` and `world_the_end` directories when present.

To back up a custom selection, enter comma-separated paths relative to the server directory. This replaces the default selection. Include every world or dimension directory you want to keep:

```
world, world_nether, world_the_end, server.properties, config
```

Paths that don't exist yet (for example, a dimension that hasn't generated) are skipped and noted in the task output rather than failing the backup.

<Aside type="note">
For a running server, the task reports **verified quiesced** when it confirms both save pause and flush, or **crash-consistent** when it cannot. It reports failures to resume saving. Turn off **Require Server Online** to back up an offline server.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Backup options

## Backup options

| Option | What it does |
|---|---|
| **Backup Name** | Filename prefix for the archives. Defaults to the task name. |
| **Paths to Include** | Comma-separated paths relative to the server directory. Empty selects the server directory subject to exclusions. |
| **Compress Archive** | Compresses archive contents. Disable for faster backups that use more disk. |
| **Retention (days)** | Backups older than this are deleted after each run. `0` = keep forever. |
| **Min Backups** | Age-based expiry never reduces the backup count below this. The most recent backup is always kept. |
| **Max Backups** | Hard cap on the number of backups, oldest deleted first. `0` = unlimited. Takes precedence over Min Backups. |

Retention is scoped to the task's backup name, so multiple backup tasks for the same server (e.g. an hourly world backup and a weekly full backup) never prune each other's archives.


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Where backups are stored

## Where backups are stored

Backups are written as `.zip` files to Carbon Panel's backup directory, grouped per server:

```
<backup_dir>/<server_folder>/<backup_name>_<timestamp>.zip
```

The backup directory is set by `storage.backup_dir` in `config.yaml` (default `./backups`), or the `CARBONPANEL_STORAGE_BACKUP_DIR` environment variable. If you run Carbon Panel in Docker, make sure it's mounted as a volume so backups survive container recreation:

```yaml
volumes:
  - ./backups:/app/backups
```

<Aside type="caution">
Keep your backup directory on different storage than your server data if you can — a backup on the same failing disk isn't much of a backup.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Restoring a backup

## Restoring a backup

1. In the **World Library**, use **Unbind** on each binding for this server. Unbinding removes the library association and leaves the live files in place.
2. Open the server's **Backups** tab and choose **Restore** for the archive you want to use.
3. Confirm that you want to replace the current world data. Carbon Panel verifies the archive and stops a running server before restoring it.

If Carbon Panel finds an active binding, it refuses the restore before stopping the server or changing world files. After unbinding, retry the same backup.

<Aside type="note">
Backups created with default settings contain the world folder(s) at the archive root, so extracting into the server directory puts everything back where it belongs.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx

---
title: AI assistant integration (MCP)
description: Connect an AI assistant to a self-hosted Carbon Panel with a pinned MCP image and an expiring API token.
---
{/*
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/}

:::caution[Public installation pending]
The public registry listing and an anonymous GHCR pull must both be available
before you can use the official setup template below. Check the exact registry
name `io.github.athNdev/carbon-panel`.
:::

Carbon Panel includes a read-first Model Context Protocol (MCP) stdio gateway.
The gateway's OCI package has its own version and release workflow.
[Distribution decision](https://github.com/carbon-mine/carbonpanel/blob/main/docs/adr/0034-mcp-server-distribution.md)

The gateway mounts the generated **218-tool combined catalogue**. The
controller has 264 declared RPCs across 28 proto services and
254 mounted/reachable RPCs across 27 services. The strict gate verifies the
207 supported operations. The audit matrix documents 85 excluded operations
and their equivalents where available.

Use `get_server` for per-server status and cached CPU, memory, disk, TPS and
player telemetry when the controller has a sample. It requires `servers/read`
on that server.

`list_staged_config_changes` requires `server_config/read` on the selected
server. It returns rollout status and scheduling metadata, with an optional
status filter and a result limit of 1 to 100. It omits saved config payloads.
This tool requires a controller with `StagedConfigService`.


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Choose the panel build first

## Choose the panel build first

Connect to your existing authentication-enabled panel and record its version
and commit for the compatibility check. For a new panel, install a separate
Stable instance and create the first administrator account before connecting
MCP. Preserve any existing panel, worlds and database.
[Docker Compose](../../getting-started/docker-compose/) · [Prebuilt binaries](../../getting-started/prebuilt-binaries/)

Choose any panel upgrade or channel change separately and follow the panel
upgrade procedure with backups.


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Pin the official artifact

## Pin the official artifact

Look up the exact registry name and version, copy the OCI package identifier
with its `sha256` digest, and confirm you can pull that digest anonymously.
The manifest in the source tree carries a placeholder digest for the
publication workflow. [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.athNdev%2Fcarbon-panel)


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Create a dedicated API token

## Create a dedicated API token

The gateway verifies that panel authentication is enabled and checks the API
token's identity at startup. Create a dedicated account with `servers:read` on
the servers you want to list. Grant `files:read` for file calls and
`backups:read` for backup calls on those servers as needed. An API token
inherits its owner's grants, so mint an expiring `dp_` token from that
account.

Supply the token through the client's secret store or private environment
configuration as `CARBONPANEL_TOKEN`. Keep the value out of shell arguments,
logs and source control.


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Client configuration

## Client configuration

Use a Docker runtime that can launch Linux containers from your MCP client.

- **Windows** uses Docker Desktop with the WSL 2 backend and Linux containers.
- **macOS** uses Docker Desktop. The digest selects a Linux image for Apple
  Silicon or Intel.
- **Linux** uses Docker Engine. Run `docker` from the same account as the MCP
  client and restrict access to any client configuration containing a token.

Use a controller URL reachable from the MCP container. This example starts
the official image on a shared Compose bridge network. Replace the network,
token placeholders with your own values. Set `<VERIFIED_MCP_OCI_REFERENCE>` to the digest-pinned package listed in the MCP Registry after you verify an anonymous pull.

```json
{
  "mcpServers": {
    "carbon-panel": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "--network", "<COMPOSE_NETWORK>",
        "-e", "CARBONPANEL_URL",
        "-e", "CARBONPANEL_TOKEN",
        "<VERIFIED_MCP_OCI_REFERENCE>"
      ],
      "env": {
        "CARBONPANEL_URL": "http://carbon-panel:8080",
        "CARBONPANEL_TOKEN": "dp_<DEDICATED_EXPIRING_API_TOKEN>"
      }
    }
  }
}
```

Use `docker compose config` to identify the service and bridge network for
your installation. The shipped Compose example uses host networking by
default. For a host-networked or remote panel with an existing HTTPS address,
use that address if reachable from the container and omit the shared network
argument. Container loopback reaches only the MCP process's own container.

The gateway runs as a non-root stdio process with JSON-RPC on stdout,
diagnostics on stderr and a clean exit on stdin EOF. It needs no panel data
mounts or Docker socket mount.


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Development with a locally built binary

### Development with a locally built binary

For repository development, build `./cmd/carbonpanel-mcp` from the checkout.
The binary starts stdio with no arguments. When it runs on the same host as a
panel listening on port 8080, use the host's loopback address.

```json
{
  "mcpServers": {
    "carbon-panel": {
      "command": "<PATH_TO_MCP_BINARY>",
      "args": [],
      "env": {
        "CARBONPANEL_URL": "http://127.0.0.1:8080",
        "CARBONPANEL_TOKEN": "dp_<DEDICATED_EXPIRING_API_TOKEN>"
      }
    }
  }
}
```


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Compatibility matrix

## Compatibility matrix

The table records RPC presence in Stable `v1.0.40` (`f88748be…`) and the
pinned post-stable source at `fa23a8d73c181f9907633024d9023aead928324e`.
A listed tool requires both a compatible controller and an authorized token.

| MCP tool | Backing RPC | `v1.0.40` | Pinned post-stable build |
| --- | --- | --- | --- |
| `list_servers` | `ServerService/ListServers` | Present | Present |
| `get_server` | `ServerService/GetServer` | Present | Present |
| `list_files` | `FileService/ListFiles` | Present | Present |
| `get_file` | `FileService/GetFile` | Present | Present |
| `list_backups` | `BackupService/ListBackups` | Present | Present |
| `list_players` | `PlayerService/ListPlayers` | Absent | Present |
| `get_player` | `PlayerService/GetPlayer` | Absent | Present |
| `list_world_entries` | `WorldService/ListWorldEntries` | Absent | Present |
| `list_world_view_targets` | `WorldViewService/ListWorldViewTargets` | Absent | Present |
| `get_world_view_status` | `WorldViewService/GetWorldViewStatus` | Absent | Present |

The checked-in fixtures exercise the five Stable-era read tools and the
missing-procedure response. Hosted CI also drives the compiled binary through
authentication, `tools/list` and `list_servers` against an isolated mock
controller. See the runbook for the additional evidence required to qualify a
public digest and a specific controller build.
[Binary smoke run](https://github.com/carbon-mine/carbonpanel/actions/runs/44689211233/job/136130719518) · [Distribution smoke runbook](https://github.com/carbon-mine/carbonpanel/blob/main/docs/runbook-mcp-smoke.md)


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Packwiz Studio inventory

## Packwiz Studio inventory

For the Studio authoring library, `packwiz_list_packs` lists pack summaries and
`packwiz_get_pack` shows metadata and content for an exact pack ID. Both tools
require the global `modpacks/read` grant on a controller containing the
generated `PackwizService`. The first `main` build that mounts it is
`eb7c2dbef6033fb988e3d1eefc3d3a2c155b99f3`. The service is absent from `v1.0.40`
and from the earlier post-stable build listed above.

Each call returns up to 50 entries. Use `next_offset` to request the next page.
Pack details include mods, datapacks, resource packs and shaders. The response
omits download URLs, file names, folders and raw pack options. The gateway
rejects controller responses over 4 MiB. Use Modpack Studio for edits, imports,
exports and provider update checks.


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Check the connection

## Check the connection

1. From the MCP container's network, check `GET /healthz`, `GET /readyz`
   and `GET /health/detail`. Report each observed status. A stored
   `Running` state alone cannot verify that a player can join.
2. Start the pinned gateway and call `tools/list`, then `list_servers`.
   Record the result with the installed controller build.
3. If you have read access to a known server, optionally call `get_server`,
   `list_files`, `get_file` with a server-relative path, or `list_backups`.
   Keep the check read-only.


---

# Source: docs/carbon-panel/src/content/docs/guides/mcp-server.mdx — Capability errors

## Capability errors

When the controller reports a missing procedure, the gateway returns
`isError: true`. The `structuredContent` identifies the affected tool and
the catalog's minimum panel build.

```json
{
  "status": "error",
  "error": {
    "kind": "capability_unavailable",
    "code": "unimplemented",
    "message": "The controller reported an unimplemented procedure.",
    "tool": "list_players",
    "procedure": "/carbonpanel.v1.PlayerService/ListPlayers",
    "minimum_panel_build": "post-v1.0.40+fa23a8d73c181f9907633024d9023aead928324e"
  }
}
```

Record the installed controller build separately. A missing domain record uses
`error.kind: not_found`, and an authorization denial uses
`error.kind: permission_denied`.

The published site's documentation version identifies the commit its pages
describe. [Documentation version](../../versions/)


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx

---
title: Modpack Studio
description: Create a modpack, add mods and content, export it for launchers, and deploy it to a server.
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import { Aside } from '@astrojs/starlight/components';

Modpack Studio is a packwiz project editor. A project records its Minecraft
version, mod loader and content, and can either be exported in a launcher format
or deployed straight to a Carbon Panel server.

Open **Modpack Studio** in the sidebar. Nothing in this guide needs a running
server until you reach [Deploy](#deploy-to-a-server).


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Create, import or clone

## Create, import or clone

- **Create** starts an empty project with the name, author, version, Minecraft
  version and loader you choose.
- **Import** reads an existing Modrinth `.mrpack`, CurseForge `.zip` or packwiz
  `.zip` and turns it into an editable project.
- **Clone** duplicates a project, including its content, so you can branch a
  pack without touching the original.

A project is plain packwiz data on the panel: `pack.toml`, one folder per
content kind, and an overrides tree.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Pack settings

## Pack settings

The header exposes the project's identity and runtime target:

| Setting | Why it matters |
| --- | --- |
| Pack name | Shown in the Studio and in exports. |
| Author | Recorded in `pack.toml`. |
| Pack version | Free-form version for your own release process. |
| Minecraft version | Filters every search and every update check. |
| Mod loader and loader version | Filters mod searches and is written to the exported launcher files. |

Changing the Minecraft version marks installed mods stale. The **Migration** tab
simulates the change against the new version and lists which mods still have a
compatible release and which are missing one, so you can resolve them before
deploying.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Mods

## Mods

The **Mods** tab is the main working surface:

- **Add from Modrinth or CurseForge.** Search opens in a drawer. The panel
  selects the newest build that matches the pack's Minecraft version and loader
  and installs required dependencies automatically, recursively and
  best-effort. A dependency that cannot be resolved is reported and skipped
  rather than blocking the install.
- **Add from a URL.** Direct files are recorded with their hash and are not
  update-tracked.
- **Work on many mods at once.** Select rows for batch actions (set side,
  pin, unpin, remove), or filter the table by side, pinned state or available
  updates.
- **Adjust a mod in place.** Click its side tag to cycle Both, Server and
  Client, and use the pin control to stop it from being updated.
- **Check Updates** queries Modrinth for compatible newer builds. Pinned mods
  and non-Modrinth entries are skipped.

<Aside type="note">
Bake mode never writes client-only mods into a server. Keep client mods on
`client` so they are delivered to players through packwiz sync or an export.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Datapacks, resource packs and shaders

## Datapacks, resource packs and shaders

Each kind has its own tab, and all three share the same editor and the same
options.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Adding content

### Adding content

| Source | What happens |
| --- | --- |
| **Modrinth** | Search is filtered by the pack's Minecraft version. Shader packs can be filtered by the Iris or OptiFine loader. Pick a version, then install it. |
| **Direct URL** | The panel downloads the file, validates it, computes its SHA-512, and records a metafile. |
| **Upload archive** | The archive is validated, stored with the pack, and served by the panel. |

Archives are checked before a metafile is created, so a broken upload never
becomes a pack entry:

| Kind | The archive must contain |
| --- | --- |
| Datapack | `pack.mcmeta` at the archive root |
| Resource pack | `pack.mcmeta` at the root and an `assets/` directory |
| Shader pack | A `shaders/` directory |

A zip wrapped in a single top-level folder is rejected. Re-pack the archive so
the required entries are at the root. Uploads are capped at 512 MiB.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Every configurable option

### Every configurable option

| Option | packwiz field | Effect |
| --- | --- | --- |
| **Side** | `side` | `both` (default), `client` or `server`. A server bake skips `client`. |
| **Pin version** | `pin` | Excludes the entry from update checks. |
| **Optional** | `[option] optional` | Launchers let the player choose whether to install it. |
| **Enabled by default** | `[option] default` | The initial state when the entry is optional. Only shown when Optional is on. |
| **Option description** | `[option] description` | Text the launcher shows for the choice. Only shown when Optional is on. |
| **File name** | metafile `filename` | The name the file is installed as. |
| **Hash and hash format** | `hash` / `hash-format` | Integrity check recorded for the download. |

Optional entries are installer metadata. A server bake has no installer UI, so
it installs the server-side entries as configured; use sync mode or an export
when players should choose.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Datapack install folder

### Datapack install folder

Datapacks carry a pack-wide folder, written to `pack.toml` as
`[options] datapack-folder` (default `datapacks`). Change it when your pack is
meant for a loader that reads datapacks elsewhere, for example OpenLoader at
`config/openloader/data`.

The **Install folder** control on the Datapacks tab moves the existing datapack
metadata and any panel-hosted archives to the new folder and rewrites their
download URLs. The folder applies to packwiz clients. A server bake always
writes datapacks into the world's `datapacks/` folder, which is where vanilla
and most servers load them from.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Checking for updates

### Checking for updates

**Check Updates** on a content tab checks every entry of that kind. Only
Modrinth-tracked, unpinned entries are queried. Direct URLs and uploads are not
update-tracked. Apply one update or all of them from the dialog.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Overrides

## Overrides

**Overrides** bundles files that are not content: server configuration, scripts,
and anything else that should ship with the pack. Overrides are included in
exports and are applied by packwiz in sync mode.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Export

## Export

The **Export** tab produces a launcher-ready archive:

| Format | Use it with |
| --- | --- |
| Modrinth `.mrpack` | Prism, ATLauncher, MultiMC, Modrinth App |
| CurseForge `.zip` | Prism, ATLauncher, MultiMC through a manifest |
| Prism/MultiMC `instance.zip` | A ready instance with `mmc-pack.json` and `instance.cfg` |
| Packwiz `.zip` | Native `pack.toml` and `index.toml` archive |

Export options include client mods, how optional entries are treated, override
inclusion, and a summary. The tab also shows the raw `pack.toml` and a manifest
inspector.

<Aside type="caution">
CurseForge export refuses to produce a partial pack. When an entry has no
numeric CurseForge project and file ID, the export stops and lists every item
it cannot carry. Remove those entries, or export as `.mrpack`, packwiz or an
instance archive instead.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Deploy to a server

## Deploy to a server

**Deploy to Server** targets an existing Carbon Panel server in one of two
modes.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Mode A: live sync

### Mode A: live sync

The panel sets the server's `PACKWIZ_URL` to the pack's `pack.toml` endpoint.
The itzg server image syncs the pack on every start, so restarts pick up pack
changes and players receive the same content. The server container must be able
to reach the panel URL; the panel writes the URL from the host you used to open
it.

Sync delivers mods, datapacks, resource packs, shaders and overrides, and honors
the `side` field.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Mode B: bake

### Mode B: bake

The panel downloads the pack into the server's data directory. There is no
packwiz step at container startup.

| Content | Sync | Bake |
| --- | --- | --- |
| Mods (`both`, `server`) | Yes | `mods/` |
| Mods (`client`) | To clients | No |
| Datapacks | Yes | `<world>/datapacks/` |
| Resource packs | To clients | No |
| Shader packs | To clients | No |
| Overrides | Yes | No |

Bake resolves the world folder from `level-name` in `server.properties`
(`world` when unset). Resource packs and shader packs are client-side content,
so bake reports them as client-only instead of writing them to the server; use
sync mode or an export to deliver them.

CurseForge manifest imports retain the project and file IDs. If a server-side
entry has no direct download URL, Bake stops before it changes the target server
and identifies the entry by those IDs. Deploy the original pack from the
CurseForge modpack library, or replace the entry in Studio with a direct
download URL you are authorized to use.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Maintenance

## Maintenance

**Maintenance** rebuilds packwiz indices and shows the live bootstrap URLs for
the pack, including the `pack.toml` endpoint used by sync mode. Rebuild the
indices after editing pack files outside the Studio or restoring a pack from a
backup.


---

# Source: docs/carbon-panel/src/content/docs/guides/modpack-studio.mdx — Related pages

## Related pages

- [Server datapacks](/guides/server-datapacks/): install datapacks directly into
  a server world without a pack.
- [Staged updates](/guides/staged-updates/): stage pack and content changes and
  apply them in one window.
- [Server backups](/guides/backups/): back up the world that datapacks live in.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/admin-linking.mdx

---
title: Link a local admin to OIDC
description: Explicitly bind a verified OIDC identity to an existing local admin account.
---
{/*
SPDX-License-Identifier: MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}

import { Steps } from '@astrojs/starlight/components';

Use this flow to sign in with SSO on an existing local admin account while
keeping its local break-glass access.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/admin-linking.mdx — Prerequisites

## Prerequisites

- Configure OIDC and verify that discovery and ID-token validation work.
- Sign in locally as an active admin with a locally assigned `admin` grant.
  API tokens and SSO sessions cannot start a link.
- Use `role_mapping` to map the provider group to each role that should be
  available through SSO. For example, map `carbon-admins` to `admin` after
  reviewing who belongs to that group.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/admin-linking.mdx — Link your account

## Link your account

<Steps>
1. Open **Settings → Auth → OIDC / Single Sign-On** and select **Link SSO account**.
2. Sign in at the identity provider using the account you intend to link.
   Complete the flow within five minutes in the same browser. Keep the
   initiating local session active until you return to Settings.
3. Confirm the success message. Sign out and use **Sign in with SSO** to
   verify the linked account and its mapped roles.
</Steps>

The link binds the issuer and subject from the verified ID token to your
existing account. Your password and local grants stay available. Local
sign-ins use locally owned roles, and SSO sign-ins use provider-mapped roles.
Removing a mapped group revokes its SSO grant at the next verified sign-in.
In **Settings → Users**, edit locally managed roles and review SSO-managed
roles separately. Manage provider grants through the identity provider.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/admin-linking.mdx — If linking fails

## If linking fails

| Result | What to check |
| --- | --- |
| Link expired or no longer valid | Sign in locally and start again from Settings. Another sign-in, a restart, or an expired session can cancel a pending link. |
| Identity requires review | The identity is already linked, or the subject matches a record under another or unknown issuer. Review the stored identity and use the documented recovery path. |
| Role conflict | Check the explicit role mapping and existing role grants before retrying. |
| Provider declined the request | Check account selection and the provider's app assignment or sign-in policy. |

Audit records contain an issuer and, after identity verification, a subject
hash. Keep browser link URLs, authorization codes and tokens out of logs
and support tickets.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx

---
title: Authelia (OIDC)
description: Set up Carbon Panel with Authelia as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Aside } from '@astrojs/starlight/components';
import YamlExample from '../../../../components/YamlExample.astro';
import composeFile from '../../../../../../../oidc/authelia/docker-compose.yaml?raw';
import configYml from '../../../../../../../oidc/authelia/config/configuration.yml?raw';
import usersYml from '../../../../../../../oidc/authelia/config/users_database.yml?raw';

This guide walks through running Carbon Panel with [Authelia](https://www.authelia.com/) as an OIDC identity provider using a ready-made Docker Compose stack. Authelia provides a file-based user store, so no external database is needed.

<Aside>
Authelia is typically deployed behind a reverse proxy like Traefik. The included configuration uses self-signed TLS certificates and the `traefik.me` wildcard domain for development. See the [Authelia docs](https://www.authelia.com/integration/proxies/) for production proxy integration.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Docker Compose

## Docker Compose

This example uses development credentials and self-signed TLS. Generate the test certificate with OpenSSL. Compose mounts it as a trusted certificate in the panel. Trust it in your test browser before signing in.

The sample builds Carbon Panel from source and uses host networking, port `8080`, the container name `carbon-panel` and `/tmp/carbon-panel` for sample data. Use an isolated Linux Docker host without an existing installation.

From the root of a full Carbon Panel checkout, run:

```bash
cd oidc/authelia
./gen-dev-tls.sh
docker compose config --quiet
docker compose up -d --build
```

<YamlExample code={composeFile} title="oidc/authelia/docker-compose.yaml" />

Open `http://localhost:8080` and create the first local administrator if needed. [Link your local administrator to SSO](/guides/oidc/admin-linking/) before using that account with the provider. When changing hosts, update the callback URL in Compose and at the provider.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Authelia's OIDC issuer URL — must match the `session.cookies` domain in `configuration.yml` |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Must match the `client_id` in `configuration.yml` |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | The **plaintext** secret — the hashed version is stored in `configuration.yml` |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — update `localhost:8080` to your public domain |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Set to `groups` to read Authelia group membership as Carbon Panel roles |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Authelia configuration

## Authelia configuration

<YamlExample code={configYml} title="oidc/authelia/config/configuration.yml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Notable sections

### Notable sections

- **`identity_providers.oidc.clients`**: the Carbon Panel OIDC client — `client_secret` is a PBKDF2-SHA512 hash of the plaintext secret
- **`claims_policies.carbon-panel`**: puts `groups` directly in the ID token so Carbon Panel can read roles without a separate UserInfo call
- **`identity_providers.oidc.jwks`**: an RSA key pair used for signing tokens — generate your own for production
- **`session.cookies.domain`**: set to `traefik.me` for development — change to your actual domain


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — User database

## User database

Authelia stores users in `config/users_database.yml`. Each key under `users` is a username. The development example contains one administrator. Replace the sample password hash before production use.

<YamlExample code={usersYml} title="oidc/authelia/config/users_database.yml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Generating password hashes

### Generating password hashes

To add or change users, generate an Argon2id hash:

```bash
docker run --rm authelia/authelia:latest \
  authelia crypto hash generate argon2 \
  --password 'your-password-here'
```


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Default credentials

## Default credentials

| Service | URL | Username | Password |
|---|---|---|---|
| Carbon Panel | [http://localhost:8080](http://localhost:8080) | — | Log in via OIDC |
| Authelia login portal | [https://authelia.traefik.me:9091](https://authelia.traefik.me:9091) | `admin` | `admin` |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Production notes

## Production notes

<Aside type="caution">
The included configuration uses development secrets and self-signed certificates. Before deploying to production:
</Aside>

- **Use a trusted TLS certificate**: configure the provider or reverse proxy with a trusted certificate and remove the development certificate mount from the panel service
- **Change all secrets**: the HMAC secret, session secret, storage encryption key, JWT reset secret, and the OIDC client secret (both the hash in `configuration.yml` and the plaintext in the compose file)
- **Generate new JWKS keys**: replace the RSA key pair in `configuration.yml`
- **Update the session domain**: change `traefik.me` to your actual domain
- **Update redirect URIs**: change `localhost` entries to your actual domain
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx

---
title: authentik (OIDC)
description: Configure Carbon Panel with authentik as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}

import { Aside, Steps } from '@astrojs/starlight/components';
import YamlExample from '../../../../components/YamlExample.astro';
import composeFile from '../../../../../../../oidc/authentik/docker-compose.yaml?raw';

This guide shows a tenant-independent Carbon Panel configuration profile for [authentik](https://goauthentik.io/docs/providers/oauth2/) using standard OpenID Connect Authorization Code with a confidential client.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose (or another Carbon Panel deployment method)
- An authentik OAuth2/OpenID Provider and Application you control
- The exact issuer URL from the provider discovery metadata


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx — authentik provider/application settings

## authentik provider/application settings

<Steps>
1. Create an **OAuth2/OpenID Provider** and attach it to an **Application** in authentik.
2. Configure the Carbon Panel callback URL as a redirect URI:
   - Local example: `http://localhost:8080/api/v1/auth/oidc/callback`
   - Production: `https://your-panel.example.com/api/v1/auth/oidc/callback`
3. Copy the provider **Client ID** and **Client Secret** into Carbon Panel config.
4. Set `issuer_uri` to the exact issuer URL authentik advertises (commonly an application/provider path such as `https://auth.example.com/application/o/<slug>/`).
5. Ensure the provider issues the scopes/claims Carbon Panel needs (`openid`, `profile`, `email`, and any group claim you map).
</Steps>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx — Docker Compose example

## Docker Compose example

Configure the provider first. Replace the placeholders locally and keep the client secret out of version control.

The sample builds Carbon Panel from source and uses host networking, port `8080`, the container name `carbon-panel` and `/tmp/carbon-panel` for sample data. Use an isolated Linux Docker host without an existing installation.

From the root of a full Carbon Panel checkout, run:

```bash
cd oidc/authentik
docker compose config --quiet
docker compose up -d --build
```

<YamlExample code={composeFile} title="oidc/authentik/docker-compose.yaml" />

Open `http://localhost:8080` and create the first local administrator if needed. [Link your local administrator to SSO](/guides/oidc/admin-linking/) before using that account with the provider. When changing hosts, update the callback URL in Compose and at the provider.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx — Key environment variables

## Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | **Exact** authentik issuer URL. Must match the token `iss` claim and discovery issuer. |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | authentik provider client ID |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | authentik provider client secret |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | Must exactly match a redirect URI registered in authentik and Carbon Panel's callback endpoint |
| `CARBONPANEL_AUTH_OIDC_SCOPES` | Include `openid`; typically `openid,profile,email` |
| `CARBONPANEL_AUTH_OIDC_ALLOWED_SIGNING_ALGS` | Local allowlist for ID token signatures (`RS256,ES256` by default). `HS256` requires explicit operator opt-in. |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Claim containing groups/roles to map (optional) |
| `CARBONPANEL_AUTH_OIDC_ROLE_MAPPING` | Maps IdP group/role values to Carbon Panel roles (case-insensitive key match) |

<Aside type="note">
Carbon Panel currently validates ID tokens through provider discovery and JWKS-backed verification. Some authentik signing configurations (notably client-secret-signed/HS256 setups without JWKS-backed verification semantics) may require additional implementation evidence beyond this profile. Treat HS256 as operator-configured only where the full verification path is proven in your environment.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx — Callback and security semantics

## Callback and security semantics

- Carbon Panel starts sign-in at `/api/v1/auth/oidc/login` and receives the IdP redirect at `/api/v1/auth/oidc/callback`.
- The callback validates state (single-use, cookie-bound), exchanges the authorization code with PKCE S256, verifies the ID token (`iss`, `aud`, signature, expiry, nonce), then issues a **one-time exchange code**.
- The browser redeems the session token via `POST /api/v1/auth/oidc/exchange`; the session token is never placed in a URL.
- Set `CARBONPANEL_AUTH_OIDC_COOKIE_SECURE=true` when Carbon Panel is behind a TLS-terminating proxy. Forwarded headers are not treated as proof of TLS for this cookie.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx — Claims and non-escalation

## Claims and non-escalation

- `role_claim` values may be a string, string array, or JSON-encoded string array. With `role_mapping`, keys are matched case-insensitively.
- Mapped roles come only from explicit mapping entries. Raw claim values are not treated as Carbon Panel roles unless `allow_raw_claim_roles=true`.
- Privileged role names (`admin`, `owner`, `root`, `superadmin`, `system`) are never granted from raw claim values; grant privileged access only through explicit reviewed mapping and compatible provenance.
- If the role claim is absent/unmapped, `absent_claim_policy=deny` revokes OIDC-sourced roles (fail-closed). `defaults_only` applies configured `default_roles` instead.
- Extra-claims enrichment is fill-only and cannot overwrite protected identity/role claims.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authentik.mdx — Production notes

## Production notes

<Aside type="caution">
Before production use:
</Aside>

- Use HTTPS for Carbon Panel and register the exact HTTPS callback URI in authentik.
- Keep `issuer_uri` exactly equal to the issuer emitted by authentik; trailing-slash/path differences can cause verification failure.
- Prefer RS256/ES256 signing configurations that publish JWKS and match Carbon Panel's verification model unless you have separately verified another path.
- Test login, replay refusal, denied/invalid callbacks, role mapping, and role revocation on your authentik deployment.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx

---
title: Discord (OIDC)
description: Set up Carbon Panel with Discord as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Aside, Steps } from '@astrojs/starlight/components';
import YamlExample from '../../../../components/YamlExample.astro';
import composeFile from '../../../../../../../oidc/discord/docker-compose.yaml?raw';

This guide walks through running Carbon Panel with [Discord](https://discord.com/developers/docs/topics/oauth2) as an OIDC identity provider. Discord supports OpenID Connect natively — no IdP container is needed.

<Aside>
By default, any Discord user can log in. To restrict access to members of a specific server, see [Guild restriction](#guild-restriction) below.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose
- A Discord account


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Create a Discord application

## Create a Discord application

<Steps>
1. Go to the [Discord Developer Portal — Applications](https://discord.com/developers/applications)

2. Click **New Application**, give it a name, and save

3. In the left sidebar, click **OAuth2**

4. Under **Redirects**, click **Add Redirect** and enter `http://localhost:8080/api/v1/auth/oidc/callback`
   - For production: use your public URL with HTTPS, e.g. `https://panel.example.com/api/v1/auth/oidc/callback`

5. Copy the **Client ID** and **Client Secret** (click "Reset Secret" if you don't have one yet)
</Steps>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Docker Compose

## Docker Compose

Configure the provider first. Replace the placeholders locally and keep the client secret out of version control.

The sample builds Carbon Panel from source and uses host networking, port `8080`, the container name `carbon-panel` and `/tmp/carbon-panel` for sample data. Use an isolated Linux Docker host without an existing installation.

From the root of a full Carbon Panel checkout, run:

```bash
cd oidc/discord
docker compose config --quiet
docker compose up -d --build
```

<YamlExample code={composeFile} title="oidc/discord/docker-compose.yaml" />

Open `http://localhost:8080` and create the first local administrator if needed. [Link your local administrator to SSO](/guides/oidc/admin-linking/) before using that account with the provider. When changing hosts, update the callback URL in Compose and at the provider.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Always `https://discord.com` — do not change |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Your Application ID from the Discord Developer Portal |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | Your Client Secret from the Discord Developer Portal |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — must match exactly what you entered under Redirects |
| `CARBONPANEL_AUTH_OIDC_SCOPES` | Must include `openid`, `identify`, and `email`. Add `guilds` or `guilds.members.read` for server restrictions |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Guild restriction

## Guild restriction

Discord's OIDC tokens don't include server membership data, but the access token can fetch it from Discord's API. Carbon Panel supports this through the **extra claims** mechanism — a generic feature that fetches additional user data from a provider endpoint during login.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Restrict to a specific server

### Restrict to a specific server

Add `guilds` to your scopes and configure the extra claims to pull guild membership:

```yaml
- CARBONPANEL_AUTH_OIDC_SCOPES=openid,identify,email,guilds
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_URL=https://discord.com/api/users/@me/guilds
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_KEY=#.id
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_NAME=guilds
- CARBONPANEL_AUTH_OIDC_REQUIRED_CLAIM=guilds
- CARBONPANEL_AUTH_OIDC_REQUIRED_VALUES=YOUR_GUILD_ID
```

Replace `YOUR_GUILD_ID` with your Discord server's ID. To find it: enable Developer Mode in Discord settings, then right-click the server name and select **Copy Server ID**.

`EXTRA_CLAIMS_KEY` is a [gjson path](https://github.com/tidwall/gjson/blob/master/SYNTAX.md) — `#.id` extracts the `id` field from each object in the array. The result is stored as the `guilds` claim, and `REQUIRED_CLAIM` + `REQUIRED_VALUES` gate login on whether the guild ID is present.

Users who aren't in the server will be turned away at login.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Map Discord roles to Carbon Panel roles

### Map Discord roles to Carbon Panel roles

If you want login restricted to a server **and** want Discord roles to translate to Carbon Panel roles, use the guild member endpoint instead. This requires:

1. Adding `guilds.members.read` to your scopes
2. Installing your Discord application in the server (OAuth2 → URL Generator → select `bot` → use the invite link)

```yaml
- CARBONPANEL_AUTH_OIDC_SCOPES=openid,identify,email,guilds.members.read
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_URL=https://discord.com/api/users/@me/guilds/YOUR_GUILD_ID/member
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_KEY=roles
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_NAME=discord_roles
- CARBONPANEL_AUTH_OIDC_ROLE_CLAIM=discord_roles
- CARBONPANEL_AUTH_OIDC_ROLE_MAPPING={"DISCORD_ROLE_ID":"admin","OTHER_ROLE_ID":"moderator"}
- CARBONPANEL_AUTH_OIDC_REJECT_UNMAPPED=true
```

`EXTRA_CLAIMS_KEY=roles` pulls the `roles` array from the member response and stores it as the `discord_roles` claim. The role mapping then translates Discord role IDs to Carbon Panel roles. `REJECT_UNMAPPED=true` means users whose Discord roles don't match any mapping entry are denied login.

Non-members are also rejected — Discord's API returns a 403 for users who aren't in the guild.

To find role IDs: go to Server Settings → Roles, right-click a role, and select **Copy Role ID** (requires Developer Mode).

<span id="default-credentials" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Production notes

## Production notes

- **Update the redirect URI**: change `localhost:8080` to your public domain in both the compose file and the Discord Developer Portal
- **HTTPS**: Discord allows `http://localhost` for development, but production deployments should use HTTPS
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx

---
title: Google (OIDC)
description: Set up Carbon Panel with Google as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Aside, Steps } from '@astrojs/starlight/components';
import YamlExample from '../../../../components/YamlExample.astro';
import composeFile from '../../../../../../../oidc/google/docker-compose.yaml?raw';

This guide walks through running Carbon Panel with [Google](https://developers.google.com/identity/openid-connect/openid-connect) as an OIDC identity provider. Unlike Keycloak or Authelia, Google is an external cloud provider — no IdP container is needed.

<Aside>
Google does not include a `groups` claim in its OIDC tokens. Users are assigned Carbon Panel's default roles on first login and can be promoted to admin via the Carbon Panel UI. See [Role mapping](#role-mapping) below for Google Workspace options.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose
- A Google account (or Google Workspace organization)


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Create Google OAuth credentials

## Create Google OAuth credentials

<Steps>
1. Go to the [Google Cloud Console — Credentials](https://console.cloud.google.com/apis/credentials)

2. Create or select a project

3. If you haven't already, configure the **OAuth consent screen**:
   - User type: **External** (or **Internal** if using Google Workspace and you only want org users)
   - App name, support email, and developer email are required
   - Scopes: add `openid`, `profile`, and `email`
   - For external apps: add test users while in "Testing" status, or publish the app for general access

4. Click **Create Credentials** → **OAuth client ID**
   - Application type: **Web application**
   - Authorized redirect URIs: add `http://localhost:8080/api/v1/auth/oidc/callback`
   - For production: add your public URL (must be HTTPS), e.g. `https://panel.example.com/api/v1/auth/oidc/callback`

5. Copy the **Client ID** and **Client Secret**
</Steps>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Docker Compose

## Docker Compose

Configure the provider first. Replace the placeholders locally and keep the client secret out of version control.

The sample builds Carbon Panel from source and uses host networking, port `8080`, the container name `carbon-panel` and `/tmp/carbon-panel` for sample data. Use an isolated Linux Docker host without an existing installation.

From the root of a full Carbon Panel checkout, run:

```bash
cd oidc/google
docker compose config --quiet
docker compose up -d --build
```

<YamlExample code={composeFile} title="oidc/google/docker-compose.yaml" />

Open `http://localhost:8080` and create the first local administrator if needed. [Link your local administrator to SSO](/guides/oidc/admin-linking/) before using that account with the provider. When changing hosts, update the callback URL in Compose and at the provider.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Always `https://accounts.google.com` — do not change |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Your OAuth Client ID from Google Cloud Console |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | Your OAuth Client Secret from Google Cloud Console |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — must match exactly what you entered in Google Cloud Console |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Leave empty for Google — see [Role mapping](#role-mapping) below |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Role mapping

## Role mapping

Google's OIDC tokens include standard claims (`sub`, `email`, `name`, `picture`, `hd`) but **not** a `groups` claim. This means automatic group-to-role mapping isn't available out of the box.

**For most setups**: leave `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` empty. Users get default roles on first login, and an admin can promote them in the Carbon Panel UI.

**For Google Workspace organizations**: you can use the `hd` (hosted domain) claim to map an entire domain to a role:

```yaml
- CARBONPANEL_AUTH_OIDC_ROLE_CLAIM=hd
- CARBONPANEL_AUTH_OIDC_ROLE_MAPPING={"yourdomain.com":"admin"}
```

This assigns the `admin` role to everyone who logs in from `yourdomain.com`.

<span id="default-credentials" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Production notes

## Production notes

- **Use HTTPS**: Google requires HTTPS redirect URIs for non-localhost deployments
- **Update the redirect URI**: change `localhost:8080` to your public domain in both the compose file and Google Cloud Console
- **Publish the OAuth consent screen**: while in "Testing" status, only manually added test users can log in
- **Restrict by organization** (optional): set the consent screen to **Internal** in Google Workspace to limit login to your org
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx

---
title: Keycloak (OIDC)
description: Set up Carbon Panel with Keycloak as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Code, Aside } from '@astrojs/starlight/components';
import YamlExample from '../../../../components/YamlExample.astro';
import composeFile from '../../../../../../../oidc/keycloak/docker-compose.yaml?raw';
import realmJson from '../../../../../../../oidc/keycloak/config/realm.json?raw';

This guide walks through running Carbon Panel with [Keycloak](https://www.keycloak.org/) as an OIDC identity provider using a ready-made Docker Compose stack. The included realm config pre-creates a client, roles, groups, protocol mappers, and a default admin user so everything works out of the box.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Docker Compose

## Docker Compose

This example uses development credentials and HTTP. Carbon Panel waits for Keycloak's health check before starting.

The sample builds Carbon Panel from source and uses host networking, port `8080`, the container name `carbon-panel` and `/tmp/carbon-panel` for sample data. Use an isolated Linux Docker host without an existing installation.

From the root of a full Carbon Panel checkout, run:

```bash
cd oidc/keycloak
docker compose config --quiet
docker compose up -d --build
```

<YamlExample code={composeFile} title="oidc/keycloak/docker-compose.yaml" />

Open `http://localhost:8080` and create the first local administrator if needed. [Link your local administrator to SSO](/guides/oidc/admin-linking/) before using that account with the provider. When changing hosts, update the callback URL in Compose and at the provider.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Keycloak realm URL — change if hosting on another machine or using a different realm name |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Must match the `clientId` in the realm config |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | Must match the `secret` in the realm config — **change this for production** |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — update `localhost:8080` to your public domain |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Set to `groups` to read Keycloak group membership as Carbon Panel roles |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Realm configuration

## Realm configuration

Keycloak imports the included realm JSON on first start. Edit the JSON before starting a fresh deployment. For an existing realm, update the active settings in the Keycloak console. For example, change the callback in **Clients → CARBONPANEL → Valid redirect URIs** and match it in the panel configuration.

The fixture configures:

- **Client** (`CARBONPANEL`): confidential client with standard (authorization code) flow
- **Roles**: `admin` and `user` realm roles
- **Groups**: `admin` and `user` groups mapped to their respective roles — new users are added to the `user` group by default
- **Protocol mappers**: a `groups` mapper that puts group membership into the `groups` claim on all tokens, and a `realm-roles` mapper for the `roles` claim
- **Default user**: `admin` / `admin` with both `admin` and `user` groups

<Code code={realmJson} lang="json" title="oidc/keycloak/config/realm.json" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Default credentials

## Default credentials

| Service | URL | Username | Password |
|---|---|---|---|
| Carbon Panel | [http://localhost:8080](http://localhost:8080) | — | Log in via OIDC |
| Keycloak Admin Console | [http://localhost:8180/admin](http://localhost:8180/admin) | `admin` | `admin` |
| Keycloak OIDC user | — | `admin` | `admin` |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Production notes

## Production notes

<Aside type="caution">
The included configuration uses development secrets and has no TLS. Before deploying to production:
</Aside>

- **Change the development credentials**: update the administrator and PostgreSQL credentials. Keep `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` in sync with the secret set in the active Keycloak client. For a new realm, set the client secret in the seed JSON before first start.
- **Enable TLS**: put Keycloak behind a reverse proxy with a real certificate and update `CARBONPANEL_AUTH_OIDC_ISSUER_URI` to `https://`
- **Update redirect URIs**: set the exact HTTPS callback in both the Compose file and the active Keycloak client. For a new realm, set it in the seed JSON before first start.
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx

---
title: Okta (OIDC)
description: Configure Carbon Panel with Okta as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}

import { Aside, Steps } from '@astrojs/starlight/components';
import YamlExample from '../../../../components/YamlExample.astro';
import composeFile from '../../../../../../../oidc/okta/docker-compose.yaml?raw';

This guide shows a tenant-independent Carbon Panel configuration profile for [Okta](https://developer.okta.com/docs/guides/implement-grant-type/authcode/main/) using standard OpenID Connect Authorization Code with a confidential client.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose (or another Carbon Panel deployment method)
- An Okta application you control (Web Application / OIDC)
- The exact issuer URI for the authorization server you will use


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx — Okta application settings

## Okta application settings

<Steps>
1. In your Okta admin/developer console, create or select an **OIDC Web Application**.
2. Add the Carbon Panel callback URL as a **Sign-in redirect URI**:
   - Local example: `http://localhost:8080/api/v1/auth/oidc/callback`
   - Production: `https://your-panel.example.com/api/v1/auth/oidc/callback`
3. Copy the **Client ID** and **Client Secret** into Carbon Panel config.
4. Use the authorization server issuer URI exactly as published by Okta discovery metadata, for example:
   - `https://dev-123456.okta.com/oauth2/default` (custom/default authorization server)
   - `https://dev-123456.okta.com` (org authorization server, if that is the issuer you intend to use)
5. If you want Carbon Panel roles from Okta groups, configure a groups claim in Okta and map it with `role_claim` / `role_mapping`.
</Steps>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx — Docker Compose example

## Docker Compose example

Configure the provider first. Replace the placeholders locally and keep the client secret out of version control.

The sample builds Carbon Panel from source and uses host networking, port `8080`, the container name `carbon-panel` and `/tmp/carbon-panel` for sample data. Use an isolated Linux Docker host without an existing installation.

From the root of a full Carbon Panel checkout, run:

```bash
cd oidc/okta
docker compose config --quiet
docker compose up -d --build
```

<YamlExample code={composeFile} title="oidc/okta/docker-compose.yaml" />

Open `http://localhost:8080` and create the first local administrator if needed. [Link your local administrator to SSO](/guides/oidc/admin-linking/) before using that account with the provider. When changing hosts, update the callback URL in Compose and at the provider.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx — Key environment variables

## Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | **Exact** Okta issuer URI. Must match the token `iss` claim and discovery issuer. |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Okta application client ID |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | Okta application client secret |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | Must exactly match a redirect URI registered in Okta and Carbon Panel's callback endpoint |
| `CARBONPANEL_AUTH_OIDC_SCOPES` | Include `openid`; typically `openid,profile,email` |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Claim containing groups/roles to map (optional) |
| `CARBONPANEL_AUTH_OIDC_ROLE_MAPPING` | Maps IdP group/role values to Carbon Panel roles (case-insensitive key match) |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx — Callback and security semantics

## Callback and security semantics

- Carbon Panel starts sign-in at `/api/v1/auth/oidc/login` and receives the IdP redirect at `/api/v1/auth/oidc/callback`.
- The callback validates state (single-use, cookie-bound), exchanges the authorization code with PKCE S256, verifies the ID token (`iss`, `aud`, signature, expiry, nonce), then issues a **one-time exchange code**.
- The browser redeems the session token via `POST /api/v1/auth/oidc/exchange`; the session token is never placed in a URL.
- Set `CARBONPANEL_AUTH_OIDC_COOKIE_SECURE=true` when Carbon Panel is behind a TLS-terminating proxy. Forwarded headers are not treated as proof of TLS for this cookie.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx — Claims and non-escalation

## Claims and non-escalation

- `role_claim` values may be a string, string array, or JSON-encoded string array. With `role_mapping`, keys are matched case-insensitively.
- Mapped roles come only from explicit mapping entries. Raw claim values are not treated as Carbon Panel roles unless `allow_raw_claim_roles=true`.
- Privileged role names (`admin`, `owner`, `root`, `superadmin`, `system`) are never granted from raw claim values; grant privileged access only through explicit reviewed mapping and compatible provenance.
- If the role claim is absent/unmapped, `absent_claim_policy=deny` revokes OIDC-sourced roles (fail-closed). `defaults_only` applies configured `default_roles` instead.
- Extra-claims enrichment is fill-only and cannot overwrite protected identity/role claims.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/okta.mdx — Production notes

## Production notes

<Aside type="caution">
Before production use:
</Aside>

- Use HTTPS for Carbon Panel and register the exact HTTPS callback URI in Okta.
- Keep `issuer_uri` exactly equal to the issuer emitted by Okta; trailing-slash/path differences can cause verification failure.
- Restrict Okta app assignment/policies to intended users and groups.
- Test login, replay refusal, denied/invalid callbacks, role mapping, and role revocation on your tenant.


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx

---
title: Proxy routing
description: Give every server its own hostname on one port with the built-in Minecraft proxy.
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import { Aside } from '@astrojs/starlight/components';

Carbon Panel can route players by hostname. Instead of publishing a port per
server, players connect to `<server>.<your-domain>:<port>` and the panel sends
them to the right container.


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx — Enable the proxy

## Enable the proxy

Set the proxy block in `config.yaml` (or the matching `CARBONPANEL_PROXY_*`
environment variables):

```yaml
proxy:
  enabled: true
  base_url: "mc.example.com"
  listen_port: 25565
  listen_ports: [25565]
  port_range_min: 25565
  port_range_max: 25665
```

Replace `mc.example.com` with the domain players will use. Restart the panel after changing proxy settings. The **Routing** settings page
shows the listeners and their state.


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx — DNS

## DNS

Add a wildcard record for the base domain:

```text
*.mc.example.com.  A  203.0.113.10
```

Individual records per server work too. Without the wildcard, only the
hostnames you create explicitly resolve.


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx — Per-server hostname

## Per-server hostname

Each server has a hostname on its **Routing** tab. The panel derives it from the
server name, and you can change it:

```text
survival.mc.example.com:25565
```

Hostnames must be unique across servers. The tab rejects duplicates and invalid
names before saving, and shows whether a route is active. Changing a hostname
takes effect immediately for new connections.

<Aside type="note">
A deep-sleeping or frozen server still has a route. The proxy wakes it on a
player login (never on a server-list ping) and holds the connection while it
starts. See [Sleep and wake](/guides/sleep-and-wake/).
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx — Transfers and rate limiting

## Transfers and rate limiting

- **Transfers**: a handshake with NextState 3 (Transfer) is treated as a login,
  so a player moved to this host by another Velocity-compatible proxy still
  reaches the hostname route. Set `accepts_transfers: false` to disconnect
  transferred players instead.
- **Login rate limit**: `login_ratelimit_ms` is the minimum gap between
  handshakes from one IP on the listener. Status pings and logins share the
  budget; established play sessions are not throttled. `0` disables it.


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx — Real player IPs

## Real player IPs

Players behind another load balancer lose their address unless it forwards the
PROXY protocol. Enable PROXY protocol v2 on the listener that receives the
balancer's traffic; the panel then preserves the real player IP and forwards it
to the server.


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx — UDP and extra ports

## UDP and extra ports

Hostname routing is for Minecraft's TCP protocol. Other services keep their own
port:

- Voice chat, map viewers and similar TCP/UDP services use the server's
  **Additional Ports** section.
- UDP services such as Geyser are forwarded by the module's UDP proxy rather
  than by hostname routing. The shipped Geyser module sets
  `BEDROCK_ADDRESS=0.0.0.0` explicitly so that proxy can reach the container's
  listener. A standalone Geyser entrypoint without that setting defaults to a
  loopback bind; direct-exposure setups must set `BEDROCK_ADDRESS` themselves.
  Keep the published UDP port restricted to trusted networks.


---

# Source: docs/carbon-panel/src/content/docs/guides/proxy-routing.mdx — Troubleshooting

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Connection refused on the hostname | The proxy is enabled, the listener is running, and the DNS record resolves to the panel host. |
| Connected to the wrong server | Hostnames are unique; the requested hostname matches the server's Routing tab. |
| Works locally, not remotely | The base domain and wildcard record resolve publicly, and the listen port is allowed through the firewall. |
| Real player IPs are the proxy IP | PROXY protocol is not enabled on the listener behind the load balancer. |
| Players time out while a server boots | Deep sleep or freeze is waking the server. Retry once it is ready; see [Sleep and wake](/guides/sleep-and-wake/). |


---

# Source: docs/carbon-panel/src/content/docs/guides/server-datapacks.mdx

---
title: Server datapacks
description: Browse, upload and remove datapacks in a server's world.
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import { Aside } from '@astrojs/starlight/components';

The **Datapacks** tab on a server manages the world's own datapacks. Use it when
you want to install a datapack on one server. Use [Modpack Studio](/guides/modpack-studio/)
when the datapack should be part of a pack you share or deploy.

Datapacks work on vanilla servers without a mod loader, and next to any loader
that keeps the vanilla datapack folder.


---

# Source: docs/carbon-panel/src/content/docs/guides/server-datapacks.mdx — Browse and install

## Browse and install

1. Open the server and select **Datapacks**.
2. Choose **Browse Datapacks**.
3. Search by name. Results are filtered by the server's Minecraft version.
4. Select **Install** on a result.

The archive is installed into the world's `datapacks/` folder. The Datapacks tab
uses the default `world` folder for every server.

<Aside type="note">
If your server sets a custom `level-name` in `server.properties`, the Datapacks
tab still writes to `world/datapacks/`. Move the archive into your custom world's
`datapacks/` folder with the Files tab instead.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/server-datapacks.mdx — Upload an archive

## Upload an archive

**Upload Datapack** accepts a `.zip` archive. The archive must contain
`pack.mcmeta` at its root; anything else is rejected before it reaches the
world.

Datapacks are loaded when the world loads, so restart the server after
installing, uploading or deleting one.


---

# Source: docs/carbon-panel/src/content/docs/guides/server-datapacks.mdx — Manage installed datapacks

## Manage installed datapacks

The list shows each archive's display name, pack format and file name. When the
declared pack format does not match the server version, the row carries a
warning so you can spot a datapack that will be ignored.

Delete removes the archive from the world's `datapacks/` folder. It does not
touch anything else in the world.

<Aside type="caution">
Datapacks are world data. They live inside the world folder and are included in
a default [server backup](/guides/backups/). Deleting a datapack does not remove
data it generated in the world.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/server-datapacks.mdx — Datapacks in a modpack

## Datapacks in a modpack

A datapack in Modpack Studio behaves differently:

| | Server **Datapacks** tab | Studio **Datapacks** tab |
| --- | --- | --- |
| Scope | One world | The pack |
| Install target | `world/datapacks/` | The pack's datapack folder, then the world on bake |
| Options | None | Side, pin, optional, default, description |
| Sharing | No | Exported or deployed with the pack |

See [Modpack Studio](/guides/modpack-studio/) for the pack-side editor.


---

# Source: docs/carbon-panel/src/content/docs/guides/server-setup.mdx

---
title: Configure a new server
description: Choose a modpack, add compatible content, and attach optional services when creating a server.
---
{/* SPDX-License-Identifier: MPL-2.0 */}


---

# Source: docs/carbon-panel/src/content/docs/guides/server-setup.mdx — Create and start a server

## Create and start a server

1. Open **Servers** and choose **Create server**.
2. Enter a server name, select a **Minecraft Version**, and choose **Mod Loader / Server Software**. Use Vanilla for an unmodded Java server.
3. Review the game port and select **Create Server**. With **Start Immediately** enabled, the server starts after setup. Otherwise, select **Start** on the server page when ready.
4. When the server is running, connect from Minecraft. For a direct connection, use the assigned Docker node's reachable address and the configured game port. For [hostname routing](/guides/proxy-routing/), use the server's configured hostname and the proxy listener port.


---

# Source: docs/carbon-panel/src/content/docs/guides/server-setup.mdx — Install a modpack or add-ons

## Install a modpack or add-ons

Choose **From Modpack Preset** to search the Modpacks Library or open your
favorites. The preset is applied using the library default or a release you
explicitly select. For a pack that has its own install process, manage individual
mods from its server page after the first boot.

On **Add-ons**, you can do any of the following.

- Use **Datapacks** to browse for the selected Minecraft version or upload a ZIP
  containing `pack.mcmeta`. See [Server datapacks](../server-datapacks/).
- Use **Mods** on a standalone Fabric, Forge, NeoForge, or Quilt server to choose
  a release. The wizard checks declared required dependencies against the game
  version and loader. For terrain pregeneration, look for [Chunky](https://github.com/pop4959/Chunky/wiki/Installing)
  in versions where it supports your loader.
- Use **Modules** to attach services from the built-in templates offered for
  setup. Start them explicitly from the server's **Modules** tab. Once you have
  a world, expand the server’s **World View** card or choose **World → Open
  map** to set up BlueMap.

The wizard creates the server and then applies the add-ons. When you choose
**Start Immediately**, a requested first start waits for those add-ons. If an
installation fails, the setup results show the failed item. **Retry failed
add-ons** reuses the same server and skips completed items. The setup screen
keeps retry details while it is open.


---

# Source: docs/carbon-panel/src/content/docs/guides/server-setup.mdx — Resource Pack Host

## Resource Pack Host

Add the **Resource Pack Host** module, then upload public resource pack ZIPs to
`modules/resource-pack-host/packs` through **Files**. Start the module, append
the ZIP filename to its access URL, and set that URL as the Minecraft server's
resource pack. Make sure players can reach the URL from their own network.

The module serves this directory over unauthenticated HTTP. Keep only files you
intend to share in it. The module mounts the directory read-only and disables
listings, hidden files, and symbolic links. See the [upstream Static Web Server documentation](https://static-web-server.net/v2/features/docker).


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx

---
title: Sleep and wake
description: Let idle servers rest, and wake them automatically when a player joins.
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import { Aside } from '@astrojs/starlight/components';

An empty server does not have to hold CPU and memory. Carbon Panel can pause a
server in place or stop it entirely, then bring it back when a player joins.


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx — The three layers

## The three layers

| Layer | What happens | Memory | CPU | Wake |
| --- | --- | --- | --- | --- |
| Native pause | Minecraft stops ticking while empty, but the container keeps running. | Unchanged | Near zero | Instant |
| Freeze | The container process is suspended with the cgroup freezer. | Unchanged | Near zero | Instant |
| Deep sleep | The container is stopped. | Released | Zero | After a container start |

Each layer is independent. They compose: a server can use native pause on its
own, or combine it with freeze or deep sleep.


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx — Native pause

## Native pause

Minecraft 1.21.2 and later pause ticking when no players are online. The
relevant setting is `pause-when-empty-seconds` in `server.properties`, which
defaults to 60 seconds. Because the server keeps running and keeps answering
server-list pings, this needs no panel configuration and no proxy.


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx — Freeze on idle

## Freeze on idle

In the server's **Settings → Sleep & Deep Sleep**, enable **Freeze on Idle** and
set **Idle minutes before freeze**.

The panel suspends the container after that many idle minutes. The process stays
in memory, so the first join resumes in milliseconds. The default timeout is 10
minutes; a value of `0` uses the default.

Freeze needs a daemon and host that allow the freezer. When the panel cannot
freeze a container it reports the failure and leaves the server running.


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx — Deep sleep on idle

## Deep sleep on idle

Enable **Deep Sleep on Idle** and set **Idle minutes before deep sleep**.

The panel stops the container after that many idle minutes. The JVM exits, so
the memory is returned to the host. On a join, the panel starts the container
and holds the connection while the server boots (up to about 25 seconds). The
default timeout is 30 minutes; a value of `0` uses the default.

<Aside type="note">
Wake-on-join needs the [proxy](/guides/proxy-routing/) to be listening: a direct
connection to a stopped container has nothing to accept it. Without the proxy,
start a deep-sleeping server from the panel or the dashboard first.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx — What counts as idle

## What counts as idle

The panel samples the player count. A server becomes a sleep candidate only
when its player count has been zero for the whole timeout. A join resets the
idle clock.

Server-list pings do not count as joins and never wake a server. Status queries
and the panel's own monitoring do not reset the idle clock either.


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx — Waking

## Waking

- A player login through the proxy wakes a frozen or deep-sleeping server.
- Starting the server from the panel or dashboard also wakes it.
- A scheduled task that starts the server wakes it.
- Applying a staged update handles the state deliberately: a deep-sleeping
  server receives the batch without booting, a running server restarts once,
  and a frozen server is stopped, started, and left running. See
  [Staged updates](/guides/staged-updates/).


---

# Source: docs/carbon-panel/src/content/docs/guides/sleep-and-wake.mdx — Choosing a mode

## Choosing a mode

| If you want to... | Use |
| --- | --- |
| Save CPU with zero visible downtime | Native pause, optionally freeze. |
| Return memory to the host on a quiet server | Deep sleep. |
| Keep a server reachable from voice chat or map mods | Do not deep sleep it; those ports are published directly and cannot wake it. |

<Aside type="caution">
Deep sleep adds a cold start to the first join after idling. Players see a
connection hold while the server boots, and a client may need to retry. Say so
in your server's MOTD or community rules if players are not used to it.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/staged-updates.mdx

---
title: Staged updates
description: Prepare configuration, mod, datapack and module changes and apply them in one window.
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import { Aside } from '@astrojs/starlight/components';

Stage related changes as one batch and apply them in a scheduled window. The running server is untouched until the batch applies.


---

# Source: docs/carbon-panel/src/content/docs/guides/staged-updates.mdx — What can be staged

## What can be staged

- Server configuration fields.
- Mod installs, replacements and deletes.
- Datapack installs, replacements and deletes.
- File changes.
- A modpack switch.
- Module configuration and container-spec changes.

Staged file bytes are kept on the server's node under
`.carbon-panel/staged/<id>/` inside the data root. A staged delete records the
path and removes nothing until it is applied. Discard deletes the staged bytes.

<Aside type="caution">
A server on a remote node with unreachable storage refuses to stage instead of
keeping a controller-local copy. Fix the node storage first, then stage again.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/staged-updates.mdx — One batch per server

## One batch per server

1. Edit a supported setting or stage an item from the server tab where you manage it. For settings that require a restart, choose **Schedule changes** or **Schedule for next restart** from the unsaved changes controls.
2. Pick an available window and confirm. If a batch already exists, use **Add to scheduled batch** where offered. Each server has one open batch.
3. Open **Scheduled update → Review schedule** above the server tabs. Review the items, change the window, or remove an item. You can cancel the whole batch from the same dialog.


---

# Source: docs/carbon-panel/src/content/docs/guides/staged-updates.mdx — Choosing when it applies

## Choosing when it applies

| Window | When it applies |
| --- | --- |
| **Next restart** | With the next server start or restart. |
| **When empty** | After the server has had no players for the specified number of minutes. A player joining resets the wait. |
| **Pick a time** | At the date and time you set. |

Available windows depend on the items in the batch. A section that only offers **Next restart** can join a batch with that window. Use **Review schedule** to change the existing window before adding those changes.

A future timestamp, or an idle stretch that has not finished, stays staged if
the panel restarts in between. The batch is not lost.

<Aside type="note">
The idle window uses the same player-count source as [freeze and deep
sleep](/guides/sleep-and-wake/). It does not fire on server-list pings.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/staged-updates.mdx — How the batch is applied

## How the batch is applied

The panel handles the server's current state deliberately:

| Server state | What happens |
| --- | --- |
| Running | The world is saved, then the server restarts once. |
| Frozen | A real stop and start; the server is left running. |
| Deep sleep | The batch is committed onto the stopped server. The JVM is not started. |
| Stopped | The files and configuration are updated without starting the server. |

If applying fails, the previous files and configuration are restored and the
batch stays open.


---

# Source: docs/carbon-panel/src/content/docs/guides/staged-updates.mdx — Conflicts

## Conflicts

A live configuration field that changed after it was staged stops the publish
before anything is written. Re-stage that field against the current value, then
apply again.


---

# Source: docs/carbon-panel/src/content/docs/guides/staged-updates.mdx — Modpacks and modules

## Modpacks and modules

A staged modpack task copies the fetched pack into the staging directory. When the batch applies, a changed module container spec triggers recreation of that module's container.


---

# Source: docs/carbon-panel/src/content/docs/guides/two-factor-authentication.mdx

---
title: Two-factor authentication
description: Protect local accounts with an authenticator app code and single-use recovery codes.
---
{/*
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/}

import { Aside } from '@astrojs/starlight/components';

A local account can require a second factor at sign-in: a six-digit code
from an authenticator app (any app that supports standard TOTP, such as
1Password, Bitwarden, Google Authenticator or Aegis). Two-factor
authentication is optional and set per account.


---

# Source: docs/carbon-panel/src/content/docs/guides/two-factor-authentication.mdx — Signing in

## Signing in

With two-factor authentication on, sign-in has two steps:

1. Enter your username and password as usual.
2. Enter the six-digit code your authenticator app shows for Carbon Panel, or
   one of your recovery codes.

The code step expires after five minutes and accepts five attempts. After
that, start again with your password. Wrong codes count towards the same
sign-in lockout as wrong passwords.

A code works once. If a sign-in fails straight after a successful one, wait
for your app to show the next code.


---

# Source: docs/carbon-panel/src/content/docs/guides/two-factor-authentication.mdx — Recovery codes

## Recovery codes

Turning two-factor authentication on gives you ten recovery codes, shown once.
Store them somewhere safe, apart from your authenticator. Each code signs you
in once in place of an authenticator code. The two-factor section of your
profile shows how many remain and warns when three or fewer are left; through
the API, `GetTwoFactorStatus` and the sign-in response report the count. If
the count cannot be read when you sign in, sign-in still succeeds and the
response leaves `recovery_codes_remaining` unset; clients should check that it
is present and ask `GetTwoFactorStatus` later.
Replacing your recovery codes needs your password and a current authenticator
code, and the old codes stop working.


---

# Source: docs/carbon-panel/src/content/docs/guides/two-factor-authentication.mdx — Turning it on and off

## Turning it on and off

Two-factor settings are on your profile page: open the account menu, choose
**Profile**, then **Manage profile, password and API tokens**. The
**Two-factor authentication** section is in the **Security and password**
tile.

Changing these settings needs a browser session signed in with your local
password. Sessions signed in through SSO and API tokens cannot change them; the
section says so when that is the case.

To turn it on:

1. Select **Turn on two-factor authentication** and enter your current
   password.
2. In your authenticator app, add an account by scanning the QR code shown,
   or by entering the setup key below it. On a phone or a computer with an
   authenticator installed, **Open in authenticator app** adds it directly.
   Finish within ten minutes, or start again.
3. Enter the six-digit code the app shows and select **Turn on**.
4. Copy or download your ten recovery codes, confirm that you saved them, and
   select **Done**. Your other sessions are signed out; the browser you used
   stays signed in.

The QR code is drawn in your browser, so the setup key is not sent to any
other service to make it.

To turn it off, select **Turn off** and enter your password and either an
authenticator code or a recovery code.

To replace your recovery codes, select **New recovery codes** and enter your
password and an authenticator code. Your earlier codes stop working.

Scripts can use the same operations through the `AuthService` API:
`BeginTwoFactorEnrollment`, `ConfirmTwoFactorEnrollment`, `DisableTwoFactor`
and `RegenerateRecoveryCodes`. See the [API reference](/api/) for the request
fields.


---

# Source: docs/carbon-panel/src/content/docs/guides/two-factor-authentication.mdx — If a user loses their authenticator

## If a user loses their authenticator

A user who still has recovery codes can sign in with one. Turning two-factor
authentication off then needs their password and a second unused recovery
code, because the first was spent signing in: on the profile, select **Turn
off**, then **Use a recovery code**. Once it is off they can enroll a
new authenticator; enrollment is refused while the old factor is on. A user
who signs in with their last recovery code cannot turn it off themselves and
needs an administrator reset.

If a user has lost both their authenticator and their recovery codes, an
administrator with the `users:update` permission can reset it. In
**Settings → Users**, the **Two-factor** column shows who has it on. Select the
reset action on that user's row and confirm. The same operation is available as
`UserService/ResetUserTwoFactor`. It removes the user's second factor, signs
out all of their sessions and records a `user.two_factor_reset` activity entry.
Confirm the user's identity before resetting. Administrators cannot reset their
own account this way; they turn it off from their profile with their password
and a code instead.

If the only administrator is locked out, the panel recovery key is the last
resort. It resets every account and returns the panel to first-user setup.


---

# Source: docs/carbon-panel/src/content/docs/guides/two-factor-authentication.mdx — What it does not cover

## What it does not cover

- **SSO sign-in.** Accounts that sign in through OIDC rely on the identity
  provider for multi-factor authentication. A local account linked to SSO is
  not asked for its code when it signs in through SSO.
- **API tokens.** Tokens keep working without a code. A local account's tokens
  can be created from a session signed in with its password, which has passed
  two-factor authentication, or with one of its existing tokens. An SSO session
  of a linked local account cannot create them.

<Aside type="caution">
The authenticator secret is stored in the panel database, like password
hashes and the session signing key. Panel database backups therefore contain
it. Protect backups as you would the database.
</Aside>

Two-factor sign-ins appear in the activity log as `auth.login` and
`auth.login_failed` entries with a `factor` property. Turning it on or off and
replacing recovery codes are recorded as `auth.two_factor.enable`,
`auth.two_factor.disable` and `auth.two_factor.recovery_codes_regenerate`.
Codes and secrets are never written to the log.


---

# Source: docs/carbon-panel/src/content/docs/index.mdx

---
title: Documentation
description: Set up Carbon Panel, configure your installation, and find help.
tableOfContents: false
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import { CardGrid, LinkCard } from '@astrojs/starlight/components';


---

# Source: docs/carbon-panel/src/content/docs/index.mdx — Start here

## Start here

<CardGrid>
  <LinkCard title="Understand Carbon Panel" description="What the panel does and how it fits your Minecraft setup." href="/introduction/" />
  <LinkCard title="Install with Docker Compose" description="Requirements, the Compose file, data paths, and first startup." href="/getting-started/docker-compose/" />
  <LinkCard title="Configure your installation" description="Configuration files, environment variables, and available settings." href="/configuration/" />
  <LinkCard title="Create your first server" description="Choose a loader, start the server, and connect to it." href="/guides/server-setup/" />
</CardGrid>

Other installation methods include [prebuilt binaries](/getting-started/prebuilt-binaries/), [Proxmox](/getting-started/proxmox/), and [building from source](/getting-started/build-from-source/).


---

# Source: docs/carbon-panel/src/content/docs/index.mdx — Run and change your servers

## Run and change your servers

<CardGrid>
  <LinkCard title="Build a modpack" description="Create, import and edit a pack, then export or deploy it." href="/guides/modpack-studio/" />
  <LinkCard title="Install datapacks on a server" description="Browse Modrinth, upload an archive, and manage the world's datapacks folder." href="/guides/server-datapacks/" />
  <LinkCard title="Stage updates" description="Prepare config, mod, datapack and module changes and apply them in one window." href="/guides/staged-updates/" />
  <LinkCard title="Sleep and wake" description="Freeze or stop idle servers and wake them when a player joins." href="/guides/sleep-and-wake/" />
  <LinkCard title="Route players by hostname" description="Give every server its own hostname on one port with the built-in proxy." href="/guides/proxy-routing/" />
</CardGrid>


---

# Source: docs/carbon-panel/src/content/docs/index.mdx — Keep it running

## Keep it running

<CardGrid>
  <LinkCard title="Back up your servers" description="Create backups, set retention, and understand the restore workflow." href="/guides/backups/" />
  <LinkCard title="Set up single sign-on" description="Connect an identity provider. Start with Keycloak or choose a provider in the sidebar." href="/guides/oidc/keycloak/" />
  <LinkCard title="Explore the API" description="Browse the API schema generated from the same application snapshot as these docs." href="/api/" />
  <LinkCard title="Troubleshoot a problem" description="Diagnose startup, networking and server issues." href="/troubleshooting/" />
  <LinkCard title="Check the docs version" description="See exactly which application commit this documentation describes." href="/versions/" />
</CardGrid>


---

# Source: docs/carbon-panel/src/content/docs/introduction.md

---
title: Introduction
description: What Carbon Panel is and what it does.
---
<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->


Carbon Panel is a self-hosted control plane for Minecraft servers. It runs each
server in its own Docker container and gives you one web interface for creating
servers, routing players, building modpacks, backing up worlds, and controlling
who can do what.


---

# Source: docs/carbon-panel/src/content/docs/introduction.md — What you can do

## What you can do

**Run servers your way.** Vanilla, Paper, Purpur, Fabric, Quilt, Forge, NeoForge
and more, with per-server memory, CPU, ports, JVM flags and Docker overrides.
Servers can run on the local Docker host or on a remote node managed by the same
panel.

**Give every server a hostname.** The built-in proxy routes players by hostname
on a single port, so `survival.mc.example.com` and `creative.mc.example.com` can
share one address. See [Proxy routing](/guides/proxy-routing/).

**Build and deploy modpacks.** Modpack Studio edits packwiz projects: search
Modrinth and CurseForge for mods, add datapacks, resource packs and shader
packs, set every packwiz option, and export for launchers or deploy to a server.
See [Modpack Studio](/guides/modpack-studio/).

**Install datapacks directly.** The server's Datapacks tab browses Modrinth,
uploads archives, and manages the world's `datapacks/` folder. See
[Server datapacks](/guides/server-datapacks/).

**Schedule changes.** Staged updates collect configuration, mods,
datapacks and module changes and apply them together at the next restart, a UTC
time, or an idle window. See [Staged updates](/guides/staged-updates/).

**Let idle servers rest.** Native pause, cgroup freeze and deep sleep trade
startup time for CPU and memory, and wake on player join. See
[Sleep and wake](/guides/sleep-and-wake/).

**Back up and restore.** World-aware backups run on a schedule, pruned by
retention rules, with a documented restore path. See
[Server backups](/guides/backups/).

**Control access.** Local accounts, roles and server-scoped permissions, OIDC
single sign-on, API tokens and an audit log. See
[Configure sign-in](/guides/oidc/keycloak/).

**Automate routine work.** Use the [Connect RPC reference](/api/) for the documented build.


---

# Source: docs/carbon-panel/src/content/docs/introduction.md — Where to go next

## Where to go next

[Install with Docker Compose](/getting-started/docker-compose/), [configure the panel](/configuration/), or [create a server](/guides/server-setup/). Use the [documentation version](/versions/) to match a guide to your installation.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md

---
title: Troubleshooting
description: Common issues and how to report bugs.
---
<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->


Start with the [FAQ](/faq/). This page covers the failures that have a known
cause and the details to collect before opening an issue.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — The panel does not start

## The panel does not start

From the directory containing your Compose file, run `docker compose ps carbon-panel` and `docker compose logs --tail 100 carbon-panel`. Carbon Panel checks its data directory before opening the web interface. Startup stops
with a message naming the directory when:

| Message | Cause | Fix |
| --- | --- | --- |
| No volume is mounted at the data directory | The container filesystem would be the only destination, so the panel stops before writing worlds. | Add a writable data bind mount to the Compose service. |
| Volume is mounted read-only | The mount has `:ro`, or the host filesystem is read-only. | Remove the read-only flag and restart. |
| Data directory is a `tmpfs` | Worlds would be lost on restart. | Bind-mount a persistent host directory. |
| `no write permission on the mount dir` | The container user cannot write to the host path. | Fix ownership or permissions on the host path. |
| `mount path should be absolute` | A legacy `CARBONPANEL_HOST_DATA_PATH` override is relative. | Use an absolute path or remove the override. |

The panel reads the host path from its own container mount table. There is no
path variable to keep in sync; see [Docker Compose](/getting-started/docker-compose/#volume-paths).

Other startup failures:

- **Port already in use.** Another process owns `8080`, or `25565` when the
  proxy is enabled. Change `server.port` or the proxy listener.
- **Cannot reach the Docker daemon.** The socket is not mounted, or the panel
  user cannot access it. Check the `/var/run/docker.sock` volume and its
  permissions.
- **Panel starts but the UI is unreachable.** With host networking, confirm the
  Docker host address and firewall rule. With bridge networking, confirm the host port and the container listener match the intended [port mapping](/getting-started/docker-compose/#choose-a-network-mode).


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — A server will not start

## A server will not start

- **`failed_precondition` in the task or server error.** This is usually a
  permissions problem. Minecraft containers run as `PUID:GID 1000:1000` by
  default and need access to the panel's data directory. Check with `ls -la`,
  then fix ownership with `chown`.
- **Out of memory.** The server container limit and the JVM heap are linked.
  Raise the server's Memory value in the overview, not the JVM flags.
- **Mod or loader mismatch.** After changing the Minecraft version or loader,
  the pack can contain incompatible mods. Open the Studio's Migration tab to
  see which entries have a compatible release.
- **A mod requires a missing dependency.** The server error can identify the
  missing mod even if the container has already exited. Check the console for
  the required version. Choose a corrected pack release or install a
  compatible copy of that dependency before retrying.
- **Port conflict.** A published additional port is already in use on the host.
  Change or remove it in Additional Ports.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — The server sleeps when it should not

## The server sleeps when it should not

An empty server can be paused by three independent mechanisms: Minecraft's
native `pause-when-empty-seconds`, the panel's **Freeze on Idle**, and the
panel's **Deep Sleep on Idle**. Check the server's Settings page for the two
panel toggles and `server.properties` for the native setting. See
[Sleep and wake](/guides/sleep-and-wake/).


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — An archive is rejected

### An archive is rejected

Uploads are validated before they become pack entries:

- Datapacks need `pack.mcmeta` at the archive root.
- Resource packs need `pack.mcmeta` and `assets/` at the root.
- Shader packs need a `shaders/` directory.
- A zip wrapped in a single top-level folder is rejected. Re-pack it so those
  entries are at the root.

Uploads are capped at 512 MiB.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — CurseForge export refuses

### CurseForge export refuses

CurseForge manifests need numeric project and file IDs. If any entry lacks
them, the export stops and lists every item it cannot carry. Remove those
entries, or export as `.mrpack`, packwiz or an instance archive.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — An entry never shows an update

### An entry never shows an update

Update checks only query Modrinth-tracked entries. Pinned entries are skipped,
and direct URLs and uploads are not tracked at all. Unpin the entry or add it
from a Modrinth project to track it.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — A datapack does not load in game

### A datapack does not load in game

- The world has to reload. Restart the server after installing or deleting a
  datapack.
- Check the pack-format warning on the server's Datapacks tab. A datapack built
  for another Minecraft version is often ignored.
- If the datapack is part of a pack, confirm the deployment mode. Bake writes
  to `<world>/datapacks/`; sync delivers the pack and lets packwiz place it in
  the pack's datapack folder.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — Resource packs or shaders are missing on a server

### Resource packs or shaders are missing on a server

They are client-side content. A server bake does not write them; deliver them
with packwiz sync or an export. See
[Deploy to a server](/guides/modpack-studio/#deploy-to-a-server).


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — Deploy reports missing node storage

### Deploy reports missing node storage

Bake needs the server's node storage to be reachable. A remote node with
unreachable storage returns `503` instead of writing a partial pack. Restore the
node's storage, then deploy again.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — Backups

## Backups

- Backups live in the directory configured by `storage.backup_dir`, grouped per
  server. If the panel runs in Docker, mount it as a volume.
- Retention is scoped to the task's backup name. Two tasks with different names
  do not prune each other's archives.
- Use **Backups → Restore** to recover an archive. [Unbind active World Library entries before restoring](/guides/backups/#restoring-a-backup).


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — Single sign-on

## Single sign-on

- **Redirect loop or `redirect_uri` error.** The identity provider's redirect
  URI must match the panel's public URL exactly, including scheme and path.
- **`no_mapped_roles` or access denied.** The provider authenticated the user
  but no role mapping matched. Give the user or group a role in the panel.
- **Login works but every action is forbidden.** Check the user's roles and
  server-scoped permissions before assuming an OIDC fault.

Provider-specific walkthroughs are under [OIDC guides](/guides/oidc/keycloak/).


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — Collecting details

## Collecting details

Before opening an issue, gather:

1. Panel version or the commit shown on [Documentation version](/versions/).
2. Docker and Compose versions.
3. The exact error, including the panel log line around it.
4. For a server failure, the container's last console lines and the task history
   entry.
5. What changed: a pack edit, a staged update, a panel update, a host change.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — Reporting issues

## Reporting issues

1. Check this page and the [FAQ](/faq/) first.
2. Try the latest version of Carbon Panel.
3. Open an issue at [Carbon Panel issue tracker](https://github.com/carbon-mine/carbonpanel/issues)
   with the details above.

For quicker help, ask in the [Discord](https://discord.gg/6Z9yKTbsrP).


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx

---
title: Documentation version
description: The application snapshot used to build this documentation.
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import contract from '../../../../website-source.json';


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx — Current documentation

## Current documentation

The website publishes exactly two channels from `docs/website-source.json`:
**{contract.channels.stable.display}** (the verified
`{contract.channels.stable.version}` release at `/docs/`) and
**{contract.channels.nightly.display}** (the rolling, qualified revision at
`/docs/nightly/`). The public selector uses those two channel names only.

Every page shows the exact application commit behind it. The `Pinned to <short>`
text links to `{contract.repository}/commit/<FULL_SHA>`, never to a generic
versions index. The same generated index drives the selector, route validation,
search scoping, canonical URLs and sitemap.

Nightly's image is qualified in both Docker Hub and GHCR at the same digest and
revision; a Docker Hub baseline is only usable as a recorded bootstrap pending
GHCR qualification. The promotion gate supplies the exact qualified revision and
digest as external build input, and the generated site publishes them in
`channel-marker.json` and the banner's `data-channel-*` attributes. Ordinary
builds keep the deterministic baseline and never claim a promoted nightly.
Nightly produces no GitHub Release. Stable keeps the verified `latest`/`stable`
image and its immutable release tag.

The guides, configuration examples, Compose files, identity-provider examples,
and generated API schema are taken from the exact pinned commit. The website
navigation and visual theme may evolve independently.


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx — Match your installation

## Match your installation

Check the version or commit used to build your installation before following a
guide. Later development changes may differ from the snapshot documented here.
The API reference describes the pinned schema; your running panel remains the
authority for the API it actually serves.


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx — Updating the pin

## Updating the pin

Maintainers update `docs/website-source.json` deliberately, review the guides
and examples against the exact pinned commit, and rebuild the complete website.
Publication is gated separately: no tag, registry, Pages or release write happens
from this source change alone. The fail-closed drift checks reject an extra
channel, a legacy snapshot, a missing or stale digest/revision, a mismatched
marker or a broken switcher link before a package is produced.
