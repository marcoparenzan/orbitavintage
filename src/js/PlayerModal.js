export class PlayerModal {
  constructor(dialog, frame, title, closeButton) {
    this.dialog = dialog; this.frame = frame; this.title = title;
    closeButton.addEventListener('click', () => this.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) this.close(); });
    dialog.addEventListener('close', () => { this.frame.src = ''; });
  }
  open(film) {
    this.title.textContent = `${film.title} · ${film.year}`;
    this.frame.src = `https://www.youtube-nocookie.com/embed/${film.videoId}?autoplay=1&rel=0`;
    this.dialog.showModal();
  }
  close() { this.dialog.close(); }
}