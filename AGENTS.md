# Workspace Storage Rule

- Keep **all** project files, dependencies (`node_modules/`), builds, caches, logs, and temporary files strictly inside `E:\Reference` (on the `E:` drive). Do not store project artifacts, caches, or builds on `C:` (the `C:` drive is low on space).
- Keep `.npmrc` configured with:
  - `cache=E:/Reference/.cache/npm`
  - `logs-dir=E:/Reference/.cache/npm-logs`
- When running commands that create temp or cache files (installs, builds, bundlers, Python/pip, etc.), route `TEMP`, `TMP`, and cache environment variables to `E:\Reference\.cache\...`.
- Include `.cache/` in `.gitignore`.
