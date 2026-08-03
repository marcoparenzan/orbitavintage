import { FilmCard } from './FilmCard.js';
export class FilmShelf {
  constructor(films, elements, player, channelService) {
    this.films = films; this.el = elements; this.player = player; this.channelService = channelService;
  }
  render() {
    const news = this.films.filter(film => film.isNew).sort((a, b) => b.added - a.added).slice(0, 4);
    const featured = this.films.filter(film => film.featured).sort((a, b) => b.added - a.added).slice(0, 4);
    this.renderList(this.el.news, news);
    this.renderList(this.el.featured, featured);
    this.el.newsSection.classList.toggle('hidden', news.length === 0);
    this.el.featuredSection.classList.toggle('hidden', featured.length === 0);
  }
  renderList(container, films) {
    container.replaceChildren(...films.map(film => new FilmCard(film, selected => this.player.open(selected), this.channelService, true).render()));
  }
}