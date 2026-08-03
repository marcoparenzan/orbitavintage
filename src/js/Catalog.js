import { FilmCard } from './FilmCard.js';
export class Catalog {
  constructor(films, elements, player, channelService) {
    this.films = films; this.el = elements; this.player = player; this.channelService = channelService; this.limit = 12;
    this.populate(); this.bind(); this.render();
  }
  populate() {
    [...new Set(this.films.map(f => Math.floor(f.year / 10) * 10))].sort().forEach(d => this.el.decade.add(new Option(`Anni ${d}`, d)));
    [...new Set(this.films.flatMap(f => f.genres))].sort().forEach(g => this.el.genre.add(new Option(g, g)));
  }
  bind() {
    ['input','change'].forEach(event => this.el.form.addEventListener(event, () => { this.limit = 12; this.render(); }));
    this.el.more.addEventListener('click', () => { this.limit += 12; this.render(); });
    this.el.reset.addEventListener('click', () => { this.el.form.reset(); this.limit = 12; this.render(); });
  }
  filtered() {
    const q = this.el.search.value.trim().toLocaleLowerCase('it');
    const decade = this.el.decade.value, genre = this.el.genre.value;
    const result = this.films.filter(f => (!q || `${f.title} ${f.cast.join(' ')}`.toLocaleLowerCase('it').includes(q)) && (!decade || Math.floor(f.year/10)*10 === +decade) && (!genre || f.genres.includes(genre)));
    const [key, dir] = this.el.sort.value.split('-');
    return result.sort((a,b) => { const av = key === 'added' ? a.added : key === 'title' ? a.title : a.year; const bv = key === 'added' ? b.added : key === 'title' ? b.title : b.year; return (typeof av === 'string' ? av.localeCompare(bv,'it') : av-bv) * (dir === 'desc' ? -1 : 1); });
  }
  render() {
    const list = this.filtered();
    this.el.grid.replaceChildren(...list.slice(0, this.limit).map(f => new FilmCard(f, film => this.player.open(film), this.channelService).render()));
    this.el.count.textContent = `${list.length} ${list.length === 1 ? 'titolo trovato' : 'titoli trovati'}`;
    this.el.empty.classList.toggle('hidden', list.length > 0); this.el.more.classList.toggle('hidden', this.limit >= list.length);
  }
}