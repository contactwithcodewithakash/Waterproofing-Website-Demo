'use strict';

/* ============================================================
   Waterproofing Care — Internal Lead CRM Logic
   ============================================================ */

const STATUSES = ['New', 'Contacted', 'Site Visited', 'Quoted', 'Won', 'Closed'];
let inspectionsCache = [];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg, type = 'info') {
  const wrap = document.getElementById('toastContainer');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function fmtDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return String(iso || '');
  }
}

function statusClass(status) {
  return `status-${String(status || 'New').replace(/\s+/g, '-')}`;
}

async function loadStats() {
  const res = await fetch('/api/stats');
  const s = await res.json();
  document.getElementById('kpiTotalInsp').textContent = s.totalInspections;
  document.getElementById('kpiNewInsp').textContent = `${s.newInspections} awaiting contact`;
  document.getElementById('kpiWon').textContent = s.wonInspections;
  document.getElementById('kpiCallbacks').textContent = s.activeCallbacks;
  document.getElementById('kpiRating').textContent = `${s.avgRating} / 5`;
  document.getElementById('kpiSubs').textContent = `${s.subscribers} newsletter emails`;
}

async function loadInspections() {
  const q = document.getElementById('inspSearch').value.trim();
  const status = document.getElementById('inspStatusFilter').value;
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (status && status !== 'All') params.set('status', status);

  const res = await fetch(`/api/inspections?${params.toString()}`);
  const { items = [] } = await res.json();
  inspectionsCache = items;

  document.getElementById('inspCountText').textContent = `Showing ${items.length} lead(s)`;
  const tbody = document.getElementById('inspTableBody');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No inspection bookings match your filter.</td></tr>';
    return;
  }

  tbody.innerHTML = items
    .map((item) => {
      const options = STATUSES.map(
        (st) => `<option value="${st}" ${item.status === st ? 'selected' : ''}>${st}</option>`
      ).join('');
      return `
        <tr>
          <td>
            <div class="ref-code">${escapeHtml(item.id)}</div>
            <small style="color:var(--ink-500);">${fmtDate(item.createdAt)}</small>
          </td>
          <td>
            <strong>${escapeHtml(item.name)}</strong><br/>
            <a href="tel:+91${escapeHtml(item.phone)}" style="color:var(--cobalt-600);font-size:0.82rem;font-weight:700;">+91 ${escapeHtml(item.phone)}</a><br/>
            <small style="color:var(--ink-500);">${escapeHtml(item.email || 'No email')}</small>
          </td>
          <td>
            <strong>${escapeHtml(item.city || 'Pune')}</strong><br/>
            ${item.addressLine1 ? `<small style="color:var(--ink-700);display:block;max-width:210px;">${escapeHtml(item.addressLine1)}${item.addressLine2 ? `, ${escapeHtml(item.addressLine2)}` : ''}</small>` : ''}
            <small style="color:var(--ink-500);">PIN: ${escapeHtml(item.pincode || '—')} · ${escapeHtml(item.propertyType)}</small>
          </td>
          <td>
            <strong>${escapeHtml(item.service)}</strong><br/>
            <small style="color:var(--ink-600);">${Number(item.area || 0).toLocaleString('en-IN')} sq.ft. · ${escapeHtml(item.estimateRange)}</small>
          </td>
          <td style="white-space:nowrap;">
            ${escapeHtml(item.preferredDate || '—')}<br/>
            <small style="color:var(--ink-500);">${escapeHtml(item.timeSlot || '')}</small>
          </td>
          <td>
            <select class="status-select ${statusClass(item.status)}" data-insp-status="${escapeHtml(item.id)}">
              ${options}
            </select>
          </td>
          <td>
            <div class="action-row">
              <button type="button" class="icon-btn" data-view-lead="${escapeHtml(item.id)}">Notes</button>
              <button type="button" class="icon-btn danger" data-del-insp="${escapeHtml(item.id)}">Delete</button>
            </div>
          </td>
        </tr>`;
    })
    .join('');
}

async function loadCallbacks() {
  const res = await fetch('/api/callbacks');
  const { items = [] } = await res.json();
  const tbody = document.getElementById('cbTableBody');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No callback requests yet.</td></tr>';
    return;
  }

  tbody.innerHTML = items
    .map((c) => {
      const opts = ['New', 'Contacted', 'Closed']
        .map((st) => `<option value="${st}" ${c.status === st ? 'selected' : ''}>${st}</option>`)
        .join('');
      return `
        <tr>
          <td><span class="ref-code">${escapeHtml(c.id)}</span><br/><small style="color:var(--ink-500);">${fmtDate(c.createdAt)}</small></td>
          <td><strong>${escapeHtml(c.name)}</strong></td>
          <td><a href="tel:+91${escapeHtml(c.phone)}" style="color:var(--cobalt-600);font-size:0.82rem;font-weight:700;">+91 ${escapeHtml(c.phone)}</a></td>
          <td>${escapeHtml(c.issue)}</td>
          <td><span class="project-pill" style="background:var(--amber-100);color:#92400e;">${escapeHtml(c.urgency)}</span></td>
          <td><select class="status-select ${statusClass(c.status)}" data-cb-status="${escapeHtml(c.id)}">${opts}</select></td>
          <td><button type="button" class="icon-btn danger" data-del-cb="${escapeHtml(c.id)}">Delete</button></td>
        </tr>`;
    })
    .join('');
}

async function loadReviews() {
  const res = await fetch('/api/reviews?all=1');
  const { items = [] } = await res.json();
  const tbody = document.getElementById('revTableBody');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No reviews found.</td></tr>';
    return;
  }

  tbody.innerHTML = items
    .map(
      (r) => `
      <tr>
        <td><strong>${escapeHtml(r.name)}</strong><br/><small style="color:var(--ink-500);">${escapeHtml(r.city)} · ${escapeHtml(r.date)}</small></td>
        <td style="color:#f59e0b;font-weight:700;">${'★'.repeat(Number(r.rating || 5))}</td>
        <td>${escapeHtml(r.service)}</td>
        <td style="max-width:300px;">${escapeHtml(r.comment)}</td>
        <td>
          <span class="project-pill" style="background:${r.approved !== false ? 'var(--green-100)' : 'var(--cloud)'};color:${r.approved !== false ? 'var(--green-700)' : 'var(--ink-600)'};">
            ${r.approved !== false ? 'Published' : 'Hidden'}
          </span>
        </td>
        <td>
          <div class="action-row">
            <button type="button" class="icon-btn" data-toggle-rev="${escapeHtml(r.id)}" data-approved="${r.approved !== false ? '1' : '0'}">
              ${r.approved !== false ? 'Hide' : 'Publish'}
            </button>
            <button type="button" class="icon-btn danger" data-del-rev="${escapeHtml(r.id)}">Delete</button>
          </div>
        </td>
      </tr>`
    )
    .join('');
}

async function loadNewsletter() {
  const res = await fetch('/api/newsletter');
  const { items = [] } = await res.json();
  const tbody = document.getElementById('nlTableBody');
  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty-state">No newsletter subscribers yet.</td></tr>';
    return;
  }

  tbody.innerHTML = items
    .map(
      (n) => `
      <tr>
        <td><span class="ref-code">${escapeHtml(n.id)}</span></td>
        <td><strong>${escapeHtml(n.email)}</strong></td>
        <td>${fmtDate(n.createdAt)}</td>
        <td><button type="button" class="icon-btn danger" data-del-nl="${escapeHtml(n.id)}">Remove</button></td>
      </tr>`
    )
    .join('');
}

function openLeadModal(id) {
  const item = inspectionsCache.find((x) => x.id === id);
  if (!item) return;
  document.getElementById('leadModalTitle').textContent = `${item.id} — ${item.name}`;
  document.getElementById('leadModalBody').innerHTML = `
    ${item.addressLine1 ? `<p style="font-size:0.88rem;color:var(--ink-950);margin-bottom:8px;"><strong>Site Address:</strong> ${escapeHtml(item.addressLine1)}${item.addressLine2 ? `, ${escapeHtml(item.addressLine2)}` : ''}${item.pincode ? ` (${escapeHtml(item.pincode)})` : ''}</p>` : ''}
    <p style="font-size:0.9rem;color:var(--ink-700);margin-bottom:10px;"><strong>Issue Description:</strong> ${escapeHtml(item.message || 'No additional notes provided.')}</p>
    <p style="font-size:0.86rem;color:var(--ink-500);margin-bottom:14px;">Estimate attached: <strong>${escapeHtml(item.estimateRange)}</strong></p>
    <form id="notesForm" style="display:flex;flex-direction:column;gap:12px;">
      <label style="font-size:0.8rem;font-weight:700;color:var(--ink-950);">Internal Engineer Notes</label>
      <textarea id="leadNotesInput" rows="4" style="padding:10px 12px;border:1.5px solid var(--line-strong);background:var(--cloud);border-radius:10px;">${escapeHtml(item.notes || '')}</textarea>
      <button type="submit" class="btn btn-primary btn-block">Save Notes</button>
    </form>
  `;
  document.getElementById('leadModal').classList.add('open');
  document.getElementById('notesForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const notes = document.getElementById('leadNotesInput').value.trim();
    const res = await fetch(`/api/inspections/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes }),
    });
    if (res.ok) {
      showToast('Engineer notes saved.', 'success');
      document.getElementById('leadModal').classList.remove('open');
      loadInspections();
    } else {
      showToast('Failed to save notes.', 'error');
    }
  });
}

async function refreshAll() {
  await Promise.all([loadStats(), loadInspections(), loadCallbacks(), loadReviews(), loadNewsletter()]);
}

document.addEventListener('DOMContentLoaded', () => {
  refreshAll();

  document.getElementById('refreshAllBtn')?.addEventListener('click', () => {
    refreshAll();
    showToast('Dashboard updated.', 'info');
  });

  // Add Manual Lead Modal
  const addModal = document.getElementById('addLeadModal');
  document.getElementById('openAddLeadBtn')?.addEventListener('click', () => addModal?.classList.add('open'));
  document.querySelectorAll('[data-close-add]').forEach((el) =>
    el.addEventListener('click', () => addModal?.classList.remove('open'))
  );
  document.getElementById('addLeadForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      phone: String(fd.get('phone') || '').replace(/\D/g, ''),
      addressLine1: String(fd.get('addressLine1') || '').trim(),
      addressLine2: String(fd.get('addressLine2') || '').trim(),
      city: String(fd.get('city') || '').trim() || 'Pune',
      propertyType: String(fd.get('propertyType') || ''),
      service: String(fd.get('service') || ''),
      area: Number(fd.get('area') || 1000),
      message: String(fd.get('message') || '').trim(),
      estimateRange: 'Pending site visit',
    };
    const res = await fetch('/api/inspections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok) {
      form.reset();
      addModal?.classList.remove('open');
      showToast(`Added manual lead ${data.item.id}`, 'success');
      refreshAll();
    } else {
      showToast(data.error || 'Could not save lead.', 'error');
    }
  });

  // Tabs
  document.querySelectorAll('.admin-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      ['inspections', 'callbacks', 'reviews', 'newsletter'].forEach((name) => {
        document.getElementById(`tab-${name}`).hidden = name !== btn.dataset.tab;
      });
    });
  });

  // Search & filter
  let debounceTimer;
  document.getElementById('inspSearch')?.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(loadInspections, 200);
  });
  document.getElementById('inspStatusFilter')?.addEventListener('change', loadInspections);

  // Close modal
  document.querySelectorAll('[data-close-lead]').forEach((el) => {
    el.addEventListener('click', () => document.getElementById('leadModal').classList.remove('open'));
  });

  // Delegated changes
  document.addEventListener('change', async (e) => {
    const inspSel = e.target.closest('[data-insp-status]');
    if (inspSel) {
      const id = inspSel.dataset.inspStatus;
      const status = inspSel.value;
      const res = await fetch(`/api/inspections/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        inspSel.className = `status-select ${statusClass(status)}`;
        showToast(`Updated ${id} → ${status}`, 'success');
        loadStats();
      }
    }

    const cbSel = e.target.closest('[data-cb-status]');
    if (cbSel) {
      const id = cbSel.dataset.cbStatus;
      const status = cbSel.value;
      const res = await fetch(`/api/callbacks/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        cbSel.className = `status-select ${statusClass(status)}`;
        showToast(`Callback ${id} → ${status}`, 'success');
        loadStats();
      }
    }
  });

  // Delegated clicks
  document.addEventListener('click', async (e) => {
    const viewBtn = e.target.closest('[data-view-lead]');
    if (viewBtn) return openLeadModal(viewBtn.dataset.viewLead);

    const delInsp = e.target.closest('[data-del-insp]');
    if (delInsp) {
      const id = delInsp.dataset.delInsp;
      if (!confirm(`Delete inspection lead ${id}?`)) return;
      const res = await fetch(`/api/inspections/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        showToast(`Deleted ${id}`, 'info');
        loadInspections();
        loadStats();
      }
    }

    const delCb = e.target.closest('[data-del-cb]');
    if (delCb) {
      const id = delCb.dataset.delCb;
      if (!confirm(`Delete callback ${id}?`)) return;
      const res = await fetch(`/api/callbacks/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        showToast(`Deleted ${id}`, 'info');
        loadCallbacks();
        loadStats();
      }
    }

    const togRev = e.target.closest('[data-toggle-rev]');
    if (togRev) {
      const id = togRev.dataset.toggleRev;
      const nextApproved = togRev.dataset.approved !== '1';
      const res = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approved: nextApproved }),
      });
      if (res.ok) {
        showToast(nextApproved ? 'Review published.' : 'Review hidden from public site.', 'success');
        loadReviews();
      }
    }

    const delRev = e.target.closest('[data-del-rev]');
    if (delRev) {
      const id = delRev.dataset.delRev;
      if (!confirm(`Delete review ${id}?`)) return;
      const res = await fetch(`/api/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Review deleted.', 'info');
        loadReviews();
        loadStats();
      }
    }

    const delNl = e.target.closest('[data-del-nl]');
    if (delNl) {
      const id = delNl.dataset.delNl;
      const res = await fetch(`/api/newsletter/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Subscriber removed.', 'info');
        loadNewsletter();
        loadStats();
      }
    }
  });
});
