'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'waterproofing-care-data')
  : path.join(__dirname, 'data');

const FILES = {
  inspections: path.join(DATA_DIR, 'inspections.json'),
  callbacks: path.join(DATA_DIR, 'callbacks.json'),
  reviews: path.join(DATA_DIR, 'reviews.json'),
  newsletter: path.join(DATA_DIR, 'newsletter.json'),
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

const ALLOWED_STATUSES = new Set([
  'New',
  'Contacted',
  'Site Visited',
  'Quoted',
  'Won',
  'Closed',
]);

// ---------- Seed Data ----------
const SEED_INSPECTIONS = [
  {
    id: 'WPC-2026-1041',
    name: 'Sample Client 1',
    phone: '9000000001',
    email: 'client1@example.com',
    addressLine1: 'Wing A & B, Sample Residency',
    addressLine2: 'Sector 1, Demo Zone',
    pincode: '411045',
    city: 'Baner, Pune',
    propertyType: 'Housing Society',
    service: 'Terrace & Roof Waterproofing',
    area: 4800,
    estimateRange: '₹2,64,000 – ₹3,36,000',
    preferredDate: '2026-12-23',
    timeSlot: '10:00 AM – 1:00 PM',
    message: 'Top-floor flats (Wing A & B) facing ceiling seepage after heavy rains. Society committee requested moisture scan and written quotation.',
    status: 'Site Visited',
    notes: 'Moisture meter reading high near rainwater outlet corners. Share 10-yr PU system proposal.',
    createdAt: '2026-12-18T09:30:00.000Z',
  },
  {
    id: 'WPC-2026-1042',
    name: 'Sample Client 2',
    phone: '9000000002',
    email: 'client2@example.com',
    addressLine1: 'Plot 12, Sample Lane',
    addressLine2: 'Near Demo Park',
    pincode: '411038',
    city: 'Kothrud, Pune',
    propertyType: 'Independent Villa / Bungalow',
    service: 'Exterior Wall & Crack Sealing',
    area: 2200,
    estimateRange: '₹99,000 – ₹1,25,400',
    preferredDate: '2026-12-22',
    timeSlot: '2:00 PM – 5:00 PM',
    message: 'West-facing bedroom wall shows damp patches and paint peeling every monsoon.',
    status: 'Quoted',
    notes: 'Sent quote #Q-882 with SmartCare elastomeric coating option.',
    createdAt: '2026-12-19T14:15:00.000Z',
  },
  {
    id: 'WPC-2026-1043',
    name: 'Sample Client 3',
    phone: '9000000003',
    email: 'client3@example.com',
    addressLine1: 'Tower B, Sample Business Park',
    addressLine2: 'Commercial Zone',
    pincode: '400705',
    city: 'Vashi, Navi Mumbai',
    propertyType: 'Commercial / Office',
    service: 'Basement & Retaining Wall',
    area: 3500,
    estimateRange: '₹2,80,000 – ₹3,67,500',
    preferredDate: '2026-12-24',
    timeSlot: '10:00 AM – 1:00 PM',
    message: 'Active seepage in B2 parking retaining wall near ramp curve.',
    status: 'New',
    notes: '',
    createdAt: '2026-12-20T11:42:00.000Z',
  },
  {
    id: 'WPC-2026-1044',
    name: 'Sample Client 4',
    phone: '9000000004',
    email: 'client4@example.com',
    addressLine1: 'Flat 304, Sample Heights',
    addressLine2: 'Main Road',
    pincode: '411007',
    city: 'Aundh, Pune',
    propertyType: 'Apartment / Flat',
    service: 'Bathroom & Sunken Slab Waterproofing',
    area: 180,
    estimateRange: '₹16,200 – ₹22,500',
    preferredDate: '2026-12-22',
    timeSlot: '5:00 PM – 7:00 PM',
    message: 'Need no-tile-breaking epoxy grouting solution for master bathroom leak affecting downstairs neighbour.',
    status: 'Contacted',
    notes: 'Confirmed call at 4 PM to verify slot availability.',
    createdAt: '2026-12-20T16:08:00.000Z',
  },
  {
    id: 'WPC-2026-1045',
    name: 'Sample Client 5',
    phone: '9000000005',
    email: 'client5@example.com',
    addressLine1: 'Sample Housing Society',
    addressLine2: 'West Avenue',
    pincode: '400050',
    city: 'Bandra West, Mumbai',
    propertyType: 'Housing Society',
    service: 'Water Tank Waterproofing',
    area: 950,
    estimateRange: '₹57,000 – ₹76,000',
    preferredDate: '2026-12-26',
    timeSlot: '10:00 AM – 1:00 PM',
    message: 'Overhead RCC drinking water tank needs food-grade waterproofing and crack treatment.',
    status: 'Won',
    notes: 'Advance received (30%). Work scheduled for Monday morning.',
    createdAt: '2026-12-17T07:50:00.000Z',
  },
  {
    id: 'WPC-2026-1046',
    name: 'Sample Client 6',
    phone: '9000000006',
    email: 'client6@example.com',
    addressLine1: 'Block C, Sample Plaza',
    addressLine2: 'Airport Link Road',
    pincode: '411014',
    city: 'Viman Nagar, Pune',
    propertyType: 'Commercial / Office',
    service: 'Expansion Joint & PU Injection',
    area: 1200,
    estimateRange: '₹84,000 – ₹1,14,000',
    preferredDate: '2026-12-23',
    timeSlot: '2:00 PM – 5:00 PM',
    message: 'Water dripping through podium slab expansion joint during terrace cleaning.',
    status: 'New',
    notes: '',
    createdAt: '2026-12-21T04:10:00.000Z',
  },
];

const SEED_CALLBACKS = [
  {
    id: 'CB-2026-301',
    name: 'Sample Caller 1',
    phone: '9000000011',
    issue: 'Active ceiling dripping in flat',
    urgency: 'Emergency (24 hrs)',
    status: 'New',
    createdAt: '2026-12-21T05:15:00.000Z',
  },
  {
    id: 'CB-2026-302',
    name: 'Sample Caller 2',
    phone: '9000000012',
    issue: 'Society terrace estimate inquiry',
    urgency: 'Standard',
    status: 'Contacted',
    createdAt: '2026-12-20T12:30:00.000Z',
  },
  {
    id: 'CB-2026-303',
    name: 'Sample Caller 3',
    phone: '9000000013',
    issue: 'Basement sump tank leakage',
    urgency: 'High Priority',
    status: 'New',
    createdAt: '2026-12-19T18:05:00.000Z',
  },
];

const SEED_REVIEWS = [
  {
    id: 'REV-101',
    name: 'Sample Reviewer 1',
    role: 'Chairman, Sample Park CHS',
    city: 'Baner, Pune',
    service: 'Terrace & Roof Waterproofing',
    rating: 5,
    comment: 'Two local contractors failed to stop seepage on our 6,500 sq.ft. society terrace. Waterproofing Care did a proper moisture scan, PU membrane treatment, and 48-hour ponding test. Zero drops this entire monsoon.',
    date: '2026-11-18',
    approved: true,
  },
  {
    id: 'REV-102',
    name: 'Sample Reviewer 2',
    role: 'Homeowner',
    city: 'Kothrud, Pune',
    service: 'Bathroom & Sunken Slab Waterproofing',
    rating: 5,
    comment: 'Best part was zero tile breaking. Their team completed epoxy grouting and pressure sealing in one day, left the bathroom spotless, and gave a signed 7-year warranty card.',
    date: '2026-10-29',
    approved: true,
  },
  {
    id: 'REV-103',
    name: 'Sample Reviewer 3',
    role: 'Facility Head, Sample Tech Hub',
    city: 'Airoli, Navi Mumbai',
    service: 'Basement & Retaining Wall',
    rating: 5,
    comment: 'Our B2 basement wall had constant groundwater pressure. Their crystalline + PU injection team stopped every active leak inside 3 days without interrupting parking operations.',
    date: '2026-10-12',
    approved: true,
  },
  {
    id: 'REV-104',
    name: 'Sample Reviewer 4',
    role: 'Clinic Owner',
    city: 'Aundh, Pune',
    service: 'Exterior Wall & Crack Sealing',
    rating: 4,
    comment: 'Very transparent pricing and daily progress photos. Top-floor heat dropped noticeably too after the white reflective coating on the parapet and roof slab.',
    date: '2026-09-25',
    approved: true,
  },
  {
    id: 'REV-105',
    name: 'Sample Reviewer 5',
    role: 'Treasurer, Sample Residency',
    city: 'Thane West',
    service: 'Water Tank Waterproofing',
    rating: 5,
    comment: 'Food-grade epoxy coating on our 2,00,000-litre overhead tank was completed on schedule with full test documentation for our society AGM.',
    date: '2026-09-08',
    approved: true,
  },
  {
    id: 'REV-106',
    name: 'Sample Reviewer 6',
    role: 'Architect',
    city: 'Bandra, Mumbai',
    service: 'Expansion Joint & PU Injection',
    rating: 5,
    comment: 'I recommend Waterproofing Care to my residential villa clients because their engineers actually understand structural joints, slopes, and material TDS specs.',
    date: '2026-08-22',
    approved: true,
  },
];

const SEED_NEWSLETTER = [
  {
    id: 'NL-1',
    email: 'sample1@example.com',
    createdAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'NL-2',
    email: 'sample2@example.com',
    createdAt: '2026-12-12T15:20:00.000Z',
  },
  {
    id: 'NL-3',
    email: 'sample3@example.com',
    createdAt: '2026-12-15T08:40:00.000Z',
  },
  {
    id: 'NL-4',
    email: 'sample4@example.com',
    createdAt: '2026-12-19T12:10:00.000Z',
  },
];

// ---------- Storage Helpers ----------
function ensureDataFiles() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const seeds = {
    inspections: SEED_INSPECTIONS,
    callbacks: SEED_CALLBACKS,
    reviews: SEED_REVIEWS,
    newsletter: SEED_NEWSLETTER,
  };
  for (const [key, seed] of Object.entries(seeds)) {
    if (!fs.existsSync(FILES[key])) {
      fs.writeFileSync(FILES[key], JSON.stringify(seed, null, 2), 'utf8');
    }
  }
}

function readJson(key) {
  try {
    const raw = fs.readFileSync(FILES[key], 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJson(key, data) {
  const tmpPath = `${FILES[key]}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, FILES[key]);
}

function nextId(prefix, existing) {
  const nums = existing
    .map((item) => {
      const m = String(item.id || '').match(/(\d+)$/);
      return m ? Number(m[1]) : 0;
    })
    .filter((n) => Number.isFinite(n));
  const max = nums.length ? Math.max(...nums) : 1000;
  return `${prefix}-${max + 1}`;
}

function sanitizeText(value, maxLen = 400) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function cleanPhone(phone) {
  return String(phone || '').replace(/\D/g, '').slice(-10);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function csvCell(value) {
  let str = String(value ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

// ---------- HTTP Helpers ----------
function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function readBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

// ---------- PIN Code Lookup ----------
function lookupPincode(pin) {
  const clean = String(pin || '').replace(/\D/g, '');
  if (!/^\d{6}$/.test(clean)) {
    return { valid: false, message: 'Please enter a valid 6-digit Indian PIN code.' };
  }

  const p2 = clean.slice(0, 2);
  const p3 = clean.slice(0, 3);

  const zoneMap = {
    '411': {
      serviceable: true,
      city: 'Pune Metro',
      branch: 'Baner Road Demo Hub',
      eta: 'Same-Day Free Inspection',
      engineer: 'Demo Engineer A (12 yrs exp.)',
      slotsToday: 3,
      fee: 'FREE (₹0 Site Visit)',
    },
    '412': {
      serviceable: true,
      city: 'Pune Outskirts / PCMC',
      branch: 'Wakad Rapid Response Unit',
      eta: 'Next-Day Free Inspection',
      engineer: 'Demo Engineer B (9 yrs exp.)',
      slotsToday: 2,
      fee: 'FREE (₹0 Site Visit)',
    },
    '400': {
      serviceable: true,
      city: 'Mumbai / Navi Mumbai / Thane',
      branch: 'Andheri East Regional Centre',
      eta: 'Same-Day Free Inspection',
      engineer: 'Demo Engineer C (14 yrs exp.)',
      slotsToday: 4,
      fee: 'FREE (₹0 Site Visit)',
    },
    '401': {
      serviceable: true,
      city: 'Thane / Mira-Bhayandar / Vasai',
      branch: 'Thane West Branch',
      eta: 'Next-Day Free Inspection',
      engineer: 'Demo Engineer D (10 yrs exp.)',
      slotsToday: 2,
      fee: 'FREE (₹0 Site Visit)',
    },
    '410': {
      serviceable: true,
      city: 'Panvel / Lonavala / Raigad',
      branch: 'Navi Mumbai Satellite Desk',
      eta: 'Within 24–48 Hours',
      engineer: 'Demo Engineer E (8 yrs exp.)',
      slotsToday: 2,
      fee: 'FREE for projects > 500 sq.ft.',
    },
  };

  if (zoneMap[p3]) {
    return { valid: true, pincode: clean, ...zoneMap[p3] };
  }

  if (p2 === '40' || p2 === '41' || p2 === '42' || p2 === '43' || p2 === '44') {
    return {
      valid: true,
      pincode: clean,
      serviceable: true,
      city: 'Maharashtra Regional Zone',
      branch: 'Regional Project Desk (Demo HQ)',
      eta: 'Within 48–72 Hours',
      engineer: 'Demo Engineer F (Project Team)',
      slotsToday: 1,
      fee: 'Free for commercial & society sites',
    };
  }

  return {
    valid: true,
    pincode: clean,
    serviceable: false,
    city: 'Outside Direct Branch Radius',
    branch: 'Pan-India Commercial Partner Desk',
    eta: 'Callback within 2 hours for project feasibility',
    engineer: 'National Desk',
    slotsToday: 0,
    fee: 'Custom travel assessment for large sites',
  };
}

// ---------- Static File Server ----------
function serveStatic(req, res, pathname) {
  let relPath = pathname === '/' ? '/index.html' : pathname;
  if (relPath === '/admin') relPath = '/admin.html';

  const safePath = path.normalize(decodeURIComponent(relPath)).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.join(PUBLIC_DIR, safePath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      const fallback = path.join(PUBLIC_DIR, 'index.html');
      if (path.extname(relPath) === '' && fs.existsSync(fallback)) {
        const html = fs.readFileSync(fallback);
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': html.length,
        });
        res.end(html);
        return;
      }
      sendJson(res, 404, { error: 'Not found' });
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl =
      ext === '.html' || ext === '.css' || ext === '.js'
        ? 'no-cache, must-revalidate'
        : 'public, max-age=86400';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    });
    fs.createReadStream(fullPath).pipe(res);
  });
}

// ---------- API Router ----------
async function handleApi(req, res, urlObj) {
  ensureDataFiles();
  const { pathname, searchParams } = urlObj;
  const method = req.method || 'GET';

  try {
    // Health
    if (method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, {
        ok: true,
        service: 'Waterproofing Care Demo',
        time: new Date().toISOString(),
      });
    }

    // Stats summary for Admin CRM
    if (method === 'GET' && pathname === '/api/stats') {
      const inspections = readJson('inspections');
      const callbacks = readJson('callbacks');
      const reviews = readJson('reviews');
      const newsletter = readJson('newsletter');
      return sendJson(res, 200, {
        totalInspections: inspections.length,
        newInspections: inspections.filter((i) => i.status === 'New').length,
        wonInspections: inspections.filter((i) => i.status === 'Won').length,
        activeCallbacks: callbacks.filter((c) => c.status !== 'Closed').length,
        totalReviews: reviews.length,
        avgRating: reviews.length
          ? Number(
              (reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length).toFixed(1)
            )
          : 4.9,
        subscribers: newsletter.length,
      });
    }

    // PIN code check
    if (method === 'GET' && pathname === '/api/check-pincode') {
      const pin = searchParams.get('pin') || '';
      const result = lookupPincode(pin);
      return sendJson(res, result.valid ? 200 : 400, result);
    }

    // Export CSV
    if (method === 'GET' && pathname === '/api/export/inspections.csv') {
      const inspections = readJson('inspections');
      const headers = [
        'Reference ID',
        'Name',
        'Phone',
        'Email',
        'Address Line 1',
        'Address Line 2',
        'PIN',
        'City',
        'Property Type',
        'Service',
        'Area (sq.ft.)',
        'Estimate Range',
        'Preferred Date',
        'Time Slot',
        'Status',
        'Notes',
        'Created At',
      ];
      const rows = inspections.map((i) =>
        [
          i.id,
          i.name,
          i.phone,
          i.email,
          i.addressLine1 || '',
          i.addressLine2 || '',
          i.pincode,
          i.city,
          i.propertyType,
          i.service,
          i.area,
          i.estimateRange,
          i.preferredDate,
          i.timeSlot,
          i.status,
          i.notes,
          i.createdAt,
        ]
          .map(csvCell)
          .join(',')
      );
      const csv = [headers.map(csvCell).join(','), ...rows].join('\r\n');
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="waterproofing-care-leads.csv"',
        'Content-Length': Buffer.byteLength(csv),
      });
      res.end(csv);
      return;
    }

    // Inspections collection
    if (pathname === '/api/inspections') {
      if (method === 'GET') {
        let items = readJson('inspections');
        const status = searchParams.get('status');
        const q = (searchParams.get('q') || '').trim().toLowerCase();
        if (status && status !== 'All') {
          items = items.filter((i) => i.status === status);
        }
        if (q) {
          items = items.filter((i) =>
            [i.id, i.name, i.phone, i.email, i.addressLine1, i.addressLine2, i.city, i.service, i.propertyType]
              .join(' ')
              .toLowerCase()
              .includes(q)
          );
        }
        items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        return sendJson(res, 200, { items });
      }

      if (method === 'POST') {
        const body = await readBody(req);
        const name = sanitizeText(body.name, 100);
        const phone = cleanPhone(body.phone);
        const email = sanitizeText(body.email, 120);
        const addressLine1 = sanitizeText(body.addressLine1, 200);
        const addressLine2 = sanitizeText(body.addressLine2, 200);
        const pincode = String(body.pincode || '').replace(/\D/g, '').slice(0, 6);
        const city = sanitizeText(body.city, 100) || (pincode ? lookupPincode(pincode).city : 'Pune / Mumbai');
        const propertyType = sanitizeText(body.propertyType, 80) || 'Residential';
        const service = sanitizeText(body.service, 120) || 'Terrace & Roof Waterproofing';
        const area = Math.max(50, Math.min(100000, Number(body.area) || 1000));
        const estimateRange = sanitizeText(body.estimateRange, 80) || 'Pending site visit';
        const preferredDate = sanitizeText(body.preferredDate, 30);
        const timeSlot = sanitizeText(body.timeSlot, 40) || '10:00 AM – 1:00 PM';
        const message = sanitizeText(body.message, 800);

        if (name.length < 2) {
          return sendJson(res, 400, { error: 'Please enter your full name.' });
        }
        if (!/^[6-9]\d{9}$/.test(phone)) {
          return sendJson(res, 400, { error: 'Please enter a valid 10-digit Indian mobile number.' });
        }
        if (email && !isValidEmail(email)) {
          return sendJson(res, 400, { error: 'Please enter a valid email address.' });
        }

        const list = readJson('inspections');
        const record = {
          id: nextId('WPC-2026', list),
          name,
          phone,
          email,
          addressLine1,
          addressLine2,
          pincode,
          city,
          propertyType,
          service,
          area,
          estimateRange,
          preferredDate: preferredDate || new Date(Date.now() + 86400000).toISOString().slice(0, 10),
          timeSlot,
          message,
          status: 'New',
          notes: '',
          createdAt: new Date().toISOString(),
        };
        list.unshift(record);
        writeJson('inspections', list);
        return sendJson(res, 201, { ok: true, item: record });
      }
    }

    // Inspections single item
    const inspMatch = pathname.match(/^\/api\/inspections\/([A-Za-z0-9-]+)$/);
    if (inspMatch) {
      const id = inspMatch[1];
      const list = readJson('inspections');
      const idx = list.findIndex((i) => i.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'Inspection record not found.' });

      if (method === 'PATCH') {
        const body = await readBody(req);
        if (body.status && ALLOWED_STATUSES.has(body.status)) {
          list[idx].status = body.status;
        }
        if (typeof body.notes === 'string') {
          list[idx].notes = sanitizeText(body.notes, 500);
        }
        writeJson('inspections', list);
        return sendJson(res, 200, { ok: true, item: list[idx] });
      }

      if (method === 'DELETE') {
        list.splice(idx, 1);
        writeJson('inspections', list);
        return sendJson(res, 200, { ok: true });
      }
    }

    // Callbacks
    if (pathname === '/api/callbacks') {
      if (method === 'GET') {
        const items = readJson('callbacks').sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        return sendJson(res, 200, { items });
      }

      if (method === 'POST') {
        const body = await readBody(req);
        const name = sanitizeText(body.name, 100);
        const phone = cleanPhone(body.phone);
        const issue = sanitizeText(body.issue, 200) || 'Leakage inspection callback';
        const urgency = sanitizeText(body.urgency, 60) || 'Emergency (24 hrs)';

        if (name.length < 2) {
          return sendJson(res, 400, { error: 'Please enter your name.' });
        }
        if (!/^[6-9]\d{9}$/.test(phone)) {
          return sendJson(res, 400, { error: 'Please enter a valid 10-digit mobile number.' });
        }

        const list = readJson('callbacks');
        const record = {
          id: nextId('CB-2026', list),
          name,
          phone,
          issue,
          urgency,
          status: 'New',
          createdAt: new Date().toISOString(),
        };
        list.unshift(record);
        writeJson('callbacks', list);
        return sendJson(res, 201, { ok: true, item: record });
      }
    }

    const cbMatch = pathname.match(/^\/api\/callbacks\/([A-Za-z0-9-]+)$/);
    if (cbMatch) {
      const id = cbMatch[1];
      const list = readJson('callbacks');
      const idx = list.findIndex((i) => i.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'Callback record not found.' });

      if (method === 'PATCH') {
        const body = await readBody(req);
        if (body.status && ALLOWED_STATUSES.has(body.status)) {
          list[idx].status = body.status;
        }
        writeJson('callbacks', list);
        return sendJson(res, 200, { ok: true, item: list[idx] });
      }
      if (method === 'DELETE') {
        list.splice(idx, 1);
        writeJson('callbacks', list);
        return sendJson(res, 200, { ok: true });
      }
    }

    // Reviews
    if (pathname === '/api/reviews') {
      if (method === 'GET') {
        const showAll = searchParams.get('all') === '1';
        let items = readJson('reviews');
        if (!showAll) items = items.filter((r) => r.approved !== false);
        items.sort((a, b) => new Date(b.date) - new Date(a.date));
        return sendJson(res, 200, { items });
      }

      if (method === 'POST') {
        const body = await readBody(req);
        const name = sanitizeText(body.name, 80);
        const role = sanitizeText(body.role, 80) || 'Property Owner';
        const city = sanitizeText(body.city, 60) || 'Pune';
        const service = sanitizeText(body.service, 100) || 'Terrace & Roof Waterproofing';
        const rating = Math.max(1, Math.min(5, Math.round(Number(body.rating) || 5)));
        const comment = sanitizeText(body.comment, 500);

        if (name.length < 2 || comment.length < 15) {
          return sendJson(res, 400, { error: 'Please share your name and a brief review (15+ characters).' });
        }

        const list = readJson('reviews');
        const record = {
          id: `REV-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
          name,
          role,
          city,
          service,
          rating,
          comment,
          date: new Date().toISOString().slice(0, 10),
          approved: true,
        };
        list.unshift(record);
        writeJson('reviews', list);
        return sendJson(res, 201, { ok: true, item: record });
      }
    }

    const revMatch = pathname.match(/^\/api\/reviews\/([A-Za-z0-9-]+)$/);
    if (revMatch) {
      const id = revMatch[1];
      const list = readJson('reviews');
      const idx = list.findIndex((i) => i.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'Review not found.' });
      if (method === 'PATCH') {
        const body = await readBody(req);
        if (typeof body.approved === 'boolean') list[idx].approved = body.approved;
        writeJson('reviews', list);
        return sendJson(res, 200, { ok: true, item: list[idx] });
      }
      if (method === 'DELETE') {
        list.splice(idx, 1);
        writeJson('reviews', list);
        return sendJson(res, 200, { ok: true });
      }
    }

    // Newsletter
    if (pathname === '/api/newsletter') {
      if (method === 'GET') {
        const items = readJson('newsletter').sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        return sendJson(res, 200, { items });
      }

      if (method === 'POST') {
        const body = await readBody(req);
        const email = sanitizeText(body.email, 120).toLowerCase();
        if (!isValidEmail(email)) {
          return sendJson(res, 400, { error: 'Please enter a valid email address.' });
        }
        const list = readJson('newsletter');
        if (list.some((item) => item.email === email)) {
          return sendJson(res, 200, {
            ok: true,
            duplicate: true,
            message: 'You are already subscribed to our pre-monsoon maintenance tips.',
          });
        }
        const record = {
          id: nextId('NL', list),
          email,
          createdAt: new Date().toISOString(),
        };
        list.unshift(record);
        writeJson('newsletter', list);
        return sendJson(res, 201, {
          ok: true,
          item: record,
          message: 'Subscribed! Our seasonal waterproofing checklist is on its way.',
        });
      }
    }

    const nlMatch = pathname.match(/^\/api\/newsletter\/([A-Za-z0-9-]+)$/);
    if (nlMatch && method === 'DELETE') {
      const id = nlMatch[1];
      const list = readJson('newsletter');
      const idx = list.findIndex((i) => i.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'Subscriber not found.' });
      list.splice(idx, 1);
      writeJson('newsletter', list);
      return sendJson(res, 200, { ok: true });
    }

    return sendJson(res, 404, { error: 'API endpoint not found.' });
  } catch (err) {
    if (err.message === 'INVALID_JSON') {
      return sendJson(res, 400, { error: 'Invalid JSON request body.' });
    }
    if (err.message === 'PAYLOAD_TOO_LARGE') {
      return sendJson(res, 413, { error: 'Request payload too large.' });
    }
    console.error('[API Error]', err);
    return sendJson(res, 500, { error: 'Unexpected server error.' });
  }
}

// ---------- Boot ----------
function requestHandler(req, res) {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (urlObj.pathname.startsWith('/api/')) {
    return handleApi(req, res, urlObj);
  }
  return serveStatic(req, res, urlObj.pathname);
}

if (require.main === module) {
  ensureDataFiles();
  const server = http.createServer(requestHandler);

  server.listen(PORT, HOST, () => {
    console.log(`\n  Waterproofing Care Demo Server running`);
    console.log(`  Main Website : http://localhost:${PORT}`);
    console.log(`  Lead CRM     : http://localhost:${PORT}/admin.html`);
    console.log(`  API Health   : http://localhost:${PORT}/api/health\n`);
  });
}

requestHandler.handleApi = handleApi;
requestHandler.ensureDataFiles = ensureDataFiles;
module.exports = requestHandler;
