import { MarcoParenzanLink } from './MarcoParenzanLink.js';
import { ResponsiveLayout } from './ResponsiveLayout.js';

document.addEventListener('DOMContentLoaded', () => {
  new MarcoParenzanLink().render();
  new ResponsiveLayout().apply();
});
