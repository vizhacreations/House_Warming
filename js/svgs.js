/* =====================================================================
   TRADITIONAL SOUTH INDIAN VECTOR ILLUSTRATIONS
   Strictly NO Ganesha, NO deity, NO religious character illustrations.
   ===================================================================== */

(function () {
  var h = React.createElement;

  /* -------------------------------------------------------------------
     1. Brass Kalash (Purna Kumbham) with Mango Leaves, Coconut & Flowers
     ------------------------------------------------------------------- */
  function KalashIllustration(props) {
    var className = props && props.className ? props.className : 'w-32 h-auto';
    return h(
      'svg',
      {
        viewBox: '0 0 220 260',
        className: className,
        role: 'img',
        'aria-label': 'Traditional brass kalash with mango leaves and coconut',
        xmlns: 'http://www.w3.org/2000/svg',
      },
      h(
        'defs',
        null,
        h(
          'linearGradient',
          { id: 'kalashBrassBody', x1: '10%', y1: '0%', x2: '90%', y2: '100%' },
          h('stop', { offset: '0%', stopColor: '#7A5116' }),
          h('stop', { offset: '26%', stopColor: '#D6A44A' }),
          h('stop', { offset: '44%', stopColor: '#F5DA90' }),
          h('stop', { offset: '66%', stopColor: '#B8842A' }),
          h('stop', { offset: '100%', stopColor: '#66410E' })
        ),
        h(
          'linearGradient',
          { id: 'kalashNeck', x1: '0%', y1: '0%', x2: '100%', y2: '0%' },
          h('stop', { offset: '0%', stopColor: '#66410E' }),
          h('stop', { offset: '30%', stopColor: '#DFB054' }),
          h('stop', { offset: '48%', stopColor: '#F8E3A3' }),
          h('stop', { offset: '75%', stopColor: '#AD7922' }),
          h('stop', { offset: '100%', stopColor: '#5B390C' })
        ),
        h(
          'radialGradient',
          { id: 'kalashCoconut', cx: '40%', cy: '32%', r: '62%' },
          h('stop', { offset: '0%', stopColor: '#A66F40' }),
          h('stop', { offset: '55%', stopColor: '#754621' }),
          h('stop', { offset: '100%', stopColor: '#482810' })
        ),
        h(
          'linearGradient',
          { id: 'mangoLeafA', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
          h('stop', { offset: '0%', stopColor: '#5D8F44' }),
          h('stop', { offset: '55%', stopColor: '#39672A' }),
          h('stop', { offset: '100%', stopColor: '#224219' })
        ),
        h(
          'linearGradient',
          { id: 'mangoLeafB', x1: '100%', y1: '0%', x2: '0%', y2: '100%' },
          h('stop', { offset: '0%', stopColor: '#6B9F4D' }),
          h('stop', { offset: '55%', stopColor: '#417030' }),
          h('stop', { offset: '100%', stopColor: '#26491C' })
        ),
        h(
          'radialGradient',
          { id: 'kalashGlow', cx: '50%', cy: '50%', r: '50%' },
          h('stop', { offset: '0%', stopColor: 'rgba(241, 212, 139, 0.34)' }),
          h('stop', { offset: '100%', stopColor: 'rgba(241, 212, 139, 0)' })
        )
      ),

      // Soft warm halo behind the Kalash
      h('ellipse', { cx: 110, cy: 138, rx: 92, ry: 92, fill: 'url(#kalashGlow)' }),

      // Subtle grounded shadow
      h('ellipse', { cx: 110, cy: 238, rx: 60, ry: 8, fill: 'rgba(66, 38, 12, 0.22)' }),

      // Mango Leaves fanning out radially from neck
      h(
        'g',
        { stroke: '#23421A', strokeWidth: '0.8' },
        // Outer left leaf
        h('path', {
          d: 'M86 116 C62 110, 34 114, 18 134 C38 140, 66 135, 92 124 Z',
          fill: 'url(#mangoLeafA)',
        }),
        h('path', {
          d: 'M88 120 C64 118, 42 123, 24 132',
          fill: 'none',
          stroke: 'rgba(218, 236, 178, 0.55)',
          strokeWidth: '1',
        }),
        // Upper left leaf
        h('path', {
          d: 'M96 108 C72 86, 44 74, 24 72 C36 96, 62 114, 96 118 Z',
          fill: 'url(#mangoLeafB)',
        }),
        h('path', {
          d: 'M94 112 C72 95, 50 82, 30 76',
          fill: 'none',
          stroke: 'rgba(222, 240, 182, 0.5)',
          strokeWidth: '1',
        }),
        // Outer right leaf
        h('path', {
          d: 'M134 116 C158 110, 186 114, 202 134 C182 140, 154 135, 128 124 Z',
          fill: 'url(#mangoLeafB)',
        }),
        h('path', {
          d: 'M132 120 C156 118, 178 123, 196 132',
          fill: 'none',
          stroke: 'rgba(218, 236, 178, 0.55)',
          strokeWidth: '1',
        }),
        // Upper right leaf
        h('path', {
          d: 'M124 108 C148 86, 176 74, 196 72 C184 96, 158 114, 124 118 Z',
          fill: 'url(#mangoLeafA)',
        }),
        h('path', {
          d: 'M126 112 C148 95, 170 82, 190 76',
          fill: 'none',
          stroke: 'rgba(222, 240, 182, 0.5)',
          strokeWidth: '1',
        }),
        // Back left erect leaf
        h('path', {
          d: 'M100 100 C86 68, 74 42, 66 28 C70 54, 80 84, 96 108 Z',
          fill: 'url(#mangoLeafA)',
        }),
        // Back right erect leaf
        h('path', {
          d: 'M120 100 C134 68, 146 42, 154 28 C150 54, 140 84, 124 108 Z',
          fill: 'url(#mangoLeafB)',
        })
      ),

      // Natural Whole Coconut (no face, no deity markings)
      h(
        'g',
        null,
        h('ellipse', { cx: 110, cy: 84, rx: 32, ry: 37, fill: 'url(#kalashCoconut)' }),
        // Husk fiber lines
        h('path', {
          d: 'M98 52 C92 70, 90 92, 96 112 M110 47 C109 70, 109 94, 110 116 M122 52 C128 70, 130 92, 124 112',
          fill: 'none',
          stroke: 'rgba(54, 30, 12, 0.42)',
          strokeWidth: '1.1',
          strokeLinecap: 'round',
        }),
        // Subtle crown tuft
        h('path', {
          d: 'M105 49 C104 38, 107 32, 110 27 C113 32, 116 38, 115 49 C112 46, 108 46, 105 49 Z',
          fill: '#8E6234',
        }),
        // Specular highlight on coconut
        h('ellipse', {
          cx: 96,
          cy: 71,
          rx: 6,
          ry: 13,
          transform: 'rotate(-18 96 71)',
          fill: 'rgba(255, 224, 184, 0.16)',
        })
      ),

      // Foreground left/right mango leaf tips overlapping coconut base softly
      h('path', {
        d: 'M86 114 C68 96, 52 96, 42 104 C56 116, 72 120, 92 119 Z',
        fill: 'url(#mangoLeafA)',
        stroke: '#214017',
        strokeWidth: '0.7',
      }),
      h('path', {
        d: 'M134 114 C152 96, 168 96, 178 104 C164 116, 148 120, 128 119 Z',
        fill: 'url(#mangoLeafB)',
        stroke: '#214017',
        strokeWidth: '0.7',
      }),

      // Brass Flared Rim & Neck
      h('ellipse', { cx: 110, cy: 114, rx: 41, ry: 7.5, fill: '#8C621D' }),
      h('path', {
        d: 'M71 114 Q110 124 149 114 L142 124 Q110 132 78 124 Z',
        fill: 'url(#kalashNeck)',
        stroke: '#5C3B0C',
        strokeWidth: '0.8',
      }),
      // Neck constriction
      h('path', {
        d: 'M80 124 C83 132, 82 138, 76 144 L144 144 C138 138, 137 132, 140 124 Q110 131 80 124 Z',
        fill: 'url(#kalashNeck)',
      }),

      // Brass Rounded Pot Body
      h('path', {
        d: 'M76 144 C52 162, 50 198, 68 221 C80 235, 140 235, 152 221 C170 198, 168 162, 144 144 Q110 151 76 144 Z',
        fill: 'url(#kalashBrassBody)',
        stroke: '#5A3A0D',
        strokeWidth: '0.9',
      }),

      // Foot Pedestal Base
      h('path', {
        d: 'M78 228 L72 237 Q110 243 148 237 L142 228 Q110 234 78 228 Z',
        fill: 'url(#kalashNeck)',
        stroke: '#5A3A0D',
        strokeWidth: '0.8',
      }),

      // Woven cotton & gold thread wrap around the neck (clean decorative bands)
      h('path', {
        d: 'M78 134 Q110 142 142 134',
        fill: 'none',
        stroke: '#FAF1DC',
        strokeWidth: '3.2',
        strokeLinecap: 'round',
      }),
      h('path', {
        d: 'M77 138 Q110 146 143 138',
        fill: 'none',
        stroke: '#B7432B',
        strokeWidth: '1.8',
        strokeLinecap: 'round',
      }),
      h('path', {
        d: 'M77 141 Q110 149 143 141',
        fill: 'none',
        stroke: '#F0CF7B',
        strokeWidth: '1.6',
        strokeLinecap: 'round',
      }),

      // Delicate lotus-band engraving along pot shoulder (purely geometric floral)
      h(
        'g',
        { fill: 'none', stroke: 'rgba(84, 52, 12, 0.42)', strokeWidth: '1.1' },
        h('path', { d: 'M62 174 Q110 185 158 174' }),
        h('path', { d: 'M61 180 Q110 191 159 180' }),
        // Scalloped lotus petals along waist
        h('path', {
          d: 'M66 181 Q75 196 84 184 Q93 198 102 186 Q110 200 118 186 Q127 198 136 184 Q145 196 154 181',
        })
      ),

      // Subtle vertical metallic highlight shimmer
      h('path', {
        d: 'M92 150 C78 170, 77 198, 90 222 C96 226, 98 224, 96 218 C86 196, 87 170, 99 150 Z',
        fill: 'rgba(255, 248, 224, 0.34)',
      }),

      // Tiny Marigold & Jasmine accent blossoms resting beside the base
      h(
        'g',
        null,
        // Marigold left
        h('circle', { cx: 66, cy: 230, r: 9.5, fill: '#E07B12' }),
        h('circle', { cx: 66, cy: 230, r: 6.5, fill: '#F2A322' }),
        h('circle', { cx: 66, cy: 230, r: 3.1, fill: '#B84E0B' }),
        // Small jasmine sprig
        h('circle', { cx: 52, cy: 233, r: 4.5, fill: '#FFF9EC', stroke: 'rgba(130, 102, 54, 0.25)', strokeWidth: '0.6' }),
        h('circle', { cx: 58, cy: 238, r: 3.8, fill: '#FFF7E4', stroke: 'rgba(130, 102, 54, 0.25)', strokeWidth: '0.6' }),
        // Marigold right
        h('circle', { cx: 155, cy: 231, r: 8.5, fill: '#E99B16' }),
        h('circle', { cx: 155, cy: 231, r: 5.5, fill: '#F8C138' }),
        h('circle', { cx: 155, cy: 231, r: 2.6, fill: '#C2660A' }),
        h('circle', { cx: 166, cy: 235, r: 4.2, fill: '#FFF9EC', stroke: 'rgba(130, 102, 54, 0.25)', strokeWidth: '0.6' })
      )
    );
  }

  /* -------------------------------------------------------------------
     2. Delicate Antique-Gold Ornamental Divider
     ------------------------------------------------------------------- */
  function OrnamentDivider(props) {
    var dark = props && props.dark;
    var strokeColor = dark ? '#E8C677' : '#B58534';
    var widthClass = props && props.className ? props.className : 'w-48 sm:w-64';
    return h(
      'svg',
      {
        viewBox: '0 0 260 22',
        className: widthClass + ' h-auto mx-auto block',
        'aria-hidden': 'true',
      },
      h('line', {
        x1: 8,
        y1: 11,
        x2: 102,
        y2: 11,
        stroke: strokeColor,
        strokeWidth: '1',
        strokeOpacity: '0.65',
      }),
      h('line', {
        x1: 158,
        y1: 11,
        x2: 252,
        y2: 11,
        stroke: strokeColor,
        strokeWidth: '1',
        strokeOpacity: '0.65',
      }),
      h('circle', { cx: 108, cy: 11, r: 1.8, fill: strokeColor, fillOpacity: '0.8' }),
      h('circle', { cx: 152, cy: 11, r: 1.8, fill: strokeColor, fillOpacity: '0.8' }),
      // Lotus diamond center motif
      h('path', {
        d: 'M130 2 L139 11 L130 20 L121 11 Z',
        fill: 'none',
        stroke: strokeColor,
        strokeWidth: '1.1',
      }),
      h('path', {
        d: 'M130 5.5 L135.5 11 L130 16.5 L124.5 11 Z',
        fill: strokeColor,
        fillOpacity: '0.78',
      }),
      h('path', {
        d: 'M116 11 C119 7, 121 7, 121 11 C121 15, 119 15, 116 11 Z',
        fill: strokeColor,
        fillOpacity: '0.5',
      }),
      h('path', {
        d: 'M144 11 C141 7, 139 7, 139 11 C139 15, 141 15, 144 11 Z',
        fill: strokeColor,
        fillOpacity: '0.5',
      })
    );
  }

  /* -------------------------------------------------------------------
     3. Vintage Parchment Illustrated Neighborhood Map (No deity, clean!)
     ------------------------------------------------------------------- */
  function IllustratedMap(props) {
    var houseLabel = (props && props.houseName) || 'Sundara Illam';
    return h(
      'svg',
      {
        viewBox: '0 0 800 520',
        className: 'w-full h-auto block',
        role: 'img',
        'aria-label': 'Illustrated neighborhood map showing the route to ' + houseLabel,
        xmlns: 'http://www.w3.org/2000/svg',
      },
      h(
        'defs',
        null,
        h(
          'radialGradient',
          { id: 'mapParchment', cx: '50%', cy: '46%', r: '72%' },
          h('stop', { offset: '0%', stopColor: '#FBF4E5' }),
          h('stop', { offset: '70%', stopColor: '#F0E3C9' }),
          h('stop', { offset: '100%', stopColor: '#E3D1AE' })
        ),
        h(
          'linearGradient',
          { id: 'mapWater', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
          h('stop', { offset: '0%', stopColor: '#B8CEC8' }),
          h('stop', { offset: '100%', stopColor: '#91B2AB' })
        ),
        h(
          'linearGradient',
          { id: 'mapRoadGold', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
          h('stop', { offset: '0%', stopColor: '#FAF0D6' }),
          h('stop', { offset: '100%', stopColor: '#F1DFB6' })
        ),
        h(
          'pattern',
          { id: 'mapFineGrid', width: 40, height: 40, patternUnits: 'userSpaceOnUse' },
          h('path', {
            d: 'M 40 0 L 0 0 0 40',
            fill: 'none',
            stroke: 'rgba(130, 96, 48, 0.06)',
            strokeWidth: '1',
          })
        ),
        h(
          'mask',
          { id: 'mapRouteRevealMask', maskUnits: 'userSpaceOnUse' },
          h('path', {
            d: 'M15 316 C125 292, 220 265, 330 278 C428 290, 478 232, 545 215',
            fill: 'none',
            stroke: '#FFFFFF',
            strokeWidth: '10',
            strokeLinecap: 'round',
            className: 'map-route-mask-path',
          })
        )
      ),

      // Parchment Base & Faint Cartographic Grid
      h('rect', { width: 800, height: 520, fill: 'url(#mapParchment)' }),
      h('rect', { width: 800, height: 520, fill: 'url(#mapFineGrid)' }),

      // Soft botanical park patches
      h('path', {
        d: 'M20 40 C95 10, 210 25, 250 105 C280 165, 215 245, 130 230 C45 215, 0 130, 20 40 Z',
        fill: 'rgba(143, 168, 122, 0.25)',
      }),
      h('path', {
        d: 'M515 28 C610 0, 740 20, 770 110 C795 190, 725 250, 620 220 C530 195, 485 110, 515 28 Z',
        fill: 'rgba(143, 168, 122, 0.28)',
      }),
      h('path', {
        d: 'M40 345 C120 315, 260 335, 310 415 C340 465, 275 510, 165 505 C60 500, 10 420, 40 345 Z',
        fill: 'rgba(151, 174, 128, 0.24)',
      }),

      // Gentle contour rings around garden pocket
      h('ellipse', {
        cx: 545,
        cy: 215,
        rx: 120,
        ry: 82,
        fill: 'none',
        stroke: 'rgba(138, 106, 56, 0.14)',
        strokeWidth: '1.2',
        strokeDasharray: '4 4',
      }),
      h('ellipse', {
        cx: 545,
        cy: 215,
        rx: 78,
        ry: 52,
        fill: 'none',
        stroke: 'rgba(138, 106, 56, 0.16)',
        strokeWidth: '1',
      }),

      // Serene stepped square garden pond (architectural water body — zero idols)
      h(
        'g',
        null,
        h('rect', {
          x: 112,
          y: 355,
          width: 112,
          height: 86,
          rx: 6,
          fill: '#C7B08A',
          stroke: '#8D6E42',
          strokeWidth: '1.2',
        }),
        h('rect', {
          x: 122,
          y: 365,
          width: 92,
          height: 66,
          rx: 4,
          fill: '#D8C5A2',
        }),
        h('rect', {
          x: 130,
          y: 373,
          width: 76,
          height: 50,
          rx: 3,
          fill: 'url(#mapWater)',
        }),
        h('path', {
          d: 'M142 390 Q165 385 186 391 M148 404 Q168 400 192 406',
          fill: 'none',
          stroke: 'rgba(255, 255, 255, 0.45)',
          strokeWidth: '1.2',
          strokeLinecap: 'round',
        }),
        h(
          'text',
          {
            x: 168,
            y: 458,
            textAnchor: 'middle',
            fontFamily: 'Cinzel, Georgia, serif',
            fontSize: '9.5',
            letterSpacing: '1.5',
            fill: '#4A3114',
            stroke: '#FAF2E1',
            strokeWidth: '3',
            paintOrder: 'stroke',
            fontWeight: '600',
          },
          'GARDEN POND PARK'
        )
      ),

      // Winding Primary Avenues (cream-gold ribbons with warm ink shoulders)
      h(
        'g',
        { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' },
        // Secondary side lanes
        h('path', { d: 'M-10 155 C140 165, 240 130, 395 140 C520 148, 635 125, 815 110', stroke: '#B69158', strokeWidth: '18' }),
        h('path', { d: 'M-10 155 C140 165, 240 130, 395 140 C520 148, 635 125, 815 110', stroke: '#F9F0DC', strokeWidth: '14' }),
        h('path', { d: 'M295 -10 C305 115, 285 245, 315 365 C332 430, 315 495, 300 535', stroke: '#B69158', strokeWidth: '16' }),
        h('path', { d: 'M295 -10 C305 115, 285 245, 315 365 C332 430, 315 495, 300 535', stroke: '#F9F0DC', strokeWidth: '12' }),
        // Main coastal avenue sweeping toward Lotus Grove cul-de-sac
        h('path', { d: 'M-15 320 C120 295, 215 265, 330 278 C430 290, 480 230, 548 215 C645 194, 710 250, 815 275', stroke: '#A67A37', strokeWidth: '28' }),
        h('path', { d: 'M-15 320 C120 295, 215 265, 330 278 C430 290, 480 230, 548 215 C645 194, 710 250, 815 275', stroke: 'url(#mapRoadGold)', strokeWidth: '22' }),
        // Small cul-de-sac circle at Lotus Grove
        h('circle', { cx: 545, cy: 215, r: 28, fill: '#F9EED4', stroke: '#A67A37', strokeWidth: '3' }),
        // Vertical lane toward Adyar main road
        h('path', { d: 'M620 -10 C600 95, 585 160, 548 215 C520 258, 525 365, 515 530', stroke: '#B69158', strokeWidth: '16' }),
        h('path', { d: 'M620 -10 C600 95, 585 160, 548 215 C520 258, 525 365, 515 530', stroke: '#F9F0DC', strokeWidth: '12' })
      ),

      // Animated GSAP Dashed Arrival Route Path (revealed progressively via mask)
      h('path', {
        d: 'M15 316 C125 292, 220 265, 330 278 C428 290, 478 232, 545 215',
        fill: 'none',
        stroke: '#9E3223',
        strokeWidth: '3.4',
        strokeLinecap: 'round',
        strokeDasharray: '10 9',
        mask: 'url(#mapRouteRevealMask)',
      }),

      // Start dot on left avenue ("From Adyar Main")
      h('circle', { cx: 22, cy: 314, r: 6, fill: '#9E3223', stroke: '#FAF3E6', strokeWidth: '2' }),

      // Terracotta-Roofed Neighboring Homes (top-down architectural footprints)
      h(
        'g',
        { fill: '#C57B56', stroke: '#7B462C', strokeWidth: '0.9', opacity: '0.82' },
        h('rect', { x: 205, y: 185, width: 34, height: 24, rx: 2, transform: 'rotate(-8 222 197)' }),
        h('rect', { x: 355, y: 175, width: 42, height: 26, rx: 2, transform: 'rotate(5 376 188)' }),
        h('rect', { x: 425, y: 178, width: 34, height: 22, rx: 2, transform: 'rotate(-4 442 189)' }),
        h('rect', { x: 365, y: 318, width: 38, height: 26, rx: 2, transform: 'rotate(8 384 331)' }),
        h('rect', { x: 432, y: 332, width: 36, height: 24, rx: 2, transform: 'rotate(-6 450 344)' }),
        h('rect', { x: 642, y: 148, width: 38, height: 24, rx: 2, transform: 'rotate(-10 661 160)' }),
        h('rect', { x: 582, y: 282, width: 40, height: 28, rx: 2, transform: 'rotate(6 602 296)' }),
        // Roof ridge highlights
        h('path', {
          d: 'M357 188 L395 188 M427 189 L457 189 M367 331 L401 331 M584 296 L620 296',
          stroke: '#8D4E32',
          strokeWidth: '1',
        })
      ),

      // Botanical Tree Canopies & Palm Clusters
      h(
        'g',
        null,
        [
          [88, 95, 22], [130, 82, 18], [164, 112, 24], [64, 196, 19],
          [340, 85, 20], [452, 92, 17], [568, 86, 22], [685, 76, 26],
          [720, 120, 19], [665, 200, 16], [712, 290, 23], [658, 355, 20],
          [245, 365, 20], [72, 395, 22], [238, 435, 16], [462, 420, 21],
          [365, 442, 17], [588, 385, 18], [488, 172, 13], [608, 168, 14],
        ].map(function (t, i) {
          return h(
            'g',
            { key: i },
            h('circle', {
              cx: t[0] + 2,
              cy: t[1] + 3,
              r: t[2],
              fill: 'rgba(54, 42, 20, 0.12)',
            }),
            h('circle', {
              cx: t[0],
              cy: t[1],
              r: t[2],
              fill: i % 3 === 0 ? '#6E8C5A' : i % 3 === 1 ? '#829E69' : '#5E7C4D',
              opacity: '0.78',
            }),
            h('circle', {
              cx: t[0] - t[2] * 0.25,
              cy: t[1] - t[2] * 0.25,
              r: t[2] * 0.45,
              fill: 'rgba(218, 232, 190, 0.28)',
            })
          );
        })
      ),

      // Subtle Cartographic Street Labels with parchment halo so they never merge into roads/trees
      h(
        'text',
        {
          x: 155,
          y: 266,
          transform: 'rotate(-11 155 266)',
          fontFamily: 'Cinzel, Georgia, serif',
          fontSize: '10',
          letterSpacing: '2',
          fill: '#4A3114',
          stroke: '#FAF2E1',
          strokeWidth: '3',
          paintOrder: 'stroke',
          fontWeight: '600',
        },
        'BESANT NAGAR RD'
      ),
      h(
        'text',
        {
          x: 410,
          y: 132,
          fontFamily: 'Cinzel, Georgia, serif',
          fontSize: '9.5',
          letterSpacing: '1.8',
          fill: '#4A3114',
          stroke: '#FAF2E1',
          strokeWidth: '3',
          paintOrder: 'stroke',
          fontWeight: '600',
        },
        'BANYAN AVENUE'
      ),
      h(
        'text',
        {
          x: 562,
          y: 257,
          fontFamily: 'Cinzel, Georgia, serif',
          fontSize: '9.5',
          letterSpacing: '1.5',
          fill: '#3F2710',
          stroke: '#FAF2E1',
          strokeWidth: '3',
          paintOrder: 'stroke',
          fontWeight: '700',
        },
        'LOTUS GROVE'
      ),

      // Featured Destination Home Footprint at Cul-de-Sac
      h(
        'g',
        null,
        h('rect', {
          x: 528,
          y: 201,
          width: 34,
          height: 28,
          rx: 3,
          fill: '#9E3223',
          stroke: '#F6DFAB',
          strokeWidth: '1.6',
        }),
        h('line', { x1: 530, y1: 215, x2: 560, y2: 215, stroke: '#F6DFAB', strokeWidth: '1', strokeOpacity: '0.8' })
      ),

      // Pulsing Animated Location Pin Right Over the Home
      h(
        'g',
        { className: 'map-destination-pin' },
        h('circle', { cx: 545, cy: 215, r: 16, fill: 'none', stroke: '#9E3223', strokeWidth: '2', className: 'map-pin-pulse' }),
        h('circle', { cx: 545, cy: 215, r: 16, fill: 'none', stroke: '#C4923A', strokeWidth: '1.6', className: 'map-pin-pulse-delay' }),
        h(
          'g',
          { className: 'map-pin-bob' },
          h('ellipse', { cx: 545, cy: 214, rx: 10, ry: 4, fill: 'rgba(43, 24, 14, 0.28)' }),
          h('path', {
            d: 'M545 152 C527 152, 514 166, 514 182 C514 202, 545 215, 545 215 C545 215, 576 202, 576 182 C576 166, 563 152, 545 152 Z',
            fill: '#9E3223',
            stroke: '#F4D892',
            strokeWidth: '2.2',
          }),
          h('circle', { cx: 545, cy: 181, r: 10.5, fill: '#FAF3E6', stroke: '#C4923A', strokeWidth: '1.5' }),
          // Tiny pitched roof house icon inside pin
          h('path', {
            d: 'M539 182 L545 176 L551 182 M541 182 V186.5 H549 V182',
            fill: 'none',
            stroke: '#9E3223',
            strokeWidth: '1.6',
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
          })
        ),
        // Floating House Name Callout Pill (generously widened so every letter has breathing room)
        h(
          'g',
          null,
          h('rect', {
            x: 454,
            y: 110,
            width: 182,
            height: 31,
            rx: 15.5,
            fill: '#23130A',
            stroke: '#E4C06E',
            strokeWidth: '1.3',
            opacity: '0.96',
          }),
          h(
            'text',
            {
              x: 545,
              y: 129.5,
              textAnchor: 'middle',
              fontFamily: 'Cinzel, Georgia, serif',
              fontSize: '10.5',
              letterSpacing: '1.8',
              fill: '#FFF8EC',
              fontWeight: '600',
            },
            houseLabel.toUpperCase()
          )
        )
      ),

      // Ornate Antique-Brass Compass Rose (bottom right)
      h(
        'g',
        { transform: 'translate(718, 438)', opacity: '0.88' },
        h('circle', { r: 34, fill: 'rgba(250, 243, 230, 0.72)', stroke: '#8C621D', strokeWidth: '1.2' }),
        h('circle', { r: 28, fill: 'none', stroke: '#C4923A', strokeWidth: '0.7', strokeDasharray: '2 3' }),
        // 4-point star
        h('path', { d: 'M0 -26 L5 -5 L26 0 L5 5 L0 26 L-5 5 L-26 0 L-5 -5 Z', fill: '#C4923A' }),
        h('path', { d: 'M0 -26 L5 -5 L0 0 Z', fill: '#2B180E' }),
        h('path', { d: 'M0 26 L-5 5 L0 0 Z', fill: '#2B180E' }),
        h('circle', { r: 3.2, fill: '#FAF3E6', stroke: '#2B180E', strokeWidth: '1' }),
        h(
          'text',
          {
            y: -38,
            textAnchor: 'middle',
            fontFamily: 'Cinzel, Georgia, serif',
            fontSize: '11',
            fontWeight: '700',
            fill: '#4C2D19',
          },
          'N'
        )
      ),

      // Delicate Inner Parchment Frame Border
      h('rect', {
        x: 12,
        y: 12,
        width: 776,
        height: 496,
        rx: 4,
        fill: 'none',
        stroke: 'rgba(140, 98, 29, 0.42)',
        strokeWidth: '1.2',
      })
    );
  }

  window.InvitationSVGs = {
    KalashIllustration: KalashIllustration,
    OrnamentDivider: OrnamentDivider,
    IllustratedMap: IllustratedMap,
  };
})();
