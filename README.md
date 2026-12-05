# CLINT CREATIVE

Photography and film studio website built with React, Vite and React Router.

## Run locally

From the project root:

```powershell
npm ci
npm run dev
```

Production build and lint:

```powershell
npm run build
npm run lint
```

## Routes

- `/` — Homepage
- `/work` — Selected work with photography and film filters
- `/work/photography` — Photography collection with category filters
- `/work/films` — Film collection
- `/work/:projectId` — Individual project details
- `/services` — Service overview
- `/services/:serviceSlug` — Individual service details
- `/studio` — Studio approach and creative process
- `/investment` — Investment information and estimate enquiries
- `/journal` — Studio journal
- `/journal/:entrySlug` — Individual journal article
- `/exhibition` — Curated image exhibition
- `/contact` — WhatsApp and telephone contact
- `/favourites` — Projects saved in this browser
- `*` — Not-found page

## Functionality

- Work and photography filters update the displayed collection.
- Every portfolio card opens its project detail route.
- Service cards open the corresponding service detail route.
- Journal cards open their article routes.
- Project favourites are stored in browser local storage.
- Exhibition artwork opens an image view with a direct project link.
- WhatsApp links open a prefilled conversation.
- Telephone links open the device dialler.
- There is no backend, database, login, fake booking form, payment flow or contact submission form.

## Contact configuration

The supplied contact number is configured centrally in `src/config/business.js`. WhatsApp uses the international number `2349070081056`; telephone links use `+2349070081056`.

## Assets

The original supplied public assets are retained as temporary visual assets. Replace them during the separate image-injection pass, preserving the referenced paths where practical.
