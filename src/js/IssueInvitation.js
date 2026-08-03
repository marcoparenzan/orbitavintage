export class IssueInvitation {
  constructor(footer) { this.footer = footer; }

  render() {
    if (!this.footer) return;
    const container = this.footer.querySelector('.mx-auto');
    if (!container) return;
    const invitation = document.createElement('section');
    invitation.setAttribute('aria-labelledby', 'issue-title');
    invitation.className = 'mb-8 grid gap-5 border border-white/15 bg-white/[.025] p-5 sm:grid-cols-[1fr_auto] sm:items-center';
    invitation.innerHTML = `
      <div>
        <h2 id="issue-title" class="font-display text-2xl">Hai una correzione o un nuovo segnale?</h2>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-paper/55">Per ogni correzione, informazione o proposta di film da pubblicare, apri pure una Issue nel repository GitHub di Orbita Vintage.</p>
      </div>
      <a href="https://github.com/marcoparenzan/orbitavintage/issues/new" target="_blank" rel="noopener noreferrer" class="border border-acid px-5 py-3 text-center font-mono text-[10px] uppercase tracking-widest text-acid transition hover:bg-acid hover:text-ink">Apri una Issue su GitHub ↗</a>`;
    container.prepend(invitation);
  }
}