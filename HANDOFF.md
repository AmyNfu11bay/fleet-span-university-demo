# Fleetspan University: IT handoff

This repository holds two separate things:

1. **The training content**, which is the product: the modules in `modules/*.js` and the training videos in `videos/`. Amy owns this, and it is approved and versioned here.
2. **A clickable demo** of the training app (`index.html` + `demo/seed.js`). It is the **functional spec** for the production app. It has no backend: sign-in, saving, grading and emails are all simulated in the browser and reset on reload.

IT builds the production app with Microsoft SSO, a database, server-side quiz grading and email reminders, and loads the content from `release/`.

## First production set

Only **published modules that have a training video** go to production for now. `node tools/export-release.js` builds the set into `release/`:

| File | Use |
|---|---|
| `release/modules.json` | The included modules, exactly as authored. Import this. |
| `release/manifest.json` | Each module's id, title, track, order, version and video files (with byte sizes), plus the modules left out and why. |
| `release/md/*.md` | A readable copy of each module for review and sign-off. **These show the quiz answers, so keep them internal.** |

Today the set is the 7 starter modules (every employee) and the Tech track: 12 modules and 13 video files (about 45 MB). A module joins automatically when its `video` is set. **PM services on the SO** will join once its video is published. Service Advisor, Parts and Service Manager employees get the starter set only until their tracks have videos.

## Content format

See `modules/README.md` for every field. Key rules the app must enforce:

- `status`: only `Published` modules can be assigned.
- `version`: bump on any content change. Store the version on each enrollment and completion, so a record shows which version the person passed.
- `allEmployees: true` marks a starter module. Role modules stay locked until every starter module is done.
- `level` (Basic, Advanced or Master): finishing every published module in a level for the person's role earns that level's achievement. The next level unlocks after that.
- `order` sets the sort order only. Modules are never numbered on screen.
- `video` is a path string, or a list of `{ title, src }` for multi-part videos. The player shows each one full width with a Full screen button.
- `soCount` (0 to 20) is the number of Fullbay SO numbers the employee types in before the quiz unlocks. `entry` is an alternative: rows of custom fields (text, date or select).
- Steps use `**bold**` for buttons and fields and `!!text!!` for a red bold warning. Render them with HTML escaping first. The demo's `esc()` and `rich()` functions show how.

## How the app behaves (from the demo)

**Access levels** (set per person in the roster): Admin, Manager, Reviewer and Employee.

| Screen | Who sees it |
|---|---|
| My Training | everyone |
| Sign-off queue | Admin, Manager, Reviewer |
| Dashboard, Team progress, Enroll, Reminders | Admin, Manager (a Manager sees only their own reporting chain) |
| Modules, Roster, Audit log | Admin |

**Roster:** each person has a name, job role (Tech, Service Advisor, Parts, Service Manager or Operations Director), access level, location, manager and active flag. People are deactivated, never deleted, so their history stays. Microsoft confirms who someone is, and the roster decides what they can do.

**Enrollment:** assign a whole level or single modules, by job role or to chosen people, with a start date, due dates (`days` per module) and a reviewer. Skip modules the person is already enrolled in.

**Completing a module:**
1. Read every step. Watch the video if there is one.
2. Enter the SO numbers (or `entry` rows). This unlocks the quiz.
3. Quiz: 5 questions, 80% to pass, **2 attempts**.
4. If both attempts fail, the status becomes **Needs in-person training**. The manager logs the training, the employee gets **1 fresh attempt**, and the manager signs off. This can happen twice. Failing after the second in-person training gives **Final attempt failed**, which only Admins and the person's own manager can see.
5. A module with a `signoff` item needs a reviewer's hands-on sign-off (Pass or Needs work, with a note). The module completes when the quiz is passed and the sign-off is done.

**Statuses:** Locked, Not started, In progress, Awaiting sign-off, Needs in-person training, Overdue, Completed, Completed late, Final attempt failed.

**Reminders:** an email goes to the employee and their Service Manager 1 day before the due date, and again the day after if the module isn't finished. Managers can extend a due date with a reason.

**Audit log:** record every enrollment, attempt, sign-off, in-person training, extension, access change and content change, with date, who did it and what happened. Some entries are internal only.

## Production requirements

- **SSO:** Microsoft Entra ID (OIDC). Match people to the roster by their Entra object ID, not by display name. Optionally map Entra groups to job role and access level.
- **Authorization on the server:** every request is checked against the caller's access level and reporting chain. The demo's "Viewing as" switcher and **Reset demo** button must not ship.
- **Quiz grading on the server:** send questions and options to the browser without `answer`, and grade on the server. Enforce attempt limits on the server.
- **Database:** people, enrollments (store the module id and version), quiz attempts (score and missed questions), SO or entry records, sign-offs, in-person training logs, extensions and the audit log.
- **Email:** a scheduled job sends the reminders above through the company mail service.
- **Videos:** serve them from company storage or a CDN behind the same sign-in, or keep them in the repo with Git LFS. Plain git gets heavy past about 40 videos. Range requests must work so the video can seek.
- **Captions:** the videos have narration but no caption files yet. Add WebVTT captions (`<track kind="captions">`) to meet WCAG 2.1 AA. They can be generated from the narration scripts.
- **Fonts:** the demo loads Montserrat from Google Fonts. Self-host it if your content security policy blocks outside hosts.
- **Hosting:** private repo in the company GitHub organization, with branch protection on `main` and required review.

## Do not ship

- `demo/seed.js` (sample people, enrollments and audit log) and its `<script>` tag in `index.html`.
- `release/md/` and `release/modules.json` on any public URL, because they contain quiz answers.
- GitHub Pages on a public repo. This demo repo is public today. Start the production repo as a **fresh copy (not a fork)**, so the demo's commit history doesn't carry over.

## Releases and content changes

1. Amy (or a content editor) changes `modules/*.js` or adds a video on a branch and opens a pull request.
2. CI (`.github/workflows/check.yml`) runs `node tools/check-modules.js` and checks that `release/` is up to date.
3. Amy approves, and the change merges to `main`.
4. Tag a release for sign-off (for example `content-2026-12-04`). Production imports `release/` from that tag. Bump `version` on any module whose content changed.

## Open items for IT and legal

- **License:** `LICENSE` is a proprietary, all-rights-reserved notice under the current legal name, **Transwest Mobile Truck Repair**. The company is rebranding: IT updates the legal name in `LICENSE` (and anywhere else it appears) on January 1.
- **Help Center links:** 26 links to help.fullbay.com in `sources`. Run a link check from the company network.
- **Data retention:** decide how long training records are kept after someone is deactivated.
