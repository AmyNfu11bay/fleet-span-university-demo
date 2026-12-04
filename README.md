# Fleetspan University

Fullbay training for every role: step-by-step modules, short training videos, quizzes and hands-on sign-offs.

- **IT team:** start with [HANDOFF.md](HANDOFF.md). It covers what ships, the app spec, SSO and the release process.
- **Content:** `modules/` (one file per track; see [modules/README.md](modules/README.md)) and `videos/`.
- **First production set:** `release/`, built by `node tools/export-release.js` (published modules that have a video).
- **Demo:** `index.html` is a clickable demo with sample people from `demo/seed.js`. It has no real sign-in, database or email, and everything resets on reload.

## Before every push

```sh
node tools/check-modules.js     # checks every module
node tools/export-release.js    # rebuilds release/ (commit it with your change)
```

CI runs both on every pull request.

## Try the demo

Open `index.html` through any local web server (for example `python3 -m http.server`), then use **Viewing as** at the top to switch between Admin, Service Manager, Reviewer and Tech. **Reset demo** puts the sample data back.

1. As the Tech, open "Diagnose button on the SO", enter an SO number, and take the quiz.
2. As Service Manager Marcus, open Team progress to see the team and act on anyone who needs in-person training.
3. As Admin, open Dashboard, Modules (with the quiz preview and answers), Reminders, Roster and Audit log.

This demo repository is public on GitHub Pages. Keep real employee names, scores and shop policies out of it.
