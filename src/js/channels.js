import { FilmRepository } from './FilmRepository.js';
import { ChannelDirectory } from './ChannelDirectory.js';
import { MarcoParenzanLink } from './MarcoParenzanLink.js';
import { ResponsiveLayout } from './ResponsiveLayout.js';

document.addEventListener('DOMContentLoaded', () => {
  const films = new FilmRepository().getAll();
  new ChannelDirectory(films, {
    total: document.querySelector('#channel-total'),
    filmTotal: document.querySelector('#film-total'),
    status: document.querySelector('#channel-status'),
    loading: document.querySelector('#channel-loading'),
    controls: document.querySelector('#channel-controls'),
    search: document.querySelector('#channel-search'),
    sort: document.querySelector('#channel-sort'),
    grid: document.querySelector('#channel-grid'),
    result: document.querySelector('#channel-result'),
    empty: document.querySelector('#channel-empty')
  }).init();
  new MarcoParenzanLink().render();
  new ResponsiveLayout().apply();
});
