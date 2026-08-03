export class FavoriteFilmPage {
  constructor(tabList, panels) {
    this.tabs = [...tabList.querySelectorAll('[data-tab]')];
    this.panels = [...panels];
  }

  init() {
    this.tabs.forEach(tab => tab.addEventListener('click', () => this.select(tab.dataset.tab)));
    this.select(this.tabs[0]?.dataset.tab);
  }

  select(id) {
    this.tabs.forEach(tab => {
      const active = tab.dataset.tab === id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.classList.toggle('bg-acid', active);
      tab.classList.toggle('text-ink', active);
      tab.classList.toggle('text-paper/60', !active);
    });
    this.panels.forEach(panel => panel.classList.toggle('hidden', panel.id !== id));
  }
}