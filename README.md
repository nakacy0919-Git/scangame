# ScanGame / Scannect

React + Vite static classroom game. Firebase Realtime Database handles the existing multiplayer synchronization; no Vercel functions or server runtime are required.

## Run locally

```sh
npm ci
npm run dev
npm run build
npm run preview
node --test tests/hosting.test.mjs
```

## Publish without Vercel

1. Open repository Settings → Pages → Build and deployment → Source and choose GitHub Actions.
2. Open Actions → Deploy ScanGame to GitHub Pages → Run workflow (main), if the initial push did not deploy.
3. Expected default URL: https://nakacy0919-git.github.io/scangame/
4. Verify host, scanner QR join, camera permissions, Firebase synchronization, audio and PDF downloads on the new HTTPS URL.
5. Share the new URL with teachers. Pause the old Vercel project once the replacement is verified (or immediately if stopping access is more important). Do not delete the Firebase project. Existing custom domains require a separate DNS/Pages configuration if they are to be retained.

The Vite base and runtime asset URLs are relative so deployments work under a repository path or at a domain root. The existing vercel.json intentionally disables Vercel Git deployments; it does not stop traffic to existing deployments. GitHub Pages and Firebase still have their own quotas.

Existing Firebase data and game behavior are not migrated or changed by this hosting switch. Multiple independent classrooms currently use the same Firebase gameState/scans paths; room isolation is a separate future change.
