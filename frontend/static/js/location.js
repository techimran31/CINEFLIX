/* ==========================================================================
   location.js - PHASE 5: city selector (shared across pages)
   The header <select id="citySelect"> is populated by main.js; this file
   re-renders city-dependent widgets when the city changes.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var label = document.getElementById('theatreCityLabel');
  var grid = document.getElementById('theatreGrid');
  if (!grid) return; /* only used on theatres.html */

  function draw() {
    var city = cfGetCity();
    if (label) label.textContent = city;
    var theatres = CF_THEATRES.filter(function (t) { return t.city === city; });
    grid.innerHTML = theatres.length ? theatres.map(function (t) {
      /* clicking a theatre browses the current movies for that theatre */
      return '<a class="cf-theatre-card" href="showtimes.html?movie=1">' +
        '<h3><i class="fa-solid fa-film"></i> ' + t.name + '</h3>' +
        '<p>' + t.address + '</p><span class="cf-tag">' + t.city + '</span></a>';
    }).join('') : '<p class="cf-empty">No theatres in ' + city + ' yet.</p>';
  }

  draw();
  window.addEventListener('cf-city-changed', draw);
});
