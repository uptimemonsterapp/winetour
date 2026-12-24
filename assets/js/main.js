// Wine Tours Perth — Site 2 (Fresh Vineyard Green)
document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('nav.main');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.drop > button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var drop = btn.parentElement;
      var open = drop.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  // Front-end only quote form: opens the visitor's email app addressed to bookings.
  document.querySelectorAll('form.quote').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (String(value).trim()) lines.push(key + ': ' + value);
      });
      var subject = encodeURIComponent('Wine tour quote request — Wine Tours Perth');
      var body = encodeURIComponent(lines.join('\n'));
      window.location.href = 'mailto:bookings@limovan.com.au?subject=' + subject + '&body=' + body;
      var note = form.querySelector('.form-note');
      if (note) note.textContent = 'Your email app should open with your details filled in — just press send and we will reply with availability.';
    });
  });
  var year = document.querySelectorAll('.year');
  year.forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
