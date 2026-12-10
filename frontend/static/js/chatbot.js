/* ==========================================================================
   chatbot.js - CineFlix "FlixBot" assistant, included on every page.
   Floating button bottom-right opens a small chat panel with a simple
   rule-based bot (a real build would call a support API).
   ========================================================================== */

(function () {
  var OPEN = false;

  /* absolute /static/ path when served by a server, relative on disk */
  var assetRoot = /^https?:$/.test(location.protocol) ? '/static/' : '../static/';

  var CSS = document.createElement('link');
  CSS.rel = 'stylesheet';
  CSS.href = assetRoot + 'css/chatbot.css';
  document.head.appendChild(CSS);

  function bubble(cls, text) {
    return '<div class="cf-msg ' + cls + '">' + text + '</div>';
  }

  var GREETING =
    bubble('cf-msg-bot', 'Hi! I\\u2019m <strong>FlixBot</strong> \uD83D\uDCDD How can I help you today?') +
    '<div class="cf-quick-row">' +
      '<button class="cf-quick-btn" data-q="book">How do I book a ticket?</button>' +
      '<button class="cf-quick-btn" data-q="refund">Refund / cancellation</button>' +
      '<button class="cf-quick-btn" data-q="movies">Movies now showing</button>' +
      '<button class="cf-quick-btn" data-q="upcoming">Upcoming movies</button>' +
      '<button class="cf-quick-btn" data-q="offers">Offers & rewards</button>' +
    '</div>';

  function reply(q) {
    q = q.toLowerCase();
    function any() {
      for (var i = 0; i < arguments.length; i++) if (q.indexOf(arguments[i]) !== -1) return true;
      return false;
    }
    if (any('book', 'ticket', 'reserve')) {
      return 'Booking is easy: open <a href="movies.html">Movies</a> \u2192 pick a movie \u2192 Book \u2192 choose how many seats \u2192 select seats \u2192 accept T&C \u2192 optionally add snacks \u2192 pay. Done!';
    }
    if (any('refund', 'cancel', 'cancellation')) {
      return 'Tickets once booked cannot be cancelled or refunded as per our T&C. But you can reach our team via the <a href="contact.html">Contact</a> page for special cases.';
    }
    if (any('now showing', 'movies now', 'now playing', 'list of movies')) {
      return 'We\\u2019re currently showing <strong>Ramayana, Jailer 2, Spider-Man, The Cat in the Hat, Doraemon</strong> and more! Browse them all on the <a href="movies.html">Movies</a> page \u2014 you can filter by language and format.';
    }
    if (any('upcoming', 'release', 'coming soon')) {
      return 'Big ones are coming: <strong>Avengers: Doomsday</strong> (17 Dec), <strong>Dune: Part Three</strong> (18 Dec), <strong>King</strong> (24 Dec) and many more. See the full list at the bottom of the <a href="movies.html">Movies</a> page.';
    }
    if (any('offer', 'reward', 'discount', 'coupon', 'points')) {
      return 'You earn 50 points per booking \u2014 redeem them on the <a href="rewards.html">Rewards</a> page, or choose "Redeem Points" at checkout for instant discounts.';
    }
    if (any('seat')) {
      return 'After tapping a showtime you\\u2019ll be asked how many seats you want (1\u20136), then you can pick your seats on the map \u2014 Recliner, Premium or Regular, each with its own price.';
    }
    if (any('snack', 'food', 'popcorn')) {
      return 'After accepting the T&C we\\u2019ll offer you snacks \u2014 popcorn, combos, drinks and more. Not hungry? Just hit <strong>Skip</strong> in the top bar.';
    }
    if (any('payment', 'pay', 'upi', 'card', 'wallet')) {
      return 'We accept UPI (ID or QR), debit/credit cards, mobile wallets, gift vouchers, net banking, pay later and redeem points. Everything is on the payment page.';
    }
    if (any('location', 'city', 'theatre', 'cinema')) {
      return 'Use the location dropdown in the top bar \u2014 you can pick a popular city or use your current location. Theatres in your city show up automatically.';
    }
    if (any('hi', 'hello', 'hey', 'namaste')) {
      return 'Hello! \uD83D\uDC4B Ask me about bookings, movies, refunds, snacks, payments or rewards.';
    }
    if (any('thank', 'thanks')) {
      return 'You\\u2019re welcome! Enjoy the movie \uD83C\uDF7F';
    }
    return 'I\\u2019m not sure about that one \uD83E\uDD14 Try asking about booking, seats, snacks, payments, refunds or rewards \u2014 or reach our team on the <a href="contact.html">Contact</a> page.';
  }

  function init() {
    var btn = document.createElement('button');
    btn.id = 'cfChatBtn';
    btn.innerHTML = '<i class="fa-solid fa-comment-dots"></i>';
    btn.title = 'Chat with FlixBot';

    var panel = document.createElement('div');
    panel.id = 'cfChatPanel';
    panel.innerHTML =
      '<div class="cf-chat-head"><i class="fa-solid fa-robot"></i> FlixBot' +
        '<button id="cfChatClose" title="Close"><i class="fa-solid fa-xmark"></i></button></div>' +
      '<div class="cf-chat-body" id="cfChatBody">' + GREETING + '</div>' +
      '<form class="cf-chat-input" id="cfChatForm">' +
        '<input id="cfChatText" type="text" placeholder="Type your question..." autocomplete="off">' +
        '<button type="submit"><i class="fa-solid fa-paper-plane"></i></button>' +
      '</form>';

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    var body = document.getElementById('cfChatBody');

    function send(text) {
      if (!text.trim()) return;
      body.insertAdjacentHTML('beforeend', bubble('cf-msg-user', text));
      body.scrollTop = body.scrollHeight;
      setTimeout(function () {
        body.insertAdjacentHTML('beforeend', bubble('cf-msg-bot', reply(text)));
        body.scrollTop = body.scrollHeight;
      }, 350);
    }

    btn.addEventListener('click', function () {
      OPEN = !OPEN;
      panel.classList.toggle('open', OPEN);
      btn.innerHTML = OPEN ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-comment-dots"></i>';
      if (OPEN) document.getElementById('cfChatText').focus();
    });
    document.getElementById('cfChatClose').addEventListener('click', function () {
      OPEN = false; panel.classList.remove('open');
      btn.innerHTML = '<i class="fa-solid fa-comment-dots"></i>';
    });
    document.getElementById('cfChatForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = document.getElementById('cfChatText');
      send(inp.value); inp.value = '';
    });
    body.addEventListener('click', function (e) {
      var qb = e.target.closest('.cf-quick-btn');
      if (qb) send(qb.getAttribute('data-q'));
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
