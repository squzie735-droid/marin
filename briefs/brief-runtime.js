// Shared Runtime for West Marin 4-Page Realtor Pre-Escrow Briefs
(function () {
  const params = new URLSearchParams(window.location.search);
  const mode = (params.get('mode') || 'preview').toLowerCase().trim();
  const key = (params.get('k') || params.get('key') || '').toLowerCase().trim();
  const isLive = (mode === 'live' && (key === 'marin26' || key === 'mwpa26' || key === 'live26'));

  // Configure Watermark
  const wm = document.getElementById('brief-watermark');
  const statusEl = document.getElementById('bar-mode-status');
  if (wm) {
    if (isLive) {
      wm.classList.add('wm-off');
      if (statusEl) statusEl.textContent = 'CLEAN BROKER EDITION • PRINT-READY 4-PAGE PDF';
    } else {
      const inner = wm.querySelector('.brief-wm-inner');
      const brokerName = document.body.getAttribute('data-broker') || 'BROKER PREVIEW';
      const lineTxt = `PREVIEW FOR ${brokerName.toUpperCase()} — THURSDAY TOUR BUYER BRIEF ($400 UNLOCK)   •   `;
      if (inner) {
        for (let i = 0; i < 13; i++) {
          const d = document.createElement('div');
          d.className = 'brief-wm-line';
          d.textContent = lineTxt.repeat(4);
          inner.appendChild(d);
        }
      }
      if (statusEl) statusEl.textContent = 'PREVIEW WATERMARK ACTIVE • CLICK ANY YELLOW FIELD TO EDIT';
    }
  }

  // Optional instant URL param overrides for 2-minute County Record injection (?apn=...&permits=...&flood=...&wui=...)
  const fieldMap = {
    apn: 'field-apn',
    living: 'field-living',
    permits: 'field-permits',
    flood: 'field-flood',
    wui: 'field-wui'
  };
  Object.keys(fieldMap).forEach(paramKey => {
    const val = params.get(paramKey);
    if (val) {
      const el = document.getElementById(fieldMap[paramKey]);
      if (el) el.textContent = val;
    }
  });
})();
