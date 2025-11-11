const API_ALL = 'https://restcountries.com/v3.1/all?fields=name,cca2,cca3,capital,region,area,population,flags,idd';

const grid = document.getElementById('grid');
const searchInput = document.getElementById('searchInput');
const statusEl = document.getElementById('status');
const themeToggle = document.getElementById('themeToggle');

// Auth UI controls
setupAuthButtons();

// Theme toggle (no persistence)
themeToggle?.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
});

let countries = [];

async function loadCountries() {
  try {
    statusEl.textContent = 'Loading countries…';
    const res = await fetch(API_ALL);
    if (!res.ok) throw new Error('Failed to fetch countries');
    countries = await res.json();
    countries.sort((a,b)=> a.name.common.localeCompare(b.name.common));
    render(countries);
    statusEl.textContent = `Loaded ${countries.length} countries.`;
  } catch (e) {
    console.error(e);
    statusEl.textContent = 'Unable to load countries. Please try again later.';
  }
}

function render(list) {
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = '<p class="text-sm text-[var(--muted)]">No matches.</p>';
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach(c => frag.appendChild(card(c)));
  grid.appendChild(frag);
}

function card(c) {
  const a = document.createElement('a');
  a.href = `country.html?code=${encodeURIComponent(c.cca3)}`;
  a.className = 'card rounded-xl overflow-hidden bg-[var(--card)] border border-[var(--border)] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]';
  a.innerHTML = `
    <img src="${c.flags?.png || c.flags?.svg || ''}" alt="${escapeHtml(c.name.common)} flag" class="w-full h-36 object-cover" />
    <div class="p-4 grid gap-1">
      <h4 class="font-semibold">${escapeHtml(c.name.common)}</h4>
      <p class="text-xs text-[var(--muted)]">${c.region || ''}${c.capital ? ' • ' + c.capital[0] : ''}</p>
      <p class="text-xs text-[var(--muted)]">Population: ${num(c.population)}</p>
    </div>`;
  return a;
}

function num(n){ return n?.toLocaleString?.() ?? String(n ?? ''); }
function escapeHtml(str){ return String(str).replace(/[&<>"]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s])); }

searchInput?.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  const filtered = countries.filter(c => c.name.common.toLowerCase().includes(q));
  render(filtered);
  statusEl.textContent = q ? `Showing ${filtered.length} of ${countries.length}` : `Loaded ${countries.length} countries.`;
});

loadCountries();
