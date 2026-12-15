# HealthLens Advanced Dashboard

A responsive, static website dashboard built from the supplied diabetes readmission project figures, including the updated Random Forest prediction export.

## Run it
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Internet access is required for the Chart.js and Google Fonts CDNs. The dashboard data itself is stored locally in `assets/data.js`.

Optional local server:
- Open Command Prompt in this folder.
- Run `py -m http.server 8000`
- Visit `http://localhost:8000`

## Files
- `index.html` — page structure and dashboard sections
- `styles.css` — responsive dark technology-inspired styling
- `app.js` — chart rendering, navigation and diagnostic count/percentage switch
- `assets/data.js` — supplied project data

## Data integrity notes
- Full dataset descriptive total: 101,766.
- Predictive test-set total: 20,153.
- Probability bins supplied sum to 19,289. The remaining 864 are shown as "Not included" rather than being assumed to belong to a probability range.
- The prescriptive category counts sum to 20,153. Supplied percentages total 99.99% because of rounding.
- All diagnostic charts support switching between raw counts and within-group percentages.
- The predictive detail metrics are recalculated from the 20,153-row improved_prediction_results.csv export. The separate model comparison figures are preserved as supplied and differ slightly from the CSV-derived Random Forest metrics; reconcile the exact run before final reporting. The dashboard describes historical academic analysis and is not a clinical tool.
