const themeToggle = document.getElementById('themeToggle');
setupAuthButtons();

themeToggle?.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
});

// Elements
const el = (id)=>document.getElementById(id);
const flag = el('flag');
const nameEl = el('name');
const native = el('native');
const capital = el('capital');
const region = el('region');
const subregion = el('subregion');
const population = el('population');
const area = el('area');
const timezones = el('timezones');
const codes = el('codes');
const calling = el('calling');
const tld = el('tld');
const borders = el('borders');
const continents = el('continents');
const languages = el('languages');
const currencies = el('currencies');
const gmaps = el('gmaps');
const openmaps = el('openmaps');
const raw = el('raw');

const params = new URLSearchParams(location.search);
const code = params.get('code');

if (!code) {
  document.querySelector('#content').innerHTML = '<p class="text-[var(--muted)]">No country code provided.</p>';
} else {
  loadCountry(code);
}

async function loadCountry(cca3) {
  try {
    const url = `https://restcountries.com/v3.1/alpha/${encodeURIComponent(cca3)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch country');
    const data = await res.json();
    const c = Array.isArray(data) ? data[0] : data;

    // Basic
    flag.src = c.flags?.png || c.flags?.svg || '';
    flag.alt = `${c.name?.common ?? 'Flag'}`;
    nameEl.textContent = c.name?.common ?? '';
    native.textContent = nativeList(c.name) || '';

    capital.textContent = (c.capital || []).join(', ');
    region.textContent = c.region || '';
    subregion.textContent = c.subregion || '';
    population.textContent = num(c.population);
    area.textContent = c.area ? `${num(c.area)} km²` : '';
    timezones.textContent = (c.timezones || []).join(', ');
    codes.textContent = `${c.cca2 || ''} / ${c.cca3 || ''}`;
    calling.textContent = callingCode(c.idd);
    tld.textContent = (c.tld || []).join(', ');
    borders.textContent = (c.borders || []).join(', ');
    continents.textContent = (c.continents || []).join(', ');

    languages.textContent = dictValues(c.languages).join(', ');
    currencies.textContent = currencyList(c.currencies).join(', ');

    gmaps.href = c.maps?.googleMaps || '#';
    openmaps.href = c.maps?.openStreetMaps || '#';

    raw.textContent = JSON.stringify(c, null, 2);
  } catch (e) {
    console.error(e);
    document.querySelector('#content').innerHTML = '<p class="text-[var(--muted)]">Unable to load country details.</p>';
  }
}

function num(n){ return n?.toLocaleString?.() ?? String(n ?? ''); }
function dictValues(obj){ return obj ? Object.values(obj) : []; }
function currencyList(cObj){
  if (!cObj) return [];
  return Object.entries(cObj).map(([code, val]) => `${val.name} (${code}${val.symbol ? ' ' + val.symbol : ''})`);
}
function nativeList(nameObj){
  if (!nameObj?.nativeName) return '';
  const vals = Object.values(nameObj.nativeName).map(n => n.official || n.common).filter(Boolean);
  return Array.from(new Set(vals)).slice(0,3).join(' • ');
}
function callingCode(idd){
  if (!idd) return '';
  const root = idd.root || '';
  const suffixes = idd.suffixes || [];
  return suffixes.length ? suffixes.map(s => `${root}${s}`).join(', ') : root;
}
