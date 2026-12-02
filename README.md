# opencode-plugin-openspec

An OpenCode plugin that integrates OpenSpec, providing a dedicated agent for planning and specifying software architecture.

> **Fork note:** This fork ports the plugin to the OpenCode V2 plugin API. It requires OpenCode v2 and `@opencode/plugin` 2.0.28 or newer. The upstream 0.1.x releases use the V1 plugin API and do not load in OpenCode V2.

## Motivation

This plugin addresses the need for a dedicated planning mode in OpenCode.

**The Problem:**
When using OpenCode's standard "Build mode" to create or modify OpenSpec planning documents, AI agents often attempt to start implementing code changes immediately, before the planning phase is complete. This can lead to premature coding and a lack of focus on the architectural design.

**The Solution:**
`opencode-plugin-openspec` introduces a specialized **OpenSpec Architect** agent. This agent is configured to:
*   **Allow** creating and editing OpenSpec documents (e.g., `project.md`, `specs/**`).
*   **Prevent** modifications to the implementation code.
*   **Focus** entirely on planning and specification, ensuring a clear separation between design and implementation.

## Features

- **Auto-Detection**: Automatically detects if the current workspace is an OpenSpec project.
- **New Agent: `openspec-plan`**: A dedicated agent mode for creating and editing OpenSpec files.
- **Smart Permissions**: Automatically grants write permissions for:
  - `project.md`
  - `AGENTS.md`
  - `openspec/**`
  - `specs/**`
- **Read-Only Safety**: Keeps the rest of the codebase read-only when using the `openspec-plan` agent, ensuring the implementation details are not accidentally modified during the planning phase.

## Installation

Add the Git package to the global configuration:

```sh
opencode plugin add github:jones77/opencode-plugin-openspec
```

You can also add it to `opencode.jsonc` directly:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["github:jones77/opencode-plugin-openspec"]
}
```

For local development, point `plugins` at the repository directory:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["/path/to/opencode-plugin-openspec"]
}
```

Configured local paths must name a directory, not a single file.

To turn the plugin off, add `-opencode-plugin-openspec` to `plugins`.

## Usage

1. Open an OpenSpec project in OpenCode. The plugin detects `openspec/config.yaml` or `openspec/AGENTS.md`.
2. Switch to the **OpenSpec Architect** agent (`openspec-plan`, color `#FF6B6B`) in the agent selector.
3. Start planning your architecture. The agent can change spec files and keeps the rest of the code read-only.

The agent is not added to projects without an OpenSpec directory.

## Development

Install the dependencies and build the server entrypoint:

```sh
bun install
bun run build
```

The plugin source is in `src/`. The build writes `dist/index.js`, which is committed so Git installs work without a build step.

To type-check:

```sh
bun x tsc --noEmit
```

## License

MIT
