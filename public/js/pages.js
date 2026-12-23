'use strict';

/* ============================================================
   Waterproofing Care — Shared Multi-Page Controller
   Powers: services.html, projects.html, about.html, contact.html
   ============================================================ */

const SERVICES_DATA = [
  {
    id: 'terrace',
    title: 'Terrace & Roof Waterproofing',
    rateRange: '₹48 – ₹78 / sq.ft.',
    duration: '3 – 6 Days',
    warranty: 'Up to 10 Yrs',
    image: '/images/service-terrace.jpg',
    summary: 'High-elongation PU and solar-reflective elastomeric cool-roof systems reinforced with fibreglass mesh for flat RCC slabs and old brickbat coba.',
    materials: ['Dr. Fixit Roofseal / Raincoat Neo', 'Fosroc Nitoproof PU', '110 GSM Fibreglass Mesh'],
    steps: [
      'Digital moisture mapping and rainwater slope audit.',
      'Pressure jet cleaning to remove loose dust, moss, and laitance.',
      'V-groove crack cutting and polymer-modified mortar filling.',
      'Parapet-slab angle fillet coving and 2–3 cross-coats with mesh.',
      'Mandatory 48-hour ponding test and written GST warranty.',
    ],
  },
  {
    id: 'bathroom',
    title: 'Bathroom & Sunken Slab Waterproofing',
    rateRange: '₹65 – ₹110 / sq.ft.',
    duration: '1 – 2 Days',
    warranty: '7 Yrs Warranty',
    image: '/images/service-bathroom.jpg',
    summary: 'Non-destructive stain-free epoxy tile grouting for existing bathrooms, plus full cementitious membrane systems during renovations.',
    materials: ['SikaTop Seal-107', '2-Part Epoxy Tile Grout', 'Hydro-Swelling Trap Sealant'],
    steps: [
      'Inspect Nahani traps, concealed plumbing collars, and grout voids.',
      'Mechanically rake out perished cement grout lines.',
      'Seal drain collars and mixer sleeves with waterproof polymer sealant.',
      'Apply two-part epoxy grout or dual-coat cementitious slurry.',
      '24-hour water-hold check before normal usage.',
    ],
  },
  {
    id: 'basement',
    title: 'Basement & Retaining Wall',
    rateRange: '₹78 – ₹135 / sq.ft.',
    duration: '4 – 8 Days',
    warranty: '10 Yrs Warranty',
    image: '/images/service-basement.jpg',
    summary: 'Negative-side crystalline slurry and high-pressure PU curtain injection engineered to resist active hydrostatic groundwater pressure.',
    materials: ['Penetron / Xypex Crystalline', 'Fosroc Renderoc Plug', 'PU Hydro-Active Resin'],
    steps: [
      'Map active water ingress points, tie-rod holes, and honeycombing.',
      'Plug running water jets instantly using hydraulic rapid-set mortar.',
      'Drill staggered packer ports and inject PU curtain grout.',
      'Apply two coats of penetrating crystalline waterproofing slurry.',
      'Cure and finish ready for epoxy floor or breathable wall paint.',
    ],
  },
  {
    id: 'exterior',
    title: 'Exterior Wall & Crack Sealing',
    rateRange: '₹38 – ₹62 / sq.ft.',
    duration: '3 – 7 Days',
    warranty: '7 Yrs Warranty',
    image: '/images/service-exterior.jpg',
    summary: 'UV-stable elastomeric crack-bridging facade coatings that block wind-driven monsoon rain across residential towers and bungalows.',
    materials: ['Asian Paints SmartCare Damp Proof', 'SikaColor Elastomeric', 'PU Perimeter Mastic'],
    steps: [
      'High-pressure jet washing to remove algae, chalking, and dirt.',
      'Repair hollow plaster patches and open vertical cracks.',
      'Seal aluminium window frames and drip moulds with PU mastic.',
      'Apply alkali-resistant primer and two heavy elastomeric coats.',
      'Elevation dry-film thickness & adhesion check.',
    ],
  },
  {
    id: 'tank',
    title: 'Water Tank Waterproofing',
    rateRange: '₹55 – ₹92 / sq.ft.',
    duration: '2 – 3 Days',
    warranty: '7 Yrs Warranty',
    image: '/images/service-tank.jpg',
    summary: 'Potable-water safe, non-toxic food-grade epoxy and polymer coatings for overhead RCC drinking water tanks and underground sumps.',
    materials: ['Fosroc Nitocote EP405', 'Dr. Fixit Pidifin 2K', 'Non-Shrink Polymer Mortar'],
    steps: [
      'Drain, scrub, and sanitize interior concrete tank surfaces.',
      'Repair spalled concrete, exposed rebar, and corner coves.',
      'Seal inlet/outlet pipe sleeves with non-shrink grout.',
      'Apply two food-grade epoxy or polymer waterproofing coats.',
      'Cure, flush clean, and complete 24-hour leak-hold test.',
    ],
  },
  {
    id: 'injection',
    title: 'Expansion Joint & PU Injection',
    rateRange: '₹85 – ₹160 / sq.ft.',
    duration: '1 – 4 Days',
    warranty: '10 Yrs Warranty',
    image: '/images/service-injection.jpg',
    summary: 'High-pressure polyurethane and structural epoxy injection grouting that arrests active slab cracks, lift pits, and podium joints.',
    materials: ['Hydro-Reactive PU Grout', 'Low-Viscosity Structural Epoxy', 'Hypalon Joint Bandage'],
    steps: [
      'Trace structural crack geometry and seepage paths.',
      'Drill angled ports at 150–200 mm intervals along joints.',
      'Install stainless steel mechanical packers with check valves.',
      'Inject PU or epoxy resin at calibrated pressure until refusal.',
      'Remove packers, patch holes flush, and validate dryness.',
    ],
  },
];

const PROJECTS_DATA = [
  {
    id: 'p1',
    title: 'Sahyadri Heights CHS — Terrace',
    category: 'society',
    categoryLabel: 'Housing Society',
    location: 'Baner, Pune',
    area: '14,500 sq.ft.',
    year: '2026',
    warranty: '10-yr warranty',
    image: '/images/after-terrace.jpg',
    system: 'PU Cool-Roof Elastomeric Membrane',
    problem: 'Monsoon dripping in 12 top-floor apartments and peeling headroom paint despite earlier patchwork coats.',
    solution: 'Grinding old layers, slope correction around 18 rainwater outlets, fibreglass mesh, and 3-coat reflective white PU membrane.',
    outcome: 'Passed 48-hour ponding test with zero seepage through June–September rains and ~4.2°C cooler slab temperatures.',
  },
  {
    id: 'p2',
    title: 'Meridian Business Park — Facade',
    category: 'commercial',
    categoryLabel: 'Commercial',
    location: 'Hinjewadi, Pune',
    area: '32,000 sq.ft.',
    year: '2026',
    warranty: '10-yr warranty',
    image: '/images/service-exterior.jpg',
    system: 'Elastomeric Facade + Perimeter Seal',
    problem: 'Wind-driven rain penetrating south-west window-concrete junctions and soaking corridor false ceilings.',
    solution: 'Rope-access PU perimeter sealing across 140 window bays and dual-coat elastomeric facade shield.',
    outcome: 'Zero ingress reports across three consecutive monsoon cycles.',
  },
  {
    id: 'p3',
    title: 'Orbit Tech Hub — B2 Basement',
    category: 'commercial',
    categoryLabel: 'Commercial',
    location: 'Vashi, Navi Mumbai',
    area: '18,200 sq.ft.',
    year: '2025',
    warranty: '10-yr warranty',
    image: '/images/service-basement.jpg',
    system: 'Crystalline Slurry + PU Curtain Grout',
    problem: 'High groundwater pressure pushing active seepage through retaining wall tie-rods in B2 parking.',
    solution: '420+ mechanical packer PU injections paired with negative-side crystalline slurry coating.',
    outcome: 'Dry underground parking bays returned to full service in 7 working days.',
  },
  {
    id: 'p4',
    title: 'Palm Courtyard Villa — Bath & Deck',
    category: 'villa',
    categoryLabel: 'Villa',
    location: 'Koregaon Park, Pune',
    area: '3,800 sq.ft.',
    year: '2026',
    warranty: '7-yr warranty',
    image: '/images/service-bathroom.jpg',
    system: 'Cementitious Membrane + Epoxy Grout',
    problem: 'Water migrating from master shower sunken slab into the ground-floor wooden ceiling.',
    solution: 'Complete sunken slab membrane rehab, trap collar pressure seal, and two-part epoxy grouting.',
    outcome: 'Zero damp stains and spotless tile-ready substrate handover.',
  },
  {
    id: 'p5',
    title: 'Sea Breeze Residency — Overhead Tank',
    category: 'society',
    categoryLabel: 'Housing Society',
    location: 'Bandra West, Mumbai',
    area: '2,400 sq.ft.',
    year: '2026',
    warranty: '7-yr warranty',
    image: '/images/service-tank.jpg',
    system: 'Food-Grade 2K Epoxy Tank Lining',
    problem: 'Wall hairline leaks and algae buildup inside 2,00,000-litre society drinking water tank.',
    solution: 'Surface sanitization, non-shrink cove repair, and dual-coat potable-water certified epoxy lining.',
    outcome: 'Passed 24-hour fill verification and approved at society AGM.',
  },
  {
    id: 'p6',
    title: 'Crest Towers — Structural Joint Grout',
    category: 'commercial',
    categoryLabel: 'Commercial',
    location: 'Kothrud, Pune',
    area: '1,650 sq.ft.',
    year: '2025',
    warranty: '10-yr warranty',
    image: '/images/service-injection.jpg',
    system: 'High-Pressure Hydro-Active PU Grout',
    problem: 'Active water dripping through podium slab expansion joint above electrical transformer room.',
    solution: 'Staggered steel packer drilling, calibrated PU resin injection, and flexible Hypalon joint bandage.',
    outcome: 'Active leak completely halted within 6 hours without power shutdown.',
  },
];

const DIAGNOSIS_MAP = {
  terrace: {
    service: 'Terrace & Roof Waterproofing',
    cause: 'Hairline thermal cracks, failed brickbat coba joints, or water ponding around parapet corners.',
    system: 'PU-Reinforced Elastomeric Cool-Roof + 110 GSM Mesh',
    warranty: '7–10 Years Written',
    rate: [48, 76],
  },
  bathroom: {
    service: 'Bathroom & Sunken Slab Waterproofing',
    cause: 'Perished cement tile grout, loose Nahani trap collars, or concealed mixer seepage.',
    system: '2-Part Epoxy Tile Grouting + Trap Collar Seal',
    warranty: '7 Years Written',
    rate: [65, 105],
  },
  exterior: {
    service: 'Exterior Wall & Crack Sealing',
    cause: 'Wind-driven rain entering facade micro-cracks, hollow plaster, or unsealed window sills.',
    system: 'Elastomeric Crack-Bridging Coat + PU Window Mastic',
    warranty: '7 Years Written',
    rate: [38, 62],
  },
  basement: {
    service: 'Basement & Retaining Wall',
    cause: 'Hydrostatic groundwater pressure pushing through tie-rod holes and retaining cold joints.',
    system: 'Negative-Side Crystalline Slurry + PU Curtain Injection',
    warranty: '10 Years Written',
    rate: [78, 130],
  },
  tank: {
    service: 'Water Tank Waterproofing',
    cause: 'Cold-joint seepage, inlet pipe sleeve gaps, or micro-spalling inside RCC tank walls.',
    system: 'Food-Grade Potable-Water Certified 2K Epoxy Coating',
    warranty: '7 Years Written',
    rate: [55, 92],
  },
  injection: {
    service: 'Expansion Joint & PU Injection',
    cause: 'Structural slab movement cracking or failed bitumen filler inside expansion joints.',
    system: 'High-Pressure Hydro-Active PU Grout + Joint Bandage',
    warranty: '10 Years Written',
    rate: [85, 155],
  },
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toast(msg, type = 'info') {
  const wrap = document.getElementById('toastContainer');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// Detailed Services List (/services.html)
function initDetailedServices() {
  const host = document.getElementById('detailedServicesList');
  if (!host) return;
  host.innerHTML = SERVICES_DATA.map(
    (s, i) => `
    <article class="service-detail-block ${i % 2 === 1 ? 'reverse' : ''}" id="${s.id}">
      <div class="sdb-img"><img src="${s.image}" alt="${esc(s.title)}" loading="lazy" /></div>
      <div class="sdb-body">
        <div class="sdb-pills">
          <span class="sdb-pill">0${i + 1} · ${esc(s.duration)}</span>
          <span class="sdb-pill orange">${esc(s.warranty)}</span>
          <span class="sdb-pill">${esc(s.rateRange)}</span>
        </div>
        <h2 style="font-size:1.7rem;">${esc(s.title)}</h2>
        <p style="color:var(--ink-600);">${esc(s.summary)}</p>
        <div style="font-size:0.84rem;color:var(--ink-700);"><strong>Specified Brands:</strong> ${s.materials.map(esc).join(' · ')}</div>
        <ol class="sdb-list">${s.steps.map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
        <div style="margin-top:auto;padding-top:10px;display:flex;gap:10px;flex-wrap:wrap;">
          <a href="/contact.html?service=${encodeURIComponent(s.title)}" class="btn btn-primary btn-sm">Book This Service</a>
          <a href="/projects.html" class="btn btn-outline btn-sm">See Case Studies</a>
        </div>
      </div>
    </article>`
  ).join('');
}

// Smart Leak Diagnosis Wizard (works on any page with #leakWizard)
function initLeakWizard() {
  const host = document.getElementById('leakWizard');
  if (!host) return;
  const state = { areaKey: 'terrace', severity: 'seasonal', size: 1200 };

  const render = () => {
    const info = DIAGNOSIS_MAP[state.areaKey];
    const sevMult = state.severity === 'active' ? 1.18 : state.severity === 'preventive' ? 0.9 : 1.0;
    const minTotal = Math.round(info.rate[0] * sevMult * state.size);
    const maxTotal = Math.round(info.rate[1] * sevMult * state.size);
    const estText = `₹${minTotal.toLocaleString('en-IN')} – ₹${maxTotal.toLocaleString('en-IN')}`;
    const bookingUrl = `/contact.html?service=${encodeURIComponent(info.service)}&area=${state.size}&est=${encodeURIComponent(estText)}`;

    host.innerHTML = `
      <div class="wizard-left">
        <div>
          <span class="wizard-step-label">Step 1 — Where is the seepage?</span>
          <div class="wizard-grid">
            ${Object.entries({
              terrace: 'Terrace / Ceiling',
              bathroom: 'Bathroom / Slab',
              exterior: 'Exterior Wall',
              basement: 'Basement / Parking',
              tank: 'Water Tank',
              injection: 'Slab Crack / Joint',
            })
              .map(([k, lbl]) => `<button type="button" class="wizard-btn ${state.areaKey === k ? 'active' : ''}" data-wiz-area="${k}">${lbl}</button>`)
              .join('')}
          </div>
        </div>
        <div>
          <span class="wizard-step-label">Step 2 — How severe is it?</span>
          <div class="wizard-grid">
            <button type="button" class="wizard-btn ${state.severity === 'preventive' ? 'active' : ''}" data-wiz-sev="preventive">Dampness / Preventive</button>
            <button type="button" class="wizard-btn ${state.severity === 'seasonal' ? 'active' : ''}" data-wiz-sev="seasonal">Rain / Seasonal Leak</button>
            <button type="button" class="wizard-btn ${state.severity === 'active' ? 'active' : ''}" data-wiz-sev="active">Active Dripping</button>
          </div>
        </div>
        <div>
          <span class="wizard-step-label">Step 3 — Approximate size</span>
          <div class="wizard-grid" style="grid-template-columns:repeat(4,1fr);">
            ${[
              [250, 'Up to 300 sq.ft.'],
              [1200, '300 – 1,500'],
              [3000, '1,500 – 5,000'],
              [6000, '5,000+ sq.ft.'],
            ]
              .map(([sz, lbl]) => `<button type="button" class="wizard-btn ${state.size === sz ? 'active' : ''}" data-wiz-size="${sz}">${lbl}</button>`)
              .join('')}
          </div>
        </div>
      </div>
      <div class="wizard-result">
        <div>
          <div class="calc-output-eyebrow">Recommended Solution</div>
          <h3>${esc(info.service)}</h3>
          <p><strong>Likely Cause:</strong> ${esc(info.cause)}</p>
        </div>
        <div class="wizard-spec-box">
          <div class="wizard-spec-row"><span>System</span><strong>${esc(info.system)}</strong></div>
          <div class="wizard-spec-row"><span>Warranty</span><strong>${esc(info.warranty)}</strong></div>
          <div class="wizard-spec-row"><span>Indicative Budget</span><strong style="color:#fdba74;">${estText}</strong></div>
        </div>
        <a href="${bookingUrl}" class="btn btn-white btn-block">Book This Exact Inspection →</a>
      </div>
    `;

    host.querySelectorAll('[data-wiz-area]').forEach((b) =>
      b.addEventListener('click', () => { state.areaKey = b.dataset.wizArea; render(); })
    );
    host.querySelectorAll('[data-wiz-sev]').forEach((b) =>
      b.addEventListener('click', () => { state.severity = b.dataset.wizSev; render(); })
    );
    host.querySelectorAll('[data-wiz-size]').forEach((b) =>
      b.addEventListener('click', () => { state.size = Number(b.dataset.wizSize); render(); })
    );
  };
  render();
}

// Projects Page (/projects.html)
function initProjectsPage() {
  const grid = document.getElementById('projectsPageGrid');
  if (!grid) return;

  const render = (filter = 'all') => {
    const list = filter === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter);
    grid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="${p.image}" alt="${esc(p.title)}" loading="lazy" />
        </div>
        <div class="project-meta-line">
          <span>${esc(p.categoryLabel)}</span>
          <span>·</span>
          <span>${esc(p.location)}</span>
          <span>·</span>
          <span>${esc(p.year)}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <div class="project-sub">${esc(p.area)} · ${esc(p.warranty)} · ${esc(p.system)}</div>
        <button type="button" class="btn-link" data-open-proj="${p.id}">Read case study →</button>
      </article>`
      )
      .join('');
  };
  render();

  document.querySelectorAll('[data-project-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-project-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.projectFilter);
    })
  );

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-proj]');
    if (btn) {
      const p = PROJECTS_DATA.find((x) => x.id === btn.dataset.openProj);
      if (!p) return;
      document.getElementById('projectModalTitle').textContent = p.title;
      document.getElementById('projectModalBody').innerHTML = `
        <img src="${p.image}" alt="${esc(p.title)}" class="modal-hero-img" />
        <div class="project-meta" style="margin-bottom:14px;">
          <span class="project-pill">${esc(p.location)}</span>
          <span class="project-pill">${esc(p.area)}</span>
          <span class="project-pill">${esc(p.warranty)}</span>
        </div>
        <div class="ba-detail-row"><strong>System Installed</strong><p>${esc(p.system)}</p></div>
        <div class="ba-detail-row"><strong>Problem</strong><p>${esc(p.problem)}</p></div>
        <div class="ba-detail-row"><strong>Solution</strong><p>${esc(p.solution)}</p></div>
        <div class="ba-detail-row" style="border:none;margin-bottom:14px;"><strong>Outcome</strong><p>${esc(p.outcome)}</p></div>
        <a href="/contact.html?service=${encodeURIComponent(p.title)}" class="btn btn-primary btn-block">Request Similar Proposal</a>
      `;
      document.getElementById('projectModal').classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    const cls = e.target.closest('[data-close-modal]');
    if (cls) {
      document.getElementById(cls.dataset.closeModal).classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// Contact Page (/contact.html)
function initContactPage() {
  const form = document.getElementById('inspectionForm');
  if (!form) return;

  const dateInput = document.getElementById('fDate');
  if (dateInput) {
    dateInput.min = new Date().toISOString().slice(0, 10);
    dateInput.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  }

  let attachedEst = '';
  let lastBooking = null;

  const params = new URLSearchParams(window.location.search);
  const qSvc = params.get('service');
  const qArea = params.get('area');
  const qEst = params.get('est');
  if (qSvc) {
    const sel = document.getElementById('fService');
    const norm = qSvc.trim().toLowerCase();
    const match =
      Array.from(sel.options).find((o) => o.textContent.trim().toLowerCase() === norm) ||
      Array.from(sel.options).find((o) => o.textContent.toLowerCase().includes(norm) || norm.includes(o.textContent.toLowerCase()));
    if (match) sel.value = match.value;
  }
  if (qArea) document.getElementById('fArea').value = String(Number(qArea) || 1200);
  if (qEst) {
    attachedEst = qEst;
    const banner = document.getElementById('estimateBanner');
    if (banner) {
      banner.hidden = false;
      banner.style.display = 'flex';
    }
    document.getElementById('estimateBannerText').textContent = `${qSvc || 'Waterproofing'} · ${qArea || 1200} sq.ft. · ${qEst}`;
  }

  document.getElementById('clearEstimateBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    attachedEst = '';
    const banner = document.getElementById('estimateBanner');
    if (banner) {
      banner.hidden = true;
      banner.style.display = 'none';
    }
    document.getElementById('estimateBannerText').textContent = '';
    toast('Attached recommendation removed.', 'info');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      phone: String(fd.get('phone') || '').replace(/\D/g, ''),
      addressLine1: String(fd.get('addressLine1') || '').trim(),
      addressLine2: String(fd.get('addressLine2') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      pincode: String(fd.get('pincode') || '').replace(/\D/g, ''),
      propertyType: String(fd.get('propertyType') || ''),
      service: String(fd.get('service') || ''),
      area: Number(fd.get('area') || 1000),
      estimateRange: attachedEst || 'Pending site visit',
      preferredDate: String(fd.get('preferredDate') || ''),
      timeSlot: String(fd.get('timeSlot') || ''),
      message: String(fd.get('message') || '').trim(),
    };
    if (payload.name.length < 2) return toast('Please enter your full name.', 'error');
    if (!/^[6-9]\d{9}$/.test(payload.phone)) return toast('Enter a valid 10-digit Indian mobile number.', 'error');
    if (payload.addressLine1.length < 4) return toast('Please enter your Address Line 1.', 'error');

    const btn = document.getElementById('bookingSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Recording Booking...';
    try {
      const res = await fetch('/api/inspections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed');
      lastBooking = data.item;
      document.getElementById('bookingRefId').textContent = data.item.id;
      document.getElementById('bookingSummaryText').textContent =
        `${data.item.service} (${data.item.area.toLocaleString('en-IN')} sq.ft.) — ${data.item.preferredDate}, ${data.item.timeSlot}.`;
      document.getElementById('whatsappShareBtn').href =
        `https://wa.me/919000000000?text=${encodeURIComponent(`Hello! Inspection Ref: ${data.item.id} | ${data.item.service} (${data.item.area} sq.ft.)`)}`;
      document.getElementById('bookingFormWrapper').hidden = true;
      document.getElementById('bookingSuccess').hidden = false;
      toast(`Booking confirmed: ${data.item.id}`, 'success');
    } catch (err) {
      toast(err.message || 'Unable to submit your request right now. Please try again.', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Confirm Free Site Inspection';
    }
  });

  document.getElementById('bookAnotherBtn')?.addEventListener('click', () => {
    form.reset();
    document.getElementById('bookingSuccess').hidden = true;
    document.getElementById('bookingFormWrapper').hidden = false;
  });

  document.getElementById('downloadReceiptBtn')?.addEventListener('click', () => {
    if (!lastBooking) return;
    const text = `WATERPROOFING CARE\nRef: ${lastBooking.id}\nClient: ${lastBooking.name}\nPhone: +91 ${lastBooking.phone}\nAddress Line 1: ${lastBooking.addressLine1 || 'N/A'}\nAddress Line 2: ${lastBooking.addressLine2 || 'N/A'}\nScope: ${lastBooking.service} (${lastBooking.area} sq.ft.)\nEstimate: ${lastBooking.estimateRange}\nSlot: ${lastBooking.preferredDate} | ${lastBooking.timeSlot}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${lastBooking.id}-summary.txt`;
    a.click();
  });

  const pinCheck = async (raw) => {
    const out = document.getElementById('pincodeResult');
    const pin = String(raw || '').replace(/\D/g, '');
    if (pin.length !== 6) {
      out.hidden = false;
      out.className = 'pincode-result warn';
      out.textContent = 'Please enter a valid 6-digit PIN code.';
      return;
    }
    const res = await fetch(`/api/check-pincode?pin=${encodeURIComponent(pin)}`);
    const data = await res.json();
    out.hidden = false;
    out.className = `pincode-result ${data.serviceable ? 'ok' : 'warn'}`;
    out.innerHTML = data.serviceable
      ? `<strong>Serviceable — ${esc(data.eta)}</strong><br/>${esc(data.branch)} · ${esc(data.engineer)} · ${esc(data.fee)}`
      : `<strong>Special Assessment — ${esc(data.city)}</strong><br/>${esc(data.eta)}`;
    if (data.serviceable) document.getElementById('fPin').value = pin;
  };
  document.getElementById('pincodeForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    pinCheck(document.getElementById('pincodeInput').value);
  });
  document.querySelectorAll('.pin-quick').forEach((b) =>
    b.addEventListener('click', () => {
      document.getElementById('pincodeInput').value = b.dataset.pin;
      pinCheck(b.dataset.pin);
    })
  );
}

document.addEventListener('DOMContentLoaded', () => {
  initDetailedServices();
  initLeakWizard();
  initProjectsPage();
  initContactPage();

  const drawer = document.getElementById('mobileDrawer');
  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  };
  document.getElementById('navToggle')?.addEventListener('click', () => setDrawer(true));
  document.querySelectorAll('[data-close-drawer]').forEach((el) =>
    el.addEventListener('click', () => setDrawer(false))
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawer(false);
  });
});
