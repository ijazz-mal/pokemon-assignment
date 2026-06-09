const API = 'https://pokeapi.co/api/v2';

const loading = document.getElementById('loading');
const errorMsg = document.getElementById('error-msg');
const root = document.getElementById('detail-root');

const params = new URLSearchParams(window.location.search);
const pokemonName = params.get('name');

async function loadDetail() {
  if (!pokemonName) {
    loading.style.display = 'none';
    errorMsg.textContent = 'error: no pokemon name in URL.';
    errorMsg.style.display = 'block';
    return;
  }

  try {
    const res = await fetch(`${API}/pokemon/${pokemonName}`);
    if (!res.ok) throw new Error('not found');
    const p = await res.json();

    loading.style.display = 'none';
    document.title = `pokédex / ${p.name}`;
    renderDetail(p);

  } catch (err) {
    loading.style.display = 'none';
    errorMsg.style.display = 'block';
    console.error(err);
  }
}

function renderDetail(p) {
  const img = p.sprites.other['official-artwork'].front_default
    || p.sprites.front_default
    || '';

  const types = p.types.map((t, i) =>
    `<span class="type-tag ${i === 0 ? 'primary' : ''}">${t.type.name}</span>`
  ).join('');

  const abilities = p.abilities
    .map(a => a.ability.name)
    .join(', ');

  const statNames = {
    hp: 'HP',
    attack: 'ATK',
    defense: 'DEF',
    'special-attack': 'SP.ATK',
    'special-defense': 'SP.DEF',
    speed: 'SPD',
  };

  const statsHTML = p.stats.map(s => {
    const label = statNames[s.stat.name] || s.stat.name;
    const val = s.base_stat;
    const pct = Math.min(100, (val / 255) * 100).toFixed(1);
    return `
      <div class="stat-row">
        <span class="stat-label">${label}</span>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" style="width: ${pct}%"></div>
        </div>
        <span class="stat-val">${val}</span>
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <div class="detail-wrap">
      <div class="detail-top">
        <div class="detail-img-panel">
          <img src="${img}" alt="${p.name}" />
        </div>
        <div class="detail-meta">
          <span class="detail-id">specimen #${String(p.id).padStart(3, '0')}</span>
          <div class="detail-name">${p.name}</div>
          <div class="type-list">${types}</div>
        </div>
      </div>
      <div class="detail-stats">
        ${statsHTML}
      </div>
      <div class="detail-footer">
        <div class="detail-section">
          <div class="section-label">abilities</div>
          <div class="section-val">${abilities}</div>
        </div>
        <div class="detail-section">
          <div class="section-label">physical</div>
          <div class="section-val">
            height: ${(p.height / 10).toFixed(1)} m<br/>
            weight: ${(p.weight / 10).toFixed(1)} kg
          </div>
        </div>
      </div>
    </div>
  `;
}

loadDetail();
