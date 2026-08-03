export class RalfAILink {
  constructor(footer) { this.footer = footer; }

  render() {
    if (!this.footer) return;
    const credits = this.footer.querySelector('.sm\\:flex-row');
    if (!credits) return;
    const link = document.createElement('a');
    link.href = 'https://github.com/marcoparenzan/RalfAI';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'text-paper underline decoration-paper/30 underline-offset-4 transition hover:text-acid';
    link.textContent = 'Creato con RalfAI ↗';
    credits.append(link);
  }
}