export class FavoriteMenu {
  constructor(navigation) { this.navigation = navigation; }

  render() {
    if (!this.navigation) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'relative hidden lg:block';
    wrapper.innerHTML = `
      <button type="button" data-favorite-toggle aria-expanded="false" class="border-b border-rust pb-1 font-mono text-[10px] uppercase tracking-widest text-rust transition hover:text-paper">I preferiti di Marco ▾</button>
      <div data-favorite-menu class="absolute right-0 top-full z-50 mt-4 hidden w-72 border border-white/15 bg-ink/95 p-2 shadow-2xl backdrop-blur-md">
        <a href="il-pianeta-proibito.html" class="block border-b border-white/10 p-4 transition hover:bg-white/5"><span class="block font-display text-lg">Il pianeta proibito</span><span class="mt-1 block font-mono text-[9px] uppercase tracking-widest text-paper/35">Forbidden Planet · 1956</span></a>
        <a href="raumpatrouille-orion.html" class="block p-4 transition hover:bg-white/5"><span class="block font-display text-lg">Pattuglia Spaziale</span><span class="mt-1 block font-mono text-[9px] uppercase tracking-widest text-paper/35">Raumpatrouille Orion · 1966</span></a>
      </div>`;
    this.navigation.prepend(wrapper);
    const button = wrapper.querySelector('[data-favorite-toggle]');
    const menu = wrapper.querySelector('[data-favorite-menu]');
    const close = () => { menu.classList.add('hidden'); button.setAttribute('aria-expanded', 'false'); };
    button.addEventListener('click', event => { event.stopPropagation(); const opening = menu.classList.contains('hidden'); menu.classList.toggle('hidden', !opening); button.setAttribute('aria-expanded', String(opening)); });
    document.addEventListener('click', event => { if (!wrapper.contains(event.target)) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  }
}