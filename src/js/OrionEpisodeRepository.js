export class OrionEpisodeRepository {
  getAll() {
    const rows = [
      [1, 'Aggressione', 'Angriff aus dem All', '79qN_nEb7AA'],
      [2, 'Il pianeta fuori rotta', 'Planet außer Kurs', 'Qr0PkevC2po'],
      [3, 'I guardiani della legge', 'Hüter des Gesetzes', 'GjnYvuFosgU'],
      [4, 'I disertori', 'Deserteure', '1IoKqhChh5Q'],
      [5, 'Battaglia per il Sole', 'Kampf um die Sonne', 'D8NDtKcMAEw'],
      [6, 'Trappola Spaziale', 'Die Raumfalle', 'itObYBqGndo'],
      [7, 'Invasione', 'Invasion', '1_XirK6laHc']
    ];
    return rows.map(([number, title, originalTitle, videoId]) => ({
      number, title, originalTitle, videoId,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      exact: true
    }));
  }
}