/* ==========================================================================
   movie_search.js - renders movie cards
   PHASE 4: movie management (frontend).

   Used by: index.html (now-showing banners row) and movies.html (full grid
   with search + language/format filters, plus the upcoming movies lists).
   Every card links to movie_details.html?movie=<id>.
   ========================================================================== */

/* Build one clickable movie banner card */
function cfMovieCard(m) {
  return '<a class="cf-movie-card" href="movie_details.html?movie=' + m.id + '">' +
         cfPosterHTML(m) +
         '<span class="cf-lang-badge">' + m.lang + '</span>' +
         '<span class="cf-rating-badge"><i class="fa-solid fa-star"></i> ' + m.rating + '</span>' +
         '<div class="cf-movie-meta">' +
           '<h3>' + m.title + '</h3>' +
           '<p>' + m.genres.join(', ') + ' \u00B7 ' + m.cert + '</p>' +
           '<div class="cf-format-tags">' + m.formats.map(function (f) {
             return '<span class="cf-tag">' + f + '</span>';
           }).join('') + '</div>' +
         '</div></a>';
}

/* Render the "Recommended Movies" row on the home page */
function cfRenderHomeRow() {
  var row = document.getElementById('homeMovieRow');
  if (!row) return;
  row.innerHTML = CF_MOVIES.slice(0, 6).map(cfMovieCard).join('');
}

/* Render the theatres-near-you section on the home page (PHASE 5) */
function cfRenderHomeTheatres() {
  var row = document.getElementById('homeTheatres');
  if (!row) return;
  var city = cfGetCity();
  var label = document.getElementById('homeTheatresCity');
  if (label) label.textContent = 'Latest shows in ' + city + ' \u00B7 updated live';
  var theatres = CF_THEATRES.filter(function (t) { return t.city === city; });
  row.innerHTML = theatres.length ? theatres.map(function (t, i) {
    return '<a class="cf-theatre-mini" href="showtimes.html?movie=1">' +
             '<div class="cf-theatre-mini-icon"><i class="fa-solid fa-film"></i></div>' +
             '<div class="cf-theatre-mini-info"><h4>' + t.name + '</h4>' +
               '<p><i class="fa-solid fa-location-dot"></i> ' + t.address + ', ' + t.city + '</p></div>' +
             '<span class="cf-theatre-mini-cta">See Shows <i class="fa-solid fa-arrow-right"></i></span>' +
           '</a>';
  }).join('') : '<p class="cf-empty">No theatres in ' + city + ' yet.</p>';
}

/* Render the full filterable grid on movies.html */
function cfRenderMovieGrid() {
  var grid = document.getElementById('movieGrid');
  if (!grid) return;

  var searchEl = document.getElementById('movieSearch');
  var langEl = document.getElementById('languageFilter');
  var fmtEl = document.getElementById('formatFilter');
  if (!langEl || !fmtEl) return;

  function draw() {
    var search = searchEl.value.toLowerCase();
    var lang = langEl.value;
    var fmt = fmtEl.value;
    var list = CF_MOVIES.filter(function (m) {
      var okQ = !search || m.title.toLowerCase().indexOf(search) !== -1;
      var okL = !lang || m.lang === lang;
      var okF = !fmt || m.formats.indexOf(fmt) !== -1;
      return okQ && okL && okF;
    });
    grid.innerHTML = list.length
      ? list.map(cfMovieCard).join('')
      : '<p class="cf-empty">No movies match your filters.</p>';
  }

  searchEl.addEventListener('input', draw);
  langEl.addEventListener('change', draw);
  fmtEl.addEventListener('change', draw);
  draw();
}

/* Render the upcoming movies lists on movies.html */
function cfRenderUpcoming() {
  var wrap = document.getElementById('upcomingWrap');
  if (!wrap) return;
  var order = ['Telugu', 'Hindi', 'English'];
  wrap.innerHTML = order.map(function (lang) {
    var rows = CF_UPCOMING[lang].map(function (u) {
      return '<div class="cf-upcoming-item">' +
               '<div><strong>' + u.title + '</strong>' +
               (u.genres ? '<p class="cf-upcoming-genres">' + u.genres + '</p>' : '') + '</div>' +
               '<span class="cf-upcoming-date"><i class="fa-regular fa-calendar"></i> ' + u.release + '</span>' +
             '</div>';
    }).join('');
    return '<section class="cf-section cf-upcoming-section">' +
             '<h3 class="cf-upcoming-title">' + lang + ' Upcoming Movies</h3>' +
             '<div class="cf-upcoming-list">' + rows + '</div>' +
           '</section>';
  }).join('');
}

document.addEventListener('DOMContentLoaded', function () {
  cfRenderHomeRow();
  cfRenderHomeTheatres();
  cfRenderMovieGrid();
  cfRenderUpcoming();
  /* refresh home chips if the city changes */
  window.addEventListener('cf-city-changed', cfRenderHomeTheatres);
});
