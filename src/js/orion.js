import { OrionEpisodeRepository } from './OrionEpisodeRepository.js';
import { OrionSeriesPage } from './OrionSeriesPage.js';
import { MarcoParenzanLink } from './MarcoParenzanLink.js';
import { ResponsiveLayout } from './ResponsiveLayout.js';

document.addEventListener('DOMContentLoaded', () => {
  const episodes = new OrionEpisodeRepository().getAll();
  new OrionSeriesPage(episodes, document.querySelector('#episode-grid')).render();
  document.querySelector('#episode-total').textContent = episodes.length;
  document.querySelectorAll('a[href*="PL4Rv2Fmq8w82GMIVxxH1lKg61FUyhfvHb"]').forEach(link => {
    link.href = 'https://www.youtube.com/playlist?list=PL2w70Djl1hbRg-8coDUBDNv8Y_5vv2VzW';
    link.textContent = 'Playlist completa ↗';
  });
  const note = [...document.querySelectorAll('p')].find(paragraph => paragraph.textContent.includes('La puntata 4 è verificata'));
  if (note) note.textContent = 'Tutte le sette puntate sono state verificate nel feed pubblico del canale zorzimNZ.';
  new MarcoParenzanLink().render();
  new ResponsiveLayout().apply();
});
