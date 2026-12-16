const searchForm = document.querySelector('.search');
const input = document.querySelector('#query');
const results = document.querySelector('#results');
const feedback = document.querySelector('#feedback');
let dataset;

function validDataset(data) {
  return ['beaches', 'temples', 'countries'].every(key => Array.isArray(data?.[key]) && data[key].every(item => item.id && item.name && item.country && item.description && item.image && item.alt));
}

async function loadDataset() {
  if (dataset) return dataset;
  const response = await fetch('travel_recommendation_api.json');
  if (!response.ok) throw new Error('Recommendation data could not be loaded.');
  const data = await response.json();
  if (!validDataset(data)) throw new Error('Recommendation data is incomplete.');
  dataset = data;
  return dataset;
}

function findMatches(data, term) {
  const key = term.toLocaleLowerCase();
  if (['beach', 'beaches'].includes(key)) return data.beaches;
  if (['temple', 'temples'].includes(key)) return data.temples;
  if (['country', 'countries'].includes(key)) return data.countries;
  return [...data.countries, ...data.beaches, ...data.temples].filter(item => `${item.name} ${item.country}`.toLocaleLowerCase().includes(key));
}

function showCard(item) {
  const article = document.createElement('article'); article.className = 'card';
  const img = document.createElement('img'); img.src = item.image; img.alt = item.alt; img.loading = 'lazy';
  img.addEventListener('error', () => { img.alt = `${item.alt} (image unavailable)`; img.hidden = true; });
  const body = document.createElement('div'); body.className = 'card-body';
  const title = document.createElement('h3'); title.textContent = item.name;
  const place = document.createElement('p'); place.className = 'place'; place.textContent = item.country;
  const description = document.createElement('p'); description.textContent = item.description;
  body.append(title, place, description); article.append(img, body); results.append(article);
}

searchForm.addEventListener('submit', async event => {
  event.preventDefault(); results.replaceChildren();
  const term = input.value.trim();
  if (!term) { feedback.textContent = 'Enter a beach, temple, country or city to begin.'; input.focus(); return; }
  feedback.textContent = 'Looking for places…';
  try {
    const matches = findMatches(await loadDataset(), term);
    matches.forEach(showCard);
    feedback.textContent = matches.length ? `${matches.length} recommendation${matches.length === 1 ? '' : 's'} for “${term}”.` : `No recommendations found for “${term}”. Try a beach, temple, Australia, Japan, Brazil or a listed city.`;
  } catch (error) { feedback.textContent = error.message; }
});

searchForm.addEventListener('reset', () => { results.replaceChildren(); feedback.textContent = 'Search for beaches, temples, Australia, Japan, Brazil or a city.'; });
