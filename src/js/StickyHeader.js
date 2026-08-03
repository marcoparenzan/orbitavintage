export class StickyHeader {
  constructor(header, navigation) {
    this.header = header;
    this.navigation = navigation;
  }

  render() {
    if (!this.header || !this.navigation) return;
    const bar = document.createElement('div');
    bar.className = 'fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-ink/90 shadow-lg shadow-black/20 backdrop-blur-md';
    this.header.insertBefore(bar, this.navigation);
    bar.append(this.navigation);
    this.header.classList.add('pt-20');
  }
}