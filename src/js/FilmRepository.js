export class FilmRepository {
  getAll() {
    // L'ordine fisico di queste righe è l'ordine di inserimento: aggiungere sempre in fondo.
    // Di norma newIds contiene un solo lotto; su richiesta può essere esteso senza rimuovere le novità correnti.
    // Il sesto campo opzionale contiene versioni linguistiche alternative della stessa opera.
    const rows = [
      ['Things to Come',1936,'Fantascienza, Dramma','Raymond Massey, Edward Chapman','eB_DxSZO6mA'],
      ['Flash Gordon Conquers the Universe',1940,'Serial, Avventura','Buster Crabbe, Carol Hughes','XEKaDrTN5Kk'],
      ['Batman',1943,'Serial, Avventura','Lewis Wilson, Douglas Croft','gMc-ofJ1t-E'],
      ['Unknown Island',1948,'Avventura, Mostri','Virginia Grey, Phillip Reed','Koy93joVUAM'],
      ['Flight to Mars',1951,'Avventura spaziale','Marguerite Chapman, Cameron Mitchell','iqYpk5zGUxk'],
      ['The Thing from Another World',1951,'Horror, Alieni','Kenneth Tobey, Margaret Sheridan','h0N9WQJVPLM'],
      ['Zombies of the Stratosphere',1952,'Serial, Avventura','Judd Holdren, Leonard Nimoy','qoLg7P2kaPs'],
      ['Phantom from Space',1953,'Horror, Alieni','Ted Cooper, Noreen Nash','llfa7hThVaA'],
      ['Commando Cody: Sky Marshal of the Universe',1953,'Serial, Avventura','Judd Holdren, Aline Towne','Y1ov_bmZPJE'],
      ['Tobor the Great',1954,'Robot, Avventura','Charles Drake, Karin Booth','tcTo1sKAJyk'],
      ['The Aztec Mummy Against the Humanoid Robot',1958,'Horror, Robot','Ramón Gay, Rosa Arenas','7F1T8YOMtvE'],
      ['War of the Satellites',1958,'Invasione, Avventura','Dick Miller, Susan Cabot','zvJAHgjHAqs'],
      ['First Man into Space',1959,'Horror, Avventura spaziale','Marshall Thompson, Marla Landi','IuTW8S-qU-E'],
      ['The Cosmic Man',1959,'Alieni, Dramma','John Carradine, Bruce Bennett','p1mLRCsSWKM'],
      ['Battle in Outer Space',1959,'Invasione, Avventura spaziale','Ryō Ikebe, Kyōko Anzai','0tDnW5Xhg44'],
      ['Battle Beyond the Sun',1959,'Avventura spaziale','Ivan Pereverzev, Aleksandr Shvorin','wLMMbCTGMaw'],
      ['The Wasp Woman',1959,'Horror, Mostri','Susan Cabot, Anthony Eisley','JpPAN6frZmU'],
      ['First Spaceship on Venus',1960,'Avventura spaziale','Yoko Tani, Oldřich Lukeš','VpTz3V03AKE'],
      ['The Phantom Planet',1961,'Avventura spaziale','Dean Fredericks, Coleen Gray','JvudhelWYXQ'],
      ['Gorgo',1961,'Mostri, Catastrofico','Bill Travers, William Sylvester','7Q7EdmVt5So'],
      ['The Atomic Brain',1963,'Horror, Esperimenti','Marjorie Eaton, Frank Gerstle','UX1EamYbqXc'],
      ['The Last Man on Earth',1964,'Horror, Post-apocalittico','Vincent Price, Franca Bettoia','ovXE-vdSAL4'],
      ['Space Probe Taurus',1965,'Avventura spaziale','Francine York, James Brown','U_R7LoJCR2E'],
      ['Thunderbirds: Terror in New York City',1965,'Serie TV, Avventura','Peter Dyneley, Sylvia Anderson','VlwqQxTu-Rk'],
      ['Raumpatrouille Orion',1966,'Serie TV, Avventura spaziale','Dietmar Schönherr, Eva Pflug','k6ds_wsBFQI'],
      ['Journey to the Center of Time',1967,'Viaggi nel tempo','Scott Brady, Anthony Eisley','-dtJf2yW-e0'],
      ['The Champions: Full Circle',1969,'Serie TV, Spionaggio','Stuart Damon, Alexandra Bastedo','vBwaGmQ4NY4'],
      ['Capricorn One',1977,'Thriller, Spazio','Elliott Gould, James Brolin','79hEis6oV9I'],
      ['Battle Beyond the Stars',1980,'Avventura spaziale','Richard Thomas, George Peppard','5BuCTvYlfJc'],
      ['Saturn 3',1980,'Horror, Robot','Kirk Douglas, Farrah Fawcett','P2Yl4aCeU6k'],
      ['Earth Star Voyager',1988,'Avventura spaziale','Duncan Regehr, Brian McNamara','KDFF9sIT6jE'],
      ['Space: Above and Beyond',1995,'Serie TV, Avventura spaziale','Morgan Weisser, Kristen Cloke','6UtO7eABQ10'],
      ['Knowing',2009,'Catastrofico, Thriller','Nicolas Cage, Rose Byrne','flMImZ3bRJI'],
      ['Spacewalker',2017,'Storico, Avventura spaziale','Yevgeny Mironov, Konstantin Khabensky','3ryQzz9TTtw'],
      ['Solar Impact',2019,'Catastrofico, Azione','Grace Dixon, Oliver Goodwill','4saG52cRqPg'],
      ['They Came from Beyond Space',1967,'Alieni, Invasione','Robert Hutton, Jennifer Jayne','26Fp2afzsPA'],
      ['Meteor',1979,'Catastrofico','Sean Connery, Natalie Wood','vQNqyjvd1Jg'],
      ['Voyage to the Planet of Prehistoric Women',1968,'Avventura spaziale, Fantascienza','Mamie Van Doren, Mary Marr','GaTrckJ0jBU'],
      ['Project Moonbase',1953,'Avventura spaziale','Donna Martell, Hayden Rorke','i0PH4O6RcA8'],
      ['The Alpha Incident',1978,'Thriller, Fantascienza','Ralph Meeker, Stafford Morgan','8P63B6SpWZo'],
      ['Kronos',1957,'Robot, Alieni','Jeff Morrow, Barbara Lawrence','G2TyAvCx_8s'],
      ['Secret Agent X-9',1945,'Serial, Spionaggio','Lloyd Bridges, Keye Luke','fhyMqb8ahlM'],
      ['The Green Hornet',1940,'Serial, Avventura','Gordon Jones, Keye Luke','8Hy6iFOwBes'],
      ['Rocketship X-M',1950,'Avventura spaziale','Lloyd Bridges, Osa Massen','xrXkJw6NiO8'],
      ['Battle of the Worlds',1961,'Alieni, Avventura','Claude Rains, Bill Carter','FXKxEyh6A5k'],
      ['The Phantom',1943,'Serial, Avventura','Tom Tyler, Jeanne Bates','mewRC9y_mMM'],
      ['Gamera vs. Guiron',1969,'Mostri, Avventura spaziale','Nobuhiro Kajima, Christopher Murphy','UppWqgsKF_Q'],
      ['Superargo and the Faceless Giants',1968,'Supereroi, Fantascienza','Giovanni Cianfriglia, Guy Madison','3GumuFLYf3s'],
      ['Adventures of Captain Marvel',1941,'Serial, Supereroi','Tom Tyler, Frank Coghlan Jr.','QSseP8A-S9s'],
      ['Fire Maidens from Outer Space',1956,'Alieni, Avventura spaziale','Anthony Dexter, Susan Shaw','cKhZjQ1YtBU'],
      ['Cyborg 2087',1966,'Viaggi nel tempo, Cyborg','Michael Rennie, Karen Steele','9vGu55liVMM'],
      ['Buck Rogers',1939,'Serial, Avventura spaziale','Buster Crabbe, Constance Moore','jI1k35m-aG8'],
      ['Mission Mars',1968,'Avventura spaziale, Alieni','Darren McGavin, Nick Adams','hZQJCdIaG28'],
      ['Earth vs. the Flying Saucers',1956,'Invasione, Alieni','Hugh Marlowe, Joan Taylor','giV-Kz9qe_o'],
      ['Captain Video: Master of the Stratosphere',1951,'Serial, Avventura spaziale','Judd Holdren, Larry Stewart','rw-bMtsjVc8'],
      ['Destination Moon',1950,'Avventura spaziale','John Archer, Warner Anderson','UbRWcpLs9fw'],
      ["Film cult di fantascienza degli anni '50",1950,'Fantascienza','Titolo e interpreti non dichiarati','k801osUdBxI'],
      ['La morte viene dallo spazio',1958,'Catastrofico, Fantascienza','Paul Hubschmid, Madeleine Fischer','yc8AjjOQ_3E'],
      ['Giochi stellari (The Last Starfighter)',1984,'Avventura spaziale, Fantascienza','Lance Guest, Robert Preston','zDz2y97-CVk',[
        { label: 'Italiano', videoId: 'zDz2y97-CVk' },
        { label: 'English', videoId: '_pOuA7NTNj8' }
      ]]
    ];
    const newIds = new Set(['k801osUdBxI','yc8AjjOQ_3E','zDz2y97-CVk']);
    const featuredIds = new Set(['eB_DxSZO6mA','ovXE-vdSAL4']);
    return rows.map(([title,year,genres,cast,videoId,versions], index) => ({
      id: videoId, title, year, genres: genres.split(', '), cast: cast.split(', '), videoId,
      versions: versions || [{ label: 'Video', videoId }],
      added: index, isNew: newIds.has(videoId), featured: featuredIds.has(videoId),
      youtube: `https://www.youtube.com/watch?v=${videoId}`,
      wikipedia: `https://it.wikipedia.org/wiki/Speciale:Ricerca?search=${encodeURIComponent(title + ' film')}`,
      imdb: `https://www.imdb.com/find/?q=${encodeURIComponent(title + ' ' + year)}&s=tt`
    }));
  }
}