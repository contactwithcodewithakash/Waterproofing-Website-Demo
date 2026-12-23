# Waterproofing Care — Waterproofing Demo Website

Full-page responsive demo website and Node.js Lead CRM backend for a civil waterproofing and seepage engineering company. Built with plain **HTML, CSS, Vanilla JavaScript, and zero-dependency Node.js**.

## Start Locally

```bash
npm start
```

Open:
- **Public Website:** http://localhost:3000
- **Internal Lead CRM:** http://localhost:3000/admin.html
- **API Health:** http://localhost:3000/api/health

## Features
- Editorial architectural split hero with inline 15-minute callback request
- 6 filterable waterproofing scopes with specification modal and pre-fill to booking
- Interactive BOQ Cost Estimator with INR calculation, grade tiers, and stacked SVG cost split
- Interactive Before / After comparison plate (3 scenarios)
- 6 filterable project case studies
- 5-stage quality control workflow & contractor specification comparison table
- Live PIN code serviceability lookup (`GET /api/check-pincode`)
- Live client reviews (`GET/POST /api/reviews`)
- Full site inspection booking form (`POST /api/inspections`) with reference ID (`WPC-2026-...`), WhatsApp link, and `.txt` receipt download
- Internal Lead CRM (`/admin.html`) with live KPIs, search/filter, status updates, engineer notes, review moderation, subscriber list, and CSV export
