'use strict';
const player = document.getElementById('player');
const playing = document.getElementById('playing');
const playerStatus = document.getElementById('player-status');
const error = document.getElementById('play-error');
const search = document.getElementById('search');
const status = document.getElementById('status');
const tbody = document.querySelector('#table-wrap tbody');

function normalize(text) {
  return text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function filterLessons() {
  const query = normalize(search.value.trim());
  let count = 0;
  tbody.querySelectorAll('tr').forEach(row => {
    const number = row.dataset.aulaId || '';
    const audioName = row.dataset.audioName || (number ? `COF${number.padStart(3, '0')}` : '');
    const visible = normalize(`${row.textContent} ${audioName}`).includes(query) ||
      (query !== '' && /^\d+$/.test(query) && Number(number) === Number(query));
    row.hidden = !visible;
    if (visible) count++;
  });
  status.textContent = `${count} ${count === 1 ? 'aula encontrada' : 'aulas encontradas'}`;
}
function attachAudio(row, episode) {
  const cell = row.insertCell();
  if (!episode) return;
  row.dataset.audioName = episode.titulo;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ouvir-aula';
  button.textContent = 'Ouvir';
  button.setAttribute('aria-label', `Ouvir ${episode.titulo}`);
  button.addEventListener('click', () => {
    playing.textContent = `Reproduzindo: ${episode.titulo}`;
    error.hidden = true;
    if (player.dataset.episode !== episode.titulo) {
      player.dataset.episode = episode.titulo;
      player.src = episode.url;
    }
    playerStatus.textContent = 'Conectando ao servidor de áudio…';
    player.play().catch(err => {
      if (err.name !== 'AbortError') {
        playerStatus.textContent = 'Não foi possível iniciar o áudio.';
        error.hidden = false;
      }
    });
    document.getElementById('audio-acervo').scrollIntoView({ behavior: 'smooth' });
  });
  const link = document.createElement('a');
  link.href = episode.url;
  link.textContent = 'Abrir';
  link.setAttribute('aria-label', `Abrir áudio ${episode.titulo}`);
  cell.append(button, ' ', link);
}
function newAudioRow(episode) {
  const row = document.createElement('tr');
  row.dataset.audioName = episode.titulo;
  const regular = /^COF(\d+)$/.exec(episode.titulo);
  if (regular) row.dataset.aulaId = String(Number(regular[1]));
  const values = [regular ? row.dataset.aulaId : episode.titulo, '—', 'Informações da aula não disponíveis no índice', '—', '—'];
  values.forEach(value => { row.insertCell().textContent = value; });
  attachAudio(row, episode);
  return row;
}
search.addEventListener('input', filterLessons);
player.addEventListener('waiting', () => { playerStatus.textContent = 'Carregando áudio…'; });
player.addEventListener('playing', () => { playerStatus.textContent = 'Em reprodução'; error.hidden = true; });
player.addEventListener('pause', () => { if (player.currentSrc && !player.ended) playerStatus.textContent = 'Pausado'; });
player.addEventListener('ended', () => { playerStatus.textContent = 'Reprodução concluída'; });
player.addEventListener('error', () => { playerStatus.textContent = 'Não foi possível carregar o áudio.'; error.hidden = false; });
fetch('audios.json').then(response => {
  if (!response.ok) throw new Error('Falha ao carregar os áudios');
  return response.json();
}).then(episodes => {
  const byName = new Map(episodes.map(episode => [episode.titulo, episode]));
  const existing = new Set();
  tbody.querySelectorAll('tr.aula').forEach(row => {
    const name = `COF${row.dataset.aulaId.padStart(3, '0')}`;
    existing.add(name);
    attachAudio(row, byName.get(name));
  });
  const introductions = document.createDocumentFragment();
  const remaining = document.createDocumentFragment();
  episodes.forEach(episode => {
    if (existing.has(episode.titulo)) return;
    const row = newAudioRow(episode);
    (episode.titulo.startsWith('PRECOF') ? introductions : remaining).append(row);
  });
  tbody.prepend(introductions);
  tbody.append(remaining);
  filterLessons();
}).catch(() => {
  status.textContent = 'Não foi possível carregar os áudios. O índice de aulas continua disponível.';
  filterLessons();
  status.textContent += ' Não foi possível carregar os áudios; tente atualizar a página.';
});
