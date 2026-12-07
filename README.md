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


