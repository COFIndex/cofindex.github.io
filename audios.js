'use strict';
const player = document.getElementById('player');
const playing = document.getElementById('playing');
const error = document.getElementById('play-error');
const search = document.getElementById('search');
const status = document.getElementById('status');
const list = document.getElementById('episodes');
let episodes = [];
let selected = '';

function playEpisode(episode) {
  selected = episode.titulo;
  playing.textContent = `Reproduzindo: ${episode.titulo}`;
  error.hidden = true;
  player.src = episode.url;
  player.play().catch(() => { error.hidden = false; });
  render();
}

function render() {
  const query = search.value.trim().toUpperCase();
  const matches = episodes.filter(({ titulo }) => titulo.includes(query) || (query && /^\d+$/.test(query) && Number(titulo.replace(/\D/g, '')) === Number(query)));
  status.textContent = `${matches.length} ${matches.length === 1 ? 'aula encontrada' : 'aulas encontradas'}`;
  list.replaceChildren();
  for (const episode of matches) {
    const item = document.createElement('li');
    const title = document.createElement('span');
    title.textContent = episode.titulo;
    if (episode.titulo === selected) title.className = 'selected';
    const actions = document.createElement('span');
    actions.className = 'actions';
    const link = document.createElement('a');
    link.href = episode.url;
    link.textContent = 'Abrir áudio';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Ouvir';
    button.setAttribute('aria-label', `Ouvir ${episode.titulo}`);
    button.addEventListener('click', () => {
      playEpisode(episode);
    });
    actions.append(link, button);
    item.append(title, actions);
    list.append(item);
  }
}
search.addEventListener('input', render);
player.addEventListener('error', () => { error.hidden = false; });
fetch('audios.json').then(response => {
  if (!response.ok) throw new Error('Falha ao carregar o índice');
  return response.json();
 }).then(data => {
  episodes = data;
  render();
  const byTitle = new Map(episodes.map(episode => [episode.titulo, episode]));
  const header = document.querySelector('#table-wrap thead tr');
  const th = document.createElement('th');
  th.textContent = 'Áudio';
  header.append(th);
  document.querySelectorAll('#table-wrap tr.aula').forEach(row => {
    const id = row.getAttribute('data-aula-id');
    const episode = byTitle.get(`COF${id.padStart(3, '0')}`);
    const cell = row.insertCell();
    if (!episode) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ouvir-aula';
    button.textContent = 'Ouvir';
    button.setAttribute('aria-label', `Ouvir aula ${id}`);
    button.addEventListener('click', () => {
      playEpisode(episode);
      document.getElementById('audio-acervo').scrollIntoView({ behavior: 'smooth' });
    });
    cell.append(button);
  });
}).catch(() => {
  status.textContent = 'Não foi possível carregar as aulas. Tente atualizar a página.';
});
