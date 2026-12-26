/* ============================================
   2026 Rückblick & 2027 Bucket List — Logic
   ============================================ */

const STORAGE_KEYS = {
  bucket: 'bucketlist_2027_items_v2',
  trailFavs: 'recap_2026_trail_favs_v1',
};

const CATEGORY_LABELS = {
  laufen: 'Laufen & Trail',
  'bike-berge': 'Gravel & Berge',
  reisen: 'Reisen',
  leben: 'Erlebnis & Neues',
  menschen: 'Menschen & Feste',
};

/* --- 2026 Recap Archive (Exakte Momente) --- */
const RECAP_2026 = [
  {
    id: 'japan',
    category: 'reisen',
    tagLabel: 'Reisen',
    title: 'Japan-Reise',
    description: 'Osaka, Kyoto, Tokio, Mt. Fuji, Shirakawa-go & Azumino.',
  },
  {
    id: 'hm-pb',
    category: 'laufen',
    tagLabel: 'Laufen & Trail',
    title: 'Bestzeit Halbmarathon < 2h',
    description: 'Unter zwei Stunden beim SportScheck Halbmarathon ins Ziel gelaufen.',
  },
  {
    id: 'hm-allgaeu',
    category: 'laufen',
    tagLabel: 'Laufen & Trail',
    title: 'Halbmarathon Allgäu',
    description: '21,1 Kilometer mit Alpenpanorama und echter Wettkampf-Energie.',
  },
  {
    id: 'lauftrainer',
    category: 'laufen',
    tagLabel: 'Laufen & Trail',
    title: 'Lauftrainer-Ausbildung',
    description: 'Die Leidenschaft fürs Laufen vertieft und offiziell weiterentwickelt.',
  },
  {
    id: 'b2run',
    category: 'laufen',
    tagLabel: 'Laufen & Trail',
    title: 'B2Run',
    description: 'Gemeinsam mit dem Team an der Startlinie – Stimmung bis zum Schluss.',
  },
  {
    id: 'trails-summary',
    category: 'laufen',
    tagLabel: 'Laufen & Trail',
    title: '11 Trail Runs in einer Saison',
    description: 'Von Mammut-Trail und Wank über Neon Lights bis zum Nikolaus-Trail.',
  },
  {
    id: 'gravel-bike',
    category: 'bike-berge',
    tagLabel: 'Bike & Berge',
    title: 'Erstes Gravel Bike gekauft',
    description: 'Ein neues Kapitel auf Schotterwegen, Forststraßen und Pässen.',
  },
  {
    id: 'bikepacking-isar',
    category: 'bike-berge',
    tagLabel: 'Bike & Berge',
    title: 'Bikepacking zum Isar-Ursprung',
    description: 'Das allererste Mal mit Taschen am Rad losgefahren – Ziel: Isar-Ursprung.',
  },
  {
    id: 'ostlerhuette',
    category: 'bike-berge',
    tagLabel: 'Bike & Berge',
    title: 'Übernachtung Ostlerhütte',
    description: 'Sonnenuntergang, Bergluft und eine unvergessliche Nacht auf der Hütte.',
  },
  {
    id: 'koblenz',
    category: 'reisen',
    tagLabel: 'Reisen',
    title: 'Trip nach Koblenz',
    description: 'Kurztrip an Rhein und Mosel – neue Ecken, gute Zeit.',
  },
  {
    id: 'freiburg',
    category: 'reisen',
    tagLabel: 'Reisen',
    title: 'Trip nach Freiburg',
    description: 'Schwarzwald-Flair, Altstadtgassen und entspannte Tage im Süden.',
  },
  {
    id: 'hochzeit-bonn',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'Hochzeit in Bonn',
    description: 'Gefeiert, angestoßen und gemeinsame Erinnerungen gesammelt.',
  },
  {
    id: 'hochzeit-2',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'Hochzeit von Freunden',
    description: 'Ein rundum schöner Tag voller Lachen und guter Musik.',
  },
  {
    id: 'hochzeit-3',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'Hochzeit im Freundeskreis',
    description: 'Die dritte Hochzeit des Jahres – ein weiteres Highlight im Kalender.',
  },
  {
    id: 'superbloom',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'Alleine auf dem Superbloom',
    description: 'Einfach losgezogen, Musik gehört und den Festivaltag ganz für mich genossen.',
  },
  {
    id: 'haus-einweihung',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'Haus-Einweihung bei Freunden',
    description: 'Gemeinsam auf das neue Zuhause angestoßen.',
  },
  {
    id: 'retainer',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'Keinen Retainer mehr',
    description: 'Ein langer Meilenstein abgehakt – endlich geschafft.',
  },
  {
    id: '3d-fleisch',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'Erstes Mal 3D-gedrucktes Fleisch',
    description: 'Kulinarisches Experiment ausprobiert und von der Liste gestrichen.',
  },
  {
    id: 'bmw-i3',
    category: 'leben',
    tagLabel: 'Menschen & Momente',
    title: 'BMW i3 Premiere',
    description: 'Live bei der Premiere dabei gewesen.',
  },
];

/* --- 2026 Trail Runs (alle 11 Läufe) --- */
const TRAIL_RUNS_2026 = [
  { id: 'mammut-1', name: 'Mammut-Trail (1)', tag: 'Mammut' },
  { id: 'mammut-2', name: 'Mammut-Trail (2)', tag: 'Mammut' },
  { id: 'wank', name: 'Wank', tag: 'Gipfel' },
  { id: 'community-trail', name: 'Community-Trailrun', tag: 'Community' },
  { id: 'neon-lights', name: 'Neon Lights', tag: 'Nachtlauf' },
  { id: 'nikolaus', name: 'Nikolaus', tag: 'Winter' },
  { id: 'neureuth', name: 'Neureuth', tag: 'Tegernsee' },
  { id: 'schliersee-tegernsee', name: 'Schliersee – Tegernsee', tag: 'Traverse' },
  { id: 'women-itra', name: 'Women ITRA', tag: 'Trail Race' },
  { id: 'vivo-barefoot', name: 'Vivobarefoot', tag: 'Community' },
  { id: 'trail-fries', name: 'Trail & Fries', tag: 'Community' },
];

/* --- Bucket List 2027 --- */
const DEFAULT_BUCKET_2027 = [
  {
    id: 'bl-2027-iatf',
    title: 'IATF Innsbruck',
    category: 'laufen',
    season: 'Frühling',
    note: 'Innsbruck Alpine Trailrun Festival – Sportliches Highlight 2027.',
    done: false,
  },
  {
    id: 'bl-2027-gardasee',
    title: 'Gardasee 42k',
    category: 'laufen',
    season: 'Frühling',
    note: '42 Kilometer am Gardasee.',
    done: false,
  },
  {
    id: 'bl-2027-slowenien',
    title: 'Bikepacking in Slowenien',
    category: 'bike-berge',
    season: 'Sommer',
    note: 'Sportliches Abenteuer auf zwei Rädern.',
    done: false,
  },
  {
    id: 'bl-2027-schweden',
    title: 'Natururlaub in Schweden',
    category: 'reisen',
    season: 'Sommer',
    note: 'Abschalten, draußen sein und Weite genießen.',
    done: false,
  },
  {
    id: 'bl-2027-bamberg',
    title: 'Wochenendtrip nach Bamberg',
    category: 'reisen',
    season: 'Ganzjährig',
    note: 'Wochenendtrip.',
    done: false,
  },
  {
    id: 'bl-2027-bayreuth',
    title: 'Wochenendtrip nach Bayreuth',
    category: 'reisen',
    season: 'Ganzjährig',
    note: 'Wochenendtrip.',
    done: false,
  },
  {
    id: 'bl-2027-ulm',
    title: 'Wochenendtrip nach Ulm',
    category: 'reisen',
    season: 'Ganzjährig',
    note: 'Wochenendtrip.',
    done: false,
  },
  {
    id: 'bl-2027-prag',
    title: 'Wochenendtrip nach Prag',
    category: 'reisen',
    season: 'Ganzjährig',
    note: 'Wochenendtrip.',
    done: false,
  },
  {
    id: 'bl-2027-tuebingen',
    title: 'Wochenendtrip nach Tübingen',
    category: 'reisen',
    season: 'Ganzjährig',
    note: 'Wochenendtrip.',
    done: false,
  },
  {
    id: 'bl-2027-rafting',
    title: 'Rafting',
    category: 'leben',
    season: 'Sommer',
    note: 'Sportliches Wasserabenteuer.',
    done: false,
  },
  {
    id: 'bl-2027-skilanglauf',
    title: 'Skilanglauf',
    category: 'bike-berge',
    season: 'Winter',
    note: 'Sportliches Ziel für den Winter.',
    done: false,
  },
];

/* --- State --- */
let state = {
  recapFilter: 'alle',
  bucketCatFilter: 'alle',
  bucketStatusFilter: 'alle',
  bucketGroupMode: 'liste',
  bucketSearch: '',
  items: loadFromStorage(STORAGE_KEYS.bucket, DEFAULT_BUCKET_2027),
  trailFavs: loadFromStorage(STORAGE_KEYS.trailFavs, ['schliersee-tegernsee', 'neon-lights']),
};

/* --- Storage Helpers --- */
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors silently
  }
}

/* --- Toast Feedback (optional Undo action) --- */
let toastTimer = null;
function showToast(message, options = {}) {
  const el = document.getElementById('toast');
  if (!el) return;

  el.innerHTML = '';
  const textSpan = document.createElement('span');
  textSpan.textContent = message;
  el.appendChild(textSpan);

  if (typeof options.onUndo === 'function') {
    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'toast-undo';
    undoBtn.textContent = 'Rückgängig';
    undoBtn.addEventListener('click', () => {
      options.onUndo();
      el.classList.add('hidden');
      clearTimeout(toastTimer);
    });
    el.appendChild(undoBtn);
  }

  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  const duration = options.onUndo ? 4500 : 2600;
  toastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, duration);
}

/* --- Warm Confetti Burst --- */
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  const colors = ['#c44b31', '#2c4f3e', '#c8923e', '#efe9de', '#6d4c55'];
  const pieces = Array.from({ length: 48 }, () => ({
    x: width * (0.25 + Math.random() * 0.5),
    y: height * 0.45,
    vx: (Math.random() - 0.5) * 9,
    vy: -Math.random() * 9 - 3,
    size: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    alpha: 1,
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.26;
      p.rotation += p.vRot;
      if (frame > 35) p.alpha -= 0.025;
      if (p.alpha > 0 && p.y < height + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    }
    frame += 1;
    if (alive && frame < 110) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  }
  requestAnimationFrame(animate);
}

/* --- Render 2026 Recap --- */
function renderRecap() {
  const grid = document.getElementById('recap-grid');
  if (!grid) return;

  const filtered =
    state.recapFilter === 'alle'
      ? RECAP_2026
      : RECAP_2026.filter((item) => item.category === state.recapFilter);

  grid.innerHTML = filtered
    .map(
      (item, idx) => {
        const isWide =
          state.recapFilter === 'alle' &&
          (item.id === 'japan' || item.id === 'trails-summary');
        return `
      <article class="recap-card ${isWide ? 'recap-card-wide' : ''}">
        <div class="recap-meta">
          <span class="tag tag-${item.category}">${escapeHtml(item.tagLabel)}</span>
          <span class="recap-number">${String(idx + 1).padStart(2, '0')}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `;
      }
    )
    .join('');
}

/* --- Render 2026 Trail Log --- */
function renderTrails() {
  const list = document.getElementById('trail-list');
  if (!list) return;

  list.innerHTML = TRAIL_RUNS_2026.map((run, idx) => {
    const isFav = state.trailFavs.includes(run.id);
    return `
      <li class="trail-item">
        <button
          type="button"
          class="trail-btn ${isFav ? 'favorite' : ''}"
          data-trail-id="${run.id}"
          aria-pressed="${isFav}"
          id="trail-btn-${run.id}"
        >
          <span class="trail-left">
            <span class="trail-idx">${String(idx + 1).padStart(2, '0')}</span>
            <span class="trail-name">${escapeHtml(run.name)}</span>
          </span>
          <span class="trail-right">
            <span class="trail-tag">${escapeHtml(run.tag)}</span>
            <span class="trail-star" aria-hidden="true">${isFav ? '★' : '☆'}</span>
          </span>
        </button>
      </li>
    `;
  }).join('');

  list.querySelectorAll('.trail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.trailId;
      if (state.trailFavs.includes(id)) {
        state.trailFavs = state.trailFavs.filter((item) => item !== id);
      } else {
        state.trailFavs.push(id);
      }
      saveToStorage(STORAGE_KEYS.trailFavs, state.trailFavs);
      renderTrails();
    });
  });
}

/* --- Render Bucket List 2027 --- */
function getFilteredBucketItems() {
  const q = state.bucketSearch.trim().toLowerCase();
  return state.items.filter((item) => {
    const matchCat =
      state.bucketCatFilter === 'alle' || item.category === state.bucketCatFilter;
    const matchStatus =
      state.bucketStatusFilter === 'alle' ||
      (state.bucketStatusFilter === 'offen' && !item.done) ||
      (state.bucketStatusFilter === 'erledigt' && item.done);
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.note && item.note.toLowerCase().includes(q)) ||
      (item.season && item.season.toLowerCase().includes(q));
    return matchCat && matchStatus && matchSearch;
  });
}

function updateProgress() {
  const total = state.items.length;
  const completed = state.items.filter((i) => i.done).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const countEl = document.getElementById('progress-count');
  const fillEl = document.getElementById('progress-bar-fill');
  const trackEl = document.getElementById('progress-bar-track');
  const subEl = document.getElementById('progress-sub');

  if (countEl) countEl.textContent = `${completed} / ${total}`;
  if (fillEl) fillEl.style.width = `${percent}%`;
  if (trackEl) trackEl.setAttribute('aria-valuenow', String(percent));

  if (subEl) {
    if (total === 0) {
      subEl.textContent = 'Noch leer – füge dein erstes Ziel hinzu';
    } else if (completed === 0) {
      subEl.textContent = 'Bereit für ein neues Jahr voller Geschichten';
    } else if (completed === total) {
      subEl.textContent = '100 % geschafft – was für ein Jahr!';
    } else {
      subEl.textContent = `${percent} % abgehakt · ${total - completed} noch offen`;
    }
  }
}

function renderBucketList() {
  const list = document.getElementById('bucket-list');
  const empty = document.getElementById('bucket-empty');
  if (!list || !empty) return;

  updateProgress();

  const filtered = getFilteredBucketItems();
  // Sort open items first, then completed
  const sorted = [...filtered].sort((a, b) => Number(a.done) - Number(b.done));

  if (sorted.length === 0) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  list.innerHTML = sorted
    .map((item) => {
      const catLabel = CATEGORY_LABELS[item.category] || 'Erlebnis';
      return `
        <li class="bucket-item ${item.done ? 'done' : ''}" data-id="${escapeHtml(item.id)}">
          <button
            type="button"
            class="check-btn"
            data-action="toggle"
            aria-label="${item.done ? 'Als offen markieren' : 'Als erledigt markieren'}: ${escapeHtml(item.title)}"
            aria-pressed="${item.done}"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="3 8.5 6.5 12 13 4.5"></polyline>
            </svg>
          </button>
          <div class="bucket-body">
            <div class="bucket-top-row">
              <span class="tag tag-${escapeHtml(item.category)}">${escapeHtml(catLabel)}</span>
              ${item.season ? `<span class="season-label">${escapeHtml(item.season)}</span>` : ''}
            </div>
            <p class="bucket-title">${escapeHtml(item.title)}</p>
            ${item.note ? `<p class="bucket-note">${escapeHtml(item.note)}</p>` : ''}
          </div>
          <div class="bucket-actions">
            <button type="button" class="icon-btn" data-action="edit" aria-label="Bearbeiten">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
              </svg>
            </button>
          </div>
        </li>
      `;
    })
    .join('');
}

/* --- CRUD Actions --- */
function addBucketItem(title, category, season, note) {
  const item = {
    id: 'item-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    title: title.trim(),
    category,
    season,
    note: note.trim(),
    done: false,
  };
  state.items.unshift(item);
  saveToStorage(STORAGE_KEYS.bucket, state.items);
  renderBucketList();
  showToast('Zur Bucket List 2027 hinzugefügt');
}

function toggleBucketItem(id) {
  const target = state.items.find((i) => i.id === id);
  if (!target) return;
  target.done = !target.done;
  saveToStorage(STORAGE_KEYS.bucket, state.items);
  renderBucketList();
  if (target.done) {
    triggerConfetti();
    showToast('Abgehakt – stark!');
  }
}

function updateBucketItem(id, updates) {
  const idx = state.items.findIndex((i) => i.id === id);
  if (idx === -1) return;
  state.items[idx] = { ...state.items[idx], ...updates };
  saveToStorage(STORAGE_KEYS.bucket, state.items);
  renderBucketList();
  showToast('Änderungen gespeichert');
}

function deleteBucketItem(id) {
  state.items = state.items.filter((i) => i.id !== id);
  saveToStorage(STORAGE_KEYS.bucket, state.items);
  renderBucketList();
  showToast('Eintrag gelöscht');
}

/* --- Edit Modal --- */
const editModal = document.getElementById('edit-modal');
function openEditModal(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item || !editModal) return;
  document.getElementById('edit-id').value = item.id;
  document.getElementById('edit-title').value = item.title;
  document.getElementById('edit-category').value = item.category;
  document.getElementById('edit-season').value = item.season || 'Ganzjährig';
  document.getElementById('edit-note').value = item.note || '';
  editModal.classList.remove('hidden');
  document.getElementById('edit-title').focus();
}

function closeEditModal() {
  if (editModal) editModal.classList.add('hidden');
}

/* --- Export / Import / Reset --- */
function exportBucketList() {
  const payload = {
    exportedAt: new Date().toISOString(),
    year: 2027,
    items: state.items,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bucket-list-2027.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('JSON-Backup heruntergeladen');
}

function importBucketList(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const incoming = Array.isArray(parsed) ? parsed : parsed.items;
      if (!Array.isArray(incoming)) throw new Error('Ungültiges Format');
      state.items = incoming
        .filter((i) => i && typeof i.title === 'string' && i.title.trim())
        .map((i) => ({
          id: i.id || 'imp-' + Math.random().toString(36).slice(2, 8),
          title: i.title.trim(),
          category: CATEGORY_LABELS[i.category] ? i.category : 'leben',
          season: i.season || 'Ganzjährig',
          note: typeof i.note === 'string' ? i.note.trim() : '',
          done: Boolean(i.done),
        }));
      saveToStorage(STORAGE_KEYS.bucket, state.items);
      renderBucketList();
      showToast(`${state.items.length} Einträge importiert`);
    } catch {
      showToast('Datei konnte nicht gelesen werden');
    }
  };
  reader.readAsText(file);
}

/* --- Escape HTML Helper --- */
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

/* --- Scroll UI (Header + Progress Bar + Reveals) --- */
function initScrollUI() {
  const header = document.querySelector('.site-header');
  const progressBar = document.getElementById('scroll-progress-bar');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 48);
    }
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
}

/* --- Wire Events --- */
function initEvents() {
  // Recap filter tabs
  const recapFilters = document.getElementById('recap-filters');
  if (recapFilters) {
    recapFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-tab');
      if (!btn) return;
      recapFilters.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      state.recapFilter = btn.dataset.filter;
      renderRecap();
    });
  }

  // Bucket List category filter tabs
  const bucketCatFilters = document.getElementById('bucket-cat-filters');
  if (bucketCatFilters) {
    bucketCatFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-tab');
      if (!btn) return;
      bucketCatFilters.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      state.bucketCatFilter = btn.dataset.cat;
      renderBucketList();
    });
  }

  // Bucket List group, status & search
  const groupSelect = document.getElementById('bucket-group-filter');
  if (groupSelect) {
    groupSelect.addEventListener('change', (e) => {
      state.bucketGroupMode = e.target.value;
      renderBucketList();
    });
  }

  const statusSelect = document.getElementById('bucket-status-filter');
  if (statusSelect) {
    statusSelect.addEventListener('change', (e) => {
      state.bucketStatusFilter = e.target.value;
      renderBucketList();
    });
  }

  const searchInput = document.getElementById('bucket-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.bucketSearch = e.target.value;
      renderBucketList();
    });
  }

  document.getElementById('btn-reset-filters')?.addEventListener('click', resetBucketFilters);

  // Collapsible Add Details Toggle
  const toggleDetailsBtn = document.getElementById('toggle-add-details');
  const addMeta = document.getElementById('add-form-meta');
  if (toggleDetailsBtn && addMeta) {
    toggleDetailsBtn.addEventListener('click', () => {
      const isCollapsed = addMeta.classList.toggle('collapsed');
      toggleDetailsBtn.setAttribute('aria-expanded', String(!isCollapsed));
      toggleDetailsBtn.textContent = isCollapsed ? '+ Details' : '− Details';
    });
  }

  // Add item form
  const addForm = document.getElementById('add-bucket-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('new-title');
      const catInput = document.getElementById('new-category');
      const seasonInput = document.getElementById('new-season');
      const noteInput = document.getElementById('new-note');
      if (!titleInput.value.trim()) return;
      addBucketItem(titleInput.value, catInput.value, seasonInput.value, noteInput.value);
      titleInput.value = '';
      noteInput.value = '';
      titleInput.focus();
    });
  }

  // Delegated list click & keyboard actions (toggle / edit)
  const bucketList = document.getElementById('bucket-list');
  if (bucketList) {
    bucketList.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const itemEl = target.closest('.bucket-item');
      if (!itemEl) return;
      const id = itemEl.dataset.id;
      if (target.dataset.action === 'toggle') {
        toggleBucketItem(id);
      } else if (target.dataset.action === 'edit') {
        openEditModal(id);
      }
    });

    bucketList.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const body = e.target.closest('.bucket-body[data-action="edit"]');
      if (!body) return;
      e.preventDefault();
      const itemEl = body.closest('.bucket-item');
      if (itemEl) openEditModal(itemEl.dataset.id);
    });
  }

  // Modal events
  const editForm = document.getElementById('edit-bucket-form');
  if (editForm) {
    editForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('edit-id').value;
      const title = document.getElementById('edit-title').value.trim();
      if (!title) return;
      updateBucketItem(id, {
        title,
        category: document.getElementById('edit-category').value,
        season: document.getElementById('edit-season').value,
        note: document.getElementById('edit-note').value.trim(),
      });
      closeEditModal();
    });
  }

  document.getElementById('edit-modal-close')?.addEventListener('click', closeEditModal);
  document.getElementById('edit-cancel-btn')?.addEventListener('click', closeEditModal);
  document.getElementById('edit-delete-btn')?.addEventListener('click', () => {
    const id = document.getElementById('edit-id').value;
    if (id) {
      deleteBucketItem(id);
      closeEditModal();
    }
  });

  editModal?.addEventListener('click', (e) => {
    if (e.target === editModal) closeEditModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && editModal && !editModal.classList.contains('hidden')) {
      closeEditModal();
    }
  });

  // Copy Text / Export / Import / Reset
  document.getElementById('btn-copy-text')?.addEventListener('click', copyBucketListAsText);
  document.getElementById('btn-export')?.addEventListener('click', exportBucketList);
  document.getElementById('import-file')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      importBucketList(file);
      e.target.value = '';
    }
  });
  document.getElementById('btn-reset')?.addEventListener('click', () => {
    if (window.confirm('Möchtest du die Bucket List auf deine ursprüngliche 2027-Startliste zurücksetzen?')) {
      state.items = structuredClone(DEFAULT_BUCKET_2027);
      saveToStorage(STORAGE_KEYS.bucket, state.items);
      renderBucketList();
      showToast('Startliste 2027 wiederhergestellt');
    }
  });
}

/* --- Initialize --- */
document.addEventListener('DOMContentLoaded', () => {
  initScrollUI();
  renderRecap();
  renderTrails();
  renderBucketList();
  initEvents();
});
