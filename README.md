# Kerala Mental Health Facilities — Map Dashboard

A React single-page app (Vite + react-leaflet) mapping mental health facilities
across Kerala, with type-based symbology and an interactive sidebar.

Credit: Dr Deepak Varughese, Johvana Thomas and Jaico Paulose.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/`.

## Deploy to Netlify

**Option A — drag and drop:** run `npm run build` locally, then drag the
generated `dist` folder onto https://app.netlify.com/drop.

**Option B — connect a Git repo:** push this folder to GitHub/GitLab, then
in Netlify choose "Import an existing project" and point it at the repo.
Netlify will read `netlify.toml` automatically:
- Build command: `npm run build`
- Publish directory: `dist`

## Project structure

```
src/
  main.jsx            entry point
  App.jsx              top-level state (search, district filter, type filters)
  index.css             design system / styles
  constants.js           facility type labels + colors
  data/facilities.js      embedded dataset
  components/
    Sidebar.jsx           search, filters, legend, credits
    Legend.jsx            clickable type legend
    MapView.jsx            Leaflet map + markers + popups
```

## Data notes

- 210 of 217 facilities in the source CSV have coordinates and are plotted.
- 7 facilities without coordinates are listed in a collapsible sidebar panel
  ("Facilities without map coordinates") instead of being silently dropped.
- Facility type codes:
  - A — Psychiatric Hospital
  - B — General Hospital with Psychiatric Unit
  - C — Rehabilitation Centre
  - D — De-addiction Centre
  - E — Psychiatric Unit with Rehabilitation Centre
  - F — Psychiatric Unit with De-addiction Centre
