/* ==========================================================================
   snacks.js - optional snacks step in the booking flow
   snacks.html: list of snacks with Add/remove, running total, and a
   Proceed button -> payment.html. "Skip" in the top bar also goes to
   payment.html without any snacks.
   ========================================================================== */

var CF_SNACKS = [
  { id: 'popcorn-s', name: 'Popcorn \u2014 Small', price: 120, icon: 'fa-solid fa-bowl-food' },
  { id: 'popcorn-l', name: 'Popcorn \u2014 Large', price: 220, icon: 'fa-solid fa-bowl-food' },
  { id: 'pepsi', name: 'Pepsi \u2014 500ml', price: 90, icon: 'fa-solid fa-wine-bottle' },
  { id: 'coffee', name: 'Coffee', price: 80, icon: 'fa-solid fa-mug-hot' },
  { id: 'nachos', name: 'Nachos with Cheese', price: 190, icon: 'fa-solid fa-cookie-bite' },
  { id: 'combo', name: 'Combo: Popcorn L + 2 Pepsi', price: 350, icon: 'fa-solid fa-star' },
  { id: 'samosa', name: 'Samosa (2 pcs)', price: 70, icon: 'fa-solid fa-stroopwafel' },
  { id: 'choco', name: 'Chocolate Bar', price: 60, icon: 'fa-solid fa-candy-cane' }
];

document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.getElementById('snacksWrap');
  if (!wrap) return;

  function cart() { return cfGetSnacks(); }

  function cartTotal() {
    return cart().reduce(function (s, c) {
      var item = CF_SNACKS.filter(function (x) { return x.id === c.id; })[0];
      return s + (item ? item.price * c.qty : 0);
    }, 0);
  }

  function draw() {
    var items = cart();
    var total = cartTotal();
    var flow = cfGetFlow();
    var ticketTotal = flow ? flow.total + 30 : 0;

    wrap.innerHTML =
      '<h2 class="cf-page-title"><i class="fa-solid fa-popcorn"></i> Add Snacks</h2>' +
      '<div class="cf-snack-grid">' + CF_SNACKS.map(function (s) {
        var inCart = items.filter(function (c) { return c.id === s.id; })[0];
        return '<div class="cf-card cf-snack-card">' +
          '<i class="' + s.icon + '"></i>' +
          '<h4>' + s.name + '</h4>' +
          '<span class="cf-snack-price">' + cfMoney(s.price) + '</span>' +
          (inCart
            ? '<div class="cf-qty-row">' +
                '<button class="cf-qty-btn" data-id="' + s.id + '" data-d="-1">\u2212</button>' +
                '<span>' + inCart.qty + '</span>' +
                '<button class="cf-qty-btn" data-id="' + s.id + '" data-d="1">+</button>' +
              '</div>'
            : '<button class="btn cf-btn-outline cf-add-btn" data-id="' + s.id + '">+ Add</button>') +
          '</div>';
      }).join('') + '</div>' +
      '<div class="cf-snack-bar">' +
        '<span><strong>Tickets:</strong> ' + cfMoney(ticketTotal) +
        ' &nbsp;\u00B7&nbsp; <strong>Snacks:</strong> ' + cfMoney(total) +
        ' &nbsp;\u00B7&nbsp; <strong>Grand total:</strong> ' + cfMoney(ticketTotal + total) + '</span>' +
        '<button id="proceedPay" class="btn cf-btn-primary">Proceed to Payment ' +
          '<i class="fa-solid fa-arrow-right"></i></button>' +
      '</div>';

    /* add / qty buttons */
    wrap.querySelectorAll('.cf-add-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var items = cart();
        items.push({ id: b.getAttribute('data-id'), qty: 1 });
        cfSetSnacks(items); draw();
      });
    });
    wrap.querySelectorAll('.cf-qty-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-id'), d = +b.getAttribute('data-d');
        var items = cart();
        var c = items.filter(function (x) { return x.id === id; })[0];
        if (!c) return;
        c.qty += d;
        if (c.qty <= 0) items.splice(items.indexOf(c), 1);
        cfSetSnacks(items); draw();
      });
    });

    /* proceed to payment */
    document.getElementById('proceedPay').addEventListener('click', function () {
      window.location.href = 'payment.html';
    });
  }

  draw();
});
