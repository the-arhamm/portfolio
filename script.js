
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Arham Naeem",
  "alternateName": "Muhammad Arham Naeem",
  "jobTitle": "Software Engineer, Oracle APEX ERP Developer",
  "email": "mailto:arhamm.web@gmail.com",
  "address": { "@type": "PostalAddress", "addressLocality": "Faisalabad", "addressCountry": "PK" },
  "alumniOf": { "@type": "CollegeOrUniversity", "name": "University of Agriculture Faisalabad" },
  "knowsAbout": ["Oracle APEX", "PL/SQL", "SQL", "Oracle Database", "ERP systems", "Data quality", "Responsible AI"],
  "sameAs": [
    "https://www.linkedin.com/in/arhammdev",
    "https://github.com/the-arhamm"
  ]
}


  (function () {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Marquee: duplicate the set once for a seamless loop */
    var track = document.getElementById('marquee-track');
    if (track && !reduced) track.innerHTML += track.innerHTML;

    /* Hero ledger grid parallax with cursor */
    var hero = document.getElementById('hero');
    var grid = document.getElementById('hero-grid');
    var photo = document.getElementById('hero-photo');
    if (hero && grid && !reduced && window.matchMedia('(hover: hover)').matches) {
      var tx = 0, ty = 0, cx = 0, cy = 0, rafId = null;
      function loop() {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        grid.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
        if (photo) photo.style.transform = 'translate(' + (-cx * 0.35).toFixed(1) + 'px,' + (-cy * 0.25).toFixed(1) + 'px)';
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) rafId = requestAnimationFrame(loop);
        else rafId = null;
      }
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * -26;
        ty = ((e.clientY - r.top) / r.height - 0.5) * -18;
        if (!rafId) rafId = requestAnimationFrame(loop);
      }, { passive: true });
      hero.addEventListener('mouseleave', function () {
        tx = 0; ty = 0;
        if (!rafId) rafId = requestAnimationFrame(loop);
      });
    }

    /* Reveal on scroll */
    var revealEls = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    }

    /* Copy email */
    var copyBtn = document.getElementById('copy-email');
    var copyBig = document.getElementById('copy-email-big');
    var toast = document.getElementById('toast');
    var status = document.getElementById('copy-status');
    function copyEmail() {
      var email = 'arhamm.web@gmail.com';
      function done() {
        if (status) status.textContent = 'Copied.';
        if (toast) {
          toast.classList.add('show');
          setTimeout(function () { toast.classList.remove('show'); }, 2400);
        }
        setTimeout(function () { if (status) status.textContent = ''; }, 3000);
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { if (status) status.textContent = email; }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, fallback);
      } else fallback();
    }
    if (copyBtn) copyBtn.addEventListener('click', copyEmail);
    if (copyBig) copyBig.addEventListener('click', copyEmail);
  })();
