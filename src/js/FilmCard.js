export class FilmCard {
  constructor(film, onPlay, channelService, compact = false) { this.film = film; this.onPlay = onPlay; this.channelService = channelService; this.compact = compact; }
  render() {
    const f = this.film;
    const article = document.createElement('article');
    article.className = 'group';
    article.innerHTML = `
      <button class="relative block aspect-video w-full overflow-hidden bg-white/5 text-left" aria-label="Riproduci ${this.escape(f.title)}">
        <img src="https://i.ytimg.com/vi/${f.videoId}/hqdefault.jpg" alt="Anteprima di ${this.escape(f.title)}" loading="lazy" class="size-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0">
        <span class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></span><span class="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full bg-acid text-lg text-ink transition group-hover:scale-110">▶</span>
        <span class="absolute right-3 top-3 flex gap-1 font-mono text-[9px] uppercase tracking-wider">${f.isNew ? '<span class="bg-rust px-2 py-1 text-white">Novità</span>' : ''}${f.featured ? '<span class="bg-acid px-2 py-1 text-ink">In evidenza</span>' : ''}</span>
      </button>
      <div class="pt-4"><div class="mb-2 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest"><span class="text-acid">${f.year}</span><span class="text-paper/35">${this.escape(f.genres[0])}</span></div>
      <h3 class="${this.compact ? '' : 'min-h-14'} font-display text-2xl leading-tight">${this.escape(f.title)}</h3>
      <p class="mt-2 ${this.compact ? '' : 'min-h-10'} text-sm leading-relaxed text-paper/50">${f.cast.map(value => this.escape(value)).join(' · ')}</p>
      <a data-channel href="${f.youtube}" target="_blank" rel="noopener noreferrer" class="mt-3 block truncate font-mono text-[9px] uppercase tracking-widest text-paper/45 hover:text-acid">Canale YouTube…</a>
      <div class="mt-3 flex gap-4 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-widest">
        <a href="${f.wikipedia}" target="_blank" rel="noopener noreferrer" class="hover:text-acid">Wikipedia ↗</a><a href="${f.imdb}" target="_blank" rel="noopener noreferrer" class="hover:text-acid">IMDb ↗</a><a href="${f.youtube}" target="_blank" rel="noopener noreferrer" class="ml-auto hover:text-rust">Video ↗</a>
      </div></div>`;
    article.querySelector('button').addEventListener('click', () => this.onPlay(f));
    this.channelService.attach(article.querySelector('[data-channel]'), f);
    return article;
  }
  escape(value) { const el = document.createElement('span'); el.textContent = value; return el.innerHTML; }
}