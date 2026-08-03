export class ResponsiveLayout {
  constructor(page = document) { this.page = page; }

  apply() {
    this.improveNavigation();
    this.improveTypography();
    this.improveTabs();
    this.improveDialogs();
    this.improveFooter();
  }

  improveNavigation() {
    this.page.querySelectorAll('header nav').forEach(nav => {
      nav.classList.add('min-w-0', 'gap-3', 'py-3', 'sm:py-5');
      const brand = nav.firstElementChild;
      brand?.classList.add('min-w-0', 'shrink');
      const brandText = brand?.lastChild;
      if (brandText?.nodeType === Node.TEXT_NODE) {
        const label = document.createElement('span');
        label.className = 'truncate tracking-[.15em] sm:tracking-[.25em]';
        label.textContent = brandText.textContent;
        brandText.replaceWith(label);
      }
    });
  }

  improveTypography() {
    this.page.querySelectorAll('h1').forEach(title => {
      title.classList.remove('text-6xl');
      title.classList.add('text-5xl', 'min-[380px]:text-6xl');
    });
    this.page.querySelectorAll('h2').forEach(title => title.classList.add('break-words'));
  }

  improveTabs() {
    const detailTabs = this.page.querySelector('#detail-tabs');
    if (detailTabs) {
      detailTabs.classList.remove('inline-flex');
      detailTabs.classList.add('flex', 'max-w-full', 'overflow-x-auto', 'overscroll-x-contain');
      detailTabs.querySelectorAll('button').forEach(button => button.classList.add('shrink-0', 'whitespace-nowrap'));
    }
    const homeTabs = this.page.querySelector('#home-tabs');
    homeTabs?.classList.add('w-full', 'overflow-hidden', 'tracking-normal', 'sm:tracking-widest');
    homeTabs?.querySelectorAll('button').forEach(button => {
      button.classList.remove('px-3');
      button.classList.add('min-w-0', 'px-1', 'text-[9px]', 'leading-tight', 'sm:px-6', 'sm:text-[10px]');
    });
  }

  improveDialogs() {
    this.page.querySelectorAll('dialog').forEach(dialog => dialog.classList.add('max-h-[95dvh]'));
    const player = this.page.querySelector('#player-dialog');
    player?.classList.add('w-[calc(100%-1rem)]', 'sm:w-[min(100%-2rem,64rem)]');
  }

  improveFooter() {
    this.page.querySelectorAll('footer .sm\\:flex-row').forEach(row => row.classList.add('flex-wrap', 'items-start', 'sm:items-center'));
  }
}