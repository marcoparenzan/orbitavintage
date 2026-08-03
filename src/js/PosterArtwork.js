export class PosterArtwork {
  constructor(container) { this.container = container; }

  render() {
    if (!this.container) return;
    this.container.className = 'relative mx-auto w-full max-w-sm';
    this.container.setAttribute('aria-label', 'Locandina di Il pianeta proibito');
    this.container.innerHTML = `
      <a href="https://www.imdb.com/title/tt0049223/mediaviewer/rm413821441/?ref_=tt_ov_i" target="_blank" rel="noopener noreferrer" class="group block" title="Apri la locandina su IMDb">
        <span class="absolute -inset-4 -z-10 border border-rust/30 shadow-[0_0_80px_rgba(226,91,57,.22)]"></span>
        <img src="assets/Forbiddenplanetposter.jpg" alt="Locandina originale di Il pianeta proibito (Forbidden Planet), 1956" class="w-full border border-white/20 object-cover shadow-2xl transition duration-500 group-hover:scale-[1.015] group-hover:border-acid/60">
      </a>
      <p class="mt-4 text-center font-mono text-[9px] uppercase tracking-[.2em] text-paper/35">Locandina storica · Scheda: IMDb ↗</p>`;
  }
}