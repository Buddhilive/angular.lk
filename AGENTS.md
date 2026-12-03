# AGENTS.md

> Operational instructions for coding agents working in `angular.lk` (Angular Layout Kit).

## Overview
- **Project**: `angular.lk` — Angular 22 component library (`lk`) mirroring Shadcn UI (`.ref/ui`).
- **Workspace**: Angular 22 multi-project + `pnpm` workspace (`projects/lk`, `projects/docs`, `packages/cli`).
- **Docs**: NgDoc (`projects/docs`).

## Commands
- **Install**: `pnpm install`
- **Build Library**: `ng build lk`
- **Build Docs**: `ng build docs`
- **Serve Docs**: `ng serve docs`
- **Test Library**: `ng test lk --watch=false`

## Architecture & Conventions
1. **Native HTML Elements First**: Prefer native `<dialog>`, `[popover]`, `<details>`, `<select>`, `<progress>`, `<button>`, `<input>`; fall back to `@angular/cdk` only when native elements lack positioning or keyboard ergonomics.
2. **Angular 22 Idioms**: Standalone & `OnPush` are defaults (do not set explicitly). Use signals (`input()`, `output()`, `model()`, `computed()`, `linkedSignal()`), `inject()`, `host` bindings, native control flow (`@if`, `@for`, `@switch`), and Signal Forms (`@angular/forms/signals`).
3. **Styling**: Tailwind CSS v4 + `oklch` CSS variables (`projects/lk/src/styles/tokens.css`), `cva`, `clsx`, `tailwind-merge`, and `lucide-angular`.
4. **Roadmap & Design**: Follow [COMPONENTS.md](./COMPONENTS.md) for staged porting and [DESIGN.md](./DESIGN.md) for tokens and WCAG 2.2 AA contrast.
