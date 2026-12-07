---
name: frontend-prototype-sync
description: "Use when syncing a UI prototype with the real app repo."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [frontend, react, vite, prototype, sync, mock-api]
    related_skills: [dogfood, react-patterns]
---

# Sync a frontend prototype with the production app's UI

Copy the app's UI into the prototype verbatim along the import closure, and mock only the API transport. For setups like a standalone UI prototype (React + Vite, mock data, no server) next to the team's real app (`client/` + `server/`) that has moved on. Goal: prototype files are **byte-identical** to the app wherever possible, so the next sync is a plain copy.

## When to Use

- The prototype and the app share a component kit but pages/components have drifted, and the user wants the prototype UI to match the project.
- Before reviewing or redesigning a prototype page that already exists in the app.

## Ask first (one clarify call)

Direction (which repo is the standard), scope (shell + shared components + which pages), which app branch to read, and whether to work on a new prototype branch. Defaults that worked: app is the standard; shell + shared components + the pages in question; latest `origin/<integration branch>`; new branch `sync-project-ui`. Never commit/push — this user commits via GitKraken.

## Procedure

1. **Snapshot the app read-only** — never pull/checkout the user's app repo:
   `git -C <app> log -1 origin/<branch>` then
   `git -C <app> archive origin/<branch> client/src client/package.json | tar -x -C <scratch>/app_snapshot`.
   Note the commit hash for the README.
2. **Branch the prototype**: `git status` clean → `git switch -c sync-project-ui`.
3. **Compute the import closure** of the target pages + layout shell with `scripts/import_closure.py` (`python import_closure.py <app_src> <proto_src> <out_list> <roots...>`, e.g. roots `pages/RecipeListPage.jsx components/MemberLayout/MemberLayout.jsx`). It prints NEW / DIFF / SAME (CRLF-normalised) and external packages. Run it again with the other shared-but-different files (components, utils) as roots so their deps come along.
4. **Copy NEW + DIFF verbatim** (byte copy, keep CRLF) — except `services/api.js`.
5. **Mock only the transport**: replace `services/api.js` with the same exports (`apiFetch`, `ApiError`, `AUTH_TOKEN_KEY`, `setUnauthorizedHandler`, `apiRequest`) delegating to a new `services/mockBackend.js`: a route table `[METHOD, /regex/, handler]` over the prototype's mock data, converted to the API's real shapes (camelCase, string ids where the page compares them to URL params), ~350ms delay so skeletons show, in-memory state for likes/submits/read flags, `AbortSignal` support (reject with `DOMException('AbortError')` and rethrow it untouched in `apiFetch`), `URL.createObjectURL` for image uploads, and test routes for not-found / server-error. Find needed endpoints by grepping the closure for `xxxService.method(` and reading each service's JSDoc for response shapes. All `*.service.js` stay identical to the app.
6. **Adopt the app's routing** instead of rewriting hrefs: route on `location.pathname` in the prototype entry (Vite dev/preview fall back to `index.html` for unknown paths). Redirect old prototype hash links (`#/old/...` → `/new/...`) in `main.jsx` *before* render, not inside a component (an early return before hooks breaks hook order). Pass a user object in the app's shape (`{ id, fullName, role, avatarUrl }`) and an account menu like the app's.
7. **Put remaining prototype-only pages in the app's shell** (e.g. wrap the old feed in `MemberLayout` + the app's topbar) and delete the prototype's old shell CSS. Reconcile responsive rules: if the app shell switches columns with `@container`, move the prototype content's viewport `@media` rules onto the same container query.
8. **Delete superseded prototype copies** (old pages/sidebar/topbar) after grepping that nothing else imports them; list them in the report so the user can restore.
9. **Verify**: `npm run build`; re-run the closure diff (only `api.js` may differ); run your own dev server on a separate port and smoke-test every route (renders, no `vite-error-overlay`, title/h1), the not-found/error routes, a legacy hash link, both themes, and layout at 1024/1440/1920 with the sidebar expanded and collapsed. Stop your server by PID.
10. **Document** in the prototype README: source branch + commit, the routes, that `api.js` + `mockBackend.js` are the only service-layer differences, and how to re-sync (copy pages/components/hooks/utils/constants/styles/services, never overwrite `api.js`).
11. If a UI review follows, load skill `dogfood` and follow its live-layout-review reference on the synced prototype. If the user asks to *see* a proposed change before any code (mockup, variants, "which layout?"), follow `references/mockup-before-code.md` and leave the repos untouched until they choose. When static images stop being enough and the user wants to click through a direction, build it as a new runnable `vN` entry in the prototype (same reference, "Runnable variant" section) — still never in the app repo.
12. **Porting prototype fixes back to the app** (after the user tried fixes on a prototype branch):
    - New files are untracked, so `git diff` omits them: `git add -N <new files>` → `git diff --relative=src -- src/pages src/components src/hooks > fix.patch` → `git reset -q -- <new files>` (leaves nothing staged; the user stages in GitKraken).
    - Verify with `git apply --check --directory=client/src fix.patch` inside a throwaway `git init`'d copy of the app snapshot. Running it in a folder nested inside another git repo (e.g. the Hermes profile dir) prints `Skipped patch` for every file instead of checking.
    - Confirm the touched files are identical on the user's local app branch (`git diff --quiet <local> <origin> -- <files>`), and regenerate the patch after every later change on the branch. Patches in the scratch dir expire after 24h — tell the user to copy it out.
    - **Direct-port variant (user asks to edit the app repo itself, prototype is the standard)**: ask first — direction, scope (which pages; shared components touched by the diff), app branch (re-check `git branch --show-current`, it can differ from the session-start snapshot), and how to treat features already in the app but absent from the prototype (default offered: keep them, merge only the new UI). Then: (a) `git -C <proto> log` to find the sync commit, `git diff <sync-commit> HEAD -- src` to list exactly what the prototype changed since; (b) verify the app files still equal the prototype's sync-time versions (`diff <(git show <sync>:src/<f> | tr -d '\r') <(tr -d '\r' < app/<f>)`) — if so, a plain `cp` of the prototype's current files is a clean port, no merge needed; (c) copy only the files in scope plus their new dependencies (new component, hook, `components/index.js` export), and flag any out-of-scope file that a hook/state change forces you to touch (e.g. a shared localStorage hook needs its producer page too); (d) leave unrelated hunks (e.g. width changes on pages out of scope) behind and say so; (e) run `npx eslint <touched files>` and `npm run build` in `client/` — the app's React Compiler lint rules (`react-hooks/immutability`: no reassigning a `let` accumulator inside render/`map`) flag prototype code that the prototype's looser setup accepted; fix in the app with a non-mutating form (prefix sums via `slice().reduce`) and tell the user to mirror the fix in the prototype, otherwise the next sync overwrites it. `patch` on a CRLF file may rewrite it as LF — harmless with `core.autocrlf=true`, but mention if the diff looks whole-file.

## Pitfalls

- When the user asks why a conditional UI element is missing, read its render condition and the data that feeds it (seed/profile/role) before theorising — the element may depend on the viewer's data, not on page content, and the answer is usually which account/role is logged in.
- When a requested app-side behaviour change must be enforced (e.g. limiting what guests can see), enforce it in the API query/route and mirror it in the UI; a UI-only limit leaves the full data one `curl` away. For app feature work beyond syncing, follow skill `greenbowl-feature-work` (guest gating checklist in its `references/guest-gating.md`).

- Fixes found while reviewing the synced prototype must end up in the **app repo** (the standard): a fix left only in copied prototype files is silently reverted by the next sync. Trying them on a prototype branch first is fine (the prototype is the sandbox) as long as you export the patch (step 12) and say it still needs applying to the app.
- Check which HTML entry loads which `main.jsx` before replacing shared services: swapping `api.js` is only safe when no live entry needs a real backend.
- `vite build` only checks modules reachable from an entry; dead files can still be broken after copying newer shared components.
- Write scratch files (snapshot, closure lists) to the Hermes scratch dir, not `/tmp`; Windows Python writes CRLF text, so strip `\r` when reading lists back in bash.
