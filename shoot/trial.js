/* The free trial. trial.html sends the name and email to the order server, which emails the link; thanks.html shows the button and counts presses. */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbznjcsYu8gLDZqFJGededAQaATad_L8vlhRQV04pOqh57HB5nFVRy9zUHAcg6goyj8DKA/exec';
  var VERSION = 'shoot-trial-2027-01-02';   // = the words beside the box, word for word. New words = a new id, here and in ShootTrial.js
  var $ = function (id) { return document.getElementById(id); }, live = location.hostname === 'malearnsa.com';
  var id = (location.hash.match(/^#r=([0-9a-f-]{36})$/) || [])[1] || '';
  if (id) { history.replaceState(null, '', location.pathname); try { sessionStorage.setItem('shoot_trial', id); } catch (e) {} }   // before the visit counting, so the id never reaches it
  else try { id = sessionStorage.getItem('shoot_trial') || ''; } catch (e) {}

  /* Visit counting, on the real site only (same ids as the landing page). */
  if (live) {
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', 'G-TZ9839RVDJ');
    var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=G-TZ9839RVDJ'; document.head.appendChild(g);
  }
  function note(name) { if (window.gtag) gtag('event', name); }

  var form = $('trial-form'), button = $('download');

  if (button && id) {
    $('ask').hidden = true; $('ready').hidden = false;
    button.addEventListener('click', function () {
      note('shoot_trial_download');
      fetch(API, { method: 'POST', mode: 'no-cors', keepalive: true, body: new URLSearchParams({ action: 'shoot_trial_click', id: id }) }).catch(function () {});
    });
  }

  if (!form) return;
  var MSG = { bad_name: 'اكتب اسمك بدون روابط أو رموز', bad_email: 'البريد مو صحيح، تأكد منه', busy: 'وصلتنا محاولات كثيرة. جرّب بعد عشر دقائق.', other: 'ما قدرنا نرسل الرابط. جرّب مرة ثانية، أو راسلنا على support@malearnsa.com' };
  var send = $('send'), label = send.textContent, busy = false;
  function err(field, text) { $(field + '-err').textContent = text || ''; if ($(field)) $(field).setAttribute('aria-invalid', text ? 'true' : 'false'); }
  ['name', 'email'].forEach(function (k) { $(k).addEventListener('input', function () { err(k); err('form'); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (busy) return;
    var name = $('name').value.trim(), email = $('email').value.trim();
    err('name', name ? '' : 'اكتب اسمك'); err('email', /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email) ? '' : MSG.bad_email); err('form');
    var bad = form.querySelector('[aria-invalid="true"]'); if (bad) { bad.focus(); return; }
    busy = true; send.disabled = true; send.textContent = 'لحظة…';
    fetch(API, { method: 'POST', body: new URLSearchParams({ action: 'shoot_trial', name: name, email: email, marketing: $('marketing').checked ? 'yes' : 'no', v: VERSION, website: $('website').value }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok) { note('shoot_trial_request'); location.href = 'thanks.html' + (d.id ? '#r=' + d.id : ''); return; }
        throw d && d.error;
      })
      .catch(function (code) {
        var f = code === 'bad_name' ? 'name' : code === 'bad_email' ? 'email' : 'form'; err(f, MSG[code] || MSG.other); if ($(f)) $(f).focus();
        busy = false; send.disabled = false; send.textContent = label;
      });
  });
})();
