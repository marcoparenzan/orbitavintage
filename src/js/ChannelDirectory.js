import { YouTubeChannel } from './YouTubeChannel.js';

export class ChannelDirectory {
  constructor(films, elements) {
    this.films = films;
    this.el = elements;
    this.service = new YouTubeChannel();
    this.channels = [];
  }

  async init() {
    this.bind();
    this.setStatus(`Identificazione dei canali: 0 / ${this.films.length}`);
    const results = [];
    for (let index = 0; index < this.films.length; index += 6) {
      const batch = this.films.slice(index, index + 6);
      const resolved = await Promise.all(batch.map(async film => ({ film, channel: await this.service.lookup(film) })));
      results.push(...resolved);
      this.setStatus(`Identificazione dei canali: ${Math.min(index + batch.length, this.films.length)} / ${this.films.length}`);
    }
    this.channels = this.group(results);
    this.el.total.textContent = this.channels.length;
    this.el.filmTotal.textContent = this.films.length;
    this.el.loading.classList.add('hidden');
    this.el.controls.classList.remove('hidden');
    this.render();
  }

  bind() {
    this.el.search.addEventListener('input', () => this.render());
    this.el.sort.addEventListener('change', () => this.render());
  }

  group(results) {
    const grouped = new Map();
    results.forEach(({ film, channel }) => {
      const fallback = channel.name === 'Canale YouTube';
      const key = fallback ? `unknown:${film.videoId}` : channel.url;
      if (!grouped.has(key)) grouped.set(key, { name: channel.name, url: channel.url, fallback, films: [] });
      grouped.get(key).films.push(film);
    });
    return [...grouped.values()];
  }

  filtered() {
    const query = this.el.search.value.trim().toLocaleLowerCase('it');
    const list = this.channels.filter(channel => !query || `${channel.name} ${channel.films.map(film => film.title).join(' ')}`.toLocaleLowerCase('it').includes(query));
    return list.sort((a, b) => {
      if (this.el.sort.value === 'films') return b.films.length - a.films.length || a.name.localeCompare(b.name, 'it');
      return a.name.localeCompare(b.name, 'it');
    });
  }

  render() {
    const list = this.filtered();
    this.el.grid.replaceChildren(...list.map(channel => this.createCard(channel)));
    this.el.result.textContent = `${list.length} ${list.length === 1 ? 'canale trovato' : 'canali trovati'}`;
    this.el.empty.classList.toggle('hidden', list.length > 0);
  }

  createCard(channel) {
    const article = document.createElement('article');
    article.className = 'flex flex-col border border-white/15 bg-white/[.025] p-5';
    const films = channel.films.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'it'));
    article.innerHTML = `
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0"><p class="font-mono text-[9px] uppercase tracking-widest text-paper/35">${films.length} ${films.length === 1 ? 'titolo' : 'titoli'} nell'archivio</p><h2 class="mt-2 break-words font-display text-2xl">${this.escape(channel.name)}</h2></div>
        <span class="grid size-10 shrink-0 place-items-center rounded-full bg-rust text-xs text-white">▶</span>
      </div>
      <ul class="my-5 flex-1 space-y-2 border-y border-white/10 py-4">${films.map(film => `<li class="flex gap-3 text-sm"><span class="font-mono text-[10px] text-acid">${film.year}</span><a href="${film.youtube}" target="_blank" rel="noopener noreferrer" class="text-paper/60 transition hover:text-paper">${this.escape(film.title)} ↗</a></li>`).join('')}</ul>
      <a href="${channel.url}" target="_blank" rel="noopener noreferrer" class="text-center font-mono text-[10px] uppercase tracking-widest text-acid transition hover:text-paper">${channel.fallback ? 'Apri il video per identificare il canale' : 'Visita il canale YouTube'} ↗</a>`;
    return article;
  }

  setStatus(message) { this.el.status.textContent = message; }
  escape(value) { const span = document.createElement('span'); span.textContent = value; return span.innerHTML; }
}