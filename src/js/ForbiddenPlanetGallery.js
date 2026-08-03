export class ForbiddenPlanetGallery {
  constructor(main) {
    this.main = main; this.index = 0; this.scale = 1;
    this.images = [
      ['assets/forbiddenplanet/5f09ba4e46d6141a95c9ebc1_Forbidden_Planet_Krell_lab_SMALL.jpeg', 'Il laboratorio dei Krell'],
      ['assets/forbiddenplanet/5f09ba4ece6fe3d7fe3d79aa_Forbidden_Planet_Krell_MachinebestC.png', 'La grande macchina dei Krell'],
      ['assets/forbiddenplanet/image-w1280.webp', 'Visioni da Altair IV'],
      ['assets/forbiddenplanet/images%20(1).jpg', 'Il mondo di Forbidden Planet'],
      ['assets/forbiddenplanet/images%20(2).jpg', 'Scena dal film'],
      ['assets/forbiddenplanet/images%20(3).jpg', 'Un’altra immagine da Altair IV'],
      ['assets/forbiddenplanet/images.jpg', 'Forbidden Planet, 1956'],
      ['assets/forbiddenplanet/qd2e2HirVELvSKukcphg6n.jpg', 'Esplorando il pianeta proibito'],
      ['assets/forbiddenplanet/s-l400.jpg', 'Memorabilia di Forbidden Planet'],
      ['assets/forbiddenplanet/u148.jpg', 'Immagine d’archivio del film']
    ];
  }

  render() {
    if (!this.main) return;
    const anchor = [...this.main.querySelectorAll('section')].at(-1);
    const section = document.createElement('section');
    section.className = 'border-t border-white/15'; section.setAttribute('aria-labelledby', 'gallery-title');
    section.innerHTML = `<div class="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div class="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p class="font-mono text-xs uppercase tracking-[.3em] text-acid">Archivio visuale</p><h2 id="gallery-title" class="mt-2 font-display text-4xl">Immagini da Altair IV</h2></div><p class="font-mono text-[10px] uppercase tracking-widest text-paper/40">Seleziona un'immagine per ingrandirla</p></div><div data-gallery-grid class="grid auto-rows-[13rem] gap-3 sm:grid-cols-2 lg:grid-cols-3"></div></div>`;
    anchor.before(section);
    section.querySelector('[data-gallery-grid]').replaceChildren(...this.images.map(([src, caption], index) => this.createTile(src, caption, index)));
    this.createLightbox();
  }

  createTile(src, caption, index) {
    const figure = document.createElement('figure');
    figure.className = `group relative overflow-hidden bg-white/5 ${index === 0 || index === 6 ? 'sm:row-span-2' : ''}`;
    figure.innerHTML = `<button type="button" class="size-full text-left" aria-label="Ingrandisci: ${caption}"><img src="${src}" alt="${caption}" loading="lazy" class="size-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"><span class="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/90 to-transparent p-4 pt-12"><span class="font-display text-lg">${caption}</span><span class="grid size-8 shrink-0 place-items-center rounded-full bg-acid text-lg text-ink">＋</span></span></button>`;
    figure.querySelector('button').addEventListener('click', () => this.open(index)); return figure;
  }

  createLightbox() {
    this.dialog = document.createElement('dialog');
    this.dialog.className = 'm-auto h-[min(92vh,60rem)] w-[min(96vw,80rem)] max-w-none overflow-hidden bg-black p-0 text-paper backdrop:bg-black/90';
    this.dialog.setAttribute('aria-label', 'Galleria immagini ingrandite');
    this.dialog.innerHTML = `<div class="flex h-full flex-col border border-white/20 bg-ink"><div class="flex items-center justify-between gap-3 border-b border-white/15 p-3"><div class="min-w-0"><p data-counter class="font-mono text-[9px] uppercase tracking-widest text-acid"></p><h3 data-caption class="truncate font-display text-lg"></h3></div><div class="flex shrink-0 gap-2"><button data-zoom-out class="grid size-9 place-items-center border border-white/20 hover:bg-white hover:text-black" aria-label="Riduci">−</button><button data-reset class="hidden border border-white/20 px-3 font-mono text-[9px] uppercase tracking-widest hover:bg-white hover:text-black sm:block">100%</button><button data-zoom-in class="grid size-9 place-items-center border border-white/20 hover:bg-white hover:text-black" aria-label="Ingrandisci">＋</button><button data-close class="grid size-9 place-items-center border border-white/20 text-xl hover:bg-white hover:text-black" aria-label="Chiudi">×</button></div></div><div class="relative min-h-0 flex-1 overflow-auto bg-black/70"><div class="flex min-h-full min-w-full items-center justify-center p-4"><img data-full alt="" class="max-h-full max-w-full origin-center object-contain transition-transform duration-200"></div><button data-prev class="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-2xl hover:bg-acid hover:text-ink" aria-label="Immagine precedente">‹</button><button data-next class="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-2xl hover:bg-acid hover:text-ink" aria-label="Immagine successiva">›</button></div></div>`;
    document.body.append(this.dialog); this.full = this.dialog.querySelector('[data-full]'); this.caption = this.dialog.querySelector('[data-caption]'); this.counter = this.dialog.querySelector('[data-counter]');
    this.dialog.querySelector('[data-close]').addEventListener('click', () => this.dialog.close());
    this.dialog.querySelector('[data-prev]').addEventListener('click', () => this.move(-1)); this.dialog.querySelector('[data-next]').addEventListener('click', () => this.move(1));
    this.dialog.querySelector('[data-zoom-in]').addEventListener('click', () => this.zoom(.25)); this.dialog.querySelector('[data-zoom-out]').addEventListener('click', () => this.zoom(-.25)); this.dialog.querySelector('[data-reset]').addEventListener('click', () => this.resetZoom());
    this.dialog.addEventListener('click', event => { if (event.target === this.dialog) this.dialog.close(); });
    this.dialog.addEventListener('keydown', event => { if (event.key === 'ArrowLeft') this.move(-1); if (event.key === 'ArrowRight') this.move(1); if (event.key === '+' || event.key === '=') this.zoom(.25); if (event.key === '-') this.zoom(-.25); });
  }

  open(index) { this.index = index; this.update(); this.dialog.showModal(); }
  move(step) { this.index = (this.index + step + this.images.length) % this.images.length; this.update(); }
  update() { const [src, caption] = this.images[this.index]; this.full.src = src; this.full.alt = caption; this.caption.textContent = caption; this.counter.textContent = `${this.index + 1} / ${this.images.length}`; this.resetZoom(); }
  zoom(amount) { this.scale = Math.min(3, Math.max(.5, this.scale + amount)); this.applyZoom(); }
  resetZoom() { this.scale = 1; this.applyZoom(); }
  applyZoom() { this.full.style.transform = `scale(${this.scale})`; }
}