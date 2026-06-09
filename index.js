const API = 'https://pokeapi.co/api/v2';
const TOTAL = 50;

const grid = document.getElementById('pokemon-grid');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('error-msg');
const countBadge = document.getElementById('count-badge');

async function loadPokemon() {
  try {
    const res = await fetch(`${API}/pokemon?limit=${TOTAL}&offset=0`);
    const data = await res.json();

    const promises = data.results.map(p => fetch(p.url).then(r => r.json()));
    const pokemon = await Promise.all(promises);

    loading.style.display = 'none';
    countBadge.textContent = `${TOTAL} specimens`;

    pokemon.forEach((p, i) => renderCard(p, i + 1));

  } catch (err) {
    loading.style.display = 'none';
    errorMsg.style.display = 'block';
    console.error(err);
  }
}

function renderCard(p, index) {
  const img = p.sprites.other['official-artwork'].front_default
    || p.sprites.front_default
    || '';

  const card = document.createElement('div');
  card.className = 'card';
  card.tabIndex = 0;

  card.innerHTML = `
    <span class="card-index">#${String(p.id).padStart(3, '0')}</span>
    <div class="card-img-wrap">
      <img src="${img}" alt="${p.name}" loading="lazy" />
    </div>
    <div class="card-name">${p.name}</div>
    <button class="card-btn" data-name="${p.name}">view details →</button>
  `;

  card.addEventListener('click', () => goToDetail(p.name));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') goToDetail(p.name);
  });

  card.querySelector('.card-btn').addEventListener('click', e => {
    e.stopPropagation();
    goToDetail(p.name);
  });

  grid.appendChild(card);
}

function goToDetail(name) {
  window.location.href = `details.html?name=${name}`;
}

loadPokemon();
