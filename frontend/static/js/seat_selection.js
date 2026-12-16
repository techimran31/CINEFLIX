/* ==========================================================================
   seat_selection.js - PHASE 7: seat selection and locking
   Reads ?movie=<id>&show=<key>. Renders the seat map by price category,
   locks seats on click (5-minute hold simulated via localStorage), keeps
   the selection in the flow state and continues to checkout.html.
   ========================================================================== */

var SEAT = { selection: [], maxSeats: 0, category: 'ALL' };

/* Seat id like A1..A10; rows J-I (RECLINER), E-H (PREMIUM), A-D (REGULAR) */
function cfBuildSeats() {
  var rows = { J: 'RECLINER', I: 'RECLINER', H: 'PREMIUM', G: 'PREMIUM',
               F: 'PREMIUM', E: 'REGULAR', D: 'REGULAR', C: 'REGULAR',
               B: 'REGULAR', A: 'REGULAR' };
  var seats = [];
  Object.keys(rows).forEach(function (r) {
    for (var n = 1; n <= 10; n++) seats.push({ id: r + n, row: r, num: n, type: rows[r] });
  });
  return seats;
}

function cfSeatHTML(seat, taken, held) {
  var cls = 'cf-seat ' + seat.type.toLowerCase();
  if (taken) cls += ' taken';
  else if (held) cls += ' held';
  else if (SEAT.selection.indexOf(seat.id) !== -1) cls += ' selected';
  return '<button class="' + cls + '" data-id="' + seat.id + '" data-type="' + seat.type +
         '" ' + (taken || held ? 'disabled' : '') + '>' + seat.id + '</button>';
}

document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.getElementById('seatWrap');
  if (!wrap) return;

  var movie = cfMovieById(cfParam('movie')) || CF_MOVIES[0];
  var showKey = cfParam('show') || cfShowKey(movie.id, 1, 0, 0);
  var show = cfShowInfo(showKey);
  var seats = cfBuildSeats();
  var savedFlow = cfGetFlow();
  if (savedFlow && savedFlow.showKey === showKey && Array.isArray(savedFlow.seats)) {
    SEAT.selection = savedFlow.seats.filter(function (id) {
      return seats.some(function (seat) { return seat.id === id; });
    }).slice(0, 6);
    SEAT.maxSeats = SEAT.selection.length;
  }
  /* deterministic "already sold" seats for demo purposes */
  var taken = seats.filter(function (s) { return (s.row.charCodeAt(0) * s.num) % 9 === 0; })
                   .map(function (s) { return s.id; });

  /* ---------- step 1: popup asking HOW MANY SEATS (1-6) with prices ---------- */
  function askSeats() {
    wrap.innerHTML =
      '<div class="cf-modal-backdrop" id="seatCountModal">' +
        '<div class="cf-modal cf-card">' +
          '<h3><i class="fa-solid fa-couch"></i> How many seats?</h3>' +
          '<div class="cf-chip-row cf-count-row">' +
            [1, 2, 3, 4, 5, 6].map(function (n) {
              return '<button class="cf-chip-btn cf-count-btn" data-n="' + n + '">' + n + '</button>';
            }).join('') +
          '</div>' +
          '<h4 class="cf-price-head">Seat options \u00B7 per seat price</h4>' +
          '<div class="cf-price-list">' +
            ['REGULAR', 'PREMIUM', 'RECLINER'].map(function (t) {
              return '<div class="cf-price-row"><span><i class="fa-solid fa-chair"></i> ' + t + '</span>' +
                     '<strong>' + cfMoney(CF_SEAT_PRICES[t]) + '</strong></div>';
            }).join('') +
          '</div>' +
          '<p class="cf-muted" style="font-size:.85rem;margin-top:8px">Tip: recliner seats also get a ' +
            '<strong>10% down price</strong> on weekday shows \u2014 shown as the discounted price at checkout.</p>' +
          '<p class="cf-error" id="seatCountError"></p>' +
        '</div>' +
      '</div>';

    wrap.querySelectorAll('.cf-count-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        SEAT.maxSeats = +b.getAttribute('data-n');
        draw();
      });
    });
  }

  function rowsFor(type) {
    return seats.filter(function (s) { return s.type === type; });
  }

  function draw() {
    if (!SEAT.maxSeats) { askSeats(); return; }
    var held = cfGetHolds(showKey).map(function (h) { return h.seat; });
    var total = SEAT.selection.reduce(function (sum, id) {
      var s = seats.filter(function (x) { return x.id === id; })[0];
      return sum + CF_SEAT_PRICES[s.type];
    }, 0);
    cfSetFlow({ movieId: movie.id, showKey: showKey, seats: SEAT.selection, total: total });

    wrap.innerHTML =
      '<h2 class="cf-page-title">' + movie.title + ' \u00B7 ' + show.theatre.name + ' \u00B7 ' +
        show.time + '</h2>' +
      '<div class="cf-selection-summary">' +
        '<span><i class="fa-solid fa-ticket"></i> ' + SEAT.maxSeats + ' seat' +
          (SEAT.maxSeats > 1 ? 's' : '') + ' to select</span>' +
        '<button class="btn cf-btn-outline cf-btn-sm" id="changeCountBtn">Change</button>' +
      '</div>' +
      /* legend */
      '<div class="cf-legend">' +
        '<span><i class="cf-seat regular demo"></i> Available</span>' +
        '<span><i class="cf-seat regular demo selected"></i> Selected</span>' +
        '<span><i class="cf-seat regular demo held"></i> Held by others</span>' +
        '<span><i class="cf-seat regular demo taken"></i> Sold</span>' +
      '</div>' +
      /* screen */
      '<div class="cf-screen">Screen this way</div>' +
      /* seat grid by category */
      ['RECLINER', 'PREMIUM', 'REGULAR'].map(function (type) {
        return '<div class="cf-seat-block"><h4>' + type + ' \u00B7 ' +
               cfMoney(CF_SEAT_PRICES[type]) + '</h4><div class="cf-seat-grid">' +
               rowsFor(type).map(function (s) {
                 return cfSeatHTML(s, taken.indexOf(s.id) !== -1,
                   held.indexOf(s.id) !== -1 && SEAT.selection.indexOf(s.id) === -1);
               }).join('') + '</div></div>';
      }).join('') +
      /* sticky summary bar */
      '<div class="cf-seat-summary">' +
        '<span>' + SEAT.selection.length + ' seat(s): ' + (SEAT.selection.join(', ') || '-') + '</span>' +
        '<strong>' + cfMoney(total) + '</strong>' +
        '<button id="payBtn" class="btn cf-btn-primary" ' + (SEAT.selection.length ? '' : 'disabled') +
        '>Pay ' + cfMoney(total) + '</button>' +
      '</div>';
  }

  /* seat click: toggle selection + hold it (PHASE 7 locking) */
  wrap.addEventListener('click', function (e) {
    if (e.target.id === 'changeCountBtn') {
      SEAT.selection.forEach(function (id) { cfUnlockSeat(showKey, id); });
      SEAT.selection = []; SEAT.maxSeats = 0; cfClearFlow(); draw(); return;
    }
    var btn = e.target.closest('.cf-seat');
    if (!btn || btn.disabled) return;
    var id = btn.getAttribute('data-id');
    var i = SEAT.selection.indexOf(id);
    if (i === -1) {
      if (SEAT.selection.length >= SEAT.maxSeats) {
        alert('You can select only ' + SEAT.maxSeats + ' seat(s). Deselect one to change.');
        return;
      }
      SEAT.selection.push(id); cfLockSeat(showKey, id);
    }
    else {
      SEAT.selection.splice(i, 1);
      cfUnlockSeat(showKey, id);
    }
    draw();
  });

  /* continue: ask pay option -> T&C popup */
  wrap.addEventListener('click', function (e) {
    if (e.target.id !== 'payBtn' && !e.target.closest('#payBtn')) return;
    if (SEAT.selection.length !== SEAT.maxSeats) {
      alert('Please select all ' + SEAT.maxSeats + ' seat(s) before paying.');
      return;
    }
    drawTerms();
  });

  /* ---------- step 3: T&C popup, accept -> snacks ---------- */
  function drawTerms() {
    var total = SEAT.selection.reduce(function (sum, id) {
      var s = seats.filter(function (x) { return x.id === id; })[0];
      return sum + CF_SEAT_PRICES[s.type];
    }, 0);
    wrap.innerHTML +=
      '<div class="cf-modal-backdrop" id="termsModal">' +
        '<div class="cf-modal cf-card">' +
          '<h3><i class="fa-solid fa-scroll"></i> Terms & Conditions</h3>' +
          '<ul class="cf-terms">' +
            '<li>Tickets once booked cannot be cancelled or refunded.</li>' +
            '<li>Please arrive at least 15 minutes before showtime.</li>' +
            '<li>Outside food and beverages are not allowed inside the theatre.</li>' +
            '<li>Children above 3 years require a separate ticket.</li>' +
            '<li>Seats are held for 5 minutes during payment; after that they may be released.</li>' +
          '</ul>' +
          '<div class="cf-summary-row"><span>Total to pay</span><strong>' + cfMoney(total) + '</strong></div>' +
          '<button id="acceptTerms" class="btn cf-btn-primary cf-btn-block">' +
            '<i class="fa-solid fa-check"></i> I Accept \u2014 Continue</button>' +
        '</div>' +
      '</div>';
    document.getElementById('acceptTerms').addEventListener('click', function () {
      window.location.href = 'snacks.html';
    });
  }

  draw();
});
