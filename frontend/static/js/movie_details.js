/* ==========================================================================
   movie_details.js - PHASE 4: movie details page
   Reads ?movie=<id>, renders the full detail card and links the
   "Book Tickets" button to showtimes.html?movie=<id>.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.getElementById('detailsWrap');
  if (!wrap) return;

  var m = cfMovieById(cfParam('movie')) || CF_MOVIES[0];

  wrap.innerHTML =
    '<div class="cf-detail">' +
      cfPosterHTML(m, 'cf-poster-lg') +
      '<div class="cf-detail-info">' +
        '<h1>' + m.title + '</h1>' +
        '<div class="cf-detail-tags">' +
          '<span class="cf-rating"><i class="fa-solid fa-star"></i> ' + m.rating + '/10</span>' +
          '<span>' + m.cert + '</span>' +
          '<span>' + m.lang + '</span>' +
          '<span>' + m.duration + '</span>' +
        '</div>' +
        '<div class="cf-format-tags">' + m.formats.map(function (f) {
          return '<span class="cf-tag">' + f + '</span>';
        }).join('') + '</div>' +
        '<div class="cf-genre-row">' + m.genres.map(function (g) {
          return '<span class="cf-tag">' + g + '</span>';
        }).join('') + '</div>' +
        '<p class="cf-desc">' + m.desc + '</p>' +
        '<a class="btn cf-btn-primary cf-btn-lg" href="showtimes.html?movie=' + m.id + '">' +
          '<i class="fa-solid fa-ticket"></i> Book Tickets</a>' +
      '</div>' +
    '</div>';
});
