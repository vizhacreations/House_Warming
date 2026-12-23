/* =====================================================================
   SCENE COMPONENTS (React 18, Framer Motion where appropriate)
   One continuous vertical cinematic journey — NO buttons between scenes.
   ===================================================================== */

(function () {
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useMemo = React.useMemo;
  var CFG = window.INVITATION_CONFIG;
  var SVGs = window.InvitationSVGs;

  // Framer Motion graceful wrapper (uses motion.div if loaded, falls back cleanly)
  var motionDiv =
    window.Motion && window.Motion.motion && window.Motion.motion.div
      ? window.Motion.motion.div
      : 'div';
  var hasMotion = Boolean(window.Motion && window.Motion.motion && window.Motion.motion.div);

  /* -------------------------------------------------------------------
     Floating Multi-Depth Petals (Real marigold & jasmine cutouts)
     ------------------------------------------------------------------- */
  function FloatingPetals() {
    var petals = useMemo(function () {
      var list = [];
      var isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      var count = isMobile ? 11 : 20;
      for (var i = 0; i < count; i++) {
        var depthRoll = i % 3;
        var depth = depthRoll === 0 ? 'far' : depthRoll === 1 ? 'mid' : 'near';
        var src = CFG.petals[i % CFG.petals.length];
        var left = ((i * 37.3 + 7) % 96) + '%';
        var size =
          depth === 'far'
            ? 14 + (i % 4) * 3
            : depth === 'mid'
              ? 20 + (i % 5) * 3.5
              : 28 + (i % 4) * 5;
        var dur =
          depth === 'far'
            ? 19 + (i % 6) * 2.2
            : depth === 'mid'
              ? 14.5 + (i % 5) * 1.8
              : 11.5 + (i % 4) * 1.5;
        var delay = -(i * 1.9);
        var sway = (i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 10);
        list.push({
          id: i,
          src: src,
          depth: depth,
          left: left,
          size: size,
          dur: dur,
          delay: delay,
          sway: sway,
        });
      }
      return list;
    }, []);

    return h(
      'div',
      { className: 'petals-layer', 'aria-hidden': 'true' },
      petals.map(function (p) {
        return h(
          'div',
          {
            key: p.id,
            className: 'petal-node petal-' + p.depth,
            style: {
              left: p.left,
              width: p.size + 'px',
              '--dur': p.dur + 's',
              '--delay': p.delay + 's',
              '--sway': p.sway + 'px',
            },
          },
          h('img', { src: p.src, alt: '', loading: 'lazy', decoding: 'async' })
        );
      })
    );
  }

  /* -------------------------------------------------------------------
     Brass Kuthuvilakku Lamp with 5 Pixel-Matched Flickering Flame Halos
     Coordinates measured directly from assets/brass-lamp.png
     ------------------------------------------------------------------- */
  var FLAME_COORDS = [
    { x: '7.6%', y: '25.4%', d: '0s' },
    { x: '26.4%', y: '20.9%', d: '0.35s' },
    { x: '47.1%', y: '20.0%', d: '0.7s' },
    { x: '72.8%', y: '21.3%', d: '0.2s' },
    { x: '92.5%', y: '25.7%', d: '0.55s' },
  ];

  function BrassLamp(props) {
    var className = props && props.className ? props.className : 'w-24 sm:w-32';
    return h(
      'div',
      { className: 'brass-lamp-wrap ' + className, 'aria-hidden': 'true' },
      h('div', { className: 'lamp-halo' }),
      h('img', { src: 'assets/brass-lamp.png', alt: '', loading: 'lazy' }),
      FLAME_COORDS.map(function (f, i) {
        return h('span', {
          key: i,
          className: 'lamp-flame-dot',
          style: { left: f.x, top: f.y, animationDelay: f.d },
        });
      })
    );
  }

  /* -------------------------------------------------------------------
     SCENES 1 & 2: UNIFIED ARCHITECTURAL ENTRANCE (TAP TO OPEN -> SCROLL)
     ------------------------------------------------------------------- */
  function EntranceScene(props) {
    var isOpened = props && props.isOpened;
    var onOpenDoor = props && props.onOpenDoor;

    function handleOpen() {
      if (isOpened) return;
      if (typeof onOpenDoor === 'function') onOpenDoor();
    }

    var motionProps = hasMotion
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
        }
      : {};

    return h(
      'section',
      {
        id: 'scene-entrance',
        className: 'hero-pin-stage',
        'aria-label': 'Griha Pravesh entrance',
      },
      // Layer 1: Sunlit Chettinad courtyard revealed behind the carved wooden double doors
      h(
        'div',
        { className: 'hero-interior-wrap' },
        h('img', {
          src: 'assets/interior-pathway.jpg',
          alt: 'Illuminated traditional South Indian courtyard lined with brass lamps and marigold garlands',
          className: 'hero-interior-img',
        }),
        h('div', { className: 'hero-interior-glow' })
      ),

      // Layer 2: Unified Architectural Facade Rig (walls, cornice beam, floor, doors, props)
      h(
        'div',
        { className: 'entrance-facade-stage' },
        // Cream Stucco Wall Panels framing the doorway opening seamlessly
        h('div', { className: 'facade-wall-top' }),
        h('div', { className: 'facade-cornice-beam', 'aria-hidden': 'true' }),
        h('div', { className: 'facade-wall-left' }, h('div', { className: 'facade-dado' })),
        h('div', { className: 'facade-wall-right' }, h('div', { className: 'facade-dado' })),

        // Continuous Full-Width Grounded Sandstone Veranda Floor
        h(
          'div',
          { className: 'facade-veranda-floor' },
          h('div', { className: 'facade-threshold-step', 'aria-hidden': 'true' }),
          h(
            'div',
            { className: 'facade-kolam-wrap', 'aria-hidden': 'true' },
            h('div', { className: 'facade-kolam-pad' }),
            h('img', { src: 'assets/kolam.png', alt: '', className: 'facade-kolam-img' })
          )
        ),

        // Grounded Flanking Potted Banana Plants (with soft floor contact shadows)
        h(
          'div',
          { className: 'entrance-prop-banana left', 'aria-hidden': 'true' },
          h('div', { className: 'prop-contact-shadow' }),
          h('div', { className: 'banana-sway-a' }, h('img', { src: 'assets/banana-plant.png', alt: '' }))
        ),
        h(
          'div',
          { className: 'entrance-prop-banana right', 'aria-hidden': 'true' },
          h('div', { className: 'prop-contact-shadow' }),
          h('div', { className: 'banana-sway-b' }, h('img', { src: 'assets/banana-plant.png', alt: '' }))
        ),

        // Grounded Inner Brass Kuthuvilakku Lamps beside the granite step (desktop)
        h(
          'div',
          { className: 'entrance-prop-lamp left', 'aria-hidden': 'true' },
          h('div', { className: 'prop-contact-shadow' }),
          h(BrassLamp, { className: 'w-full' })
        ),
        h(
          'div',
          { className: 'entrance-prop-lamp right', 'aria-hidden': 'true' },
          h('div', { className: 'prop-contact-shadow' }),
          h(BrassLamp, { className: 'w-full' })
        ),

        // Exact Doorway Anchor (flush atop veranda floor line)
        h(
          'div',
          {
            className: 'door-anchor',
            onClick: !isOpened ? handleOpen : undefined,
            style: { cursor: isOpened ? 'default' : 'pointer' },
          },
          // Hanging brass entrance bells mathematically centered beneath their teak brackets
          h(
            'div',
            { className: 'door-bell-assembly left', 'aria-hidden': 'true' },
            h('div', { className: 'bell-bracket' }),
            h('img', {
              src: 'assets/brass-bell.png',
              alt: '',
              className: 'door-bell left',
            })
          ),
          h(
            'div',
            { className: 'door-bell-assembly right', 'aria-hidden': 'true' },
            h('div', { className: 'bell-bracket' }),
            h('img', {
              src: 'assets/brass-bell.png',
              alt: '',
              className: 'door-bell right',
            })
          ),

          // Recessed 3D Double Wooden Doors (tuck cleanly BEHIND the carved teak doorframe!)
          h(
            'div',
            { className: 'door-opening' },
            h('div', { className: 'door-seam-light' }),
            h(
              'div',
              { className: 'door-panel door-panel-left' },
              h('img', { src: 'assets/door-left.png', alt: '' }),
              h('div', { className: 'door-panel-shade' })
            ),
            h(
              'div',
              { className: 'door-panel door-panel-right' },
              h('img', { src: 'assets/door-right.png', alt: '' }),
              h('div', { className: 'door-panel-shade' })
            )
          ),

          // Carved teak doorframe overlay — always crisp & proud in front of hinges
          h('img', {
            src: 'assets/door-frame.png',
            alt: 'Traditional South Indian carved teak doorway',
            className: 'door-frame-overlay',
          }),

          // Lush marigold, mango leaf & jasmine toran draped over the carved lintel
          h('img', {
            src: 'assets/marigold-garland.png',
            alt: '',
            className: 'door-garland',
            'aria-hidden': 'true',
          }),

          // Tactile Antique Brass "Tap to Open" Medallion Seal (stays mounted so GSAP dissolves it smoothly)
          h(
            'div',
            {
              className: 'tap-seal-wrap',
              style: { pointerEvents: isOpened ? 'none' : 'auto' },
              'aria-hidden': isOpened,
            },
            h(
              'button',
              {
                type: 'button',
                onClick: function (e) {
                  e.stopPropagation();
                  handleOpen();
                },
                tabIndex: isOpened ? -1 : 0,
                className: 'tap-seal-btn',
                'aria-label': 'Tap to open the entrance door',
              },
              h('span', { className: 'tap-seal-ring', 'aria-hidden': 'true' }),
              h('span', { className: 'tap-seal-ring tap-seal-ring-delay', 'aria-hidden': 'true' }),
              h('span', { className: 'tap-seal-tamil' }, CFG.tapToOpenTamil),
              h('span', { className: 'tap-seal-divider', 'aria-hidden': 'true' }),
              h('span', { className: 'tap-seal-en' }, CFG.tapToOpen)
            )
          )
        )
      ),

      // Layer 3: Hero Title Band cleanly seated in open cream stucco space ABOVE the cornice beam
      h(
        'div',
        { className: 'hero-header-band' },
        h(
          motionDiv,
          Object.assign({ className: 'hero-title-group max-w-2xl' }, motionProps),
          h(
            'p',
            {
              className:
                'font-display text-[10px] sm:text-xs md:text-[13px] uppercase tracking-[0.3em] text-[#4A2A15] font-semibold',
            },
            CFG.eyebrow
          ),
          h(
            'h1',
            {
              className:
                'font-tamil font-semibold text-[1.7rem] sm:text-3xl md:text-[2.45rem] text-[#231208] mt-1 leading-tight',
            },
            CFG.tamilTitle
          )
        )
      ),

      // Layer 4: Threshold Welcome Whisper with crisp dark vignette backdrop
      h(
        'div',
        { className: 'hero-threshold-whisper', 'aria-hidden': 'true' },
        h(
          'div',
          { className: 'whisper-backdrop' },
          h(
            'p',
            { className: 'font-tamil text-3xl sm:text-4xl text-[#F7DC94] font-semibold tracking-wide' },
            CFG.thresholdWhisperTamil
          ),
          h(
            'p',
            { className: 'font-display text-sm sm:text-base uppercase tracking-[0.36em] text-[#FFF9EC] mt-2 font-medium' },
            CFG.thresholdWhisper
          )
        )
      ),

      // Layer 5: Scroll Prompt (appears gracefully ONLY AFTER doors swing open!)
      h(
        'div',
        { className: 'hero-scroll-prompt', 'aria-hidden': !isOpened },
        h(
          'span',
          {
            className:
              'font-display text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-parchment-50 font-medium drop-shadow whitespace-nowrap',
          },
          CFG.scrollCue
        ),
        h('div', { className: 'scroll-line', 'aria-hidden': 'true' })
      ),

      // Layer 6: Seamless sunlight dissolve into the Invitation Reveal parchment
      h('div', { className: 'hero-exit-veil', 'aria-hidden': 'true' })
    );
  }

  /* -------------------------------------------------------------------
     SCENE 3: INVITATION REVEAL (Warm Cream Parchment, Kalash, Lamps)
     ------------------------------------------------------------------- */
  function InvitationReveal() {
    return h(
      'section',
      {
        id: 'scene-invitation',
        className: 'relative w-full overflow-x-clip paper-grain pb-16 sm:pb-24',
        'aria-label': 'Invitation details',
      },
      // Faint slowly rotating kolam watermark in the background
      h(
        'div',
        {
          className:
            'inv-kolam-bg pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[700px] aspect-square',
          'aria-hidden': 'true',
        },
        h('img', { src: 'assets/kolam.png', alt: '', className: 'w-full h-full object-contain kolam-watermark' })
      ),

      // Top delicate floral marigold garland accent spanning the entrance transition cleanly
      h(
        'div',
        {
          className:
            'inv-floral-parallax pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(90vw,520px)] opacity-95',
          'aria-hidden': 'true',
        },
        h('img', {
          src: 'assets/marigold-garland.png',
          alt: '',
          className: 'w-full h-auto drop-shadow-md',
          loading: 'lazy',
        })
      ),

      // Flanking Lit Brass Lamps symmetrically grounded at lower horizontal baseline
      h(
        'div',
        {
          className:
            'inv-lamp-left pointer-events-none hidden lg:flex flex-col items-center absolute left-[4%] xl:left-[7%] bottom-[12%] z-10',
          'aria-hidden': 'true',
        },
        h(BrassLamp, { className: 'w-28 xl:w-32' }),
        h('div', { className: 'w-24 h-3 -mt-1.5 rounded-full bg-teak-950/20 blur-[3px]' })
      ),
      h(
        'div',
        {
          className:
            'inv-lamp-right pointer-events-none hidden lg:flex flex-col items-center absolute right-[4%] xl:right-[7%] bottom-[12%] z-10',
          'aria-hidden': 'true',
        },
        h(BrassLamp, { className: 'w-28 xl:w-32' }),
        h('div', { className: 'w-24 h-3 -mt-1.5 rounded-full bg-teak-950/20 blur-[3px]' })
      ),

      // Central Editorial Invitation Scroll (tight balanced clearance directly below garland)
      h(
        'div',
        { className: 'relative z-20 max-w-3xl mx-auto px-6 sm:px-10 text-center pt-32 sm:pt-48 md:pt-48' },
        // Bespoke Brass Kalash (Purna Kumbham — NO deity)
        h(
          'div',
          { className: 'inv-reveal flex justify-center mb-5 sm:mb-7' },
          h(SVGs.KalashIllustration, { className: 'w-24 sm:w-32 md:w-36 h-auto' })
        ),

        h(
          'p',
          {
            className:
              'inv-reveal font-display text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#6A4512] font-semibold',
          },
          CFG.blessingsLine
        ),

        h(
          'h2',
          {
            className:
              'inv-reveal font-tamil font-semibold text-3xl sm:text-5xl text-[#231208] mt-4 mb-3 leading-snug',
          },
          CFG.tamilTitle
        ),

        h('div', { className: 'inv-reveal mb-8 sm:mb-10' }, h(SVGs.OrnamentDivider, null)),

        // Warm Editorial Invitation Message
        h(
          'p',
          {
            className:
              'inv-reveal font-serif italic text-xl sm:text-2xl md:text-[1.68rem] text-[#351E10] leading-relaxed max-w-2xl mx-auto font-medium',
          },
          '“' + CFG.invitationMessage + '”'
        ),

        // Family Names directly on parchment with graceful mobile line wrapping
        h(
          'div',
          { className: 'inv-reveal mt-10 sm:mt-12 space-y-2.5 px-2' },
          h(
            'p',
            { className: 'font-display text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#5C3A16] font-semibold' },
            'Hosted With Joy By'
          ),
          h(
            'p',
            { className: 'font-serif font-semibold text-xl sm:text-3xl text-[#231208] tracking-wide leading-snug' },
            CFG.familyNames.elders.split('&').map(function (part, i, arr) {
              return h(
                React.Fragment,
                { key: i },
                h('span', { className: 'inline-block' }, part.trim()),
                i < arr.length - 1
                  ? h('span', { className: 'text-[#6A4512] mx-2 font-normal' }, '&')
                  : null
              );
            })
          ),
          h(
            'p',
            { className: 'font-serif italic text-lg sm:text-xl text-[#4B2E1A]' },
            CFG.familyNames.withText
          ),
          h(
            'p',
            { className: 'font-display text-base sm:text-2xl text-[#8A2416] tracking-[0.08em] font-semibold pt-1 leading-snug' },
            CFG.familyNames.hosts.split('&').map(function (part, i, arr) {
              return h(
                React.Fragment,
                { key: i },
                h('span', { className: 'inline-block' }, part.trim()),
                i < arr.length - 1
                  ? h('span', { className: 'text-[#6A4512] mx-2 font-normal' }, '&')
                  : null
              );
            })
          )
        ),

        // House Name Highlight
        h(
          'div',
          { className: 'inv-reveal mt-10 sm:mt-12 py-6 px-4 border-y border-brass/50 max-w-md mx-auto' },
          h(
            'p',
            { className: 'font-display text-[10px] uppercase tracking-[0.34em] text-[#6A4512] font-semibold' },
            'Welcoming You To'
          ),
          h(
            'p',
            { className: 'font-tamil text-2xl sm:text-3xl text-[#231208] font-semibold mt-2' },
            CFG.houseNameTamil
          ),
          h(
            'p',
            { className: 'font-display text-lg sm:text-2xl tracking-[0.18em] text-[#4E2F1A] mt-1 font-medium' },
            CFG.houseName
          )
        ),

        // Mobile Brass Lamp pair flanking cleanly below the house name
        h(
          'div',
          { className: 'flex lg:hidden items-end justify-center gap-12 sm:gap-16 mt-10', 'aria-hidden': 'true' },
          h(BrassLamp, { className: 'w-20 sm:w-24' }),
          h(BrassLamp, { className: 'w-20 sm:w-24' })
        )
      )
    );
  }

  /* -------------------------------------------------------------------
     SCENE 4: EVENT DATE — SCROLL-CONTROLLED ANTIQUE CALENDAR FLIP
     ------------------------------------------------------------------- */
  function AntiqueCalendarScene() {
    var d = CFG.dateDisplay;
    var flipPages = CFG.calendarFlipPages;

    // Celebratory marigold & jasmine petal shower triggered when 20 December 2027 reveals!
    var burstPetals = useMemo(function () {
      var arr = [];
      var count = typeof window !== 'undefined' && window.innerWidth < 768 ? 22 : 32;
      for (var i = 0; i < count; i++) {
        var angle = (i / count) * Math.PI * 2 + (i % 3) * 0.14;
        var dist = 120 + (i % 5) * 58;
        arr.push({
          id: i,
          src: CFG.petals[i % CFG.petals.length],
          size: 20 + (i % 4) * 7,
          dx: Math.round(Math.cos(angle) * dist),
          dy: Math.round(Math.sin(angle) * (dist * 0.85) - 40),
          rot: (i % 2 === 0 ? 1 : -1) * (140 + (i % 5) * 55),
        });
      }
      return arr;
    }, []);

    var burstSparks = useMemo(function () {
      var arr = [];
      for (var i = 0; i < 18; i++) {
        var angle = (i / 18) * Math.PI * 2 + 0.18;
        var dist = 95 + (i % 4) * 55;
        arr.push({
          id: i,
          size: 6 + (i % 3) * 4,
          dx: Math.round(Math.cos(angle) * dist),
          dy: Math.round(Math.sin(angle) * (dist * 0.8)),
        });
      }
      return arr;
    }, []);

    return h(
      'section',
      {
        id: 'scene-calendar',
        className: 'calendar-pin-stage',
        'aria-label': 'Event date and Muhurtham calendar',
      },
      // Softly blurred Chettinad courtyard floating ambiance
      h('img', {
        src: 'assets/interior-pathway.jpg',
        alt: '',
        className: 'calendar-bg-ambient',
        loading: 'lazy',
        'aria-hidden': 'true',
      }),
      h('div', { className: 'cal-scrim-overlay', 'aria-hidden': 'true' }),

      // Golden Celebratory Sunburst Rays blooming behind the calendar on final reveal!
      h('div', { className: 'cal-sunburst', 'aria-hidden': 'true' }),

      // Decorative subtle bells drifting symmetrically at outer depth edges on desktop
      h('img', {
        src: 'assets/brass-bell.png',
        alt: '',
        className: 'cal-deco-bell hidden md:block pointer-events-none absolute top-0 left-[7%] w-11 opacity-60',
        loading: 'lazy',
        'aria-hidden': 'true',
      }),
      h('img', {
        src: 'assets/brass-bell.png',
        alt: '',
        className: 'cal-deco-bell hidden md:block pointer-events-none absolute top-0 right-[7%] w-11 opacity-60',
        loading: 'lazy',
        'aria-hidden': 'true',
      }),

      // Splashy Flower Petal Shower & Golden Sparkle Burst (fires when final auspicious date settles!)
      h(
        'div',
        { className: 'cal-burst-layer', 'aria-hidden': 'true' },
        burstPetals.map(function (bp) {
          return h('img', {
            key: 'bp-' + bp.id,
            src: bp.src,
            alt: '',
            className: 'cal-burst-petal',
            'data-dx': bp.dx,
            'data-dy': bp.dy,
            'data-rot': bp.rot,
            style: { '--bp-size': bp.size + 'px' },
          });
        }),
        burstSparks.map(function (sp) {
          return h('span', {
            key: 'sp-' + sp.id,
            className: 'cal-burst-spark',
            'data-dx': sp.dx,
            'data-dy': sp.dy,
            style: { '--sp-size': sp.size + 'px' },
          });
        })
      ),

      // Central Content Wrapper with balanced vertical padding & gap
      h(
        'div',
        { className: 'relative z-20 flex flex-col items-center justify-center px-5 py-5 gap-2 sm:gap-3 w-full max-w-5xl' },
        h(
          'p',
          {
            className:
              'cal-heading font-display text-[11px] sm:text-xs uppercase tracking-[0.32em] text-scrim-shadow font-semibold text-center',
            style: { color: '#F7DC94' },
          },
          'Save The Auspicious Date'
        ),

        // Floating Antique Hanging Wooden Calendar
        h(
          'div',
          { className: 'calendar-frame-wrap' },
          h('img', {
            src: 'assets/antique-calendar.png',
            alt: 'Antique wooden hanging calendar',
            className: 'calendar-frame-img',
          }),

          // Animated 3D Flipping Pages tucked directly beneath the brass bar
          h(
            'div',
            { className: 'calendar-pages-viewport' },
            // Final Revealed Page — crisp compact spacing so 100% fits cleanly INSIDE the double border!
            h(
              'div',
              { className: 'cal-page cal-page-final', style: { zIndex: 1 } },
              h(
                'div',
                { className: 'cal-final-content flex flex-col items-center justify-center w-full text-center' },
                h('span', { className: 'cal-auspicious-badge' }, 'Auspicious Day'),
                h(
                  'p',
                  {
                    className: 'font-display uppercase tracking-[0.24em] font-bold leading-none',
                    style: { fontSize: 'clamp(8.5px, 1.3vh, 10.5px)', color: '#6A4512' },
                  },
                  d.dayName
                ),
                h(
                  'div',
                  { className: 'cal-date-halo' },
                  h('p', { className: 'cal-date-number' }, d.dayNumber)
                ),
                h(
                  'p',
                  {
                    className: 'font-display uppercase tracking-[0.16em] font-bold leading-tight whitespace-nowrap',
                    style: { fontSize: 'clamp(10px, 1.55vh, 13px)', color: '#231208' },
                  },
                  d.monthYear
                ),
                h(
                  'p',
                  {
                    className: 'font-tamil font-semibold leading-tight mt-0.5 whitespace-nowrap',
                    style: { fontSize: 'clamp(9.5px, 1.4vh, 11.5px)', color: '#8A2416' },
                  },
                  d.tamilDate
                ),
                h('div', { style: { width: '54%', height: '1px', background: 'rgba(140,98,29,0.5)', margin: '6px 0' } }),
                h(
                  'p',
                  {
                    className: 'font-serif font-semibold leading-tight whitespace-nowrap',
                    style: { fontSize: 'clamp(9.5px, 1.4vh, 12px)', color: '#231208' },
                  },
                  'Ceremony · ' + d.eventTime
                ),
                h(
                  'p',
                  {
                    className: 'cal-muhurtham-highlight font-serif font-bold leading-tight',
                    style: { fontSize: 'clamp(9px, 1.35vh, 11.5px)', color: '#7A1D12' },
                  },
                  'Muhurtham · ' + d.muhurthamTime
                )
              )
            ),

            // Intermediate Pages stacked above (Page 0 on top flips first!)
            flipPages.map(function (pg, idx) {
              var z = flipPages.length - idx + 2;
              return h(
                'div',
                {
                  key: idx,
                  className: 'cal-page cal-flip-sheet',
                  style: { zIndex: z },
                },
                h(
                  'p',
                  { className: 'font-display text-[8.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#6A4512] font-semibold' },
                  pg.label
                ),
                h(
                  'p',
                  {
                    className:
                      'font-display font-bold text-[3rem] sm:text-[4.4rem] md:text-[5rem] text-[#231208] leading-none my-1.5 sm:my-2',
                  },
                  pg.day
                ),
                h(
                  'p',
                  { className: 'font-display text-[11px] sm:text-sm uppercase tracking-[0.22em] text-[#4E2F1A] font-semibold' },
                  pg.month
                ),
                h('div', { className: 'w-14 h-[1px] bg-brass-dark/45 my-2.5' }),
                h(
                  'p',
                  { className: 'font-serif italic text-xs sm:text-base text-[#4A2D18] font-medium' },
                  pg.note
                ),
                h('div', { className: 'cal-page-shadow' })
              );
            })
          )
        ),

        // Subtle hospitality caption fading in once final page settles (wraps cleanly inside phone screens!)
        h(
          'p',
          {
            className:
              'cal-settled-caption font-serif italic text-xs sm:text-base mt-1 text-center max-w-xs sm:max-w-md px-3 leading-snug text-scrim-shadow opacity-0',
            style: { color: '#FFF8EC' },
          },
          d.hospitalityNote
        )
      )
    );
  }

  /* -------------------------------------------------------------------
     SCENE 5: COUNTDOWN — THE NEW HOME (Layered Reveal & Live Timer)
     ------------------------------------------------------------------- */
  function useCountdown(isoString) {
    function calc() {
      var target = new Date(isoString).getTime();
      var now = Date.now();
      var diff = target - now;
      if (isNaN(target) || diff <= 0) {
        return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var minutes = Math.floor((diff % 3600000) / 60000);
      var seconds = Math.floor((diff % 60000) / 1000);
      return { arrived: false, days: days, hours: hours, minutes: minutes, seconds: seconds };
    }

    var state = useState(calc);
    var timeLeft = state[0];
    var setTimeLeft = state[1];

    useEffect(function () {
      var timer = window.setInterval(function () {
        setTimeLeft(calc());
      }, 1000);
      return function () {
        window.clearInterval(timer);
      };
    }, [isoString]);

    return timeLeft;
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function CountdownHomeScene() {
    var cd = useCountdown(CFG.eventISO);

    var windowGlows = [
      { left: '35%', top: '41%', size: '14%', d: '0s' },
      { left: '50%', top: '40%', size: '12%', d: '1.1s' },
      { left: '65%', top: '41%', size: '14%', d: '0.5s' },
      { left: '34%', top: '64%', size: '18%', d: '0.8s' },
      { left: '66%', top: '64%', size: '18%', d: '1.4s' },
      { left: '43.5%', top: '60%', size: '9%', d: '0.3s' },
      { left: '56.5%', top: '60%', size: '9%', d: '1.7s' },
    ];

    var units = [
      { val: pad2(cd.days), label: 'Days' },
      { val: pad2(cd.hours), label: 'Hours' },
      { val: pad2(cd.minutes), label: 'Minutes' },
      { val: pad2(cd.seconds), label: 'Seconds' },
    ];

    return h(
      'section',
      {
        id: 'scene-countdown',
        className: 'relative w-full min-h-[100svh] overflow-hidden flex flex-col justify-between bg-teak-950',
        'aria-label': 'Countdown to Griha Pravesh',
      },
      // Background Layered House Exterior slowly zooming toward the entrance
      h(
        'div',
        { className: 'cd-house-layer absolute inset-0 overflow-hidden' },
        h(
          'div',
          { className: 'cd-house-zoom relative w-full h-full' },
          h('img', {
            src: 'assets/house-exterior.jpg',
            alt: 'Our new South Indian tiled-roof home glowing warmly at dusk',
            className: 'w-full h-full object-cover object-[50%_58%]',
            loading: 'lazy',
          }),
          // Subtle warm glowing windows & lanterns
          windowGlows.map(function (g, i) {
            return h('div', {
              key: i,
              className: 'house-window-glow',
              style: {
                left: g.left,
                top: g.top,
                width: g.size,
                aspectRatio: '1 / 1',
                animationDelay: g.d,
              },
            });
          })
        ),
        // Explicit bulletproof dark dusk gradient scrim
        h('div', { className: 'cd-scrim-overlay', 'aria-hidden': 'true' })
      ),

      // Foreground Parallax Plants flanking outer bottom corners cleanly (hidden on narrow phones to keep countdown crisp)
      h(
        'div',
        {
          className:
            'cd-fg-left pointer-events-none hidden sm:block absolute -bottom-6 -left-6 lg:left-2 w-44 md:w-56 z-10 opacity-90',
          'aria-hidden': 'true',
        },
        h('img', { src: 'assets/banana-plant.png', alt: '', className: 'w-full h-auto', loading: 'lazy' })
      ),
      h(
        'div',
        {
          className:
            'cd-fg-right pointer-events-none hidden sm:block absolute -bottom-6 -right-6 lg:right-2 w-44 md:w-56 z-10 opacity-90',
          'aria-hidden': 'true',
        },
        h('img', { src: 'assets/banana-plant.png', alt: '', className: 'w-full h-auto scale-x-[-1]', loading: 'lazy' })
      ),

      // Top Sky Heading inside frosted espresso-gold pill (100% legible over roof/sky!)
      h(
        'div',
        { className: 'relative z-20 text-center px-6 pt-10 sm:pt-12 pb-6 cd-text-reveal' },
        h(
          'div',
          { className: 'cd-header-pill' },
          h(
            'p',
            {
              className:
                'font-display text-[10px] sm:text-xs uppercase tracking-[0.3em] font-semibold',
              style: { color: '#F7DC94' },
            },
            'Counting Down To The Moment'
          ),
          h(
            'h2',
            {
              className: 'font-tamil text-2xl sm:text-4xl font-semibold mt-1.5',
              style: { color: '#FFF9EC' },
            },
            'புதிய வாழ்வின் தொடக்கம்'
          )
        )
      ),

      // Bottom Foreground Live Countdown Strip (explicit deep velvet-teak glass CSS!)
      h(
        'div',
        { className: 'relative z-20 px-5 sm:px-10 pb-10 sm:pb-14 pt-20 text-center cd-text-reveal w-full' },
        cd.arrived
          ? h(
              'div',
              { className: 'cd-header-pill' },
              h(
                'p',
                { className: 'font-serif italic text-2xl sm:text-4xl', style: { color: '#F7DC94' } },
                'The auspicious morning has arrived — welcome home!'
              )
            )
          : h(
              'div',
              { className: 'cd-timer-bar' },
              units.map(function (u) {
                return h(
                  'div',
                  { key: u.label, className: 'cd-timer-cell' },
                  h(
                    'div',
                    { className: 'countdown-digit text-2xl sm:text-5xl font-semibold leading-none' },
                    u.val
                  ),
                  h(
                    'div',
                    {
                      className: 'font-display text-[8.5px] sm:text-[10.5px] uppercase tracking-[0.2em] font-semibold mt-2',
                      style: { color: '#F6DC97' },
                    },
                    u.label
                  )
                );
              })
            ),
        h(
          'div',
          { className: 'flex justify-center' },
          h(
            'p',
            {
              className: 'cd-date-pill font-serif italic text-sm sm:text-lg tracking-wide',
              style: { color: '#FFF8EC' },
            },
            CFG.dateDisplay.dayName + ', ' + CFG.dateDisplay.dayNumber + ' ' + CFG.dateDisplay.monthYear + ' · Muhurtham ' + CFG.dateDisplay.muhurthamTime
          )
        )
      )
    );
  }

  /* -------------------------------------------------------------------
     SCENE 6: LOCATION — ILLUSTRATED MAP & ARRIVAL DETAILS
     ------------------------------------------------------------------- */
  function LocationScene() {
    var loc = CFG.location;
    return h(
      'section',
      {
        id: 'scene-location',
        className: 'relative w-full paper-grain py-20 sm:py-28 lg:py-32 overflow-x-clip',
        'aria-label': 'Venue location and directions',
      },
      h(
        'div',
        { className: 'relative z-20 max-w-6xl mx-auto px-6 sm:px-10' },
        // Section Eyebrow
        h(
          'div',
          { className: 'loc-reveal text-center mb-12 sm:mb-16' },
          h(
            'p',
            { className: 'font-display text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#6A4512] font-semibold' },
            'Arrive At Our Home'
          ),
          h(
            'h2',
            { className: 'font-tamil text-3xl sm:text-4xl text-[#231208] font-semibold mt-2' },
            'இல்லம் அமைந்துள்ள இடம்'
          ),
          h('div', { className: 'mt-4' }, h(SVGs.OrnamentDivider, null))
        ),

        // Two-Column Balanced Editorial Grid
        h(
          'div',
          { className: 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center' },
          // Left: Illustrated Vintage Neighborhood Map
          h(
            'div',
            { className: 'lg:col-span-7 loc-map-parallax' },
            h(
              'div',
              { className: 'map-frame-antique' },
              h(SVGs.IllustratedMap, { houseName: loc.houseName })
            )
          ),

          // Right: Heirloom Address Block
          h(
            'div',
            { className: 'lg:col-span-5 loc-reveal text-center lg:text-left space-y-5' },
            h(
              'div',
              null,
              h(
                'p',
                { className: 'font-tamil text-2xl sm:text-3xl text-[#8A2416] font-semibold' },
                loc.houseNameTamil
              ),
              h(
                'h3',
                { className: 'font-display text-2xl sm:text-3xl text-[#231208] tracking-[0.12em] font-semibold mt-1' },
                loc.houseName
              )
            ),

            h('div', { className: 'w-16 h-[1px] bg-brass-dark/55 mx-auto lg:mx-0' }),

            h(
              'address',
              { className: 'not-italic font-serif text-xl sm:text-2xl text-[#2B180E] leading-relaxed space-y-0.5' },
              h('p', null, loc.addressLine1),
              h('p', null, loc.addressLine2),
              h('p', { className: 'font-semibold text-[#1D1009]' }, loc.city)
            ),

            h(
              'p',
              { className: 'font-serif italic text-base sm:text-lg text-[#4B2E1A] max-w-sm mx-auto lg:mx-0' },
              loc.landmark
            ),

            h(
              'div',
              { className: 'pt-3' },
              h(
                'a',
                {
                  href: loc.googleMapsUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'btn-heirloom btn-heirloom-primary',
                },
                // Minimal inline map pin icon
                h(
                  'svg',
                  {
                    viewBox: '0 0 24 24',
                    className: 'w-4 h-4 fill-none stroke-current',
                    strokeWidth: '1.8',
                    'aria-hidden': 'true',
                  },
                  h('path', {
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                    d: 'M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z',
                  }),
                  h('circle', { cx: '12', cy: '10', r: '2.5' })
                ),
                'Google Maps Directions'
              )
            )
          )
        )
      )
    );
  }

  /* -------------------------------------------------------------------
     SCENE 7: FINAL SECTION — SYMMETRICAL SANCTUARY & @vizha_creations
     ------------------------------------------------------------------- */
  function WelcomeFooterScene() {
    return h(
      'footer',
      {
        id: 'scene-welcome',
        className:
          'relative w-full overflow-hidden flex flex-col justify-between bg-teak-950 px-6 sm:px-10 pt-36 sm:pt-48 pb-8 sm:pb-10',
        'aria-label': 'Warm welcome',
      },
      // Unique royal teak-and-gold candlelit sanctuary backdrop
      h('div', { className: 'welcome-sanctuary-bg', 'aria-hidden': 'true' }),

      // Crisp antique-gold top architectural rule separating cream Location & dark Sanctuary
      h('div', { className: 'welcome-top-border', 'aria-hidden': 'true' }),

      // Marigold toran anchored FLUSH along the very top center edge (never floating mid-air!)
      h('img', {
        src: 'assets/marigold-garland.png',
        alt: '',
        className: 'welcome-top-garland',
        loading: 'lazy',
        'aria-hidden': 'true',
      }),

      // Subtle outer-halo kolam watermark masked out behind the text so letters stay 100% clean
      h(
        'div',
        {
          className:
            'end-kolam pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[700px] aspect-square',
          'aria-hidden': 'true',
        },
        h('img', { src: 'assets/kolam.png', alt: '', className: 'w-full h-full object-contain welcome-kolam-ambient' })
      ),

      // Main Symmetrical 3-Column Stage: Left Lamp | Centered Blessing | Right Lamp
      h(
        'div',
        {
          className:
            'relative z-20 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[130px_1fr_130px] lg:grid-cols-[150px_1fr_150px] items-center gap-8 md:gap-10 pb-8 sm:pb-10',
        },
        // Left Lamp (Desktop & Tablet)
        h(
          'div',
          { className: 'hidden md:flex flex-col items-center justify-end self-end', 'aria-hidden': 'true' },
          h(BrassLamp, { className: 'w-28 lg:w-32' }),
          h('div', { className: 'lamp-floor-shadow' })
        ),

        // Center Editorial Blessing Column (crisp hierarchy, zero visual clutter)
        h(
          'div',
          { className: 'end-reveal text-center space-y-5 max-w-xl mx-auto py-2 sm:py-6' },
          h(
            'h2',
            {
              className: 'font-serif italic text-2xl sm:text-[2.15rem] leading-snug text-scrim-shadow',
              style: { color: '#FFF9EC' },
            },
            CFG.closing.english
          ),

          h(
            'p',
            {
              className: 'font-tamil text-xl sm:text-[1.75rem] leading-relaxed font-medium text-scrim-shadow',
              style: { color: '#F6DC97' },
            },
            CFG.closing.tamil
          ),

          h('div', { className: 'py-1' }, h(SVGs.OrnamentDivider, { dark: true, className: 'w-44 sm:w-56' })),

          h(
            'p',
            {
              className: 'font-display text-[11px] sm:text-xs uppercase tracking-[0.26em] text-scrim-shadow',
              style: { color: '#EFE0C3' },
            },
            CFG.familyNames.signOff
          )
        ),

        // Right Lamp (Desktop & Tablet)
        h(
          'div',
          { className: 'hidden md:flex flex-col items-center justify-end self-end', 'aria-hidden': 'true' },
          h(BrassLamp, { className: 'w-28 lg:w-32' }),
          h('div', { className: 'lamp-floor-shadow' })
        ),

        // Mobile Lamp Pair neatly centered right beneath text above the floor line
        h(
          'div',
          { className: 'flex md:hidden items-end justify-center gap-12 pt-2', 'aria-hidden': 'true' },
          h(
            'div',
            { className: 'flex flex-col items-center' },
            h(BrassLamp, { className: 'w-16' }),
            h('div', { className: 'lamp-floor-shadow' })
          ),
          h(
            'div',
            { className: 'flex flex-col items-center' },
            h(BrassLamp, { className: 'w-16' }),
            h('div', { className: 'lamp-floor-shadow' })
          )
        )
      ),

      // Grounded Antique-Gold Horizon Line separating lamps from bottom bar
      h('div', { className: 'welcome-floor-line relative z-20', 'aria-hidden': 'true' }),

      // Clean Balanced Bottom Bar: Event Title Left | Creator Chip Right (centered stack on mobile)
      h(
        'div',
        {
          className:
            'relative z-20 w-full max-w-5xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4',
        },
        h(
          'p',
          {
            className: 'font-display text-[10px] uppercase tracking-[0.28em] order-2 sm:order-1',
            style: { color: 'rgba(237, 224, 198, 0.78)' },
          },
          CFG.houseName + ' · ' + CFG.dateDisplay.monthYear
        ),

        h(
          'a',
          {
            href: CFG.closing.instagramUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'creator-chip order-1 sm:order-2',
            'aria-label': 'Made with love by vizha_creations on Instagram',
          },
          h('span', { className: 'creator-chip-label' }, CFG.closing.madeWithLove),
          h(
            'svg',
            { viewBox: '0 0 24 24', className: 'w-3.5 h-3.5 shrink-0', fill: '#E05A47', 'aria-hidden': 'true' },
            h('path', {
              d: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
            })
          ),
          h(
            'svg',
            {
              viewBox: '0 0 24 24',
              className: 'w-3.5 h-3.5 shrink-0',
              fill: 'none',
              stroke: '#F6DC97',
              strokeWidth: '1.9',
              'aria-hidden': 'true',
            },
            h('rect', { x: '3', y: '3', width: '18', height: '18', rx: '5' }),
            h('circle', { cx: '12', cy: '12', r: '4.2' }),
            h('circle', { cx: '17.3', cy: '6.7', r: '0.9', fill: '#F6DC97', stroke: 'none' })
          ),
          h('span', { className: 'creator-chip-handle' }, CFG.closing.instagramHandle)
        )
      )
    );
  }

  window.InvitationComponents = {
    FloatingPetals: FloatingPetals,
    BrassLamp: BrassLamp,
    EntranceScene: EntranceScene,
    InvitationReveal: InvitationReveal,
    AntiqueCalendarScene: AntiqueCalendarScene,
    CountdownHomeScene: CountdownHomeScene,
    LocationScene: LocationScene,
    WelcomeFooterScene: WelcomeFooterScene,
  };
})();
