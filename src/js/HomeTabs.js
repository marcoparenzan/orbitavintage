export class HomeTabs {
  constructor(main, panels, initialId = 'catalogo') {
    this.main = main;
    this.panels = panels.filter(Boolean);
    this.initialId = initialId;
  }

  render() {
    if (!this.main || !this.panels.length) return;
    this.tabList = document.createElement('div');
    this.tabList.id = 'home-tabs';
    this.tabList.setAttribute('role', 'tablist');
    this.tabList.setAttribute('aria-label', 'Sezioni della raccolta');
    this.tabList.className = 'mb-12 grid grid-cols-3 border border-white/15 bg-white/5 p-1 font-mono text-[10px] uppercase tracking-widest sm:inline-grid sm:min-w-[32rem]';

    const labels = { novita: 'Novità', evidenza: 'In evidenza', catalogo: 'Il catalogo' };
    this.panels.forEach(panel => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.homeTab = panel.id;
      button.id = `tab-${panel.id}`;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', panel.id);
      button.className = 'px-3 py-4 transition sm:px-6';
      button.textContent = labels[panel.id] || panel.id;
      button.addEventListener('click', () => this.select(panel.id));
      button.addEventListener('keydown', event => this.onKeydown(event));
      this.tabList.append(button);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', button.id);
    });

    this.main.prepend(this.tabList);
    document.querySelectorAll('a[href="#catalogo"]').forEach(link => link.addEventListener('click', () => this.select('catalogo')));
    this.select(this.initialId);
  }

  select(id) {
    if (!this.panels.some(panel => panel.id === id)) return;
    this.tabList.querySelectorAll('[data-home-tab]').forEach(button => {
      const active = button.dataset.homeTab === id;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      button.classList.toggle('bg-acid', active);
      button.classList.toggle('text-ink', active);
      button.classList.toggle('text-paper/50', !active);
    });
    this.panels.forEach(panel => panel.classList.toggle('hidden', panel.id !== id));
  }

  onKeydown(event) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...this.tabList.querySelectorAll('[data-home-tab]')];
    const current = tabs.indexOf(event.currentTarget);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    this.select(tabs[next].dataset.homeTab);
    tabs[next].focus();
  }
}