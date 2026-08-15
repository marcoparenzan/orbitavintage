export class PlayerModal {
  constructor(dialog, frame, title, closeButton) {
    this.dialog = dialog;
    this.frame = frame;
    this.title = title;
    this.configureFrame();
    this.createFallback();
    closeButton.addEventListener('click', () => this.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) this.close(); });
    dialog.addEventListener('close', () => { this.frame.src = 'about:blank'; });
  }

  configureFrame() {
    this.frame.referrerPolicy = 'strict-origin-when-cross-origin';
    this.frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    this.frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    this.frame.setAttribute('allowfullscreen', '');
  }

  createFallback() {
    const container = document.createElement('div');
    container.className = 'flex flex-col gap-3 border-t border-white/15 p-4 sm:flex-row sm:items-center sm:justify-between';
    container.innerHTML = `
      <p class="text-xs leading-relaxed text-paper/50">Se YouTube non consente la riproduzione incorporata, puoi aprire direttamente il video.</p>
      <a data-youtube-fallback target="_blank" rel="noopener noreferrer" class="shrink-0 border border-acid px-4 py-2 text-center font-mono text-[10px] uppercase tracking-widest text-acid transition hover:bg-acid hover:text-ink">Apri su YouTube ↗</a>`;
    this.frame.closest('.aspect-video').after(container);
    this.fallback = container.querySelector('[data-youtube-fallback]');
  }

  open(film) {
    const pageOrigin = window.location.origin;
    const validOrigin = pageOrigin.startsWith('http') ? pageOrigin : '';
    const parameters = new URLSearchParams({
      autoplay: '1',
      rel: '0',
      playsinline: '1',
      widget_referrer: window.location.href
    });
    if (validOrigin) parameters.set('origin', validOrigin);

    const language = film.selectedVersion ? ` · ${film.selectedVersion}` : '';
    this.title.textContent = `${film.title} · ${film.year}${language}`;
    this.fallback.href = film.youtube;
    this.fallback.setAttribute('aria-label', `Apri ${film.title}${language} su YouTube`);
    this.frame.src = `https://www.youtube.com/embed/${encodeURIComponent(film.videoId)}?${parameters}`;
    this.dialog.showModal();
  }

  close() {
    if (this.dialog.open) this.dialog.close();
  }
}