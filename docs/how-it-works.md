# How Edtly works

Technical notes for contributors. For the project overview, see the [README](../README.md).

## Scripts

```bash
bun install
bun run dev
bun run build
bun run start
bun run lint
bun run typecheck
bun test
```

Next.js runs on Node. Bun is the package manager and script runner. `bun --bun next build` does not work with Next 16.4.6.

## Timetable data

There is one JSON file per programme, at `data/<system>/<level>/<speciality>.json`, for example `data/lmd/l2/isil.json`. The file name must match `speciality.id`. Each file is validated with Zod at build time (`lib/timetable/schema.ts`). An invalid file is not published: its page shows the official PDF link instead.

```json
{
  "system": "lmd",
  "level": "l2",
  "speciality": { "id": "isil", "name": "ISIL" },
  "academicYear": "2026/2027",
  "semester": 1,
  "status": "published",
  "source": { "title": "Emploi du temps L2 ISIL", "url": "https://finfo.usthb.dz/storage/disk/….pdf", "updatedAt": "2026-11-05" },
  "sections": [
    {
      "id": "a",
      "name": "A",
      "groups": ["G1", "G2", "G3", "G4"],
      "sessions": [
        { "day": "mon", "start": "08:00", "end": "09:30", "type": "td", "module": "SEM300", "room": "162", "teacher": "HEDJAZI-DELLAL", "groups": ["G1"] },
        { "day": "mon", "start": "11:20", "end": "12:50", "type": "cours", "module": "ALGO2", "room": "149T", "teacher": "LAICHI", "groups": [] }
      ]
    }
  ]
}
```

- `day`: `sat` `sun` `mon` `tue` `wed` `thu`
- `type`: `cours`, `td` or `tp`
- `groups`: an empty list means the whole section (shared Cours)
- `status`: `"unsupported"` hides the sessions and links to the PDF

After you edit a file, run `bun test` and deploy. Each programme, section and group page is generated at build time. The service worker version changes with each deployment, so installed apps get the new timetable.

## Exams

The Exams view reads one file per programme at `data/exams/<system>/<level>/<speciality>.json`, copied from the [official exam planning](https://finfo.usthb.dz/etudes/planning-des-examens) and validated by `lib/exams/schema.ts`. Section ids match the timetable file. The weekly timetable does not change.

```json
{ "status": "scheduled", "date": "2027-01-05", "start": "10:15", "end": "11:45", "module": "ARCHI1", "rooms": ["149T", "155T"] }
{ "status": "postponed", "module": "BI" }
{ "status": "online", "module": "TIC" }
```

- `status`: `scheduled` needs a date, a time and rooms; `postponed` and `online` have none
- `partial`: `true` when the planning lists only some of a programme's exams, which shows a warning
- A missing or invalid file shows an empty state with a link to the official page

The open tab is kept in the URL as `?view=day|week|exams|settings` (`lib/views.ts`), so a refresh or a shared link opens the same tab. Without it, the "On launch" setting decides.

For a new exam session, replace these files and update the links in `lib/exams/links.ts` and the date range in `tests/exams.test.ts`.

## Academic year

`lib/calendar/academic.ts` holds the dates of each academic year: the last day of classes, the end of the exam session and the holidays. The 2026/2027 holidays come from the ministry's decision no. 1745 of 4 November 2026.

`lib/season/season.ts` combines them with a section's exams to know where the student stands:

- `classes`: Edtly opens on the timetable, as set in "On launch"
- `break` and `exams`: it opens on the exams, and Day and Week say the semester's classes are over; a switch there brings the old timetable back (`lib/stores/archive-store.ts`)
- `after`: the exams are over and the next document is not published yet: the semester 2 timetable, or the retake planning for M2

A tab the student picks, or a `?view=` link, always wins. `components/season/season-boot.tsx` applies the phase before the first paint, so there is no flash.

What to do when the faculty publishes something:

- **Semester 2 timetable:** replace the programme file in `data/` with `"semester": 2`. Edtly goes back to opening on the timetable after the last exam. Add the end of classes to `classesEnd` once it is known.
- **M2 retakes:** replace the M2 files in `data/exams/` with `"session": 2`. The exam season reopens for M2 only.
- **New academic year:** add an entry to `lib/calendar/academic.ts`.

## Campus map

Tapping a class or an exam shows where its room is. `lib/campus/` holds the redrawn plan, copied from the two official PDFs linked in `lib/campus/links.ts`:

- `floors.ts`: the 100, 200, 300 and 400 floors, cell by cell. `"149T*3"` is a room three units wide, `"DM12/419D*2"` a room with two names. `odd` is the wing on the mosque side, `left` the side facing the new block (or amphis M–Z).
- `overview.ts`: positions of the blocks, amphitheatres and labs on the campus map. It is a schematic, not to scale.
- `locate.ts`: turns a room name into a place, or `null` when the official plans do not show it. Never guess a location: add it here once it is confirmed, with a test in `tests/campus.test.ts`.

Not on the plans yet: AM, BM3, BM4, TP.C, TP122 to TP132, E0.xx, E2.xx, SC, SIGL, CRI, Espace Internet, RESTAU2 and the auditoriums.

## Calendar

Students can add their timetable to Google Calendar from the calendar button. The subscription URL is `/api/calendar/<token>.ics`, where the token is the parcours and personal choices (hidden modules, module groups, retake modules) encoded in base64url JSON (`lib/calendar/token.ts`). No account or database is involved. The feed is generated from the deployed data on each request, so subscribed calendars pick up a new timetable on their next refresh. Google refreshes subscriptions on its own schedule, usually within 24 hours.

Classes repeat weekly from the week of `source.updatedAt` until the last day of classes, and skip the holidays (`lib/calendar/academic.ts`). When that day is not known, `lib/calendar/term.ts` falls back to 31 January for semester 1 and 30 June for semester 2.

## Session overrides

Students can move, edit or cancel their own classes. They drag a class to another day or time slot (mouse, touch with a long press, or keyboard: Space to pick up, arrow keys, Space to drop), or open it and choose Edit or Cancel. Each change applies to one week only or to every week from that week until the end of the semester (`lib/calendar/term.ts`).

Overrides are stored in `localStorage` (`edtly:overrides`), per section, keyed by the official session (`sessionKey`). The timetable JSON is never modified. `lib/timetable/overrides.ts` resolves them for the week on screen before filters, conflicts, the now/next card and free periods are computed. A one-week change wins over an every-week change, and a new every-week change replaces the changes after it. When the faculty publishes a new timetable, overrides whose session no longer exists stop applying.

The calendar token also carries the overrides (hashed session keys, at most 40), so the feed includes moved, edited and cancelled classes (`lib/calendar/occurrences.ts`). Google Calendar keeps the URL it was given, so after a change the student has to add the updated calendar and remove the old one. Edtly only records that the Google link was opened, never that the sync succeeded.

## Deployment

Production runs as a Docker image on the Micro Club dokploy server at `https://edtly.microclub.info`. CI builds the image and pushes it to GHCR on every push to `main`; dokploy pulls it. See [`DEPLOY.md`](../DEPLOY.md) for the pipeline, the one-time setup and rollbacks.

```bash
docker build -t edtly .            # from the repository root
docker run --rm -p 3000:3000 edtly
```

The Vercel deployment keeps working: the `bun.lock` file selects Bun for the install, and `bunVersion` must not be set in `vercel.json`. Set `NEXT_PUBLIC_SITE_URL` to the production URL; it is used for canonical links, the sitemap and Open Graph (the Docker build sets it to `https://edtly.microclub.info`).
