import { FavoriteMenu } from './FavoriteMenu.js';

export class FavoriteLink {
  constructor(navigation) { this.navigation = navigation; }

  render() {
    const archiveLink = this.navigation.querySelector('a[href="#catalogo"]');
    const links = document.createElement('div');
    links.className = 'flex min-w-0 items-center gap-3 sm:gap-5';
    links.innerHTML = `
      <a href="preferiti.html" class="shrink-0 border-b border-rust pb-1 font-mono text-[9px] uppercase tracking-wider text-rust transition hover:text-paper lg:hidden"><span class="sm:hidden">Preferiti</span><span class="hidden sm:inline">I preferiti di Marco</span></a>
      <a href="canali-youtube.html" class="shrink-0 border-b border-white/30 pb-1 font-mono text-[9px] uppercase tracking-wider transition hover:border-acid hover:text-acid sm:text-[10px] sm:tracking-widest"><span class="sm:hidden">Canali</span><span class="hidden sm:inline">Canali YouTube</span></a>
      <a href="https://github.com/marcoparenzan/orbitavintage" target="_blank" rel="noopener noreferrer" aria-label="Codice sorgente di Orbita Vintage su GitHub" title="Orbita Vintage su GitHub" class="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-paper/70 transition hover:border-acid hover:text-acid"><svg viewBox="0 0 24 24" class="size-5 fill-current" aria-hidden="true"><path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.74-1.55-2.57-.29-5.27-1.28-5.27-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.71 5.38-5.29 5.67.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"/></svg></a>`;
    new FavoriteMenu(links).render();
    if (archiveLink) { archiveLink.classList.remove('hidden'); archiveLink.classList.add('hidden', 'xl:block'); links.insertBefore(archiveLink, links.lastElementChild); }
    this.navigation.append(links);
  }
}