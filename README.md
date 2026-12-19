# ArchCost — Smart Construction Cost Estimator

ArchCost is a responsive, browser-based construction cost estimation demo. Enter project dimensions, adjust indicative unit rates, review an automatically generated preliminary BOQ, and export a PDF estimate.

## Features

- Responsive dashboard UI for desktop, tablet and mobile
- Project name, location, floor area, number of floors and contingency inputs
- Automatic area-based indicative quantity calculations
- Editable sample unit rates
- BOQ with quantities, rates and amounts
- Live project total and cost per square foot
- PDF estimate export
- No backend or database required

## Tech stack

- React 18
- Vite
- Lucide React icons
- jsPDF for PDF export

## Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
# 1. Extract / clone this repository
cd ArchCost

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in the `dist/` directory.

## Calculation disclaimer

ArchCost currently uses conceptual area-based factors to demonstrate the workflow. The quantities and rates are not a substitute for a measured quantity take-off, structural design, current supplier quotations, a schedule of rates, or a professional estimate. Before using an estimate for tendering or construction, replace the factors with project-specific measurements and validate rates, specifications, taxes, wastage, labour, equipment, transport, site conditions and applicable statutory requirements.

The sample estimate excludes land cost, design and consultancy fees, statutory fees, financing, and project-specific items not listed in the BOQ.

## Project structure

```text
ArchCost/
├── index.html
├── package.json
├── README.md
├── LICENSE
├── .gitignore
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## License

Released under the MIT License. See [LICENSE](LICENSE).
