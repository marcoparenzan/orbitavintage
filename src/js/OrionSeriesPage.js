export class OrionSeriesPage {
  constructor(episodes, grid) { this.episodes = episodes; this.grid = grid; }

  render() {
    if (!this.grid) return;
    this.grid.replaceChildren(...this.episodes.map(episode => this.createCard(episode)));
  }

  createCard(episode) {
    const article = document.createElement('article');
    article.className = 'group flex flex-col border border-white/15 bg-white/[.025]';
    article.innerHTML = `
      <div class="relative aspect-video overflow-hidden bg-white/5"><img src="https://i.ytimg.com/vi/${episode.videoId}/hqdefault.jpg" alt="Anteprima di ${this.escape(episode.title)}" loading="lazy" class="size-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"><span class="absolute left-3 top-3 bg-ink/90 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-acid">Episodio ${episode.number}</span></div>
      <div class="flex flex-1 flex-col p-5"><p class="font-mono text-[9px] uppercase tracking-widest text-paper/35">${this.escape(episode.originalTitle)}</p><h2 class="mt-2 font-display text-2xl">${this.escape(episode.title)}</h2><p class="mt-3 flex-1 text-xs leading-relaxed text-paper/45">Puntata a colori con audio italiano pubblicata dal canale zorzimNZ.</p><a href="${episode.url}" target="_blank" rel="noopener noreferrer" class="mt-5 border border-acid px-4 py-3 text-center font-mono text-[9px] uppercase tracking-widest text-acid transition hover:bg-acid hover:text-ink">Guarda la puntata ↗</a></div>`;
    return article;
  }

  escape(value) { const span = document.createElement('span'); span.textContent = value; return span.innerHTML; }
}