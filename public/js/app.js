'use strict';

/* ============================================================
   Waterproofing Care — Interactive Logic & REST Integration
   ============================================================ */

const SERVICES = [
  {
    id: 'terrace',
    title: 'Terrace & Roof Waterproofing',
    category: ['residential', 'commercial'],
    warranty: 'Up to 10 yrs',
    image: '/images/service-terrace.jpg',
    rateRange: '₹48 – ₹78 / sq.ft.',
    duration: '3 – 6 Days',
    summary: 'PU and elastomeric cool-roof membranes with fibreglass mesh reinforcement for flat RCC terraces and aging brickbat coba slabs.',
    bullets: [
      'Digital moisture scan and slope audit',
      'V-groove crack sealing with angle fillet coving',
      '48-hour standing water ponding test',
    ],
    materials: ['Dr. Fixit Roofseal / Raincoat Neo', 'Fosroc Nitoproof PU', '110 GSM Fibreglass Mesh'],
    steps: [
      'Pressure wash slab to remove loose laitance, dust, and moss.',
      'Open hairline and structural cracks in V-shape; fill with polymer mortar.',
      'Apply penetrating primer and form parapet-slab coving fillets.',
      'Install reinforcement mesh and apply 2–3 cross-coats of elastomeric or PU membrane.',
      'Run 48-hour ponding test and issue written warranty certificate.',
    ],
  },
  {
    id: 'bathroom',
    title: 'Bathroom & Sunken Slab',
    category: ['residential', 'injection'],
    warranty: '7 yrs warranty',
    image: '/images/service-bathroom.jpg',
    rateRange: '₹65 – ₹110 / sq.ft.',
    duration: '1 – 2 Days',
    summary: 'Non-destructive epoxy tile grouting and drain-collar sealing that stops lower-floor ceiling dampness without breaking existing tiles.',
    bullets: [
      'Zero tile-breaking grout rehabilitation',
      'Nahani trap and concealed pipe collar sealing',
      'Ready for regular use within 24 hours',
    ],
    materials: ['SikaTop Seal-107', 'Stain-Free 2-Part Epoxy Grout', 'Hydro-Swelling Pipe Sealant'],
    steps: [
      'Inspect drain traps, plumbing collars, and perished tile grout joints.',
      'Mechanically rake loose cement grout across floor and lower dado tiles.',
      'Seal Nahani trap collars and mixer sleeves with waterproof sealant.',
      'Apply two-part waterproof epoxy grout with flush joint finishing.',
      'Conduct water-hold verification before handover.',
    ],
  },
  {
    id: 'basement',
    title: 'Basement & Retaining Wall',
    category: ['commercial', 'injection'],
    warranty: '10 yrs warranty',
    image: '/images/service-basement.jpg',
    rateRange: '₹78 – ₹135 / sq.ft.',
    duration: '4 – 8 Days',
    summary: 'Negative-side crystalline slurry and PU injection treatments designed to resist active hydrostatic groundwater pressure.',
    bullets: [
      'Deep-penetrating crystalline capillary sealing',
      'Hydraulic plug arrest for active water jets',
      'Reduces salt efflorescence and dampness',
    ],
    materials: ['Penetron / Xypex Crystalline', 'Fosroc Renderoc Plug', 'PU Hydro-Active Resin'],
    steps: [
      'Map active ingress points, tie-rod holes, and concrete honeycombing.',
      'Stop running water jets immediately with rapid-set hydraulic mortar.',
      'Drill staggered ports for high-pressure PU curtain injection.',
      'Apply two coats of crystalline waterproofing slurry across affected walls.',
      'Cure and prepare surface for breathable paint or epoxy finish.',
    ],
  },
  {
    id: 'exterior',
    title: 'Exterior Wall & Crack Sealing',
    category: ['residential', 'commercial'],
    warranty: '7 yrs warranty',
    image: '/images/service-exterior.jpg',
    rateRange: '₹38 – ₹62 / sq.ft.',
    duration: '3 – 7 Days',
    summary: 'UV-stable, crack-bridging elastomeric facade coatings that block wind-driven monsoon rain on multi-storey residential and office blocks.',
    bullets: [
      'Up to 350% dynamic crack-bridging elasticity',
      'Window sill and AC sleeve perimeter mastic',
      'Anti-algal and dust-resistant topcoat',
    ],
    materials: ['Asian Paints SmartCare Damp Proof', 'SikaColor Elastomeric', 'PU Perimeter Sealant'],
    steps: [
      'High-pressure jet cleaning to remove chalking, dust, and algae.',
      'Re-plaster hollow patches and open vertical facade cracks.',
      'Seal window frames and ledge drip moulds with flexible PU sealant.',
      'Apply alkali-resistant primer followed by two heavy elastomeric coats.',
      'Final visual elevation and dry-film thickness inspection.',
    ],
  },
  {
    id: 'tank',
    title: 'Water Tank Waterproofing',
    category: ['residential', 'commercial'],
    warranty: '7 yrs warranty',
    image: '/images/service-tank.jpg',
    rateRange: '₹55 – ₹92 / sq.ft.',
    duration: '2 – 3 Days',
    summary: 'Non-toxic, potable-water certified epoxy and polymer coatings for overhead RCC drinking water tanks and underground sumps.',
    bullets: [
      'Potable-water safe certified epoxy resins',
      'Seals internal cold joints and pipe sleeves',
      '24-hour leak-hold verification post curing',
    ],
    materials: ['Fosroc Nitocote EP405', 'Dr. Fixit Pidifin 2K', 'Non-Shrink Polymer Mortar'],
    steps: [
      'Drain, scrub, and clean interior concrete walls and base slab.',
      'Repair spalled concrete, exposed reinforcement, and corner coves.',
      'Grout inlet and outlet pipe sleeves with non-shrink mortar.',
      'Apply two coats of food-grade epoxy or polymer-modified slurry.',
      'Cure, flush tank clean, and complete 24-hour fill test.',
    ],
  },
  {
    id: 'injection',
    title: 'Expansion Joint & PU Injection',
    category: ['commercial', 'injection'],
    warranty: '10 yrs warranty',
    image: '/images/service-injection.jpg',
    rateRange: '₹85 – ₹160 / sq.ft.',
    duration: '1 – 4 Days',
    summary: 'High-pressure polyurethane and epoxy injection grouting for active slab cracks, lift pits, podium slabs, and movement joints.',
    bullets: [
      'Halts active gushing leaks in hours',
      'Minimal structural downtime or demolition',
      'Movement-tolerant Hypalon joint tape',
    ],
    materials: ['Hydro-Reactive PU Grout', 'Low-Viscosity Structural Epoxy', 'Hypalon Joint Bandage'],
    steps: [
      'Trace structural crack geometry and water travel paths.',
      'Drill angled ports at 150–200 mm intervals along joints.',
      'Fix stainless mechanical packers equipped with check valves.',
      'Inject PU or epoxy grout under calibrated pressure until refusal.',
      'Remove packers, patch flush, and check dryness under load.',
    ],
  },
];

const PROJECTS = [
  {
    id: 'p1',
    title: 'Sahyadri Heights CHS',
    category: 'society',
    categoryLabel: 'Housing Society',
    location: 'Baner, Pune',
    area: '14,500 sq.ft.',
    year: '2026',
    warranty: '10-yr warranty',
    image: '/images/after-terrace.jpg',
    system: 'PU Cool-Roof Elastomeric Membrane',
    problem: 'Monsoon dripping in 12 top-floor apartments and peeling paint on headroom walls despite two previous patchwork coats.',
    solution: 'Grinding of blistered layers, slope correction around 18 rainwater outlets, fibreglass mesh reinforcement, and 3-coat reflective white PU membrane.',
    outcome: 'Passed 48-hour ponding verification with zero seepage through June–September rains and ~4.2°C cooler afternoon slab temperatures.',
  },
  {
    id: 'p2',
    title: 'Meridian Business Park',
    category: 'commercial',
    categoryLabel: 'Commercial',
    location: 'Hinjewadi, Pune',
    area: '32,000 sq.ft.',
    year: '2026',
    warranty: '10-yr warranty',
    image: '/images/project-commercial.jpg',
    system: 'Elastomeric Facade + Expansion Joints',
    problem: 'Wind-driven rain entering south-west glass-concrete junctions and flooding corridor false ceilings during heavy squalls.',
    solution: 'Rope-access PU perimeter sealing around 140 window bays, elastomeric facade coating, and Hypalon expansion joint bandage.',
    outcome: 'Zero ingress reports across three consecutive monsoon cycles.',
  },
  {
    id: 'p3',
    title: 'Orbit Tech Hub — B2 Parking',
    category: 'commercial',
    categoryLabel: 'Commercial',
    location: 'Vashi, Navi Mumbai',
    area: '18,200 sq.ft.',
    year: '2025',
    warranty: '10-yr warranty',
    image: '/images/service-basement.jpg',
    system: 'Crystalline Slurry + PU Curtain Grout',
    problem: 'High groundwater pressure pushing continuous seepage through retaining wall tie-rods and ramp joints in B2 parking.',
    solution: 'Over 420 mechanical packer PU injections paired with negative-side crystalline slurry coating and sump sealing.',
    outcome: 'Dry basement bays returned to full operation in seven working days.',
  },
  {
    id: 'p4',
    title: 'Palm Courtyard Residence',
    category: 'villa',
    categoryLabel: 'Villa',
    location: 'Koregaon Park, Pune',
    area: '3,800 sq.ft.',
    year: '2026',
    warranty: '7-yr warranty',
    image: '/images/service-bathroom.jpg',
    system: 'Cementitious Membrane + Epoxy Grout',
    problem: 'Micro-cracks beneath parapet planter beds caused staining inside the living-room timber ceiling below.',
    solution: 'Moisture scan located planter seepage; lined planters with root-barrier membrane and coated main deck in satin grey elastomeric system.',
    outcome: 'Clean architectural finish matching client palette with zero dampness.',
  },
  {
    id: 'p5',
    title: 'Emerald Park Residency',
    category: 'society',
    categoryLabel: 'Housing Society',
    location: 'Kothrud, Pune',
    area: '22,000 sq.ft.',
    year: '2025',
    warranty: '10-yr warranty',
    image: '/images/service-tank.jpg',
    system: 'Food-Grade 2K Epoxy Tank Lining',
    problem: 'Aging brickbat coba trapped rainwater in hollow pockets beneath the screed across Wings A, B, and C.',
    solution: 'Localized hollow concrete repair, moisture venting, corner coving fillets, and dual-reinforced waterproof membrane.',
    outcome: 'Saved society approximately 38% compared to full brickbat demolition.',
  },
  {
    id: 'p6',
    title: 'Sea Breeze Bungalow',
    category: 'villa',
    categoryLabel: 'Villa',
    location: 'Bandra West, Mumbai',
    area: '2,400 sq.ft.',
    year: '2026',
    warranty: '7-yr warranty',
    image: '/images/service-injection.jpg',
    system: 'High-Pressure Hydro-Active PU Grout',
    problem: 'Coastal humidity and saline rain accelerated hairline slab cracking and blistered interior plaster.',
    solution: 'Anti-corrosive rebar passivation, structural epoxy crack filling, and salt-resistant elastomeric membrane.',
    outcome: 'Restored balcony and terrace integrity before peak monsoon onset.',
  },
];

const BA_SCENARIOS = {
  terrace: {
    beforeImg: '/images/before-terrace.jpg',
    afterImg: '/images/after-terrace.jpg',
    title: 'Baner Housing Society — Rooftop Terrace',
    problem: 'Severe hairline cracking, efflorescence, and standing rainwater patches causing ceiling dripping in 4 top-floor apartments.',
    solution: 'Mechanical wire grinding, V-groove crack filling with polymer mortar, fibre mesh reinforcement, and 3-coat bright white PU cool-roof membrane.',
    metric1: '4.5°C',
    metric1Label: 'Heat Reduction',
    metric2: '10 Yrs',
    metric2Label: 'Warranty Issued',
  },
  basement: {
    beforeImg: '/images/before-terrace.jpg',
    afterImg: '/images/service-basement.jpg',
    title: 'Vashi Commercial Plaza — B2 Retaining Wall',
    problem: 'Persistent groundwater seepage through concrete cold joints creating damp walls, salt deposits, and wet parking lanes.',
    solution: 'High-pressure PU hydro-active resin injection along structural cracks followed by dual-layer crystalline negative-side waterproofing.',
    metric1: '100%',
    metric1Label: 'Leaks Arrested',
    metric2: '7 Days',
    metric2Label: 'Site Duration',
  },
  bathroom: {
    beforeImg: '/images/service-bathroom.jpg',
    afterImg: '/images/after-terrace.jpg',
    title: 'Kothrud Residence — Sunken Slab Rehab',
    problem: 'Water migrating through cracked joints and unsealed trap collars causing ceiling stains in the apartment below.',
    solution: 'Dual-coat cementitious waterproof membrane across floor and lower walls followed by non-shrink pipe collar sealing.',
    metric1: 'Zero',
    metric1Label: 'Future Seepage',
    metric2: '7 Yrs',
    metric2Label: 'Written Guarantee',
  },
};

const FAQS = [
  {
    q: 'Do you provide a written warranty after completion?',
    a: 'Yes. Every completed job carries a stamped, GST-linked warranty certificate ranging from 5 to 10 years depending on the specified system. Covered seepage reported within the warranty period is inspected and rectified without additional charge.',
  },
  {
    q: 'Can bathroom leakage be fixed without breaking tiles?',
    a: 'In most apartment bathrooms where seepage originates from perished tile grout or loose Nahani trap collars, two-part stain-free epoxy grouting and pressure collar sealing solves the leak within one day with zero demolition.',
  },
  {
    q: 'How do you verify a terrace is leak-proof before handover?',
    a: 'After full curing, rainwater outlets are plugged and the slab is ponded with 2–3 inches of water for 48 hours. Ceilings directly underneath are checked with a digital moisture meter before final sign-off.',
  },
  {
    q: 'Is the site inspection and quotation free?',
    a: 'Yes. Site visits with moisture readings and written BOQ quotations are free across Pune, PCMC, Mumbai, Navi Mumbai, and Thane.',
  },
  {
    q: 'Can waterproofing be carried out during the monsoon?',
    a: 'Active leak arrest such as PU injection grouting, hydro-plugging, and emergency sealing can be executed during rain. Full exterior facade or cool-roof membrane coats are scheduled during dry weather windows for reliable adhesion.',
  },
  {
    q: 'Does white cool-roof coating noticeably lower indoor heat?',
    a: 'Yes. High-SRI solar-reflective elastomeric membranes reduce exposed slab surface temperatures by roughly 4°C to 5.5°C during peak summer afternoons.',
  },
  {
    q: 'Do you handle Cooperative Housing Society (CHS) proposals?',
    a: 'Yes. We provide comparative technical proposals, manufacturer TDS sheets, GST quotations, and milestone-based payment schedules formatted for managing committee and AGM approvals.',
  },
  {
    q: 'Which chemical brands do you apply?',
    a: 'We work with factory-sealed systems from Dr. Fixit, Fosroc, Sika, Penetron, and Asian Paints SmartCare. Original drum seals and batch numbers are verified on site before mixing.',
  },
];

const CALC_RATES = {
  terrace: { label: 'Terrace & Roof Waterproofing', baseMin: 44, baseMax: 56, daysBase: 3, system: 'Elastomeric Cool-Roof Coating' },
  bathroom: { label: 'Bathroom & Sunken Slab Waterproofing', baseMin: 68, baseMax: 86, daysBase: 1, system: 'Epoxy Grout + Polymer Trap Seal' },
  basement: { label: 'Basement & Retaining Wall', baseMin: 74, baseMax: 94, daysBase: 4, system: 'Crystalline Negative-Side System' },
  exterior: { label: 'Exterior Wall & Crack Sealing', baseMin: 36, baseMax: 48, daysBase: 3, system: 'Anti-Algal Elastomeric Facade Shield' },
  tank: { label: 'Water Tank Waterproofing', baseMin: 56, baseMax: 72, daysBase: 2, system: 'Food-Grade 2K Epoxy Coating' },
  injection: { label: 'Expansion Joint & PU Injection', baseMin: 82, baseMax: 108, daysBase: 2, system: 'High-Pressure Hydro-Active PU Grout' },
};

const TIER_MULTIPLIER = {
  standard: { mult: 0.88, warranty: '5 Years Written', prefix: 'Standard ' },
  premium: { mult: 1.0, warranty: '7 Years Written', prefix: 'PU-Reinforced ' },
  pro: { mult: 1.24, warranty: '10 Years Written', prefix: 'Multi-Layer ' },
};

const COND_MULTIPLIER = {
  preventive: 0.92,
  damp: 1.0,
  active: 1.18,
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatINR(num) {
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3800);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  if (!document.querySelector('.modal.open')) {
    document.body.style.overflow = '';
  }
}

let calcState = { surface: 'terrace', tier: 'premium', area: 1200, cond: 'damp' };
let attachedEstimate = '';
let selectedRating = 5;
let lastBooking = null;

function renderServices(filter = 'all') {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  const list = filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category.includes(filter));

  grid.innerHTML = list
    .map(
      (s) => `
      <article class="service-card">
        <div class="service-photo">
          <img src="${s.image}" alt="${escapeHtml(s.title)}" loading="lazy" />
        </div>
        <div class="service-meta-line">
          <span>${escapeHtml(s.warranty)}</span>
          <span class="muted">${escapeHtml(s.duration)}</span>
        </div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.summary)}</p>
        <div class="service-card-foot">
          <span class="service-price">${escapeHtml(s.rateRange)}</span>
          <button type="button" class="btn-link" data-service-detail="${s.id}">
            Explore scope →
          </button>
        </div>
      </article>`
    )
    .join('');
}

function openServiceDetail(serviceId) {
  const s = SERVICES.find((item) => item.id === serviceId);
  if (!s) return;
  document.getElementById('serviceModalTitle').textContent = s.title;
  document.getElementById('serviceModalBody').innerHTML = `
    <img src="${s.image}" alt="${escapeHtml(s.title)}" class="modal-hero-img" />
    <p style="margin-bottom:14px;color:var(--ink-700);">${escapeHtml(s.summary)}</p>
    <div class="ba-metrics" style="margin:12px 0 18px;">
      <div class="ba-metric"><strong>${escapeHtml(s.rateRange)}</strong><span>Indicative rate</span></div>
      <div class="ba-metric"><strong>${escapeHtml(s.duration)}</strong><span>Typical duration</span></div>
    </div>
    <h4 style="margin-bottom:8px;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-500);">Specified Materials</h4>
    <p style="margin-bottom:18px;font-size:0.9rem;color:var(--ink-950);font-weight:500;">${s.materials.map(escapeHtml).join('  ·  ')}</p>
    <h4 style="margin-bottom:8px;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-500);">Application Sequence</h4>
    <ol style="margin:0 0 22px;padding-left:20px;font-size:0.9rem;color:var(--ink-700);display:flex;flex-direction:column;gap:7px;">
      ${s.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
    </ol>
    <button type="button" class="btn btn-primary btn-block" id="modalBookServiceBtn" data-service-name="${escapeHtml(s.title)}">
      Book Inspection for ${escapeHtml(s.title)}
    </button>
  `;
  openModal('serviceModal');
  document.getElementById('modalBookServiceBtn')?.addEventListener('click', (e) => {
    const svc = e.currentTarget.dataset.serviceName;
    closeModal('serviceModal');
    if (typeof window.openBookingModal === 'function') {
      window.openBookingModal({ service: svc });
    } else {
      window.location.href = `/contact.html?service=${encodeURIComponent(svc)}`;
    }
  });
}

function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const list = filter === 'all' ? PROJECTS.slice(0, 4) : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy" />
        </div>
        <div class="project-meta-line">
          <span>${escapeHtml(p.categoryLabel)}</span>
          <span>·</span>
          <span>${escapeHtml(p.location)}</span>
          <span>·</span>
          <span>${escapeHtml(p.year)}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <div class="project-sub">${escapeHtml(p.area)} · ${escapeHtml(p.warranty)} · ${escapeHtml(p.system)}</div>
        <button type="button" class="btn-link" data-project-detail="${p.id}">
          Read case study →
        </button>
      </article>`
    )
    .join('');
}

function openProjectDetail(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  if (!p) return;
  document.getElementById('projectModalTitle').textContent = p.title;
  document.getElementById('projectModalBody').innerHTML = `
    <img src="${p.image}" alt="${escapeHtml(p.title)}" class="modal-hero-img" />
    <p style="font-size:0.78rem;font-weight:600;color:var(--ink-500);margin-bottom:14px;text-transform:uppercase;letter-spacing:0.04em;">
      ${escapeHtml(p.location)}  /  ${escapeHtml(p.area)}  /  ${escapeHtml(p.warranty)}  /  ${escapeHtml(p.year)}
    </p>
    <div class="ba-detail-row">
      <strong>System Specified</strong>
      <p>${escapeHtml(p.system)}</p>
    </div>
    <div class="ba-detail-row">
      <strong>Site Condition</strong>
      <p>${escapeHtml(p.problem)}</p>
    </div>
    <div class="ba-detail-row">
      <strong>Work Executed</strong>
      <p>${escapeHtml(p.solution)}</p>
    </div>
    <div class="ba-detail-row" style="margin-bottom:18px;border-bottom:none;">
      <strong>Outcome</strong>
      <p>${escapeHtml(p.outcome)}</p>
    </div>
    <a href="#booking" class="btn btn-slate btn-block" id="caseStudyBookBtn">Request Similar Proposal</a>
  `;
  openModal('projectModal');
  document.getElementById('caseStudyBookBtn')?.addEventListener('click', () => {
    closeModal('projectModal');
  });
}

function updateCalculator() {
  const cfg = CALC_RATES[calcState.surface];
  const tier = TIER_MULTIPLIER[calcState.tier];
  const condMult = COND_MULTIPLIER[calcState.cond];
  const area = Math.max(50, Math.min(50000, Number(calcState.area) || 1000));

  const rateMin = Math.round(cfg.baseMin * tier.mult * condMult);
  const rateMax = Math.round(cfg.baseMax * tier.mult * condMult);
  const totalMin = rateMin * area;
  const totalMax = rateMax * area;

  const extraDays = Math.floor(area / 2500);
  const durMin = Math.max(1, cfg.daysBase + extraDays);
  const durMax = durMin + (area > 2000 ? 2 : 1);

  document.getElementById('calcAreaLabel').textContent = `${area.toLocaleString('en-IN')} sq.ft.`;
  document.getElementById('calcPriceRange').textContent = `${formatINR(totalMin)} – ${formatINR(totalMax)}`;
  document.getElementById('calcRateNote').textContent = `Approx. ₹${rateMin} – ₹${rateMax} / sq.ft. incl. prep & materials`;
  document.getElementById('calcWarranty').textContent = tier.warranty;
  document.getElementById('calcDuration').textContent = `${durMin} – ${durMax} Days`;
  document.getElementById('calcSystemName').textContent = `${tier.prefix}${cfg.system}`;

  const matW = calcState.cond === 'active' ? 168 : calcState.cond === 'preventive' ? 204 : 184;
  const prepW = calcState.cond === 'active' ? 104 : calcState.cond === 'preventive' ? 68 : 84;
  const laborW = 88;
  const qcW = 400 - matW - prepW - laborW - 12;

  document.getElementById('barMat')?.setAttribute('width', String(matW));
  document.getElementById('barPrep')?.setAttribute('x', String(matW + 4));
  document.getElementById('barPrep')?.setAttribute('width', String(prepW));
  document.getElementById('barLabor')?.setAttribute('x', String(matW + prepW + 8));
  document.getElementById('barLabor')?.setAttribute('width', String(laborW));
  document.getElementById('barQc')?.setAttribute('x', String(matW + prepW + laborW + 12));
  document.getElementById('barQc')?.setAttribute('width', String(Math.max(20, qcW)));

  return {
    serviceLabel: cfg.label,
    estimateRange: `${formatINR(totalMin)} – ${formatINR(totalMax)}`,
    area,
    warranty: tier.warranty,
    system: `${tier.prefix}${cfg.system}`,
  };
}

function initBeforeAfter() {
  const range = document.getElementById('baRange');
  const afterWrap = document.getElementById('baAfterWrap');
  const handle = document.getElementById('baHandle');
  if (!range || !afterWrap || !handle) return;

  const setPos = (val) => {
    const pct = Math.max(5, Math.min(95, Number(val)));
    afterWrap.style.clipPath = `inset(0 0 0 ${pct}%)`;
    handle.style.left = `${pct}%`;
  };
  range.addEventListener('input', (e) => setPos(e.target.value));
  setPos(50);

  document.querySelectorAll('#baTabs .ba-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#baTabs .ba-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const data = BA_SCENARIOS[btn.dataset.ba];
      if (!data) return;
      document.getElementById('baBeforeImg').src = data.beforeImg;
      document.getElementById('baAfterImg').src = data.afterImg;
      document.getElementById('baTitle').textContent = data.title;
      document.getElementById('baProblem').textContent = data.problem;
      document.getElementById('baSolution').textContent = data.solution;
      document.getElementById('baMetric1').textContent = data.metric1;
      document.getElementById('baMetric1Label').textContent = data.metric1Label;
      document.getElementById('baMetric2').textContent = data.metric2;
      document.getElementById('baMetric2Label').textContent = data.metric2Label;
      range.value = '50';
      setPos(50);
    });
  });
}

async function loadReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  try {
    const res = await fetch('/api/reviews');
    const data = await res.json();
    const items = data.items || [];
    const avg = items.length
      ? (items.reduce((sum, r) => sum + Number(r.rating || 5), 0) / items.length).toFixed(1)
      : '4.8';
    document.getElementById('avgRatingValue').textContent = avg;
    document.getElementById('reviewCountLabel').textContent = `Across ${items.length} verified client reviews`;

    grid.innerHTML = items
      .map((r) => {
        const initials = String(r.name || 'C')
          .split(' ')
          .slice(0, 2)
          .map((w) => w[0])
          .join('')
          .toUpperCase();
        const stars = '★'.repeat(Number(r.rating || 5)) + '☆'.repeat(5 - Number(r.rating || 5));
        return `
          <article class="review-card">
            <div class="review-top">
              <span class="review-stars" aria-label="${r.rating} out of 5">${stars}</span>
              <span>${escapeHtml(r.date)}</span>
            </div>
            <p>“${escapeHtml(r.comment)}”</p>
            <div class="review-author">
              <div class="avatar-circle">${escapeHtml(initials)}</div>
              <div>
                <strong>${escapeHtml(r.name)}</strong>
                <span>${escapeHtml(r.role ? `${r.role} · ` : '')}${escapeHtml(r.city)}</span>
              </div>
            </div>
          </article>`;
      })
      .join('');
  } catch {
    grid.innerHTML = '<p style="color:var(--ink-500);">Unable to load client reviews right now. Please try again shortly.</p>';
  }
}

function renderFaq() {
  const list = document.getElementById('faqList');
  if (!list) return;
  list.innerHTML = FAQS.map(
    (item, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span>${escapeHtml(item.q)}</span>
        <span class="faq-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="faq-a" ${idx === 0 ? 'style="max-height:240px;"' : ''}>
        <div class="faq-a-inner">${escapeHtml(item.a)}</div>
      </div>
    </div>`
  ).join('');

  list.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const isOpen = parent.classList.contains('open');
      list.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('open');
        el.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        el.querySelector('.faq-icon').textContent = '+';
        el.querySelector('.faq-a').style.maxHeight = '0px';
      });
      if (!isOpen) {
        parent.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.faq-icon').textContent = '−';
        const ans = parent.querySelector('.faq-a');
        ans.style.maxHeight = `${ans.scrollHeight + 20}px`;
      }
    });
  });
}

async function checkPincode(rawPin) {
  const resultEl = document.getElementById('pincodeResult');
  const pin = String(rawPin || '').replace(/\D/g, '');
  if (!resultEl) return;
  if (pin.length !== 6) {
    resultEl.hidden = false;
    resultEl.className = 'pincode-result warn';
    resultEl.innerHTML = 'Enter a valid <strong>6-digit Indian PIN code</strong>.';
    return;
  }

  try {
    const res = await fetch(`/api/check-pincode?pin=${encodeURIComponent(pin)}`);
    const data = await res.json();
    resultEl.hidden = false;
    if (!res.ok) {
      resultEl.className = 'pincode-result warn';
      resultEl.textContent = data.message || 'Invalid PIN code.';
      return;
    }
    if (data.serviceable) {
      resultEl.className = 'pincode-result ok';
      resultEl.innerHTML = `
        <strong>Serviceable — ${escapeHtml(data.eta)}</strong><br/>
        Zone: ${escapeHtml(data.city)} · Branch: ${escapeHtml(data.branch)}<br/>
        Assigned Engineer: ${escapeHtml(data.engineer)} · Fee: ${escapeHtml(data.fee)}
      `;
      const fPin = document.getElementById('fPin');
      if (fPin && !fPin.value) fPin.value = pin;
    } else {
      resultEl.className = 'pincode-result warn';
      resultEl.innerHTML = `
        <strong>Outside Direct Branch Radius — ${escapeHtml(data.city)}</strong><br/>
        ${escapeHtml(data.eta)}. Submit the form below for society or commercial projects.
      `;
    }
  } catch {
    showToast('Could not verify PIN code right now.', 'error');
  }
}

async function submitCallbackForm(form, closeModalId = null) {
  const fd = new FormData(form);
  const payload = {
    name: String(fd.get('name') || '').trim(),
    phone: String(fd.get('phone') || '').replace(/\D/g, ''),
    issue: String(fd.get('issue') || 'General inquiry').trim(),
    urgency: String(fd.get('urgency') || 'High Priority').trim(),
  };

  if (payload.name.length < 2) return showToast('Please enter your full name.', 'error');
  if (!/^[6-9]\d{9}$/.test(payload.phone)) return showToast('Enter a valid 10-digit Indian mobile number.', 'error');

  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending...';

  try {
    const res = await fetch('/api/callbacks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Submission failed');
    form.reset();
    if (closeModalId) closeModal(closeModalId);
    showToast(`Callback recorded (${data.item.id}). Engineer responds within 15 minutes.`, 'success');
  } catch (err) {
    showToast(err.message || 'Could not submit callback.', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

function initBookingForm() {
  const form = document.getElementById('inspectionForm');
  const dateInput = document.getElementById('fDate');
  if (dateInput) {
    dateInput.min = new Date().toISOString().slice(0, 10);
    dateInput.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  }

  document.getElementById('clearEstimateBtn')?.addEventListener('click', () => {
    attachedEstimate = '';
    document.getElementById('estimateBanner').hidden = true;
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      phone: String(fd.get('phone') || '').replace(/\D/g, ''),
      email: String(fd.get('email') || '').trim(),
      pincode: String(fd.get('pincode') || '').replace(/\D/g, ''),
      propertyType: String(fd.get('propertyType') || ''),
      service: String(fd.get('service') || ''),
      area: Number(fd.get('area') || 1000),
      estimateRange: attachedEstimate || 'Pending site visit',
      preferredDate: String(fd.get('preferredDate') || ''),
      timeSlot: String(fd.get('timeSlot') || ''),
      message: String(fd.get('message') || '').trim(),
    };

    if (payload.name.length < 2) return showToast('Please enter your full name.', 'error');
    if (!/^[6-9]\d{9}$/.test(payload.phone)) return showToast('Enter a valid 10-digit Indian mobile number.', 'error');

    const btn = document.getElementById('bookingSubmitBtn');
    const oldText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Recording Request...';

    try {
      const res = await fetch('/api/inspections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not confirm booking.');

      lastBooking = data.item;
      document.getElementById('bookingRefId').textContent = data.item.id;
      document.getElementById('bookingSummaryText').textContent =
        `${data.item.service} (${data.item.area.toLocaleString('en-IN')} sq.ft.) — ${data.item.preferredDate}, ${data.item.timeSlot}.`;

      const waMsg = encodeURIComponent(
        `Hello Waterproofing Care, my site inspection Ref ID is ${data.item.id}. Scope: ${data.item.service} (${data.item.area} sq.ft.), Preferred date: ${data.item.preferredDate} (${data.item.timeSlot}).`
      );
      document.getElementById('whatsappShareBtn').href = `https://wa.me/919000000000?text=${waMsg}`;

      document.getElementById('bookingFormWrapper').hidden = true;
      document.getElementById('bookingSuccess').hidden = false;
      showToast(`Inspection recorded. Ref: ${data.item.id}`, 'success');
    } catch (err) {
      showToast(err.message || 'Unable to save your booking right now. Please try again.', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = oldText;
    }
  });

  document.getElementById('bookAnotherBtn')?.addEventListener('click', () => {
    form?.reset();
    attachedEstimate = '';
    document.getElementById('estimateBanner').hidden = true;
    document.getElementById('bookingSuccess').hidden = true;
    document.getElementById('bookingFormWrapper').hidden = false;
  });

  document.getElementById('downloadReceiptBtn')?.addEventListener('click', () => {
    if (!lastBooking) return;
    const text = [
      'WATERPROOFING CARE PVT. LTD.',
      'SITE INSPECTION REQUEST SUMMARY',
      '-----------------------------------------',
      `Reference ID   : ${lastBooking.id}`,
      `Client Name    : ${lastBooking.name}`,
      `Mobile         : +91 ${lastBooking.phone}`,
      `Email          : ${lastBooking.email || 'N/A'}`,
      `Location / PIN : ${lastBooking.city} (${lastBooking.pincode || 'N/A'})`,
      `Property Type  : ${lastBooking.propertyType}`,
      `Scope          : ${lastBooking.service}`,
      `Approx. Area   : ${lastBooking.area} sq.ft.`,
      `Estimate Range : ${lastBooking.estimateRange}`,
      `Visit Window   : ${lastBooking.preferredDate} | ${lastBooking.timeSlot}`,
      `Status         : ${lastBooking.status}`,
      '-----------------------------------------',
      'Desk: +91 90000 00000 | demo@waterproofingcare.example',
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lastBooking.id}-summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

function initWhatsAppWidget() {
  const widget = document.getElementById('waWidget');
  const toggle = document.getElementById('waToggleBtn');
  const close = document.getElementById('waCloseBtn');
  const messages = document.getElementById('waMessages');
  const form = document.getElementById('waChatForm');
  const input = document.getElementById('waChatInput');

  const appendMsg = (text, sender = 'bot') => {
    const div = document.createElement('div');
    div.className = `wa-bubble ${sender}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  const replyFor = (q) => {
    const s = q.toLowerCase();
    if (s.includes('price') || s.includes('cost') || s.includes('rate')) {
      return 'Indicative turnkey rates range from ₹38/sq.ft. (exterior wall) to ₹78/sq.ft. (PU cool-roof terrace). Use the Cost Estimator section for area-specific figures.';
    }
    if (s.includes('warranty') || s.includes('guarantee')) {
      return 'We issue stamped 5, 7, or 10 year written warranty certificates backed by a 48-hour ponding test and GST invoice.';
    }
    if (s.includes('tile') || s.includes('bathroom')) {
      return 'Yes. In most bathroom cases, two-part epoxy grouting and Nahani trap collar sealing stops leakage without breaking tiles.';
    }
    return 'Thank you. For a site-specific diagnosis, submit the inspection booking form or call our project desk at +91 90000 00000.';
  };

  toggle?.addEventListener('click', () => widget.classList.toggle('open'));
  close?.addEventListener('click', () => widget.classList.remove('open'));

  document.querySelectorAll('[data-wa-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.waQ;
      appendMsg(q, 'user');
      setTimeout(() => appendMsg(replyFor(q), 'bot'), 360);
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    appendMsg(text, 'user');
    input.value = '';
    setTimeout(() => appendMsg(replyFor(text), 'bot'), 380);
  });
}

function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      navbar?.classList.toggle('scrolled', y > 24);
      scrollTopBtn?.classList.toggle('show', y > 520);
    },
    { passive: true }
  );
  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderProjects();
  updateCalculator();
  initBeforeAfter();
  renderFaq();
  loadReviews();
  initBookingForm();
  initWhatsAppWidget();
  initScrollEffects();

  document.querySelectorAll('[data-service-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-service-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderServices(btn.dataset.serviceFilter);
    });
  });

  document.querySelectorAll('[data-project-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-project-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.projectFilter);
    });
  });

  document.addEventListener('click', (e) => {
    const svcBtn = e.target.closest('[data-service-detail]');
    if (svcBtn) openServiceDetail(svcBtn.dataset.serviceDetail);

    const projBtn = e.target.closest('[data-project-detail]');
    if (projBtn) openProjectDetail(projBtn.dataset.projectDetail);

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) closeModal(closeBtn.dataset.closeModal);

    const openCb = e.target.closest('[data-open-callback]');
    if (openCb) openModal('callbackModal');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach((m) => closeModal(m.id));
      const d = document.getElementById('mobileDrawer');
      if (d) {
        d.classList.remove('open');
        d.setAttribute('aria-hidden', 'true');
      }
    }
  });

  const drawer = document.getElementById('mobileDrawer');
  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  };
  document.getElementById('navToggle')?.addEventListener('click', () => setDrawer(true));
  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });

  document.querySelectorAll('#calcSurfaceGroup .calc-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#calcSurfaceGroup .calc-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      calcState.surface = btn.dataset.surface;
      updateCalculator();
    });
  });

  document.querySelectorAll('#calcTierGroup .tier-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#calcTierGroup .tier-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      calcState.tier = btn.dataset.tier;
      updateCalculator();
    });
  });

  document.querySelectorAll('#calcCondGroup .calc-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#calcCondGroup .calc-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      calcState.cond = btn.dataset.cond;
      updateCalculator();
    });
  });

  const areaRange = document.getElementById('calcAreaRange');
  const areaInput = document.getElementById('calcAreaInput');
  areaRange?.addEventListener('input', (e) => {
    calcState.area = Number(e.target.value);
    if (areaInput) areaInput.value = String(calcState.area);
    updateCalculator();
  });
  areaInput?.addEventListener('input', (e) => {
    const val = Math.max(50, Math.min(50000, Number(e.target.value) || 50));
    calcState.area = val;
    if (areaRange && val <= 10000) areaRange.value = String(val);
    updateCalculator();
  });

  document.getElementById('lockEstimateBtn')?.addEventListener('click', () => {
    const est = updateCalculator();
    if (typeof window.openBookingModal === 'function') {
      window.openBookingModal({
        service: est.serviceLabel,
        area: est.area,
        estimate: est.estimateRange,
      });
    } else {
      window.location.href = `/contact.html?service=${encodeURIComponent(est.serviceLabel)}&area=${est.area}&est=${encodeURIComponent(est.estimateRange)}`;
    }
  });

  document.getElementById('heroCallbackForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitCallbackForm(e.currentTarget);
  });
  document.getElementById('modalCallbackForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitCallbackForm(e.currentTarget, 'callbackModal');
  });

  document.getElementById('pincodeForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    checkPincode(document.getElementById('pincodeInput').value);
  });
  document.querySelectorAll('.pin-quick').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('pincodeInput').value = btn.dataset.pin;
      checkPincode(btn.dataset.pin);
    });
  });

  document.getElementById('openReviewModalBtn')?.addEventListener('click', () => openModal('reviewModal'));
  document.querySelectorAll('#starPicker button').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedRating = Number(btn.dataset.star);
      document.querySelectorAll('#starPicker button').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.star) <= selectedRating);
      });
    });
  });

  document.getElementById('reviewForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      city: String(fd.get('city') || '').trim() || 'Pune',
      service: String(fd.get('service') || ''),
      rating: selectedRating,
      comment: String(fd.get('comment') || '').trim(),
    };
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not post review');
      form.reset();
      selectedRating = 5;
      document.querySelectorAll('#starPicker button').forEach((b) => b.classList.add('active'));
      closeModal('reviewModal');
      showToast('Client review published.', 'success');
      loadReviews();
    } catch (err) {
      showToast(err.message || 'Review submission failed.', 'error');
    }
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    const email = input.value.trim();
    if (!email) return showToast('Please enter your email address.', 'error');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Subscription failed.');
      input.value = '';
      showToast(data.message || 'Subscribed.', 'success');
    } catch (err) {
      showToast(err.message || 'Could not subscribe.', 'error');
    }
  });
});
