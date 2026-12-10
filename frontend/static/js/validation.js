/* ==========================================================================
   validation.js - PHASE 3: registration and login (frontend validation)
   login.html    : validates credentials against locally stored accounts
   register.html : validates fields, stores the account, auto-logs in
   profile.html  : shows the logged-in user's details
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  /* ---------- login form ---------- */
  var loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var u = document.getElementById('loginUsername').value.trim();
      var p = document.getElementById('loginPassword').value;
      var err = document.getElementById('loginError');

      if (!u || !p) { err.textContent = 'Please enter both username and password.'; return; }

      var accounts = cfGet('cf_accounts', {});
      if (!accounts[u]) { err.textContent = 'No account found. Please register first.'; return; }
      if (accounts[u].password !== p) { err.textContent = 'Incorrect password.'; return; }

      cfLogin(u);
      window.location.href = 'index.html';
    });
  }

  /* ---------- register form ---------- */
  var regForm = document.getElementById('registerForm');
  if (regForm) {
    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('regName').value.trim();
      var email = document.getElementById('regEmail').value.trim();
      var u = document.getElementById('regUsername').value.trim();
      var p = document.getElementById('regPassword').value;
      var c = document.getElementById('regConfirm').value;
      var err = document.getElementById('regError');

      /* step-by-step validation */
      if (!name || !email || !u || !p) { err.textContent = 'All fields are required.'; return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = 'Enter a valid email address.'; return; }
      if (p.length < 6) { err.textContent = 'Password must be at least 6 characters.'; return; }
      if (p !== c) { err.textContent = 'Passwords do not match.'; return; }

      var accounts = cfGet('cf_accounts', {});
      if (accounts[u]) { err.textContent = 'Username already taken.'; return; }

      /* save account + log in */
      accounts[u] = { name: name, email: email, password: p };
      cfSet('cf_accounts', accounts);
      cfLogin(u);
      window.location.href = 'index.html';
    });
  }

  /* ---------- profile page (with edit option) ---------- */
  var profile = document.getElementById('profileWrap');
  if (profile) {
    if (!cfRequireLogin()) return; /* PHASE 3 guard */
    var user = cfGetUser();

    function account() {
      return cfGet('cf_accounts', {})[user.username] || {};
    }

    function renderView() {
      var acc = account();
      profile.innerHTML =
        '<h2>My Profile</h2>' +
        '<div class="cf-summary-row"><span>Username</span><strong>' + user.username + '</strong></div>' +
        '<div class="cf-summary-row"><span>Full name</span><strong>' + (acc.name || '-') + '</strong></div>' +
        '<div class="cf-summary-row"><span>Email</span><strong>' + (acc.email || '-') + '</strong></div>' +
        '<button id="editProfile" class="btn cf-btn-primary cf-btn-block">' +
          '<i class="fa-solid fa-pen-to-square"></i> Edit Profile</button>' +
        '<a class="btn cf-btn-outline cf-btn-block" href="my_bookings.html" style="margin-top:10px">My Bookings</a>';
      document.getElementById('editProfile').addEventListener('click', renderEdit);
    }

    function renderEdit() {
      var acc = account();
      profile.innerHTML =
        '<h2>Edit Profile</h2>' +
        '<div class="cf-summary-row"><span>Username</span><strong>' + user.username + '</strong></div>' +
        '<div class="cf-field"><label>Full name</label>' +
          '<input id="pfName" value="' + (acc.name || '') + '"></div>' +
        '<div class="cf-field"><label>Email</label>' +
          '<input id="pfEmail" value="' + (acc.email || '') + '"></div>' +
        '<div class="cf-field"><label>New password (leave blank to keep current)</label>' +
          '<input id="pfPass" type="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022"></div>' +
        '<p class="cf-error" id="pfError"></p>' +
        '<button id="saveProfile" class="btn cf-btn-primary cf-btn-block">Save Changes</button>' +
        '<button id="cancelEdit" class="btn cf-btn-outline cf-btn-block" style="margin-top:10px">Cancel</button>';

      document.getElementById('cancelEdit').addEventListener('click', renderView);
      document.getElementById('saveProfile').addEventListener('click', function () {
        var name = document.getElementById('pfName').value.trim();
        var email = document.getElementById('pfEmail').value.trim();
        var pass = document.getElementById('pfPass').value;
        var err = document.getElementById('pfError');
        if (!name || !email) { err.textContent = 'Name and email are required.'; return; }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = 'Enter a valid email address.'; return; }
        if (pass && pass.length < 6) { err.textContent = 'Password must be at least 6 characters.'; return; }
        var accounts = cfGet('cf_accounts', {});
        var a = accounts[user.username] || {};
        a.name = name; a.email = email;
        if (pass) a.password = pass;
        accounts[user.username] = a;
        cfSet('cf_accounts', accounts);
        renderView();
      });
    }

    renderView();
  }
});
