# Contributing to Angular Layout Kit (`angular.lk`)

Thank you for your interest in contributing to `angular.lk`! We welcome bug reports, documentation improvements, new components, and fixes.

## How to Contribute

1. **Fork the Repository**
   Fork [github.com/Buddhilive/angular.lk](https://github.com/Buddhilive/angular.lk) to your own GitHub account.

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/<your-username>/angular.lk.git
   cd angular.lk
   npm install
   ```

3. **Create a Feature Branch**
   Create a descriptive branch from `main`:
   ```bash
   git checkout -b feat/my-change
   ```

4. **Make Your Changes**
   - Follow the architecture and coding conventions in [`AGENTS.md`](./AGENTS.md) and [`DESIGN.md`](./DESIGN.md).
   - Prefer native HTML elements (`<dialog>`, `[popover]`, `<details>`, `<select>`, `<progress>`, `<button>`, `<input>`) and Angular 22 standalone/signal idioms.
   - Ensure WCAG 2.2 AA contrast and keyboard accessibility.
   - Add or update unit tests (`*.spec.ts`) and NgDoc documentation under `projects/docs/src/app/docs/` when applicable.

5. **Verify Your Changes**
   Run the relevant tests and builds before opening a PR:
   ```bash
   npx ng test lk --watch=false
   npm run cli:test
   npx ng build lk
   npx ng build docs
   ```

6. **Commit & Push**
   ```bash
   git add .
   git commit -m "feat: describe your change"
   git push origin feat/my-change
   ```

7. **Open a Pull Request**
   Open a Pull Request against `main` on `Buddhilive/angular.lk` with a clear description of the problem, your changes, and any test/build results.
