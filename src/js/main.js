import { FilmRepository } from './FilmRepository.js';
import { PlayerModal } from './PlayerModal.js';
import { Catalog } from './Catalog.js';
import { FilmShelf } from './FilmShelf.js';
import { YouTubeChannel } from './YouTubeChannel.js';
import { FavoriteLink } from './FavoriteLink.js';
import { StickyHeader } from './StickyHeader.js';
import { HomeTabs } from './HomeTabs.js';
import { IssueInvitation } from './IssueInvitation.js';
import { RalfAILink } from './RalfAILink.js';
import { MarcoParenzanLink } from './MarcoParenzanLink.js';
import { ResponsiveLayout } from './ResponsiveLayout.js';

document.addEventListener('DOMContentLoaded', () => {
  const films = new FilmRepository().getAll();
  const header = document.querySelector('header');
  const navigation = header.querySelector('nav');
  document.querySelector('#hero-count').textContent = films.length;
  new FavoriteLink(navigation).render();
  new MarcoParenzanLink().render();
  new StickyHeader(header, navigation).render();
  new IssueInvitation(document.querySelector('footer')).render();
  new RalfAILink(document.querySelector('footer')).render();

  const player = new PlayerModal(document.querySelector('#player-dialog'), document.querySelector('#player-frame'), document.querySelector('#player-title'), document.querySelector('#close-player'));
  const channelService = new YouTubeChannel();
  new FilmShelf(films, {
    news: document.querySelector('#new-grid'), featured: document.querySelector('#featured-grid'),
    newsSection: document.querySelector('#novita'), featuredSection: document.querySelector('#evidenza')
  }, player, channelService).render();
  new Catalog(films, {
    form: document.querySelector('#filters'), search: document.querySelector('#search'), decade: document.querySelector('#decade'), genre: document.querySelector('#genre'), sort: document.querySelector('#sort'), grid: document.querySelector('#film-grid'), count: document.querySelector('#result-count'), empty: document.querySelector('#empty'), reset: document.querySelector('#reset'), more: document.querySelector('#load-more')
  }, player, channelService);
  new HomeTabs(document.querySelector('main'), [
    document.querySelector('#novita'),
    document.querySelector('#evidenza'),
    document.querySelector('#catalogo')
  ], 'catalogo').render();
  new ResponsiveLayout().apply();
});
