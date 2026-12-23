/* =====================================================================
   APP ROOT — Tap-to-Open Entrance -> Scroll-Locked -> Continuous Journey
   ===================================================================== */

(function () {
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;
  var C = window.InvitationComponents;

  function App() {
    var doorState = useState(false);
    var isOpened = doorState[0];
    var setIsOpened = doorState[1];

    var scrollUnlockedState = useState(false);
    var isScrollUnlocked = scrollUnlockedState[0];
    var setIsScrollUnlocked = scrollUnlockedState[1];

    var musicPlayingState = useState(false);
    var isMusicPlaying = musicPlayingState[0];
    var setIsMusicPlaying = musicPlayingState[1];

    var openingStartedRef = useRef(false);
    var cleanupScrollRef = useRef(null);

    // Ensure fresh load always starts at the closed entrance door with scroll locked
    useEffect(function () {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
      document.documentElement.classList.add('scroll-locked');
      document.body.classList.add('scroll-locked');

      var audioEl = document.getElementById('bgMusic');
      function handleEnded() {
        if (!audioEl) return;
        audioEl.currentTime = 0;
        var p = audioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () { setIsMusicPlaying(false); });
        }
      }
      function handlePlay() { setIsMusicPlaying(true); }
      function handlePause() { setIsMusicPlaying(false); }

      if (audioEl) {
        audioEl.loop = true;
        audioEl.addEventListener('ended', handleEnded);
        audioEl.addEventListener('play', handlePlay);
        audioEl.addEventListener('pause', handlePause);
      }

      return function () {
        document.documentElement.classList.remove('scroll-locked');
        document.body.classList.remove('scroll-locked');
        if (audioEl) {
          audioEl.removeEventListener('ended', handleEnded);
          audioEl.removeEventListener('play', handlePlay);
          audioEl.removeEventListener('pause', handlePause);
        }
        if (typeof cleanupScrollRef.current === 'function') {
          cleanupScrollRef.current();
        }
      };
    }, []);

    function handleToggleMusic() {
      var audioEl = document.getElementById('bgMusic');
      if (!audioEl) return;
      if (audioEl.paused) {
        audioEl.loop = true;
        audioEl.muted = false;
        var p = audioEl.play();
        if (p && typeof p.then === 'function') {
          p.then(function () { setIsMusicPlaying(true); }).catch(function () { setIsMusicPlaying(false); });
        }
      } else {
        audioEl.pause();
        setIsMusicPlaying(false);
      }
    }

    function handleOpenDoor() {
      if (openingStartedRef.current) return;
      openingStartedRef.current = true;
      setIsOpened(true);

      var audioEl = document.getElementById('bgMusic');
      if (audioEl) {
        audioEl.loop = true;
        audioEl.volume = 0.85;
        audioEl.currentTime = 0;
        var p = audioEl.play();
        if (p && typeof p.then === 'function') {
          p.then(function () { setIsMusicPlaying(true); }).catch(function () { setIsMusicPlaying(false); });
        }
      }

      // Play theatrical 3D double-door swing first, THEN unlock scrolling & init ScrollTrigger
      if (typeof window.playDoorOpenSequence === 'function') {
        window.playDoorOpenSequence(function () {
          document.documentElement.classList.remove('scroll-locked');
          document.body.classList.remove('scroll-locked');
          setIsScrollUnlocked(true);
          window.requestAnimationFrame(function () {
            if (typeof window.initScrollAnimations === 'function') {
              cleanupScrollRef.current = window.initScrollAnimations();
            }
          });
        });
      } else {
        document.documentElement.classList.remove('scroll-locked');
        document.body.classList.remove('scroll-locked');
        setIsScrollUnlocked(true);
      }
    }

    return h(
      'div',
      { className: 'relative w-full min-h-screen bg-parchment-100 overflow-x-clip' },
      // Delicate top antique-brass scroll progress hairline (appears once scroll unlocks)
      h('div', {
        className: 'scroll-thread' + (isScrollUnlocked ? ' is-visible' : ''),
        'aria-hidden': 'true',
      }),

      // Subtle handmade parchment grain overlay
      h('div', { className: 'parchment-noise-fixed', 'aria-hidden': 'true' }),

      // Multi-depth floating marigold & jasmine petals drifting continuously
      h(C.FloatingPetals, null),

      // Continuous vertical journey (starts locked on closed door until tapped!)
      h(
        'main',
        { className: 'relative w-full' },
        h(C.EntranceScene, {
          isOpened: isOpened,
          onOpenDoor: handleOpenDoor,
        }),
        h(C.InvitationReveal, null),
        h(C.AntiqueCalendarScene, null),
        h(C.CountdownHomeScene, null),
        h(C.LocationScene, null)
      ),

      h(C.WelcomeFooterScene, null),

      isOpened &&
        h(
          'button',
          {
            id: 'floatingMusicBtn',
            type: 'button',
            className: 'floating-music-btn' + (isMusicPlaying ? ' is-playing' : ''),
            onClick: handleToggleMusic,
            'aria-label': isMusicPlaying ? 'Mute background music' : 'Play background music',
            'aria-pressed': isMusicPlaying ? 'true' : 'false',
            title: isMusicPlaying ? 'Mute music' : 'Play music',
          },
          h(
            'svg',
            {
              viewBox: '0 0 24 24',
              width: 16,
              height: 16,
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              'aria-hidden': 'true',
            },
            isMusicPlaying
              ? [
                  h('path', { key: 's1', d: 'M11 5L6 9H2v6h4l5 4V5z' }),
                  h('path', { key: 's2', d: 'M15.5 8.5a5 5 0 0 1 0 7' }),
                  h('path', { key: 's3', d: 'M18.5 5.5a9 9 0 0 1 0 13' }),
                ]
              : [
                  h('path', { key: 'm1', d: 'M11 5L6 9H2v6h4l5 4V5z' }),
                  h('line', { key: 'm2', x1: '22', y1: '9', x2: '16', y2: '15' }),
                  h('line', { key: 'm3', x1: '16', y1: '9', x2: '22', y2: '15' }),
                ]
          ),
          h('span', null, isMusicPlaying ? 'Music' : 'Muted')
        )
    );
  }

  var rootEl = document.getElementById('root');
  if (rootEl && ReactDOM.createRoot) {
    ReactDOM.createRoot(rootEl).render(h(App));
  } else if (rootEl && ReactDOM.render) {
    ReactDOM.render(h(App), rootEl);
  }
})();
