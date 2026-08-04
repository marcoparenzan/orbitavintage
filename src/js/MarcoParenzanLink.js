export class MarcoParenzanLink {
  constructor(root = document) {
    this.root = root;
    this.url = 'https://www.marcoparenzan.it';
  }

  render() {
    this.addToHeaders();
    this.updateFooterCredits();
  }

  addToHeaders() {
    this.root.querySelectorAll('header nav').forEach(nav => {
      if (nav.querySelector('[data-marco-site]')) return;

      const link = document.createElement('a');
      link.href = this.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.dataset.marcoSite = '';
      link.className = 'shrink-0 font-mono text-[9px] uppercase tracking-wider text-paper/55 transition hover:text-acid sm:text-[10px] sm:tracking-widest';
      link.innerHTML = '<span class="sm:hidden">MP.it</span><span class="hidden sm:inline">marcoparenzan.it ↗</span>';

      const controls = nav.lastElementChild;
      if (controls?.tagName === 'DIV') {
        controls.prepend(link);
        return;
      }

      const trailingLink = controls?.tagName === 'A' ? controls : null;
      const group = document.createElement('div');
      group.className = 'flex shrink-0 items-center gap-3 sm:gap-5';
      nav.append(group);
      group.append(link);
      if (trailingLink) group.append(trailingLink);
    });
  }

  updateFooterCredits() {
    this.root.querySelectorAll('footer a').forEach(link => {
      if (!link.textContent.toLowerCase().includes('marco parenzan')) return;
      link.href = this.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }
}
