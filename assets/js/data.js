/* Conteúdo e configuração da contagem — GTA VI (projeto de fã). */
(function () {
  'use strict';

  var MEDIA = 'https://www.rockstargames.com/VI/_next/static/media/';

  window.VI_DATA = {
    // Meia-noite (horário local do visitante) de 19/11/2026.
    // A Rockstar ainda não divulgou o horário exato de liberação.
    release: [2026, 10, 19, 0, 0, 0],
    // Janelas da PlayStation Store: meia-noite de 19/11 no fuso de cada loja (o Xbox costuma seguir).
    // O Brasil inteiro libera à meia-noite de Brasília; EUA e Canadá, pela costa leste.
    regions: [
      { name: 'Nova Zelândia', tz: 'Pacific/Auckland', note: 'Primeira região do mundo. No Xbox dá para jogar daqui trocando a região do console.' },
      { name: 'Austrália', tz: 'Australia/Sydney', note: 'Costa leste (Sydney e Melbourne).' },
      { name: 'Japão e Coreia do Sul', tz: 'Asia/Tokyo' },
      { name: 'Alemanha, França, Espanha e Itália', tz: 'Europe/Paris', note: 'Europa Central.' },
      { name: 'Portugal', tz: 'Europe/Lisbon' },
      { name: 'Reino Unido', tz: 'Europe/London' },
      { name: 'Brasil', tz: 'America/Sao_Paulo', note: 'Horário de Brasília para o país inteiro: no Amazonas, Mato Grosso e outros fusos, o relógio local marca mais cedo.' },
      { name: 'Argentina', tz: 'America/Argentina/Buenos_Aires' },
      { name: 'Chile', tz: 'America/Santiago' },
      { name: 'Estados Unidos e Canadá', tz: 'America/New_York', note: 'Meia-noite na costa leste: 21h de 18/11 na costa oeste.' },
      { name: 'México e América Central', tz: 'America/Mexico_City', note: 'Última janela do mundo.' }
    ],
    // A Rockstar antecipou o pré-download de 12 para 10/11 (Newswire, 03/11/2026).
    preload: [2026, 10, 10, 0, 0, 0],
    // Meia-noite de 19/11 na Nova Zelândia (NZDT, UTC+13): a primeira região a liberar.
    early: '2026-11-18T11:00:00Z',
    // Estreia do Trailer 1 (04/12/2023, ~18h30 ET) — usada no "percentual da espera".
    trailer1: '2023-12-04T23:30:00Z',

    // Prévias oficiais publicadas em rockstargames.com/VI/music (seis em 08/10/2026; a CircoLoco depois do lançamento).
    // O áudio é transmitido direto do site oficial; nada é hospedado neste repositório.
    stations: [
      {
        key: 'flash-fm',
        name: 'Flash FM',
        genre: 'Pop',
        hosts: 'Robyn e Alex',
        color: '#ff4f9a',
        src: MEDIA + 'Flash%20FM.059xksp1t-k7h.mp3',
        tracks: [
          { t: 0, title: 'Flash FM', artist: 'Robyn e Alex', dj: true },
          { t: 10, title: 'Good Ones', artist: 'Charli xcx' },
          { t: 39, title: 'Flash FM', artist: 'Robyn e Alex', dj: true },
          { t: 59, title: 'Electric Feel', artist: 'MGMT' },
          { t: 73, title: 'Flash FM', artist: 'Robyn e Alex', dj: true },
          { t: 91, title: 'Midnight Sun (Girls Trip)', artist: 'Zara Larsson & PinkPantheress' },
          { t: 127, title: 'Flash FM', artist: 'Robyn e Alex', dj: true }
        ]
      },
      {
        key: 'cocoteo',
        name: 'Cocoteo FM',
        genre: 'Latina moderna',
        hosts: 'El Martillo e La Gata',
        color: '#ff8ad8',
        src: MEDIA + 'CocoTeo%20FM.0n-4zp0t4l~if.mp3',
        tracks: [
          { t: 0, title: 'Cocoteo FM', artist: 'El Martillo e La Gata', dj: true },
          { t: 23, title: 'EoO', artist: 'Bad Bunny' },
          { t: 43, title: 'Cocoteo FM', artist: 'El Martillo e La Gata', dj: true },
          { t: 57, title: 'Si Es Trucho Es Trucho (Remix)', artist: 'Axel Rulay ft. Farruko & El Alfa' },
          { t: 81, title: 'Cocoteo FM', artist: 'El Martillo e La Gata', dj: true },
          { t: 85, title: 'Canalla', artist: 'Romeo Santos & El Chaval de la Bachata' },
          { t: 114, title: 'Cocoteo FM', artist: 'El Martillo e La Gata', dj: true }
        ]
      },
      {
        key: 'back-country',
        name: 'Back Country Radio',
        genre: 'Country',
        hosts: 'MW e Delta Dawne',
        color: '#e3283e',
        src: MEDIA + 'Back%20Country%20Radio.08cmgjn3.p-j_.mp3',
        tracks: [
          { t: 0, title: 'Back Country Radio', artist: 'MW e Delta Dawne', dj: true },
          { t: 14, title: 'Need a Little Time Off for Bad Behavior', artist: 'David Allan Coe' },
          { t: 33, title: 'Back Country Radio', artist: 'MW e Delta Dawne', dj: true },
          { t: 39, title: "Don't Come Home A-Drinkin' (With Lovin' On Your Mind)", artist: 'Loretta Lynn' },
          { t: 63, title: 'Back Country Radio', artist: 'MW e Delta Dawne', dj: true },
          { t: 79, title: 'The Conversation', artist: 'Hank Williams, Jr. & Waylon Jennings' },
          { t: 99, title: 'Back Country Radio', artist: 'MW e Delta Dawne', dj: true }
        ]
      },
      {
        key: 'afrobank',
        name: 'AfroBank FM',
        genre: 'Amapiano e clássicos africanos',
        hosts: 'Burna e Palmsy',
        color: '#f2c94c',
        src: MEDIA + 'Afrobank.0rtmh0bm33.ky.mp3',
        tracks: [
          { t: 0, title: 'AfroBank FM', artist: 'Burna e Palmsy', dj: true },
          { t: 16, title: 'Joha', artist: 'Asake' },
          { t: 33, title: 'AfroBank FM', artist: 'Burna e Palmsy', dj: true },
          { t: 50, title: 'Gye Wani', artist: 'Pat Thomas ft. Ebo Taylor' },
          { t: 64, title: 'AfroBank FM', artist: 'Burna e Palmsy', dj: true },
          { t: 69, title: "Shay'sana", artist: 'DJ Lag & Robot Boii ft. Kamo Mphela' },
          { t: 97, title: 'AfroBank FM', artist: 'Burna e Palmsy', dj: true }
        ]
      },
      {
        key: 'the-chamber',
        name: 'The Chamber 106.6',
        genre: 'Metal',
        hosts: 'DJ Tom e DJ Kerry',
        color: '#ff2a2a',
        src: MEDIA + 'The%20Chamber%20106.6.11_iey2p6kb55.mp3',
        tracks: [
          { t: 0, title: 'The Chamber', artist: 'DJ Tom e DJ Kerry', dj: true },
          { t: 22, title: 'I', artist: 'Black Sabbath' },
          { t: 52, title: 'The Chamber', artist: 'DJ Tom e DJ Kerry', dj: true },
          { t: 62, title: "I'm Broken", artist: 'Pantera' },
          { t: 86, title: 'The Chamber', artist: 'DJ Tom e DJ Kerry', dj: true },
          { t: 96, title: 'Raining Blood', artist: 'Slayer' },
          { t: 129, title: 'The Chamber', artist: 'DJ Tom e DJ Kerry', dj: true }
        ]
      },
      {
        key: 'dirty-south',
        name: 'Dirty South Classics',
        genre: 'Rap clássico do Sul',
        hosts: 'Trick e Trina',
        color: '#d9b26a',
        src: MEDIA + 'Dirty%20South%20Classics.11o18zry-5mp7.mp3',
        tracks: [
          { t: 0, title: 'Dirty South Classics', artist: 'Trick e Trina', dj: true },
          { t: 22, title: 'Like A Pimp', artist: "David Banner ft. Lil' Flip" },
          { t: 49, title: 'Dirty South Classics', artist: 'Trick e Trina', dj: true },
          { t: 63, title: 'Who Dat', artist: 'JT Money ft. Solé' },
          { t: 96, title: 'Dirty South Classics', artist: 'Trick e Trina', dj: true },
          { t: 101, title: 'Born N Raised', artist: 'DJ Khaled ft. Trick Daddy, Rick Ross & Pitbull' },
          { t: 131, title: 'Dirty South Classics', artist: 'Trick e Trina', dj: true }
        ]
      },
      {
        key: 'circoloco',
        name: 'CircoLoco Records Radio',
        genre: 'House e techno underground',
        hosts: 'DJ Seth e DJ Antonio',
        color: '#e11b1b',
        src: MEDIA + 'Circoloco.0-sd~0su.v2t9.mp3',
        tracks: [
          { t: 0, title: 'CircoLoco Records Radio', artist: 'DJ Seth e DJ Antonio', dj: true },
          { t: 26, title: 'Baby', artist: 'Prospa & Murda Beatz' },
          { t: 48, title: 'CircoLoco Records Radio', artist: 'DJ Seth e DJ Antonio', dj: true },
          { t: 56, title: 'The Attention Deficit Track', artist: 'Skream & Jackmaster' },
          { t: 75, title: 'CircoLoco Records Radio', artist: 'DJ Seth e DJ Antonio', dj: true },
          { t: 81, title: 'COLLECT THE COMMAS', artist: 'PAWSA' },
          { t: 112, title: 'CircoLoco Records Radio', artist: 'DJ Seth e DJ Antonio', dj: true }
        ]
      }
    ],

    // Todas as estações do jogo (créditos do jogo, via Consequence e GameSpot; página de música da Rockstar).
    // key = tem prévia oficial e toca no dial; tag: 'secret' (liberada no jogo) ou 'talk' (só conversa).
    // n = músicas na estação; ex = alguns exemplos.
    allStations: [
      { key: 'flash-fm', name: 'Flash FM', genre: 'Pop', hosts: 'Robyn e Alex Consani', n: 90, ex: ['Charli xcx – Good Ones', 'MGMT – Electric Feel', 'Zara Larsson & PinkPantheress – Midnight Sun'] },
      { key: 'cocoteo', name: 'Cocoteo FM', genre: 'Latina atual: reggaeton, dembow e bachata', hosts: 'Bad Bunny (El Martillo) e RaiNao (La Gata)', n: 30, ex: ['Bad Bunny – EoO', 'Anuel AA – Amanece', 'Axel Rulay – Si Es Trucho Es Trucho (Remix)'] },
      { key: 'back-country', name: 'Back Country Radio', genre: 'Country', hosts: 'Morgan Wallen (MW), Lana Del Rey (Delta Dawne) e Jeremy Dufrene (Mud Dog Mike)', n: 25, ex: ['Glen Campbell – Rhinestone Cowboy', 'George Strait – The Fireman', 'George Jones & Johnny Paycheck – You Can Have Her'] },
      { key: 'afrobank', name: 'AfroBank FM', genre: 'Música africana: amapiano, 3-step e clássicos', hosts: 'Burna Boy (Burna) e Palms Trax (Palmsy)', n: 31, ex: ['Asake – Joha', 'Ayra Starr – SEX BILLS BASS THRILLS', 'Alafia – Assanssan'] },
      { key: 'the-chamber', name: 'The Chamber 106.6', genre: 'Metal', hosts: 'Kerry King (DJ Kerry) e Tom Araya (DJ Tom), do Slayer, com Brian Posehn', n: 24, ex: ['Slayer – Raining Blood', 'Pantera – I’m Broken', 'Anthrax – I Am the Law'] },
      { key: 'dirty-south', name: 'Dirty South Classics', genre: 'Rap clássico do Sul dos EUA', hosts: 'Trick Daddy e Trina, com Gucci Mane', n: 39, ex: ['David Banner – Like A Pimp', 'JT Money – Who Dat', 'B.G. – Bling Bling'] },
      { key: 'circoloco', name: 'CircoLoco Records Radio', genre: 'House e techno underground', hosts: 'Seth Troxler (DJ Seth) e Antonio Carbonaro (DJ Antonio)', n: 27, ex: ['Prospa & Murda Beatz – Baby', 'Skream & Jackmaster – The Attention Deficit Track', 'PAWSA – COLLECT THE COMMAS'], note: 'Todas as músicas da rádio saem no álbum Vice City Dreamin’, em março de 2027.' },
      { name: 'Vice City FM', genre: 'Pop dos anos 80', hosts: '“Weird Al” Yankovic (DJ Al) e Brigitte Nielsen (Madame Brigitte)', n: 71, ex: ['Tears For Fears – Head Over Heels', 'Genesis – Land of Confusion', 'The Cure – Just Like Heaven'] },
      { name: 'V-Rock', genre: 'Rock clássico e hard rock', hosts: 'Lindsey Buckingham (The Buck) e Michael McDonald (Skipper McD)', n: 71, ex: ['AC/DC – Sin City', 'Aerosmith – Livin’ On The Edge', '38 Special – Rockin’ Into The Night'], note: 'Volta de GTA Vice City (2002), com o abutre no logo.' },
      { name: 'Emotion 98.3', genre: 'Soft rock dos anos 70 e 80', hosts: 'Doug Stanhope (Doug Van Dyke)', n: 35, ex: ['Air Supply – All Out of Love', 'Bruce Hornsby And The Range – The Way It Is', 'Ace – How Long'], note: 'Outra que volta de GTA Vice City.' },
      { name: 'Vice City Rap Radio', genre: 'Rap atual', hosts: 'JT e DJ Stevie J; de manhã, Charlamagne tha God e Ivy Rivera no Early AF', n: 92, ex: ['21 Savage – Cookin', 'A$AP Rocky – FLACKITO JODYE', 'A Boogie Wit da Hoodie – Dance With Me'] },
      { name: 'Honey FM', genre: 'R&B e soul dos anos 90', hosts: 'Chilli e T-Boz, do TLC; Craig Robinson no programa Liquid City', n: 61, ex: ['112 – Dance With Me', 'Anita Baker – Sweet Love', 'Akon – Locked Up'] },
      { name: 'Radio La Ola', genre: 'Salsa, música cubana e merengue', hosts: 'Gloria e Emilio Estefan', n: 25, ex: ['Benny Moré – Que Bueno Baila Usted', 'Cachao – Descarga Cubana', 'Banda Blanca – Sopa de Caracol'] },
      { name: 'Stockyard FM', genre: 'Indie dance e eletrônica alternativa', hosts: 'The Dare (Harrison) e PinkPantheress (Victoria)', n: 37, ex: ['!!! – All U Writers', 'ANOTR – Paradise', 'Alex Frankel – Playa Rosa Theme'] },
      { name: 'Radio On-U', genre: 'Reggae e dub', hosts: 'Adrian Sherwood', n: 16, ex: ['Augustus Pablo – Ras Menilik Congo – Harp', 'Creation Rebel – Frontline Dub', 'Carroll Thompson – I’m So Sorry'] },
      { name: 'Gloriana Blues Radio', genre: 'Blues', hosts: 'Buddy Guy (DJ Buddy) e Keith Richards (DJ Keith)', n: 23, ex: ['B.B. King – Chains and Things', 'Bo Diddley – I’m a Man', 'Big Mama Thornton – Bumble Bee'] },
      { name: 'Leonida Jazz Radio', genre: 'Jazz e fusion', hosts: 'Randy Brecker e Stanley Clarke; Yussef Dayes no programa The Nook', n: 36, ex: ['Azymuth – Águia não come mosca', 'Billy Cobham – Crosswind', 'Bob James – Night Crawler'] },
      { name: 'Symphony FM', genre: 'Música clássica', hosts: 'Yuja Wang', n: 19, ex: ['Shostakovich – Sinfonia nº 5', 'Debussy – Nocturnes: Fêtes', 'Liszt – Les Préludes'] },
      { name: 'Kaleidoscope FM', genre: 'Música do mundo e covers raros', hosts: 'Jeremy Irons (DJ Dicky)', n: 19, ex: ['Alim Qasimov & Fargana Qasimova – Say It Right', 'Alkistis Protopsalti – Ola Afta Pou Fovamai', 'Don Melody Club – T’ Materiaal'] },
      { name: 'Worldwide FM', genre: 'Jazz, soul e música do mundo', hosts: 'Gilles Peterson', n: 41, ex: ['Bobby Caldwell – What You Won’t Do for Love', 'Roberta Flack – The First Time Ever I Saw Your Face', 'Digable Planets – Rebirth of Slick'], note: 'Volta de GTA V e GTA Online.' },
      { name: 'The Vault Radio', tag: 'secret', genre: 'Dance, eletrônica e rave', hosts: 'DJ Pretzel', n: 24, ex: ['Âme – Rej', 'Barry Can’t Swim – Return to Bhibo', 'Adana Twins – My Computer'], note: 'Para liberar: na boate The Vault, no centro de Vice City, escaneie com o celular o pôster da máscara de gás rosa.' },
      { name: 'The Sniper of La Perle', tag: 'secret', genre: 'Kompa haitiano, rabòday e club', hosts: 'Kodak Black e Michaël Brun', n: 22, ex: ['Alan Cavé – Chokola', 'Barikad Crew – Ou Paka Gangster', '5Lan – Kanpe devan’m'], note: 'Playlist escondida: libera escaneando com o celular vários pôsteres espalhados por Leonida.' },
      { name: 'WKTT', tag: 'talk', genre: 'Rádio de conversa', hosts: 'The Richard Bastion Show', n: 0, ex: [], note: 'A “We Know the Truth” volta de GTA IV: sátira de rádio conservadora, com ouvintes ao vivo.' },
      { name: 'The Wipe', tag: 'talk', genre: 'Rádio de conversa', hosts: '', n: 0, ex: [], note: 'Sátira sobre as histórias e os personagens mais esquisitos de Leonida.' }
    ],

    // Últimas notícias (mais nova primeiro). Datas futuras aparecem como "em breve".
    news: [
      { date: '2026-12-17', title: 'Maior estreia da história dos EUA', text: 'Pelos dados da Circana, GTA VI foi o jogo mais vendido de novembro nos EUA, liderou no PS5 e no Xbox e virou a maior estreia de um game no país. O gasto com games bateu recorde: US$ 7,14 bilhões no mês.', src: ['GamesIndustry.biz', 'https://www.gamesindustry.biz/gta-6-and-ocarina-of-time-boost-us-video-game-spending-31-to-714bn-in-november-2026'] },
      { date: '2026-12-17', title: 'Estátuas oficiais da Sideshow', text: 'A Sideshow e a Rockstar anunciaram uma parceria para estátuas colecionáveis em escala 1:6 de GTA VI. Preço e data ainda não saíram.', src: ['Sideshow', 'https://www.sideshow.com/blog/rockstar-product-partnership-gta-vi'] },
      { date: '2026-12-11', title: 'Trilha do Justice já saiu', text: 'O álbum com as 30 faixas da trilha original de GTA VI está nos streamings, em CD e em vinil.', src: ['Rockstar', 'https://www.rockstargames.com/newswire/article/178oa87k22o9k5/grand-theft-auto-vi-original-score-by-justice-out-now'] },
      { date: '2026-12-10', title: 'Jogo do Ano no The Game Awards', text: 'GTA VI levou 8 dos 9 prêmios a que concorria, entre eles direção, narrativa, trilha (Justice) e atuação (Manni L. Perez, a Lucia). É o jogo mais premiado da história da premiação.', src: ['Variety', 'https://variety.com/2026/gaming/awards/game-awards-2026-winners-list-1236968937/'] },
      { date: '2026-12-08', title: 'Terceiro patch', text: 'Corrige missões que travavam (Fully Catered, Power Play e The Cartel Heist), o salvamento automático e o nível de procurado. Modo de 60 FPS, de novo, não veio.', src: ['Rockstar', 'https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s'] },
      { date: '2026-12-04', title: 'Álbum da rádio CircoLoco', text: 'Vice City Dreamin’ reúne todas as músicas da CircoLoco Records Radio e sai em março de 2027. O primeiro single, “Addicted”, de Larry Latenight, já está nos streamings.', src: ['Rockstar', 'https://www.rockstargames.com/newswire/article/o3953831k8932o/circoloco-records-presents-vice-city-dreamin'] },
      { date: '2026-12-04', title: 'Take-Two derruba ports para PC', text: 'Mais de 10 mil repositórios de versões não oficiais para PC saíram do GitHub. A versão oficial de PC segue sem anúncio.', src: ['TechPowerUp', 'https://www.techpowerup.com/355468/take-two-sends-new-dmca-wave-against-gta-6-pc-ports'] },
      { date: '2026-12-03', title: 'The Album (Deluxe Edition)', text: 'O álbum de GTA VI ganha 27 faixas extras, com The Dare, Slayyyter, Denzel Curry e outros: são 61 no total.', src: ['Rockstar', 'https://www.rockstargames.com/VI/music'] },
      { date: '2026-11-30', title: 'Segundo patch', text: 'Mais de 100 correções em missões, clima e áudio. Não trouxe modo de 60 FPS e fechou o truque que destravava 60 FPS no Xbox.', src: ['Rockstar', 'https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s'] },
      { date: '2026-11-20', title: 'Maior estreia da história', text: 'US$ 3,79 bilhões em vendas no primeiro dia e 32,5 milhões de cópias vendidas antes do lançamento, segundo a Take-Two. No Metacritic, nota 99.', src: ['Take-Two', 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records'] },
      { date: '2026-11-19', title: 'Leonida abre as portas', text: 'GTA VI chega ao PlayStation 5 e ao Xbox Series X|S.', src: ['Rockstar', 'https://www.rockstargames.com/VI'] }
    ],


    // Vídeos. O "An Extended Look" é servido em MP4 (H.264) pelo CDN de vídeo
    // da própria Rockstar, com legendas oficiais. Os trailers 1 e 2 só existem
    // no YouTube (embed bloqueado pelo dono, erro 150) e em downloads 4K em
    // MPEG-4 Part 2, codec que nenhum navegador reproduz.
    videos: {
      'extended-look': {
        title: 'Grand Theft Auto VI: An Extended Look',
        meta: '27 de agosto de 2026 · gameplay capturada no PS5',
        poster: 'assets/img/trailers/extended-look.webp',
        sources: [
          { label: '4K', height: 2160, src: 'https://videos-rockstargames-com.akamaized.net/v4/rk721912/flv/en-us-2160p.mp4' },
          { label: '1080p', height: 1080, src: 'https://videos-rockstargames-com.akamaized.net/v4/rk721912/flv/en-us-1080p.mp4' },
          { label: '720p', height: 720, src: 'https://videos-rockstargames-com.akamaized.net/v4/rk721912/flv/en-us-720p.mp4' },
          { label: '360p', height: 360, src: 'https://videos-rockstargames-com.akamaized.net/v4/rk721912/flv/en-us-360p.mp4' }
        ],
        captions: [
          { lang: 'pt-BR', label: 'Português (Brasil)', src: 'https://videos-rockstargames-com.akamaized.net/v4/rk721912/cap/pt-br.vtt' },
          { lang: 'en', label: 'English', src: 'https://videos-rockstargames-com.akamaized.net/v4/rk721912/cap/en-us.vtt' },
          { lang: 'es', label: 'Español (México)', src: 'https://videos-rockstargames-com.akamaized.net/v4/rk721912/cap/es-mx.vtt' }
        ],
        links: [
          { label: 'Netflix', href: 'https://www.netflix.com/GTAVI' },
          { label: 'YouTube', href: 'https://www.youtube.com/watch?v=tJbzMqJGH4k' }
        ]
      },
      'launch-trailer': {
        title: 'Grand Theft Auto VI — Trailer de lançamento',
        meta: '15 de outubro de 2026 · “Flower in a Hurricane” — Justice, Tame Impala e SZA',
        poster: 'assets/img/trailers/launch-trailer.webp',
        // 1080p convertido e hospedado aqui; o 4K é o arquivo oficial (H.264, ~70 Mbps) direto do CDN da Rockstar
        sources: [
          { label: '4K', height: 2160, src: 'https://media-rockstargames-com.akamaized.net/VI/downloads/videos/GTAVI_Launch_Trailer/GTAVI_Launch_Trailer.mp4' },
          { label: '1080p', height: 1080, src: 'assets/video/gtavi-launch-trailer-1080p.mp4' }
        ],
        youtube: 'rz1B4B2yBZY',
        links: [{ label: 'YouTube', href: 'https://www.youtube.com/watch?v=rz1B4B2yBZY' }]
      },
      'trailer-2': {
        title: 'Grand Theft Auto VI — Trailer 2',
        meta: '6 de maio de 2025 · “Hot Together” — The Pointer Sisters',
        poster: 'assets/img/trailers/trailer-2.webp',
        // convertido do download oficial em 4K (MPEG-4 Part 2) para H.264, que todo navegador toca
        sources: [{ label: '1080p', height: 1080, src: 'assets/video/gtavi-trailer-2-1080p.mp4' }],
        youtube: 'VQRLujxTm3c',
        links: [{ label: 'YouTube', href: 'https://www.youtube.com/watch?v=VQRLujxTm3c' }]
      },
      'trailer-1': {
        title: 'Grand Theft Auto VI — Trailer 1',
        meta: 'Dezembro de 2023 · “Love Is a Long Road” — Tom Petty',
        poster: 'assets/img/trailers/trailer-1.webp',
        sources: [{ label: '1080p', height: 1080, src: 'assets/video/gtavi-trailer-1-1080p.mp4' }],
        youtube: 'QdBZY2fkU-0',
        links: [{ label: 'YouTube', href: 'https://www.youtube.com/watch?v=QdBZY2fkU-0' }]
      }
    },

    places: [
      { key: 'vice-city', name: 'Vice City', desc: 'Praias, néon e excesso. A capital do glamour de Leonida, onde todo mundo quer ficar famoso — ou rico — antes do pôr do sol.' },
      { key: 'leonida-keys', name: 'Leonida Keys', desc: 'Um colar de ilhas tropicais ligadas por pontes, onde barcos, pescaria e contrabando fazem parte da paisagem.' },
      { key: 'grassrivers', name: 'Grassrivers', desc: 'Pântanos sem fim, aerobarcos e jacarés: um mundo selvagem a poucos quilômetros dos arranha-céus.' },
      { key: 'port-gellhorn', name: 'Port Gellhorn', desc: 'Cidade portuária esquecida na costa do Golfo, de motéis baratos, boates de beira de estrada e indústria decadente.' },
      { key: 'ambrosia', name: 'Ambrosia', desc: 'O interior industrial dominado pela refinaria de açúcar — e pelas gangues de motoqueiros que rodam pelas estradas.' },
      { key: 'mount-kalaga', name: 'Mount Kalaga', desc: 'Montanhas, rios e trilhas no norte de Leonida: território de caçadores, aventureiros e de quem quer sumir do mapa.' }
    ]
  };
})();
