/* ==========================================================================
   showtimes.js - PHASE 6: show timings + booking language/format step
   Reads ?movie=<id>. First the user must select a language and format
   (2D / 3D / DOLBY CINEMA 3D / 4DX 3D, with "Select all"). Only after
   continuing are the theatres for the selected city shown, with date tabs
   and show times. Clicking a time continues to
   seat_selection.html?movie=<id>&show=<key>.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.getElementById('showtimesWrap');
  if (!wrap) return;

  var m = cfMovieById(cfParam('movie')) || CF_MOVIES[0];
  var dates = cfDates();
  var activeDate = 0;
  var chosen = cfGetBookingPref(m.id); /* { language, formats: [...] } restored from last time */

  /* One time-button per show; key encodes movie-theatre-date-time */
  function timeBtn(t, theatreId, dateIdx) {
    var key = cfShowKey(m.id, theatreId, dateIdx, t);
    return '<a class="cf-time-btn" href="seat_selection.html?movie=' + m.id +
           '&show=' + key + '">' + CF_TIMES[t] + '</a>';
  }

  /* ---------- step 1: select language and format ---------- */
  function drawBookingPanel() {
    var lang = chosen ? chosen.language : (CF_LANGUAGES.indexOf(m.lang) !== -1 ? m.lang : 'Telugu');
    var selectedFormats = chosen ? chosen.formats.slice() : [];

    wrap.innerHTML =
      '<h2 class="cf-page-title">' + m.title + ' - Book Tickets</h2>' +
      '<div class="cf-card cf-booking-panel">' +
        '<h3><i class="fa-solid fa-sliders"></i> Select language and format</h3>' +
        '<div class="cf-panel-group"><h4>Language</h4><div class="cf-chip-row" id="langRow">' +
          CF_LANGUAGES.map(function (l) {
            return '<button class="cf-chip-btn' + (l === lang ? ' active' : '') + '" data-lang="' + l + '">' + l + '</button>';
          }).join('') +
        '</div></div>' +
        '<div class="cf-panel-group"><h4>Format</h4><div class="cf-chip-row" id="fmtRow">' +
          CF_FORMATS.map(function (f) {
            return '<button class="cf-chip-btn' + (selectedFormats.indexOf(f) !== -1 ? ' active' : '') + '" data-fmt="' + f + '">' + f + '</button>';
          }).join('') +
          '<button class="cf-chip-btn cf-select-all" id="selectAllBtn" type="button">Select all</button>' +
        '</div></div>' +
        '<button class="btn cf-btn-primary cf-btn-lg" id="showTheatresBtn">' +
          '<i class="fa-solid fa-film"></i> Show Theatres</button>' +
      '</div>';

    /* language chips: single-select */
    wrap.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.getAttribute('data-lang');
        wrap.querySelectorAll('[data-lang]').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      });
    });

    /* format chips: multi-select */
    function syncFormats() { selectedFormats = []; wrap.querySelectorAll('[data-fmt].active').forEach(function (x) { selectedFormats.push(x.getAttribute('data-fmt')); }); }
    wrap.querySelectorAll('[data-fmt]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.classList.toggle('active'); syncFormats();
      });
    });

    /* select all formats */
    wrap.querySelector('#selectAllBtn').addEventListener('click', function () {
      var all = wrap.querySelectorAll('[data-fmt]').length === wrap.querySelectorAll('[data-fmt].active').length;
      wrap.querySelectorAll('[data-fmt]').forEach(function (x) { x.classList.toggle('active', !all); });
      syncFormats();
    });

    /* continue: save preference and reveal theatres */
    wrap.querySelector('#showTheatresBtn').addEventListener('click', function () {
      if (!selectedFormats.length) {
        selectedFormats = CF_FORMATS.slice(); /* nothing picked = all formats */
        wrap.querySelectorAll('[data-fmt]').forEach(function (x) { x.classList.add('active'); });
      }
      chosen = { language: lang, formats: selectedFormats };
      cfSetBookingPref(m.id, chosen);
      drawTheatres();
    });
  }

  /* ---------- step 2: date tabs + theatre list ---------- */
  function drawTheatres() {
    var city = cfGetCity();
    var theatres = CF_THEATRES.filter(function (x) { return x.city === city; });
    wrap.innerHTML =
      '<h2 class="cf-page-title">' + m.title + ' - Showtimes</h2>' +
      '<div class="cf-selection-summary">' +
        '<span><i class="fa-solid fa-language"></i> ' + chosen.language + '</span>' +
        chosen.formats.map(function (f) { return '<span class="cf-tag">' + f + '</span>'; }).join('') +
        '<button class="btn cf-btn-outline cf-btn-sm" id="changePrefBtn">Change</button>' +
      '</div>' +
      '<div class="cf-date-row">' + dates.map(function (d, i) {
        return '<button class="cf-date' + (i === activeDate ? ' active' : '') +
               '" data-i="' + i + '">' + d.label + '</button>';
      }).join('') + '</div>' +
      (theatres.length ? theatres.map(function (t, ix) {
        return '<div class="cf-theatre-row">' +
                 '<div class="cf-theatre-name"><i class="fa-solid fa-film"></i> ' + t.name +
                   '<small>' + t.address + ', ' + t.city + '</small></div>' +
                 '<div class="cf-time-row">' +
                   CF_TIMES.map(function (_, ti) { return timeBtn(ti, t.id, activeDate); }).join('') +
                 '</div>' +
               '</div>';
      }).join('') : '<p class="cf-empty">No theatres in ' + city + '. Change city in the header.</p>');

    document.getElementById('changePrefBtn').addEventListener('click', function () {
      cfSetBookingPref(m.id, null);
      chosen = null;
      drawBookingPanel();
    });

    wrap.addEventListener('click', function (e) {
      if (e.target.classList.contains('cf-date')) {
        activeDate = +e.target.getAttribute('data-i');
        drawTheatres();
      }
    });
  }

  drawBookingPanel();
});
