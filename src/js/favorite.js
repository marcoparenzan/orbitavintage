import { FavoriteFilmPage } from './FavoriteFilmPage.js';
import { PosterArtwork } from './PosterArtwork.js';
import { ForbiddenPlanetGallery } from './ForbiddenPlanetGallery.js';
import { KrellCivilization } from './KrellCivilization.js';
import { MarcoParenzanLink } from './MarcoParenzanLink.js';
import { ResponsiveLayout } from './ResponsiveLayout.js';

document.addEventListener('DOMContentLoaded', () => {
  new PosterArtwork(document.querySelector('[aria-label="Illustrazione astratta del pianeta Altair IV"]')).render();
  new ForbiddenPlanetGallery(document.querySelector('main')).render();
  const tabList = document.querySelector('#detail-tabs');
  new KrellCivilization(tabList, tabList?.parentElement).render();
  const page = new FavoriteFilmPage(tabList, document.querySelectorAll('[data-panel]'));
  page.init();
  new MarcoParenzanLink().render();
  new ResponsiveLayout().apply();
});
