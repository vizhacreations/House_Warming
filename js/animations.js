/* =====================================================================
   GSAP + SCROLLTRIGGER TWO-STAGE CINEMATIC CHOREOGRAPHY
   Stage A: Tap-to-Open theatrical 3D double-door reveal (scroll locked)
   Stage B: Unlocked continuous scroll walk-through & parallax journey
   ===================================================================== */

(function () {
  /* -------------------------------------------------------------------
     Stage A: Theatrical Tap-to-Open Door Animation (~1.55s)
     ------------------------------------------------------------------- */
  function playDoorOpenSequence(onComplete) {
    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof window.gsap === 'undefined' || prefersReduced) {
      var lp = document.querySelector('.door-panel-left');
      var rp = document.querySelector('.door-panel-right');
      var sp = document.querySelector('.hero-scroll-prompt');
      if (lp) lp.style.transform = 'rotateY(-102deg)';
      if (rp) rp.style.transform = 'rotateY(102deg)';
      if (sp) sp.style.opacity = '1';
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    var gsap = window.gsap;
    var openTL = gsap.timeline({
      onComplete: function () {
        if (typeof onComplete === 'function') onComplete();
      },
    });

    // 1. Dissolve antique brass medallion seal cleanly
    openTL.to(
      '.tap-seal-wrap',
      {
        scale: 0.72,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
      },
      0
    );

    // 2. Warm golden courtyard sunlight spills through the widening seam
    openTL.to(
      '.door-seam-light',
      {
        opacity: 1,
        scaleX: 1.9,
        duration: 0.55,
        ease: 'power1.out',
      },
      0.12
    );
    openTL.to(
      '.door-seam-light',
      {
        opacity: 0,
        duration: 0.55,
        ease: 'power1.in',
      },
      0.72
    );

    // 3. Swing both carved wooden double doors gracefully INWARD behind the teak jamb!
    openTL.to(
      '.door-panel-left',
      {
        rotateY: -102,
        duration: 1.45,
        ease: 'power2.inOut',
      },
      0.15
    );
    openTL.to(
      '.door-panel-right',
      {
        rotateY: 102,
        duration: 1.45,
        ease: 'power2.inOut',
      },
      0.15
    );
    openTL.to(
      '.door-panel-shade',
      {
        opacity: 0.88,
        duration: 1.25,
        ease: 'power1.inOut',
      },
      0.15
    );

    // 4. Gently brighten and advance the revealed Chettinad courtyard
    openTL.to(
      '.hero-interior-img',
      {
        filter: 'brightness(1.02) saturate(1.08)',
        scale: 1.07,
        duration: 1.45,
        ease: 'power1.out',
      },
      0.18
    );
    openTL.to(
      '.hero-interior-glow',
      {
        opacity: 0.9,
        duration: 1.2,
        ease: 'power1.out',
      },
      0.25
    );

    // 5. Gentle celebratory sway nudge on the brass bells
    openTL.to(
      '.door-bell.left',
      { rotation: -10, duration: 0.35, yoyo: true, repeat: 1, ease: 'power1.inOut' },
      0.12
    );
    openTL.to(
      '.door-bell.right',
      { rotation: 10, duration: 0.35, yoyo: true, repeat: 1, ease: 'power1.inOut' },
      0.12
    );

    // 6. Fade in bottom "Scroll Down to Enter Our Home" invitation cue!
    openTL.fromTo(
      '.hero-scroll-prompt',
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
      1.05
    );
  }

  /* -------------------------------------------------------------------
     Stage B: ScrollTrigger Continuous Journey (Activated Once Unlocked)
     ------------------------------------------------------------------- */
  function initScrollAnimations() {
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      var hidden = document.querySelectorAll('.cal-settled-caption');
      hidden.forEach(function (el) {
        el.style.opacity = '1';
      });
      return function () {};
    }

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Global delicate brass scroll progress thread
    gsap.to('.scroll-thread', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });

    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set('.cal-flip-sheet', { opacity: 0, display: 'none' });
      gsap.set('.cal-settled-caption', { opacity: 1 });
      return function () {
        ScrollTrigger.getAll().forEach(function (st) {
          st.kill();
        });
      };
    }

    var mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 769px)',
        isMobile: '(max-width: 768px)',
      },
      function (context) {
        var isMobile = context.conditions.isMobile;

        /* ---------------------------------------------------------------
           SCENE 2: CRISP WALK THROUGH OPEN DOORWAY (NO EMPTY CREAM SCREEN)
           --------------------------------------------------------------- */
        var heroEnd = isMobile ? '+=68%' : '+=92%';
        var walkTL = gsap.timeline({
          scrollTrigger: {
            trigger: '#scene-entrance',
            start: 'top top',
            end: heroEnd,
            scrub: 0.55,
            pin: true,
            anticipatePin: 1,
            refreshPriority: 2,
          },
        });

        // Fade top title & bottom scroll cue cleanly right as walk begins
        walkTL.to(
          '.hero-header-band',
          { opacity: 0, y: -28, ease: 'power1.in', duration: 0.25 },
          0
        );
        walkTL.to(
          '.hero-scroll-prompt',
          { opacity: 0, y: 14, ease: 'power1.in', duration: 0.2 },
          0
        );

        // Foreground banana plants sweep outward faster (true parallax!)
        walkTL.to(
          '.entrance-prop-banana.left',
          { x: isMobile ? -140 : -300, y: 30, opacity: 0.15, ease: 'power1.in', duration: 0.6 },
          0
        );
        walkTL.to(
          '.entrance-prop-banana.right',
          { x: isMobile ? 140 : 300, y: 30, opacity: 0.15, ease: 'power1.in', duration: 0.6 },
          0
        );

        // Camera smoothly zooms straight forward through the open carved teak doorway
        walkTL.to(
          '.entrance-facade-stage',
          {
            scale: isMobile ? 2.85 : 3.4,
            ease: 'power2.in',
            duration: 0.78,
          },
          0
        );
        walkTL.to(
          '.entrance-facade-stage',
          {
            opacity: 0,
            ease: 'power1.in',
            duration: 0.22,
          },
          0.66
        );

        // Keep the breathtaking Chettinad courtyard richly visible all the way through!
        walkTL.fromTo(
          '.hero-interior-img',
          { scale: 1.07 },
          {
            scale: isMobile ? 1.24 : 1.32,
            filter: 'brightness(1.02) saturate(1.08)',
            ease: 'power1.out',
            duration: 1,
          },
          0
        );

        // Welcome whisper blooms gracefully right inside the sunlit courtyard
        walkTL.fromTo(
          '.hero-threshold-whisper',
          { opacity: 0, y: 18, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: 'power2.out' },
          0.38
        );
        walkTL.to(
          '.hero-threshold-whisper',
          { opacity: 0, y: -12, duration: 0.2, ease: 'power1.in' },
          0.8
        );

        // Subtle warm bottom-edge glow (NEVER blanks out the screen to solid cream!)
        walkTL.to(
          '.hero-exit-veil',
          { opacity: 0.22, ease: 'power1.inOut', duration: 0.25 },
          0.75
        );

        /* ---------------------------------------------------------------
           SCENE 3: INVITATION REVEAL — MULTI-LAYER PARALLAX
           --------------------------------------------------------------- */
        gsap.to('.inv-kolam-bg', {
          rotation: 46,
          ease: 'none',
          scrollTrigger: {
            trigger: '#scene-invitation',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.fromTo(
          '.inv-floral-parallax',
          { y: 0 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scene-invitation',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );

        if (!isMobile) {
          gsap.fromTo(
            ['.inv-lamp-left', '.inv-lamp-right'],
            { y: 56, opacity: 0.82 },
            {
              y: -44,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#scene-invitation',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        }

        gsap.utils.toArray('.inv-reveal').forEach(function (el) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.88,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        /* ---------------------------------------------------------------
           SCENE 4: ANTIQUE CALENDAR — SCROLL-DRIVEN 3D PAGE FLIPS
           --------------------------------------------------------------- */
        var flipSheets = gsap.utils.toArray('.cal-flip-sheet');
        var calEnd = isMobile ? '+=115%' : '+=145%';
        var calTL = gsap.timeline({
          scrollTrigger: {
            trigger: '#scene-calendar',
            start: 'top top',
            end: calEnd,
            scrub: 0.55,
            pin: true,
            anticipatePin: 1,
            refreshPriority: 1,
          },
        });

        calTL.fromTo(
          '.calendar-bg-ambient',
          { scale: 1.02 },
          { scale: 1.14, ease: 'none', duration: 1 },
          0
        );

        calTL.fromTo(
          '.calendar-frame-wrap',
          { scale: isMobile ? 0.9 : 0.86, y: 24 },
          { scale: isMobile ? 1.0 : 1.04, y: 0, ease: 'power1.out', duration: 0.85 },
          0
        );

        calTL.to('.cal-deco-bell', { y: 38, ease: 'none', duration: 1 }, 0);

        var sheetCount = flipSheets.length;
        var span = 0.72 / Math.max(sheetCount, 1);
        flipSheets.forEach(function (sheet, idx) {
          var tStart = 0.08 + idx * span;
          var shadow = sheet.querySelector('.cal-page-shadow');
          if (shadow) {
            calTL.to(
              shadow,
              { opacity: 0.85, duration: span * 0.65, ease: 'power1.in' },
              tStart
            );
          }
          calTL.to(
            sheet,
            {
              rotateX: 118,
              y: -14,
              ease: 'power2.inOut',
              duration: span * 1.1,
            },
            tStart
          );
          calTL.to(
            sheet,
            {
              opacity: 0,
              ease: 'power1.in',
              duration: span * 0.42,
            },
            tStart + span * 0.62
          );
        });

        // Final auspicious date scales cleanly to exact 1.0 (zero border clipping!)
        calTL.fromTo(
          '.cal-final-content',
          { scale: 0.9, opacity: 0.72 },
          { scale: 1.0, opacity: 1, ease: 'power2.out', duration: 0.2 },
          0.74
        );
        calTL.fromTo(
          '.cal-date-halo',
          { boxShadow: '0 0 0 rgba(232,162,42,0)' },
          { boxShadow: '0 0 26px rgba(232,162,42,0.62)', ease: 'power2.out', duration: 0.2 },
          0.76
        );

        // Splashy golden sunburst rays bloom right behind the hanging antique calendar!
        calTL.fromTo(
          '.cal-sunburst',
          { opacity: 0, scale: 0.55 },
          { opacity: 0.95, scale: 1.0, ease: 'power2.out', duration: 0.24 },
          0.74
        );

        // Marigold & jasmine flower burst + golden sparkle confetti spray outward!
        var burstPetals = gsap.utils.toArray('.cal-burst-petal');
        var burstSparks = gsap.utils.toArray('.cal-burst-spark');
        var burstFactor = isMobile ? 0.65 : 1.05;

        burstPetals.forEach(function (el, i) {
          var dx = parseFloat(el.getAttribute('data-dx') || '0') * burstFactor;
          var dy = parseFloat(el.getAttribute('data-dy') || '0') * burstFactor;
          var rot = parseFloat(el.getAttribute('data-rot') || '180');
          calTL.fromTo(
            el,
            { x: 0, y: 0, rotation: 0, scale: 0.3, opacity: 0 },
            {
              x: dx,
              y: dy + 42,
              rotation: rot,
              scale: 1.05,
              opacity: 1,
              ease: 'power2.out',
              duration: 0.22,
            },
            0.75 + (i % 6) * 0.012
          );
          calTL.to(
            el,
            {
              opacity: 0.85,
              y: dy + 82,
              ease: 'power1.in',
              duration: 0.14,
            },
            0.9
          );
        });

        burstSparks.forEach(function (el, i) {
          var dx = parseFloat(el.getAttribute('data-dx') || '0') * burstFactor;
          var dy = parseFloat(el.getAttribute('data-dy') || '0') * burstFactor;
          calTL.fromTo(
            el,
            { x: 0, y: 0, scale: 0.2, opacity: 0 },
            {
              x: dx,
              y: dy,
              scale: 1.15,
              opacity: 0.95,
              ease: 'power2.out',
              duration: 0.18,
            },
            0.76 + (i % 5) * 0.012
          );
          calTL.to(
            el,
            {
              opacity: 0,
              scale: 0.4,
              duration: 0.12,
            },
            0.92
          );
        });

        calTL.to(
          '.cal-settled-caption',
          { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' },
          0.84
        );

        /* ---------------------------------------------------------------
           SCENE 5: COUNTDOWN — LAYERED NEW HOME REVEAL & SLOW ZOOM
           --------------------------------------------------------------- */
        gsap.fromTo(
          '.cd-house-zoom',
          { scale: 1.0 },
          {
            scale: isMobile ? 1.12 : 1.18,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scene-countdown',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          '.cd-fg-left',
          { y: 72, x: -16 },
          {
            y: -48,
            x: -34,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scene-countdown',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );
        gsap.fromTo(
          '.cd-fg-right',
          { y: 84, x: 16 },
          {
            y: -44,
            x: 34,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scene-countdown',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );

        gsap.utils.toArray('.cd-text-reveal').forEach(function (el) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        /* ---------------------------------------------------------------
           SCENE 6: LOCATION — ILLUSTRATED MAP ROUTE DRAW & REVEAL
           --------------------------------------------------------------- */
        gsap.utils.toArray('.loc-reveal').forEach(function (el) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        gsap.fromTo(
          '.loc-map-parallax',
          { y: 34, opacity: 0.85 },
          {
            y: -16,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scene-location',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );

        var routeMaskPath = document.querySelector('.map-route-mask-path');
        if (routeMaskPath && typeof routeMaskPath.getTotalLength === 'function') {
          var len = routeMaskPath.getTotalLength();
          gsap.set(routeMaskPath, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
          gsap.to(routeMaskPath, {
            strokeDashoffset: 0,
            ease: 'power2.inOut',
            duration: 1.65,
            scrollTrigger: {
              trigger: '#scene-location',
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          });
        }

        /* ---------------------------------------------------------------
           SCENE 7: WARM WELCOME & FAREWELL PARALLAX
           --------------------------------------------------------------- */
        gsap.fromTo(
          '.end-kolam',
          { rotation: 0 },
          {
            rotation: 36,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scene-welcome',
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          '.end-reveal',
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#scene-welcome',
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        return function () {};
      }
    );

    var refreshTimer = window.setTimeout(function () {
      ScrollTrigger.refresh();
    }, 200);

    return function () {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }

  window.playDoorOpenSequence = playDoorOpenSequence;
  window.initScrollAnimations = initScrollAnimations;
})();
