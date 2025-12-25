# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 application built with Vite and TypeScript. It uses the standard Vue 3 Composition API with `<script setup>` syntax.

## Development Commands

- `npm run dev` - Start the development server with hot-reload
- `npm run build` - Type-check and build for production (runs type-check and build-only in parallel)
- `npm run build-only` - Build for production without type-checking
- `npm run type-check` - Run TypeScript type checking via vue-tsc
- `npm run lint` - Run ESLint with auto-fix and caching
- `npm run preview` - Preview the production build locally

## Architecture

### Entry Point
- `index.html` - HTML entry point that mounts the `#app` div
- `src/main.ts` - JavaScript entry point that creates and mounts the Vue app

### Path Aliases
The `@` alias is configured to map to `src/` directory (see `vite.config.ts:15`). Use it for imports: `import Foo from '@/components/Foo.vue'`

### TypeScript Configuration
This project uses TypeScript project references with separate configs:
- `tsconfig.json` - Root config that references app and node configs
- `tsconfig.app.json` - Config for application code
- `tsconfig.node.json` - Config for build scripts (vite.config.ts, eslint.config.ts)

Type checking for `.vue` files is handled by `vue-tsc` instead of the standard `tsc` CLI.

### Styling
- Global styles imported in `src/main.ts`
- Scoped styles in Vue SFCs using `<style scoped>`
- CSS files in `src/assets/`

### Component Structure
Components are located in `src/components/` with subdirectories for organization (e.g., `src/components/icons/` for icon components).

## Build System

- **Build tool**: Vite 7.x
- **Plugins**:
  - `@vitejs/plugin-vue` - Vue 3 SFC support
  - `vite-plugin-vue-devtools` - Vue DevTools integration
- **Type checking**: vue-tsc (required for `.vue` file type support)
- **Linting**: ESLint 9.x with flat config, using `@vue/eslint-config-typescript`

## Node Version

Requires Node.js `^20.19.0 || >=22.12.0`
