export class KrellCivilization {
  constructor(tabList, panelsContainer) {
    this.tabList = tabList;
    this.panelsContainer = panelsContainer;
  }

  render() {
    if (!this.tabList || !this.panelsContainer) return;
    const button = document.createElement('button');
    button.dataset.tab = 'krell';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', 'krell');
    button.className = 'px-4 py-3';
    button.textContent = 'I Krell';
    this.tabList.append(button);

    const panel = document.createElement('div');
    panel.id = 'krell';
    panel.dataset.panel = '';
    panel.setAttribute('role', 'tabpanel');
    panel.className = 'hidden max-w-3xl';
    panel.innerHTML = `
      <p class="font-mono text-xs uppercase tracking-[.3em] text-rust">La civiltà perduta di Altair IV</p>
      <h2 class="mt-3 font-display text-4xl">I Krell: conoscenza senza limiti.</h2>
      <div class="mt-6 space-y-5 text-lg leading-relaxed text-paper/65">
        <p>I Krell furono una civiltà antichissima e immensamente evoluta, originaria di Altair IV. Un milione di anni prima dell'arrivo degli esseri umani avevano superato guerre, malattie e bisogni materiali, dedicando il proprio mondo alla conoscenza e alla ricerca.</p>
        <p>Il loro capolavoro è la <strong class="font-normal text-paper">Grande Macchina</strong>: un complesso sotterraneo esteso per migliaia di chilometri, alimentato da migliaia di reattori e ancora perfettamente funzionante dopo la scomparsa dei suoi creatori. La macchina può trasformare il pensiero in materia ed energia, senza bisogno di strumenti fisici.</p>
        <p>Il laboratorio conserva anche un <strong class="font-normal text-paper">educatore plastico</strong>, capace di ampliare l'intelligenza, e archivi che Morbius studia da anni. La scala degli ambienti e delle porte suggerisce esseri molto diversi dagli uomini, mai mostrati direttamente dal film.</p>
      </div>
      <blockquote class="mt-7 border-l-2 border-acid pl-5 font-display text-2xl italic leading-relaxed text-paper/80">Una civiltà capace di dominare la materia, ma non necessariamente tutto ciò che vive nella mente.</blockquote>
      <div class="mt-7 grid gap-px bg-white/10 sm:grid-cols-3">
        <div class="bg-ink p-4"><span class="font-mono text-[9px] uppercase tracking-widest text-paper/35">Epoca</span><strong class="mt-2 block font-display text-xl">Un milione di anni fa</strong></div>
        <div class="bg-ink p-4"><span class="font-mono text-[9px] uppercase tracking-widest text-paper/35">Eredità</span><strong class="mt-2 block font-display text-xl">La Grande Macchina</strong></div>
        <div class="bg-ink p-4"><span class="font-mono text-[9px] uppercase tracking-widest text-paper/35">Tema</span><strong class="mt-2 block font-display text-xl">Potere e inconscio</strong></div>
      </div>
      <p class="mt-5 font-mono text-[9px] uppercase tracking-widest text-paper/35">Approfondimento con anticipazioni limitate sulla mitologia del film</p>`;
    this.panelsContainer.append(panel);
  }
}