/* ==========================================================================
   booking.js - PHASE 8 (checkout) + PHASE 10 (e-ticket) + PHASE 8 history
   checkout.html   : renders the order summary from the flow state and
                     confirms it -> payment.html
   my_bookings.html: lists stored bookings -> booking_confirmation.html?ref=
   booking_confirmation.html: renders the e-ticket + fake QR code.
   ========================================================================== */

/* ---------- PHASE 8: checkout page ---------- */
function cfRenderCheckout() {
  var wrap = document.getElementById('checkoutWrap');
  if (!wrap) return;
  var flow = cfGetFlow();
  if (!flow || !flow.seats || !flow.seats.length) {
    window.location.href = 'movies.html';
    return;
  }
  var show = cfShowInfo(flow.showKey);
  var movie = show.movie;

  wrap.innerHTML =
    '<h2 class="cf-page-title">Checkout</h2>' +
    '<div class="cf-card">' +
      '<div class="cf-summary-row"><span>Movie</span><strong>' + movie.title + '</strong></div>' +
      '<div class="cf-summary-row"><span>Theatre</span><strong>' + show.theatre.name + ', ' +
        show.theatre.city + '</strong></div>' +
      '<div class="cf-summary-row"><span>Date & Time</span><strong>' +
        cfDates()[show.dateIdx].full + ' \u00B7 ' + show.time + '</strong></div>' +
      '<div class="cf-summary-row"><span>Seats</span><strong>' + flow.seats.join(', ') + '</strong></div>' +
      '<div class="cf-summary-row"><span>Tickets (\u00D7' + flow.seats.length + ')</span><strong>' +
        cfMoney(flow.total) + '</strong></div>' +
      '<div class="cf-summary-row"><span>Convenience fee</span><strong>' + cfMoney(30) + '</strong></div>' +
      '<div class="cf-summary-row cf-total"><span>Total payable</span><strong>' +
        cfMoney(flow.total + 30) + '</strong></div>' +
      '<button id="toPayment" class="btn cf-btn-primary cf-btn-block">' +
        '<i class="fa-solid fa-credit-card"></i> Proceed to Payment</button>' +
    '</div>';

  document.getElementById('toPayment').onclick = function () {
    window.location.href = 'payment.html';
  };
}

/* ---------- PHASE 10: e-ticket page ---------- */
function cfRenderTicket() {
  var wrap = document.getElementById('ticketWrap');
  if (!wrap) return;
  var ref = cfParam('ref');
  var bookings = cfGetBookings();
  var b = bookings.filter(function (x) { return x.ref === ref; })[0];

  if (!b) {
    wrap.innerHTML = '<p class="cf-empty">Booking not found. <a href="my_bookings.html">See all bookings</a></p>';
    return;
  }
  var show = cfShowInfo(b.showKey);
  var cancelled = b.status === 'CANCELLED';
  wrap.innerHTML =
    '<div class="cf-ticket' + (cancelled ? ' cf-ticket-cancelled' : '') + '">' +
      '<div class="cf-ticket-head"><h2><i class="fa-' +
        (cancelled ? 'solid fa-ban cf-cancelled-icon' : 'solid fa-circle-check') +
        '"></i> ' + (cancelled ? 'This Booking is Cancelled' : 'Booking Confirmed!') + '</h2>' +
      '<p>Booking reference: <strong>' + b.ref + '</strong></p></div>' +
      cfPosterHTML(show.movie, 'cf-poster-sm') +
      '<div class="cf-ticket-body">' +
        '<div class="cf-summary-row"><span>Movie</span><strong>' + show.movie.title + '</strong></div>' +
        '<div class="cf-summary-row"><span>Theatre</span><strong>' + show.theatre.name + '</strong></div>' +
        '<div class="cf-summary-row"><span>Show</span><strong>' + show.time + ' \u00B7 ' +
          cfDates()[show.dateIdx].full + '</strong></div>' +
        '<div class="cf-summary-row"><span>Seats</span><strong>' + b.seats.join(', ') + '</strong></div>' +
        '<div class="cf-summary-row"><span>Paid</span><strong>' + cfMoney(b.amount) +
          ' \u00B7 ' + b.method + '</strong></div>' +
        '<div class="cf-qr" id="qrBox" title="Scan at the theatre"></div>' +
      '</div>' +
    '</div>';

  /* fake QR pattern seeded from the reference (a real build uses a QR lib) */
  var qr = document.getElementById('qrBox');
  var seed = 0; for (var i = 0; i < ref.length; i++) seed += ref.charCodeAt(i);
  var cells = '';
  for (var r = 0; r < 100; r++) {
    seed = (seed * 9301 + 49297) % 233280;
    cells += '<i style="opacity:' + (seed % 2 ? 1 : 0) + '"></i>';
  }
  qr.innerHTML = cells;
}

/* ---------- PHASE 8: my bookings history (with cancel option) ---------- */
function cfRenderMyBookings() {
  var list = document.getElementById('bookingsList');
  if (!cfRequireLogin()) return; /* guard */
  if (!list) return;

  var bookings = cfGetBookings();
  if (!bookings.length) {
    list.innerHTML =
      '<div class="cf-card cf-bookings-empty">' +
        '<i class="fa-solid fa-ticket"></i>' +
        '<h3>No bookings yet</h3>' +
        '<p>Your booked tickets will appear here. Grab the popcorn!</p>' +
        '<a href="movies.html" class="btn cf-btn-primary">Book Your First Ticket</a>' +
      '</div>';
    return;
  }

  list.innerHTML = bookings.map(function (b) {
    var show = cfShowInfo(b.showKey);
    var cancelled = b.status === 'CANCELLED';
    return '<div class="cf-card cf-booking-item' + (cancelled ? ' cf-cancelled' : '') + '">' +
      '<div class="cf-booking-poster">' +
        cfPosterHTML(show.movie, 'cf-poster-sm') +
      '</div>' +
      '<div class="cf-booking-main">' +
        '<h3>' + show.movie.title + '</h3>' +
        '<div class="cf-booking-meta">' +
          '<span><i class="fa-solid fa-film"></i> ' + show.theatre.name + ', ' + show.theatre.city + '</span>' +
          '<span><i class="fa-regular fa-calendar"></i> ' + cfDates()[show.dateIdx].full + ' \u00B7 ' + show.time + '</span>' +
          '<span><i class="fa-solid fa-couch"></i> Seats ' + b.seats.join(', ') + '</span>' +
          '<span><i class="fa-solid fa-wallet"></i> ' + cfMoney(b.amount) + ' \u00B7 ' + b.method + '</span>' +
        '</div>' +
        '<span class="cf-status-badge ' + (cancelled ? 'cancelled' : 'confirmed') + '">' +
          '<i class="fa-' + (cancelled ? 'solid fa-ban' : 'regular fa-circle-check') + '"></i> ' + b.status + '</span>' +
      '</div>' +
      '<div class="cf-booking-side">' +
        '<span class="cf-booking-ref">Ref: ' + b.ref + '</span>' +
        '<a class="btn ' + (cancelled ? 'cf-btn-outline' : 'cf-btn-primary') + '" href="booking_confirmation.html?ref=' + b.ref + '">' +
          '<i class="fa-solid fa-qrcode"></i> View E-Ticket</a>' +
        (cancelled ? '' :
          '<button class="btn cf-btn-cancel" data-ref="' + b.ref + '">' +
            '<i class="fa-regular fa-trash-can"></i> Cancel Ticket</button>') +
      '</div>' +
    '</div>';
  }).join('');

  /* cancel ticket: confirm, mark CANCELLED and redraw */
  list.querySelectorAll('.cf-btn-cancel').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var ref = btn.getAttribute('data-ref');
      if (!confirm('Cancel ticket ' + ref + '? This cannot be undone.')) return;
      var all = cfGetBookings().map(function (b) {
        if (b.ref === ref) b.status = 'CANCELLED';
        return b;
      });
      cfSet('cf_bookings', all);
      cfRenderMyBookings();
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  cfRenderCheckout();
  cfRenderTicket();
  cfRenderMyBookings();
});
