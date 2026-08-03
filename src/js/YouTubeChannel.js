export class YouTubeChannel {
  constructor() { this.cache = new Map(); }
  async attach(link, film) {
    if (!this.cache.has(film.videoId)) this.cache.set(film.videoId, this.lookup(film));
    const channel = await this.cache.get(film.videoId);
    if (!link.isConnected) return;
    link.href = channel.url;
    link.textContent = `${channel.name} ↗`;
    link.title = `Vai al canale YouTube ${channel.name}`;
  }
  async lookup(film) {
    try {
      const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(film.youtube)}&format=json`;
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('Canale non disponibile');
      const data = await response.json();
      return { name: data.author_name, url: data.author_url };
    } catch (_) {
      return { name: 'Canale YouTube', url: film.youtube };
    }
  }
}