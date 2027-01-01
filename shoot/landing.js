/* The hero demo: press "shoot", the six-sided shutter closes, the next photo opens. Plays three times by itself, then waits. */
(function () {
  var N = 6, at = 1, taken = 1, busy = false, auto = 3, $ = function (id) { return document.getElementById(id); };
  var frame = $('frame'), shot = $('shot'), fire = $('fire'), strip = $('strip'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw() {   // newest on top, like the browser in Capture One
    strip.innerHTML = '';
    for (var i = 0; i < Math.min(taken, 6); i++) {
      var li = document.createElement('li'), im = new Image(); im.alt = ''; im.width = 160; im.height = 200;
      im.src = 'img/thumb-' + (((at - 1 - i) % N + N) % N + 1) + '.webp'; if (!i) li.className = 'on'; li.appendChild(im); strip.appendChild(li);
    }
    $('count').textContent = taken;
  }
  function take() {
    if (busy) return; busy = true;
    var next = at % N + 1, img = new Image(); img.src = 'img/frame-' + next + '.webp';
    img.decode().catch(function () {}).then(function () {
      fire.classList.add('press'); if (!calm) frame.classList.add('shut');
      setTimeout(function () {
        shot.src = img.src; at = next; taken++; draw();
        frame.classList.remove('shut'); fire.classList.remove('press');
        setTimeout(function () { busy = false; }, calm ? 0 : 300);
      }, calm ? 0 : 190);
    });
  }
  fire.addEventListener('click', function () { auto = 0; take(); });
  draw();
  if (!calm) {
    var seen = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }, { threshold: .4 }).observe(frame);
    var t = setInterval(function () { if (auto <= 0) return clearInterval(t); if (seen && !document.hidden) { auto--; take(); } }, 2200);
  }
})();

/* The film: plays once without sound when it comes into view; the button starts it again with sound and the player controls. */
(function () {
  var v = document.getElementById('film-v'), b = document.getElementById('film-b'), loud = false;
  if (!v || !b) return;
  function go() { var p = v.play(); if (p) p.catch(function () {}); }
  b.addEventListener('click', function () {
    loud = true; v.controls = true; v.muted = false; v.currentTime = 0; go(); b.textContent = 'شغّله من البداية';
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) {   // pauses when it leaves the screen; never restarts one that finished or that the visitor controls
    if (loud) { if (!e[0].isIntersecting) v.pause(); return; }
    if (e[0].isIntersecting && !v.ended) go(); else v.pause();
  }, { threshold: .5 }).observe(v);
})();

/* Visit counting, on the real site only (same ids as the home page). */
if (location.hostname === 'malearnsa.com') {
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', 'G-TZ9839RVDJ');
  var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=G-TZ9839RVDJ'; document.head.appendChild(g);
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '961157069802409'); fbq('track', 'PageView');
}
