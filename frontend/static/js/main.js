/* ==========================================================================
   main.js - CineFlix shared data layer + helpers
   PHASE 2 (frontend plumbing) + PHASE 3/4/7/8/9/10 support data.

   PURPOSE:
   In a real build this data comes from the Django REST API. For the pure
   HTML frontend, this file acts as the single source of truth (sample data
   stored in localStorage) so every page stays connected:
     Home -> Movies -> Details -> Showtimes -> Seats -> Checkout -> Payment
                                                          -> E-ticket
   ========================================================================== */

/* ---------- PHASE 4: movie catalogue (would come from /movies API) */
var CF_FORMATS = ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'];
var CF_LANGUAGES = ['Telugu', 'Hindi', 'English'];

var CF_MOVIES = [
  /* --- Telugu --- */
  { id: 1, title: 'Ramayana', genres: ['Mythological', 'Action', 'Adventure'], rating: 9.1,
    duration: '2h 50m', cert: 'UA', lang: 'Telugu', formats: ['2D', '3D'], poster: 'ramayana.svg', img: 'ramayana.avif',
    desc: 'The epic tale of Lord Rama retold on the grandest scale ever \u2014 a mythological action adventure spectacle.',
    hue: 25 },
  { id: 2, title: 'Scene', genres: ['Drama'], rating: 7.8,
    duration: '2h 05m', cert: 'U', lang: 'Telugu', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'scene.svg', img: 'scene.avif',
    desc: 'A raw, emotional drama about the scenes behind the scenes of a middle-class life.',
    hue: 280 },
  { id: 3, title: 'Aadarsha Kutumbam House No: 47 (AK 47)', genres: ['Thriller', 'Family', 'Comedy'], rating: 8.0,
    duration: '2h 15m', cert: 'UA', lang: 'Telugu', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'ak47.svg', img: 'aadarsha-kutumbam.avif',
    desc: 'An ideal family at house no. 47 hides a thrilling secret that turns their comedy of errors upside down.',
    hue: 150 },
  { id: 4, title: 'Jailer 2', genres: ['Action', 'Thriller'], rating: 8.6,
    duration: '2h 35m', cert: 'UA', lang: 'Telugu', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'jailer2.svg', img: 'jailer-2.avif',
    desc: 'The tiger returns. A quiet jailer\u2019s past roars back in this high-octane sequel.',
    hue: 0 },
  { id: 5, title: 'Summer Holidays', genres: ['Comedy', 'Family'], rating: 7.4,
    duration: '2h 00m', cert: 'U', lang: 'Telugu', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'summer-holidays.svg', img: 'summer-holidays.avif',
    desc: 'One long summer, one crazy household \u2014 a feel-good family entertainer.',
    hue: 45 },
  { id: 6, title: 'Cult', genres: ['Thriller', 'Mystery'], rating: 7.9,
    duration: '2h 10m', cert: 'A', lang: 'Telugu', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'cult.svg', img: 'cult.avif',
    desc: 'A journalist investigates a remote ashram and uncovers a cult darker than she imagined.',
    hue: 320 },
  /* --- Hindi --- */
  { id: 7, title: 'Ramayana (Hindi)', genres: ['Mythological', 'Action', 'Adventure'], rating: 9.1,
    duration: '2h 50m', cert: 'UA', lang: 'Hindi', formats: ['2D', '3D'], poster: 'ramayana-hindi.svg', img: 'ramayana.avif',
    desc: 'The epic tale of Lord Rama retold on the grandest scale ever \u2014 now in Hindi.',
    hue: 25 },
  { id: 8, title: 'Udta Teer', genres: ['Action', 'Drama'], rating: 7.7,
    duration: '2h 12m', cert: 'UA', lang: 'Hindi', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'udta-teer.svg', img: 'udta-teer.avif',
    desc: 'An arrow once loosed cannot return \u2014 a gritty action drama about a man who never looks back.',
    hue: 200 },
  /* --- English --- */
  { id: 9, title: 'The Cat in the Hat', genres: ['Animation', 'Comedy', 'Family'], rating: 7.5,
    duration: '1h 45m', cert: 'U', lang: 'English', formats: ['2D', '3D', '4DX 3D'], poster: 'cat-in-hat.svg', img: 'the-cat-in-the-hat.avif',
    desc: 'The mischievous cat in the tall striped hat turns a rainy day into chaos and fun.',
    hue: 190 },
  /* --- new: Telugu --- */
  { id: 10, title: 'Ranabaali', genres: ['Romance', 'Drama'], rating: 7.8,
    duration: '2h 18m', cert: 'UA', lang: 'Telugu', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'ranabaali.svg', img: 'ranabaali.avif',
    desc: 'A love story woven around sacrifice and devotion \u2014 a heartfelt romantic drama.',
    hue: 340 },
  { id: 11, title: 'Mayookha', genres: ['Fantasy', 'Romance'], rating: 8.2,
    duration: '2h 22m', cert: 'UA', lang: 'Telugu', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'mayookha.svg', img: 'mayookha.avif',
    desc: 'An enchanting fantasy where illusions and love blur into one magical journey.',
    hue: 300 },
  { id: 12, title: 'Doraemon', genres: ['Animation', 'Adventure', 'Family'], rating: 8.4,
    duration: '1h 50m', cert: 'U', lang: 'Telugu', formats: ['2D', '3D', '4DX 3D'], poster: 'doraemon-telugu.svg', img: 'doraemon-castle-of-the-undersea-devil.avif',
    desc: 'The beloved robotic cat returns with gadgets, giggles and a heart-warming adventure.',
    hue: 200 },
  /* --- new: Hindi --- */
  { id: 13, title: 'The Cat in the Hat (Hindi)', genres: ['Animation', 'Comedy', 'Family'], rating: 7.5,
    duration: '1h 45m', cert: 'U', lang: 'Hindi', formats: ['2D', '3D', '4DX 3D'], poster: 'cat-in-hat-hindi.svg', img: 'the-cat-in-the-hat.avif',
    desc: 'The mischievous cat in the tall striped hat turns a rainy day into chaos and fun \u2014 now in Hindi.',
    hue: 190 },
  { id: 14, title: 'Jailer 2 (Hindi)', genres: ['Action', 'Thriller'], rating: 8.6,
    duration: '2h 35m', cert: 'UA', lang: 'Hindi', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'jailer2-hindi.svg', img: 'jailer-2.avif',
    desc: 'The tiger returns \u2014 the high-octane sequel now in Hindi.',
    hue: 0 },
  { id: 15, title: 'Doraemon (Hindi)', genres: ['Animation', 'Adventure', 'Family'], rating: 8.4,
    duration: '1h 50m', cert: 'U', lang: 'Hindi', formats: ['2D', '3D', '4DX 3D'], poster: 'doraemon-hindi.svg', img: 'doraemon-castle-of-the-undersea-devil.avif',
    desc: 'The beloved robotic cat returns with gadgets, giggles and a heart-warming adventure \u2014 now in Hindi.',
    hue: 200 },
  /* --- new: English --- */
  { id: 16, title: 'Spider-Man', genres: ['Superhero', 'Action', 'Sci-Fi'], rating: 8.8,
    duration: '2h 20m', cert: 'UA', lang: 'English', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'spider-man.svg', img: 'spider-man-brand-new-day.avif',
    desc: 'Your friendly neighbourhood hero swings back into action against a brand-new threat.',
    hue: 0 },
  { id: 17, title: 'Verity', genres: ['Thriller', 'Mystery'], rating: 7.6,
    duration: '2h 05m', cert: 'A', lang: 'English', formats: ['2D', '3D', 'DOLBY CINEMA 3D', '4DX 3D'], poster: 'verity.svg', img: 'verity.avif',
    desc: 'A psychological thriller where nothing \u2014 and no one \u2014 is quite what it seems.',
    hue: 260 }
];

/* ---------- upcoming movies (would come from /movies/upcoming API) ---------- */
var CF_UPCOMING = {
  Telugu: [
    { title: 'Bhogi', release: '12 Nov 2026' },
    { title: 'G.O.A.T', release: '12 Nov 2026' },
    { title: 'Donga Naa Koduku', release: '13 Nov 2026' },
    { title: 'Dark Chocolate', release: '13 Nov 2026' },
    { title: 'Itlu Arjuna', release: '13 Nov 2026' },
    { title: 'ENE Repeat', release: '19 Nov 2026' },
    { title: 'Aakasamlo Oka Tara', release: '20 Nov 2026' },
    { title: 'Mysaa', release: '27 Nov 2026' },
    { title: 'Haindava', release: '27 Nov 2026' },
    { title: 'Vrushakarma', release: '4 Dec 2026' },
    { title: 'Alias Rukmini', release: '4 Dec 2026' },
    { title: 'Legacy', release: '4 Dec 2026' },
    { title: 'Dada', release: '24 Dec 2026' },
    { title: 'King 100', release: '24 Dec 2026' },
    { title: 'Reality', release: '25 Dec 2026' }
  ],
  Hindi: [
    { title: 'Laagi Chhoote Na', release: '13 Nov 2026' },
    { title: 'Suryaa: Ant Se Aarambh Tak', release: '20 Nov 2026' },
    { title: 'Party Animals', release: '20 Nov 2026' },
    { title: 'Yeh Prem Mol Liya', release: '27 Nov 2026' },
    { title: 'Gunmaaster G9', release: '27 Nov 2026' },
    { title: 'Eetha', release: '4 Dec 2026' },
    { title: '3 Monkeys', release: '4 Dec 2026' },
    { title: 'Main Na Raha Mera', release: '11 Dec 2026' },
    { title: 'King', release: '24 Dec 2026' }
  ],
  English: [
    { title: 'The Hunger Games: Sunrise on the Reaping', release: '20 Nov 2026', genres: 'Action \u00B7 Adventure \u00B7 Sci-Fi' },
    { title: 'Violent Night 2', release: '4 Dec 2026', genres: 'Action \u00B7 Comedy' },
    { title: 'Avengers: Doomsday', release: '17 Dec 2026', genres: 'Superhero \u00B7 Action \u00B7 Sci-Fi' },
    { title: 'Dune: Part Three', release: '18 Dec 2026', genres: 'Sci-Fi \u00B7 Adventure' },
    { title: 'The Angry Birds Movie 3', release: '23 Dec 2026', genres: 'Animation \u00B7 Comedy' },
    { title: 'Jumanji: Open World', release: '25 Dec 2026', genres: 'Adventure \u00B7 Fantasy \u00B7 Comedy' }
  ]
};

/* ---------- PHASE 5: popular cities + partner theatres (would come from API) */
var CF_CITIES = ['Hyderabad', 'Bengaluru', 'Chennai', 'Mumbai', 'Delhi NCR', 'Pune', 'Kolkata', 'Vijayawada', 'Visakhapatnam', 'Warangal'];
var CF_THEATRES = [
  { id: 1, name: 'PVR Phoenix Mall', city: 'Bengaluru', address: 'Whitefield Main Road' },
  { id: 2, name: 'INOX Garuda', city: 'Bengaluru', address: 'MG Road' },
  { id: 3, name: 'Cinepolis Andheri', city: 'Mumbai', address: 'Andheri West' },
  { id: 4, name: 'PVR Juhu', city: 'Mumbai', address: 'Juhu Tara Road' },
  { id: 5, name: 'AMB Cinemas', city: 'Hyderabad', address: 'Gachibowli' },
  { id: 6, name: 'PVR ICON Hitech', city: 'Hyderabad', address: 'Hitech City' },
  { id: 7, name: 'Devi Complex', city: 'Chennai', address: 'Mount Road' },
  { id: 8, name: 'PVR Select City', city: 'Delhi NCR', address: 'Saket' },
  { id: 9, name: 'E-Square', city: 'Pune', address: 'University Road' }
];

/* ---------- PHASE 6: show times + prices (would come from API) */
var CF_TIMES = ['09:30 AM', '12:30 PM', '03:30 PM', '06:30 PM', '09:30 PM'];
var CF_SEAT_PRICES = { REGULAR: 180, PREMIUM: 250, RECLINER: 420 };

/* ---------- generic localStorage helpers */
function cfGet(key, fallback) {
  try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function cfSet(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

/* ---------- PHASE 5: selected city */
function cfGetCity() { return cfGet('cf_city', CF_CITIES[0]); }
function cfSetCity(city) { cfSet('cf_city', city); }

/* ---------- PHASE 3: session (would be a Django session) */
function cfGetUser() { return cfGet('cf_user', null); }
function cfLogin(username) { cfSet('cf_user', { username: username }); }
function cfLogout() { localStorage.removeItem('cf_user'); }

/* ---------- PHASE 7/8: booking flow state (movie -> show -> seats) */
function cfGetFlow() { return cfGet('cf_flow', null); }
function cfSetFlow(flow) { cfSet('cf_flow', flow); }
function cfClearFlow() { localStorage.removeItem('cf_flow'); }

/* ---------- booking language/format preference (chosen before theatres) */
function cfGetBookingPref(movieId) {
  return cfGet('cf_bpref_' + movieId, null);
}
function cfSetBookingPref(movieId, pref) { cfSet('cf_bpref_' + movieId, pref); }

/* ---------- snacks cart (snacks.html during booking) ---------- */
function cfGetSnacks() { return cfGet('cf_snacks', []); }
function cfSetSnacks(items) { cfSet('cf_snacks', items); }
function cfClearSnacks() { localStorage.removeItem('cf_snacks'); }

/* ---------- PHASE 8: stored bookings */
function cfGetBookings() { return cfGet('cf_bookings', []); }
function cfAddBooking(booking) {
  var all = cfGetBookings(); all.unshift(booking); cfSet('cf_bookings', all);
}

/* ---------- PHASE 7: seat locking (5-minute hold, simulated server lock) */
function cfHoldsKey(showKey) { return 'cf_holds_' + showKey; }
function cfGetHolds(showKey) {
  var holds = cfGet(cfHoldsKey(showKey), []);
  var now = Date.now();
  holds = holds.filter(function (h) { return now - h.at < 5 * 60 * 1000; });
  cfSet(cfHoldsKey(showKey), holds);
  return holds;
}
function cfLockSeat(showKey, seatId) {
  var holds = cfGetHolds(showKey);
  holds.push({ seat: seatId, at: Date.now() });
  cfSet(cfHoldsKey(showKey), holds);
}
function cfUnlockSeat(showKey, seatId) {
  var holds = cfGetHolds(showKey).filter(function (h) { return h.seat !== seatId; });
  cfSet(cfHoldsKey(showKey), holds);
}
function cfUnlockAll(showKey) { localStorage.removeItem(cfHoldsKey(showKey)); }

/* ---------- PHASE 6: build a deterministic show key + metadata */
function cfShowKey(movieId, theatreId, dateIdx, timeIdx) {
  return movieId + '-' + theatreId + '-' + dateIdx + '-' + timeIdx;
}
function cfShowInfo(key) {
  var p = key.split('-');
  return {
    movieId: +p[0], theatreId: +p[1], dateIdx: +p[2], timeIdx: +p[3],
    movie: CF_MOVIES.filter(function (m) { return m.id === +p[0]; })[0],
    theatre: CF_THEATRES.filter(function (t) { return t.id === +p[1]; })[0],
    time: CF_TIMES[+p[3]]
  };
}
function cfDates() {
  var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var out = [], d = new Date();
  for (var i = 0; i < 5; i++) {
    var dt = new Date(d.getTime() + i * 86400000);
    out.push({ idx: i, label: dt.getDate() + ' ' + days[dt.getDay()], full: dt.toDateString() });
  }
  return out;
}

/* ---------- formatting helpers */
function cfMoney(n) { return '\u20B9' + n.toLocaleString('en-IN'); }
function cfParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
function cfMovieById(id) {
  return CF_MOVIES.filter(function (m) { return m.id === +id; })[0];
}

/* ---------- asset base: absolute when served by a server, relative on disk ----------
   Django serves /static/..., so root-relative paths work for all pages.
   When opened directly from the filesystem, the pages rely on ../ relative paths. */
function cfHTTP() { return /^https?:$/.test(location.protocol); }
function cfAssetRoot() { return cfHTTP() ? '/static/' : '../static/'; }

/* ---------- poster: real image (img folder) first, artwork fallback ---------- */
function cfPosterHTML(movie, extraClass) {
  var src = movie.img ? (cfHTTP() ? '/static/img/' : '../img/') + movie.img
          : movie.poster ? cfAssetRoot() + 'imgs/movies/' + movie.poster : null;
  if (src) {
    return '<div class="cf-poster ' + (extraClass || '') + '">' +
           '<img src="' + src + '" alt="' + movie.title + ' poster"></div>';
  }
  var initials = movie.title.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2);
  return '<div class="cf-poster ' + (extraClass || '') + '" style="--h:' + movie.hue + '">' +
         '<span>' + initials + '</span><em>' + movie.title + '</em></div>';
}

/* ---------- PHASE 5: popular-city coordinates (for nearest-city detection) */
var CF_CITY_COORDS = {
  'Hyderabad': [17.385, 78.4867], 'Bengaluru': [12.9716, 77.5946],
  'Chennai': [13.0827, 80.2707], 'Mumbai': [19.076, 72.8777],
  'Delhi NCR': [28.6139, 77.209], 'Pune': [18.5204, 73.8567],
  'Kolkata': [22.5726, 88.3639], 'Vijayawada': [16.5062, 80.648],
  'Visakhapatnam': [17.6868, 83.2185], 'Warangal': [17.9689, 79.5941]
};

/* Find the nearest popular city to the given coordinates */
function cfNearestCity(lat, lon) {
  var best = null, bestD = Infinity;
  Object.keys(CF_CITY_COORDS).forEach(function (city) {
    var c = CF_CITY_COORDS[city];
    var d = Math.pow(lat - c[0], 2) + Math.pow(lon - c[1], 2);
    if (d < bestD) { bestD = d; best = city; }
  });
  return best;
}

/* ---------- PHASE 3: navbar auth area + location dropdown on every page */
function cfRenderNavbar() {
  var area = document.getElementById('authArea');
  var user = cfGetUser();

  /* profile dropdown once logged in (Profile / Help / My Bookings / Rewards / Logout) */
  if (area && user) {
    area.innerHTML =
      '<div class="cf-dropdown" id="profileDropdown">' +
        '<button class="cf-dropdown-toggle cf-user-chip" type="button">' +
          '<i class="fa-solid fa-circle-user"></i> ' + user.username +
          ' <i class="fa-solid fa-chevron-down fa-xs"></i></button>' +
        '<div class="cf-dropdown-menu">' +
          '<a href="profile.html"><i class="fa-solid fa-user"></i> Profile</a>' +
          '<a href="contact.html"><i class="fa-solid fa-circle-question"></i> Help</a>' +
          '<a href="my_bookings.html"><i class="fa-solid fa-ticket"></i> My Bookings</a>' +
          '<a href="rewards.html"><i class="fa-solid fa-gift"></i> Rewards</a>' +
          '<a href="#" class="cf-dropdown-danger" id="cfLogoutLink"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>' +
        '</div>' +
      '</div>';
    var dd = document.getElementById('profileDropdown');
    dd.querySelector('.cf-dropdown-toggle').addEventListener('click', function (e) {
      e.stopPropagation(); dd.classList.toggle('open');
    });
    document.getElementById('cfLogoutLink').addEventListener('click', function (e) {
      e.preventDefault(); cfLogout(); window.location.href = 'index.html';
    });
    document.addEventListener('click', function () { dd.classList.remove('open'); });
  }

  /* location dropdown: current location + popular cities */
  var cityWrap = document.querySelector('.cf-city');
  if (cityWrap) {
    var current = cfGetCity();
    cityWrap.classList.add('cf-dropdown');
    cityWrap.innerHTML =
      '<button class="cf-dropdown-toggle" type="button">' +
        '<i class="fa-solid fa-location-dot"></i> <span id="cfCityLabel">' + current + '</span>' +
        ' <i class="fa-solid fa-chevron-down fa-xs"></i></button>' +
      '<div class="cf-dropdown-menu">' +
        '<button class="cf-loc-btn" id="cfUseLocation" type="button">' +
          '<i class="fa-solid fa-crosshairs"></i> Use my current location</button>' +
        '<div class="cf-dropdown-title">Popular Cities</div>' +
        CF_CITIES.map(function (c) {
          return '<a href="#" class="cf-city-option' + (c === current ? ' active' : '') + '" data-city="' + c + '">' + c + '</a>';
        }).join('') +
      '</div>' +
      '<div class="cf-loc-status" id="cfLocStatus"></div>';

    var toggle = cityWrap.querySelector('.cf-dropdown-toggle');
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      /* close any other open dropdown */
      document.querySelectorAll('.cf-dropdown.open').forEach(function (d) { if (d !== cityWrap) d.classList.remove('open'); });
      cityWrap.classList.toggle('open');
    });
    document.addEventListener('click', function () { cityWrap.classList.remove('open'); });

    cityWrap.querySelectorAll('.cf-city-option').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        cfSetCity(a.getAttribute('data-city'));
        document.getElementById('cfCityLabel').textContent = a.getAttribute('data-city');
        cityWrap.classList.remove('open');
        window.dispatchEvent(new Event('cf-city-changed'));
      });
    });

    document.getElementById('cfUseLocation').addEventListener('click', function () {
      var status = document.getElementById('cfLocStatus');
      if (!navigator.geolocation) { status.textContent = 'Location not supported.'; return; }
      status.textContent = 'Detecting your location...';
      navigator.geolocation.getCurrentPosition(function (pos) {
        var city = cfNearestCity(pos.coords.latitude, pos.coords.longitude);
        cfSetCity(city);
        document.getElementById('cfCityLabel').textContent = city;
        status.textContent = 'Detected: ' + city;
        cityWrap.classList.remove('open');
        window.dispatchEvent(new Event('cf-city-changed'));
      }, function () {
        status.textContent = 'Could not get location. Pick a city instead.';
      });
    });
  }
  /* global search: typing jumps to movies.html?q=<text> */
  var gs = document.getElementById('globalSearch');
  if (gs) {
    gs.value = cfParam('q') || '';
    gs.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && gs.value.trim()) {
        window.location.href = 'movies.html?q=' + encodeURIComponent(gs.value.trim());
      }
    });
  }
}

/* ---------- PHASE 3: route guard for pages that need a login */
function cfRequireLogin() {
  if (!cfGetUser()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

document.addEventListener('DOMContentLoaded', cfRenderNavbar);
