/* ==========================================================================
   payment.js - PHASE 9: payment (simulated gateway)
   Heading: "Enjoy the Movie". Methods: UPI app (UPI id / scan QR),
   debit/credit card, mobile wallets, gift voucher, net banking,
   pay later, redeem points. Includes coupon codes applied at payment
   time. Creates the confirmed Booking and redirects to
   booking_confirmation.html?ref=<reference>.
   ========================================================================== */

/* ---------- coupon codes ---------- */
var CF_COUPONS = [
  { code: 'FLIX50', label: '\u20B950 flat off on any booking', type: 'flat', value: 50 },
  { code: 'BIGSAVE10', label: '10% off up to \u20B9150', type: 'pct', value: 10, cap: 150 },
  { code: 'WEEKEND100', label: '\u20B9100 off on orders above \u20B9500', type: 'flat', value: 100, min: 500 },
  { code: 'FIRSTSHOW', label: '20% off up to \u20B9200', type: 'pct', value: 20, cap: 200 }
];

document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.getElementById('paymentWrap');
  if (!wrap) return;

  var flow = cfGetFlow();
  if (!flow || !flow.seats || !flow.seats.length) {
    window.location.href = 'movies.html';
    return;
  }

  /* snacks total (catalogue is defined in snacks.js) */
  var snacksTotal = 0;
  try { snacksTotal = cfGetSnacks().reduce(function (s, c) {
    return s + c.qty * (CF_SNACKS.filter(function (x) { return x.id === c.id; })[0] || { price: 0 }).price;
  }, 0); } catch (e) { snacksTotal = 0; }

  var ticketTotal = flow.total + 30; /* convenience fee added at checkout */
  var method = 'UPI';
  var appliedCoupon = null; /* coupon object once applied */

  var METHODS = [
    { id: 'UPI', label: 'Pay by UPI App', icon: 'fa-solid fa-mobile-screen-button' },
    { id: 'CARD', label: 'Debit / Credit Card', icon: 'fa-regular fa-credit-card' },
    { id: 'WALLET', label: 'Mobile Wallets', icon: 'fa-solid fa-wallet' },
    { id: 'VOUCHER', label: 'Gift Voucher', icon: 'fa-solid fa-gift' },
    { id: 'NETBANKING', label: 'Net Banking', icon: 'fa-solid fa-building-columns' },
    { id: 'PAYLATER', label: 'Pay Later', icon: 'fa-regular fa-clock' },
    { id: 'POINTS', label: 'Redeem Points', icon: 'fa-solid fa-coins' }
  ];

  function discount() {
    if (!appliedCoupon) return 0;
    var base = ticketTotal + snacksTotal;
    var d = appliedCoupon.type === 'flat' ? appliedCoupon.value
          : Math.round(base * appliedCoupon.value / 100);
    if (appliedCoupon.cap) d = Math.min(d, appliedCoupon.cap);
    return Math.min(d, base);
  }

  /* fake QR code (a real build uses a QR library / gateway) */
  function qrHTML() {
    var seed = 42, cells = '';
    for (var r = 0; r < 144; r++) {
      seed = (seed * 9301 + 49297) % 233280;
      cells += '<i style="opacity:' + (seed % 2 ? 1 : 0) + '"></i>';
    }
    return '<div class="cf-qr cf-qr-static" title="Scan to pay">' + cells + '</div>';
  }

  /* ---------- attractive per-method detail forms ---------- */
  function methodBody(m) {
    if (m === 'UPI') {
      return '<div class="cf-upi-apps"><span><i class=\"fa-solid fa-mobile-screen\"></i> Pay via any UPI app</span>' +
        '<div class="cf-app-icons"><b>G</b><b>P</b><b>P</b><b>B</b></div></div>' +
        '<div class="cf-pay-split">' +
          '<div class="cf-field"><label><i class="fa-solid fa-at"></i> Enter UPI ID</label>' +
            '<input id="upiId" class="cf-input" placeholder="yourname@okbank" autocomplete="off"></div>' +
          '<div class="cf-qr-box"><label><i class="fa-solid fa-qrcode"></i> Or scan & pay</label>' + qrHTML() +
            '<small class="cf-muted">Works with any UPI app</small></div>' +
        '</div>';
    }
    if (m === 'CARD') {
      return '<div class="cf-card-visual">' +
          '<div class="cf-card-chip"></div>' +
          '<div class="cf-card-number" id="cardPreview">\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022</div>' +
          '<div class="cf-card-holder"><span id="cardNamePrev">CARD HOLDER</span><span id="cardExpPrev">MM/YY</span></div>' +
        '</div>' +
        '<div class="cf-field"><label>Card number</label>' +
          '<input id="cardNo" class="cf-input" inputmode="numeric" maxlength="19" placeholder="4111 1111 1111 1111" autocomplete="off"></div>' +
        '<div class="cf-field-row">' +
          '<div class="cf-field"><label>Name on card</label><input id="cardName" class="cf-input" placeholder="JOHN DOE" autocomplete="off"></div>' +
          '<div class="cf-field"><label>Expiry</label><input id="cardExp" class="cf-input" inputmode="numeric" maxlength="5" placeholder="MM/YY" autocomplete="off"></div>' +
          '<div class="cf-field"><label>CVV</label><input id="cardCvv" class="cf-input" type="password" inputmode="numeric" maxlength="3" placeholder="\u2022\u2022\u2022" autocomplete="off"></div>' +
        '</div>' +
        '<label class="cf-save-card"><input type="checkbox" checked> Securely save this card for faster checkout</label>';
    }
    if (m === 'WALLET') {
      return '<p class="cf-pay-hint">Choose a wallet \u2014 you will be redirected to approve the payment.</p>' +
        '<div class="cf-wallet-grid">' +
          [['Paytm', 'P', '#00b9f5'], ['PhonePe', '\u20B9', '#5f259f'],
           ['Google Pay', 'G', '#1a73e8'], ['Amazon Pay', 'a', '#ff9900']].map(function (w) {
            return '<button class="cf-wallet-tile" type="button" style="--wc:' + w[2] + '">' +
                   '<b>' + w[1] + '</b>' + w[0] + '</button>';
          }).join('') + '</div>';
    }
    if (m === 'VOUCHER') {
      return '<div class="cf-field"><label><i class="fa-solid fa-gift"></i> Gift voucher code</label>' +
        '<input id="voucherCode" class="cf-input" placeholder="CF-GIFT-XXXXXX" autocomplete="off"></div>' +
        '<p class="cf-pay-hint">Vouchers are redeemed instantly; the balance is adjusted in the total.</p>';
    }
    if (m === 'NETBANKING') {
      return '<p class="cf-pay-hint">Pick your bank \u2014 a secure bank page opens to complete the payment.</p>' +
        '<div class="cf-bank-grid">' +
          [['SBI', '#00a651'], ['HDFC', '#004c8f'], ['ICICI', '#f37e20'],
           ['Axis', '#97144d'], ['Kotak', '#ed1c24'], ['Yes Bank', '#e4002b']].map(function (b) {
            return '<button class="cf-bank-tile" type="button" style="--bc:' + b[1] + '">' +
                   '<b style="background:' + b[1] + '">' + b[0].charAt(0) + '</b>' + b[0] + '</button>';
          }).join('') + '</div>';
    }
    if (m === 'PAYLATER') {
      return '<div class="cf-plans">' +
        '<label class="cf-plan"><input type="radio" name="plan" checked>' +
          '<div><strong>Pay in full</strong><span>Within 30 days \u00B7 0% interest</span></div></label>' +
        '<label class="cf-plan"><input type="radio" name="plan">' +
          '<div><strong>3 EMIs</strong><span>Split into 3 monthly payments \u00B7 no extra cost</span></div></label>' +
      '</div><p class="cf-pay-hint"><i class="fa-solid fa-bolt"></i> Approved instantly \u2014 no card details needed.</p>';
    }
    if (m === 'POINTS') {
      return '<div class="cf-points-card">' +
          '<i class="fa-solid fa-coins"></i>' +
          '<div><strong>250 CineFlix points</strong>' +
          '<span>Redeem 250 points for \u20B9250 off this booking</span></div>' +
          '<label class="cf-switch"><input type="checkbox" id="usePoints" checked><span></span></label>' +
        '</div>';
    }
    return '';
  }

  /* ---------- coupon strip ---------- */
  function couponStrip() {
    return '<div class="cf-coupon-box">' +
        '<h4><i class="fa-solid fa-tags"></i> Apply a coupon & save more</h4>' +
        '<div class="cf-coupon-list">' + CF_COUPONS.map(function (c) {
          var applied = appliedCoupon && appliedCoupon.code === c.code;
          return '<button class="cf-coupon' + (applied ? ' applied' : '') + '" data-c="' + c.code + '" type="button">' +
                   '<span class="cf-coupon-code">' + c.code + '</span>' +
                   '<span class="cf-coupon-desc">' + c.label + '</span>' +
                   '<span class="cf-coupon-action">' + (applied ? '\u2713 Applied' : 'Apply') + '</span>' +
                 '</button>';
        }).join('') + '</div>' +
      '</div>';
  }

  function draw() {
    var disc = discount();
    var total = ticketTotal + snacksTotal - disc;

    wrap.innerHTML =
      '<h2 class="cf-page-title">Enjoy the Movie! \uD83C\uDF7F</h2>' +
      '<div class="cf-card">' +
        '<div class="cf-summary-row"><span>Tickets</span><strong>' + cfMoney(ticketTotal) + '</strong></div>' +
        (snacksTotal ? '<div class="cf-summary-row"><span>Snacks</span><strong>' + cfMoney(snacksTotal) + '</strong></div>' : '') +
        (disc ? '<div class="cf-summary-row cf-discount"><span>Coupon (' + appliedCoupon.code + ')</span>' +
                '<strong>\u2212' + cfMoney(disc) + '</strong></div>' : '') +
        '<div class="cf-summary-row cf-total"><span>Amount to pay</span><strong>' + cfMoney(total) + '</strong></div>' +
        couponStrip() +
        '<h4>Select payment method</h4>' +
        '<div class="cf-method-list">' + METHODS.map(function (m) {
          return '<button class="cf-method' + (method === m.id ? ' active' : '') +
                 '" data-m="' + m.id + '"><i class="' + m.icon + '"></i> ' + m.label + '</button>';
        }).join('') + '</div>' +
        '<div class="cf-method-body">' + methodBody(method) + '</div>' +
        '<div class="cf-secure-note"><i class="fa-solid fa-shield-halved"></i> 100% secure payments \u00B7 256-bit encryption</div>' +
        '<p class="cf-error" id="payError"></p>' +
        '<button id="payNow" class="btn cf-btn-primary cf-btn-block"><i class="fa-solid fa-lock"></i> Pay ' +
        cfMoney(total) + '</button>' +
      '</div>';

    /* method selection */
    wrap.querySelectorAll('.cf-method').forEach(function (b) {
      b.addEventListener('click', function () { method = b.getAttribute('data-m'); draw(); });
    });

    /* coupon apply/remove toggle */
    wrap.querySelectorAll('.cf-coupon').forEach(function (b) {
      b.addEventListener('click', function () {
        var code = b.getAttribute('data-c');
        var c = CF_COUPONS.filter(function (x) { return x.code === code; })[0];
        var base = ticketTotal + snacksTotal;
        if (appliedCoupon && appliedCoupon.code === code) { appliedCoupon = null; }
        else {
          if (c.min && base < c.min) {
            document.getElementById('payError').textContent =
              c.code + ' needs a minimum order of ' + cfMoney(c.min) + '.';
            return;
          }
          appliedCoupon = c;
        }
        draw();
      });
    });

    /* wallet / bank tiles: pick one */
    wrap.querySelectorAll('.cf-wallet-tile, .cf-bank-tile').forEach(function (b) {
      b.addEventListener('click', function () {
        b.parentElement.querySelectorAll('.active').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      });
    });

    /* live card preview formatting */
    var cardNo = document.getElementById('cardNo');
    if (cardNo) {
      cardNo.addEventListener('input', function () {
        var v = cardNo.value.replace(/\D/g, '').slice(0, 16);
        cardNo.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
        document.getElementById('cardPreview').textContent = v.padEnd(16, '\u2022')
          .replace(/(.{4})(?=.)/g, '$1 ').trim() || '\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022';
      });
      var cardName = document.getElementById('cardName');
      cardName.addEventListener('input', function () {
        document.getElementById('cardNamePrev').textContent = cardName.value.toUpperCase() || 'CARD HOLDER';
      });
      var cardExp = document.getElementById('cardExp');
      cardExp.addEventListener('input', function () {
        var v = cardExp.value.replace(/\D/g, '').slice(0, 4);
        if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
        cardExp.value = v;
        document.getElementById('cardExpPrev').textContent = v || 'MM/YY';
      });
    }
  }

  /* pay: simulate gateway success, create the booking */
  wrap.addEventListener('click', function (e) {
    if (e.target.id !== 'payNow' && !e.target.closest('#payNow')) return;

    /* basic validation before the "gateway" call */
    var err = document.getElementById('payError');
    if (method === 'CARD') {
      var no = document.getElementById('cardNo').value.replace(/\s/g, '');
      if (!/^\d{16}$/.test(no)) { err.textContent = 'Enter a valid 16-digit card number.'; return; }
      var cvv = document.getElementById('cardCvv').value;
      if (!/^\d{3}$/.test(cvv)) { err.textContent = 'Enter the 3-digit CVV.'; return; }
    }
    if (method === 'UPI') {
      var upi = document.getElementById('upiId').value.trim();
      if (upi && !/^[\w.\-]+@[\w]+$/.test(upi)) { err.textContent = 'Enter a valid UPI ID or scan the QR.'; return; }
    }

    var label = (METHODS.filter(function (x) { return x.id === method; })[0] || {}).label || method;
    if (appliedCoupon) label += ' \u00B7 ' + appliedCoupon.code;
    var total = ticketTotal + snacksTotal - discount();
    var ref = 'CF-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    cfAddBooking({
      ref: ref, user: (cfGetUser() || {}).username || 'guest',
      movieId: flow.movieId, showKey: flow.showKey,
      seats: flow.seats, amount: total, method: label, status: 'CONFIRMED', at: Date.now()
    });
    cfClearFlow();
    cfClearSnacks();
    window.location.href = 'booking_confirmation.html?ref=' + ref;
  });

  draw();
});
