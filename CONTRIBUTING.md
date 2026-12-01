# Contributing to Edtly

Thanks for helping students find their classes. There are two ways to contribute.

## 1. Report a timetable mistake (no code)

[Open an issue](https://github.com/MicroClub-USTHB/edtly/issues/new/choose) with the programme, section and group, what looks wrong, and a link to the official PDF on [finfo.usthb.dz](https://finfo.usthb.dz/etudes/emploi-du-temps). The PDF is the source of truth: Edtly only shows what the faculty publishes.

## 2. Improve the code or the data

1. Open an issue first for anything bigger than a typo, so we agree on the approach.
2. Fork, create a branch from `main`, and keep each pull request focused on one change.
3. Run the checks before pushing:

   ```bash
   bun install
   bun run lint && bun run typecheck && bun test && bun run build
   ```

4. Use one-line [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `chore:`, `chore(data):`.

[docs/how-it-works.md](docs/how-it-works.md) explains the scripts, the timetable JSON format, the calendar feed and session overrides.

### Ground rules

- No login, no database, no tracking. Personal choices stay in the browser.
- Interface text lives in `messages/` (English and French, same keys). French addresses students with "tu".
- Mobile first and accessible: WCAG 2.2 AA, 44 px touch targets.
- Follow the Halo design ([docs/design/halo-redesign.html](docs/design/halo-redesign.html)).

### Timetable data

One JSON file per programme in `data/<system>/<level>/<speciality>.json`, validated at build time. Copy values from the official PDF only, and commit data changes with `chore(data):`.

Questions? Open an issue.
