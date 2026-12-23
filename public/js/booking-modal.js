'use strict';

/* ============================================================
   Waterproofing Care — Global Book Inspection Popup Modal
   Includes pre-fill support + animated submit confirmation
   ============================================================ */

(function () {
  const MODAL_ID = 'globalBookingModal';
  let attachedEstimate = '';
  let lastRecord = null;
  let currentStep = 1;
  const TOTAL_STEPS = 3;

  const SERVICE_OPTIONS = [
    'Terrace & Roof Waterproofing',
    'Bathroom & Sunken Slab Waterproofing',
    'Basement & Retaining Wall',
    'Exterior Wall & Crack Sealing',
    'Water Tank Waterproofing',
    'Expansion Joint & PU Injection',
  ];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showMiniToast(message, type = 'info') {
    let wrap = document.getElementById('toastContainer');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toastContainer';
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3400);
  }

  function matchServiceOption(input) {
    if (!input) return SERVICE_OPTIONS[0];
    const norm = String(input).trim().toLowerCase();
    const exact = SERVICE_OPTIONS.find((s) => s.toLowerCase() === norm);
    if (exact) return exact;
    const partial = SERVICE_OPTIONS.find(
      (s) => s.toLowerCase().includes(norm) || norm.includes(s.toLowerCase())
    );
    if (partial) return partial;
    // Keyword fallbacks for project titles / short tags
    if (norm.includes('tank')) return 'Water Tank Waterproofing';
    if (norm.includes('bath') || norm.includes('sunken')) return 'Bathroom & Sunken Slab Waterproofing';
    if (norm.includes('base') || norm.includes('retaining')) return 'Basement & Retaining Wall';
    if (norm.includes('exterior') || norm.includes('facade') || norm.includes('wall')) return 'Exterior Wall & Crack Sealing';
    if (norm.includes('inject') || norm.includes('joint') || norm.includes('grout') || norm.includes('crack')) return 'Expansion Joint & PU Injection';
    return 'Terrace & Roof Waterproofing';
  }

  function ensureModalMarkup() {
    if (document.getElementById(MODAL_ID)) return;

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = MODAL_ID;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'gbModalTitle');

    modal.innerHTML = `
      <div class="modal-backdrop" data-gb-close></div>
      <div class="modal-dialog booking-dialog">
        <div class="modal-header">
          <div>
            <h3 id="gbModalTitle" style="font-size:1.22rem;">Book Free Site Inspection</h3>
            <small style="color:var(--ink-500);font-size:0.8rem;">Engineer visits with moisture meter · Written BOQ in 24 hrs</small>
          </div>
          <button type="button" class="modal-close" data-gb-close aria-label="Close">&times;</button>
        </div>

        <div class="modal-body">
          <!-- Form View -->
          <div id="gbFormView">
            <div class="modal-est-banner" id="gbEstBanner" style="display:none;" hidden>
              <div><strong>Attached Recommendation:</strong> <span id="gbEstText"></span></div>
              <button type="button" id="gbClearEst" title="Remove attached estimate" aria-label="Remove attached estimate" style="width:28px;height:28px;border-radius:50%;display:grid;place-items:center;cursor:pointer;flex-shrink:0;">&times;</button>
            </div>

            <div class="gb-stepper" id="gbStepper" role="tablist" aria-label="Booking progress">
              <button type="button" class="gb-step-pill active" data-step-target="1">
                <span class="gb-step-num">1</span>
                <span class="gb-step-label">Contact</span>
              </button>
              <span class="gb-step-line" aria-hidden="true"></span>
              <button type="button" class="gb-step-pill" data-step-target="2">
                <span class="gb-step-num">2</span>
                <span class="gb-step-label">Address</span>
              </button>
              <span class="gb-step-line" aria-hidden="true"></span>
              <button type="button" class="gb-step-pill" data-step-target="3">
                <span class="gb-step-num">3</span>
                <span class="gb-step-label">Scope &amp; Slot</span>
              </button>
            </div>
            <div class="gb-progress-track" aria-hidden="true">
              <div class="gb-progress-fill" id="gbProgressFill" style="width:33.33%;"></div>
            </div>

            <form id="gbForm" novalidate>
              <!-- Step 1: Contact Details -->
              <div class="gb-step-pane active" data-step-pane="1">
                <div class="gb-step-heading">
                  <h4>Step 1 of 3 · Your Contact Details</h4>
                  <p>So our inspection engineer can coordinate arrival with you.</p>
                </div>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="gbName">Full Name *</label>
                    <input type="text" id="gbName" name="name" placeholder="Sample Client" required />
                  </div>
                  <div class="form-field">
                    <label for="gbPhone">Mobile Number *</label>
                    <input type="tel" id="gbPhone" name="phone" placeholder="10-digit mobile" maxlength="10" required />
                  </div>
                  <div class="form-field full">
                    <label for="gbEmail">Email Address (Optional)</label>
                    <input type="email" id="gbEmail" name="email" placeholder="name@example.com" />
                  </div>
                </div>
                <div class="gb-step-actions end">
                  <button type="button" class="btn btn-primary" id="gbNext1">
                    Next: Site Address &rarr;
                  </button>
                </div>
              </div>

              <!-- Step 2: Site Address -->
              <div class="gb-step-pane" data-step-pane="2" hidden>
                <div class="gb-step-heading">
                  <h4>Step 2 of 3 · Site Address</h4>
                  <p>Where should our waterproofing engineer inspect?</p>
                </div>
                <div class="form-grid">
                  <div class="form-field full">
                    <label for="gbAddr1">Address Line 1 *</label>
                    <input type="text" id="gbAddr1" name="addressLine1" placeholder="Flat / Plot No., Building / Society Name, Street" required />
                  </div>
                  <div class="form-field full">
                    <label for="gbAddr2">Address Line 2 (Optional)</label>
                    <input type="text" id="gbAddr2" name="addressLine2" placeholder="Landmark, Area / Locality, City" />
                  </div>
                  <div class="form-field full">
                    <label for="gbPin">PIN Code (Optional)</label>
                    <input type="text" id="gbPin" name="pincode" placeholder="411004" maxlength="6" />
                  </div>
                </div>
                <div class="gb-step-actions">
                  <button type="button" class="btn btn-outline" id="gbPrev2">
                    &larr; Back
                  </button>
                  <button type="button" class="btn btn-primary" id="gbNext2">
                    Next: Scope &amp; Slot &rarr;
                  </button>
                </div>
              </div>

              <!-- Step 3: Scope & Slot -->
              <div class="gb-step-pane" data-step-pane="3" hidden>
                <div class="gb-step-heading">
                  <h4>Step 3 of 3 · Leakage Scope &amp; Visit Slot</h4>
                  <p>Pick your preferred date, time slot, and area details.</p>
                </div>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="gbProperty">Property Type</label>
                    <select id="gbProperty" name="propertyType">
                      <option>Housing Society</option>
                      <option>Apartment / Flat</option>
                      <option>Independent Villa / Bungalow</option>
                      <option>Commercial / Office</option>
                      <option>Industrial Warehouse</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label for="gbService">Required Scope</label>
                    <select id="gbService" name="service">
                      ${SERVICE_OPTIONS.map((opt) => `<option>${esc(opt)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="form-field">
                    <label for="gbArea">Approx. Area (sq.ft.)</label>
                    <input type="number" id="gbArea" name="area" min="50" max="100000" value="1200" />
                  </div>
                  <div class="form-field">
                    <label for="gbDate">Preferred Date</label>
                    <input type="date" id="gbDate" name="preferredDate" />
                  </div>
                  <div class="form-field full">
                    <label for="gbSlot">Preferred Time Slot</label>
                    <select id="gbSlot" name="timeSlot">
                      <option>10:00 AM – 1:00 PM</option>
                      <option>2:00 PM – 5:00 PM</option>
                      <option>5:00 PM – 7:00 PM</option>
                    </select>
                  </div>
                  <div class="form-field full">
                    <label for="gbMsg">Leakage Details (Optional)</label>
                    <textarea id="gbMsg" name="message" rows="2" placeholder="Where is dampness/seepage visible?"></textarea>
                  </div>
                </div>
                <div class="gb-step-actions">
                  <button type="button" class="btn btn-outline" id="gbPrev3">
                    &larr; Back
                  </button>
                  <button type="submit" class="btn btn-primary" id="gbSubmitBtn">
                    Confirm Free Site Inspection
                  </button>
                </div>
              </div>
            </form>
          </div>

          <!-- Animated Success View -->
          <div id="gbSuccessView" hidden></div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Default tomorrow date
    const dateInput = document.getElementById('gbDate');
    if (dateInput) {
      dateInput.min = new Date().toISOString().slice(0, 10);
      dateInput.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    }

    // Close triggers
    modal.querySelectorAll('[data-gb-close]').forEach((el) =>
      el.addEventListener('click', closeBookingModal)
    );

    document.getElementById('gbClearEst')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      attachedEstimate = '';
      const banner = document.getElementById('gbEstBanner');
      const txt = document.getElementById('gbEstText');
      if (txt) txt.textContent = '';
      if (banner) {
        banner.hidden = true;
        banner.style.display = 'none';
      }
      showMiniToast('Attached recommendation removed.', 'info');
    });

    // Multi-step navigation
    document.getElementById('gbNext1')?.addEventListener('click', () => {
      if (validateStep(1)) setStep(2);
    });
    document.getElementById('gbPrev2')?.addEventListener('click', () => setStep(1));
    document.getElementById('gbNext2')?.addEventListener('click', () => {
      if (validateStep(2)) setStep(3);
    });
    document.getElementById('gbPrev3')?.addEventListener('click', () => setStep(2));

    modal.querySelectorAll('.gb-step-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = Number(pill.dataset.stepTarget || 1);
        if (target === currentStep) return;
        if (target < currentStep) {
          setStep(target);
          return;
        }
        // Validate intermediate steps before jumping forward
        for (let s = currentStep; s < target; s++) {
          if (!validateStep(s)) return;
        }
        setStep(target);
      });
    });

    // Prevent Enter key in Step 1/2 inputs from skipping validation
    document.getElementById('gbForm')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && currentStep < TOTAL_STEPS) {
        e.preventDefault();
        if (validateStep(currentStep)) setStep(currentStep + 1);
      }
    });

    // Submit handler
    document.getElementById('gbForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateStep(1)) return setStep(1);
      if (!validateStep(2)) return setStep(2);

      const form = e.currentTarget;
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
        estimateRange: attachedEstimate || 'Pending site visit',
        preferredDate: String(fd.get('preferredDate') || ''),
        timeSlot: String(fd.get('timeSlot') || ''),
        message: String(fd.get('message') || '').trim(),
      };

      const btn = document.getElementById('gbSubmitBtn');
      btn.disabled = true;
      btn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Confirming booking...';

      try {
        const res = await fetch('/api/inspections', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not confirm booking.');

        lastRecord = data.item;
        renderSuccessAnimation(data.item);
        showMiniToast(`Inspection booked! Ref: ${data.item.id}`, 'success');
      } catch (err) {
        showMiniToast(err.message || 'Unable to save your booking right now. Please try again.', 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Confirm Free Site Inspection';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeBookingModal();
      }
    });
  }

  function renderSuccessAnimation(item) {
    const formView = document.getElementById('gbFormView');
    const successView = document.getElementById('gbSuccessView');
    formView.hidden = true;
    successView.hidden = false;

    const fullAddr = [item.addressLine1, item.addressLine2].filter(Boolean).join(', ');
    const waText = encodeURIComponent(
      `Hello Waterproofing Care! My free inspection Ref ID is ${item.id}. Scope: ${item.service} (${item.area} sq.ft.), Address: ${fullAddr || item.city}, Date: ${item.preferredDate} (${item.timeSlot}).`
    );

    // Re-create innerHTML each time so CSS keyframes always replay smoothly!
    const dots = [
      { dx: '-48px', dy: '-30px', c: '#0052cc' },
      { dx: '48px', dy: '-32px', c: '#16a34a' },
      { dx: '-52px', dy: '22px', c: '#f59e0b' },
      { dx: '52px', dy: '24px', c: '#0ea5e9' },
      { dx: '0px', dy: '-54px', c: '#22c55e' },
      { dx: '-28px', dy: '48px', c: '#0052cc' },
      { dx: '30px', dy: '46px', c: '#f59e0b' },
      { dx: '-60px', dy: '-4px', c: '#34d399' },
    ];

    successView.innerHTML = `
      <div class="anim-success-wrap">
        <div class="check-burst-stage" aria-hidden="true">
          <div class="check-ring-pulse"></div>
          <div class="check-ring"></div>
          ${dots
            .map(
              (d) => `<span class="confetti-dot" style="--dx:${d.dx};--dy:${d.dy};background:${d.c};"></span>`
            )
            .join('')}
          <svg class="check-svg" viewBox="0 0 48 48">
            <path d="M12 25l8.5 8.5L36 16" />
          </svg>
        </div>

        <h3 style="font-size:1.55rem;margin-bottom:6px;">Inspection Submitted!</h3>
        <p style="color:var(--ink-600);font-size:0.94rem;">
          Thank you, <strong>${esc(item.name)}</strong>. Our engineer will call <strong>+91 ${esc(item.phone)}</strong> within 30 minutes to confirm arrival.
        </p>

        <div class="ref-box">${esc(item.id)}</div>

        <p style="font-size:0.86rem;color:var(--ink-500);margin-bottom:18px;">
          ${esc(item.service)} · ${Number(item.area).toLocaleString('en-IN')} sq.ft.<br/>
          ${fullAddr ? `${esc(fullAddr)}<br/>` : ''}
          ${esc(item.preferredDate)} | ${esc(item.timeSlot)}
        </p>

        <div class="success-actions">
          <a href="https://wa.me/919000000000?text=${waText}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
            Share on WhatsApp
          </a>
          <button type="button" class="btn btn-outline btn-sm" id="gbDownloadBtn">
            Download Summary
          </button>
        </div>

        <button type="button" class="btn-link" id="gbBookAgainBtn" style="margin-top:18px;">
          Done / Book another inspection
        </button>
      </div>
    `;

    document.getElementById('gbDownloadBtn')?.addEventListener('click', () => {
      if (!lastRecord) return;
      const text = [
        'WATERPROOFING CARE PVT. LTD.',
        'FREE SITE INSPECTION SUMMARY',
        '-----------------------------------------',
        `Reference ID   : ${lastRecord.id}`,
        `Client Name    : ${lastRecord.name}`,
        `Mobile         : +91 ${lastRecord.phone}`,
        `Email          : ${lastRecord.email || 'N/A'}`,
        `Address Line 1 : ${lastRecord.addressLine1 || 'N/A'}`,
        `Address Line 2 : ${lastRecord.addressLine2 || 'N/A'}`,
        `PIN / City     : ${lastRecord.pincode || 'N/A'} / ${lastRecord.city}`,
        `Property Type  : ${lastRecord.propertyType}`,
        `Scope          : ${lastRecord.service}`,
        `Approx. Area   : ${lastRecord.area} sq.ft.`,
        `Estimate       : ${lastRecord.estimateRange}`,
        `Visit Slot     : ${lastRecord.preferredDate} | ${lastRecord.timeSlot}`,
        `Status         : ${lastRecord.status}`,
      ].join('\n');
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${lastRecord.id}-summary.txt`;
      a.click();
    });

    document.getElementById('gbBookAgainBtn')?.addEventListener('click', () => {
      resetModalToForm();
      closeBookingModal();
    });
  }

  function validateStep(step) {
    if (step === 1) {
      const nameEl = document.getElementById('gbName');
      const phoneEl = document.getElementById('gbPhone');
      const emailEl = document.getElementById('gbEmail');
      const name = (nameEl?.value || '').trim();
      const phone = (phoneEl?.value || '').replace(/\D/g, '');
      const email = (emailEl?.value || '').trim();

      if (name.length < 2) {
        nameEl?.focus();
        showMiniToast('Please enter your full name.', 'error');
        return false;
      }
      if (!/^[6-9]\d{9}$/.test(phone)) {
        phoneEl?.focus();
        showMiniToast('Please enter a valid 10-digit Indian mobile number.', 'error');
        return false;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailEl?.focus();
        showMiniToast('Please enter a valid email address.', 'error');
        return false;
      }
      return true;
    }

    if (step === 2) {
      const addr1El = document.getElementById('gbAddr1');
      const pinEl = document.getElementById('gbPin');
      const addr1 = (addr1El?.value || '').trim();
      const pin = (pinEl?.value || '').replace(/\D/g, '');

      if (addr1.length < 4) {
        addr1El?.focus();
        showMiniToast('Please enter your Address Line 1.', 'error');
        return false;
      }
      if (pin && pin.length !== 6) {
        pinEl?.focus();
        showMiniToast('PIN Code should be 6 digits.', 'error');
        return false;
      }
      return true;
    }

    return true;
  }

  function setStep(step) {
    currentStep = Math.max(1, Math.min(TOTAL_STEPS, step));
    const modal = document.getElementById(MODAL_ID);
    if (!modal) return;

    modal.querySelectorAll('.gb-step-pane').forEach((pane) => {
      const n = Number(pane.dataset.stepPane);
      const isCurrent = n === currentStep;
      pane.hidden = !isCurrent;
      pane.classList.toggle('active', isCurrent);
    });

    modal.querySelectorAll('.gb-step-pill').forEach((pill) => {
      const n = Number(pill.dataset.stepTarget);
      pill.classList.toggle('active', n === currentStep);
      pill.classList.toggle('done', n < currentStep);
      const numEl = pill.querySelector('.gb-step-num');
      if (numEl) numEl.textContent = n < currentStep ? '✓' : String(n);
    });

    const fill = document.getElementById('gbProgressFill');
    if (fill) {
      fill.style.width = `${(currentStep / TOTAL_STEPS) * 100}%`;
    }

    // Focus first field of the new step
    setTimeout(() => {
      if (currentStep === 1) document.getElementById('gbName')?.focus();
      if (currentStep === 2) document.getElementById('gbAddr1')?.focus();
      if (currentStep === 3) document.getElementById('gbProperty')?.focus();
    }, 60);
  }

  function resetModalToForm() {
    const form = document.getElementById('gbForm');
    if (form) form.reset();
    const dateInput = document.getElementById('gbDate');
    if (dateInput) {
      dateInput.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    }
    attachedEstimate = '';
    const banner = document.getElementById('gbEstBanner');
    if (banner) {
      banner.hidden = true;
      banner.style.display = 'none';
    }
    const estTxt = document.getElementById('gbEstText');
    if (estTxt) estTxt.textContent = '';
    document.getElementById('gbFormView').hidden = false;
    document.getElementById('gbSuccessView').hidden = true;
    setStep(1);
  }

  function openBookingModal(opts = {}) {
    ensureModalMarkup();
    // Close any other open modal first
    document.querySelectorAll('.modal.open').forEach((m) => {
      if (m.id !== MODAL_ID) m.classList.remove('open');
    });

    resetModalToForm();

    if (opts.service) {
      document.getElementById('gbService').value = matchServiceOption(opts.service);
    }
    if (opts.area) {
      document.getElementById('gbArea').value = String(Number(opts.area) || 1200);
    }
    if (opts.estimate) {
      attachedEstimate = opts.estimate;
      const banner = document.getElementById('gbEstBanner');
      if (banner) {
        banner.hidden = false;
        banner.style.display = 'flex';
      }
      document.getElementById('gbEstText').textContent =
        `${matchServiceOption(opts.service)} · ${opts.area || 1200} sq.ft. · ${opts.estimate}`;
    }

    const modal = document.getElementById(MODAL_ID);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('gbName')?.focus(), 120);
  }

  function closeBookingModal() {
    const modal = document.getElementById(MODAL_ID);
    if (!modal) return;
    modal.classList.remove('open');
    if (!document.querySelector('.modal.open')) {
      document.body.style.overflow = '';
    }
  }

  window.openBookingModal = openBookingModal;
  window.closeBookingModal = closeBookingModal;

  // Intercept every "Book Inspection" / CTA link across all pages cleanly
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('a[href^="/contact.html"], [data-open-booking]');
    if (!trigger) return;

    // Allow plain "Contact" links in nav/footer to still open /contact.html
    const txt = (trigger.textContent || '').trim().toLowerCase();
    const isContactNav = txt === 'contact' || txt === 'contact us' || txt === 'full inspection form';
    if (!trigger.hasAttribute('data-open-booking') && isContactNav) return;

    const href = trigger.getAttribute('href') || '';
    if (href.startsWith('/contact.html') || trigger.hasAttribute('data-open-booking')) {
      e.preventDefault();
      // Close mobile drawer if open
      const drawer = document.getElementById('mobileDrawer');
      if (drawer) {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
      }

      let opts = {
        service: trigger.dataset.service || '',
        area: trigger.dataset.area || '',
        estimate: trigger.dataset.estimate || '',
      };

      if (href.includes('?')) {
        const params = new URLSearchParams(href.split('?')[1]);
        opts.service = params.get('service') || opts.service;
        opts.area = params.get('area') || opts.area;
        opts.estimate = params.get('est') || opts.estimate;
      }

      openBookingModal(opts);
    }
  });

  // Also ensure modal DOM exists right away after load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureModalMarkup);
  } else {
    ensureModalMarkup();
  }
})();
