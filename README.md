# Home screen apps

Small installable pages for five Google Apps Script web apps. A home-screen icon that points straight at a
`script.google.com/.../exec` address is only a bookmark and opens a browser tab every time. Each page here has a
web manifest (`display: standalone`), icons and a service worker, and shows the app full screen in a frame.

Meant for one GitHub Pages repo named `home-screen-apps` (served at `/home-screen-apps/`). All paths are relative.

| Folder | App | Passes through |
| --- | --- | --- |
| `guam-now/` | Guam Now | nothing |
| `budget/` | Quick Budget | nothing |
| `bakery/` | I'Mpossible (Bakery Orders) | `?page=` home, about, bakery, art, plants or admin |
| `family-tree/` | Our Family Tree | `?p=` a person id (letters and numbers, up to 40) |
| `match-analysis/` | 90-Minute Read | nothing |

## Install on a phone

Open the app's folder address (for example `.../home-screen-apps/budget/`), then Share › Add to Home Screen
(iPhone) or Install app (Android). Remove any old home-screen icon that points at the `exec` address.

## Notes

- Each app's `doGet` must allow framing (`setXFrameOptionsMode(ALLOWALL)`). Until that version is deployed,
  the frame stays blank.
- Sign-in on a phone is kept per app window, so Budget and Family Tree ask for the code once more the first time.
- The Bakery site talks to `bakery/index.html` with `postMessage` so its own page links stay in the app window.
- Each service worker only touches caches named `hs-<folder>-…`, because all GitHub Pages sites of one account
  share one origin. To push a new shell version, bump `v1` in that folder's `sw.js`.
- Each page opens from its saved copy at once and fetches the new one in the background, so a new version of a
  page shows the second time it is opened.
- Links to other sites (news, Google Drive, FlightAware and so on) still open the browser.
