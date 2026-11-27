(() => {
  'use strict';

  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;

  // =====================================================
  // 0 & 1. OPTION 3 PRELOADER & LENIS + SCROLLTRIGGER CHOREOGRAPHY
  // =====================================================
  window.addEventListener('DOMContentLoaded', () => {
    const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
    const hasLenis = typeof window.Lenis !== 'undefined';

    if (hasGSAP) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    if (hasLenis && !reduceMotion) {
      lenis = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      if (hasGSAP) {
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        function raf(time) {
          lenis.raf(time);
          window.requestAnimationFrame(raf);
        }
        window.requestAnimationFrame(raf);
      }
    }

    // Build Option 3 (Refined) Preloader Master Timeline:
    // 4 Natural Percentage Stops (018% -> 046% -> 079% -> 100%) + Zero-Clipping Fraunces Odometer + Botanical Wave & Leaf Zoom-Through
    const preloader = document.getElementById('preloader');
    const preloaderBackdrop = document.getElementById('preloader-backdrop');
    const cameraRig = document.getElementById('preloader-camera-rig');
    const zoomSymbol = document.getElementById('preloader-zoom-symbol');
    const portalLeaf = document.getElementById('pl-portal-leaf');
    const odometerWrap = document.getElementById('preloader-odometer-wrap');
    const colHundreds = document.getElementById('odo-col-hundreds');
    const colTens = document.getElementById('odo-col-tens');
    const colUnits = document.getElementById('odo-col-units');
    const editorialFill = document.getElementById('preloader-editorial-fill');
    const preloaderStatus = document.getElementById('preloader-status');

    if (preloader && hasGSAP && !reduceMotion) {
      const gsap = window.gsap;
      const brainLobes = gsap.utils.toArray('.pl-zoom-lobe');

      // 1. Distribute initial organic positions for the 4 orange brain lobes + top green leaf
      gsap.set(brainLobes, {
        scale: 0.42,
        autoAlpha: 0,
        x: (i) => (i % 2 === 0 ? -42 : 42),
        y: gsap.utils.distribute({ base: 20, amount: 40, from: 'center' }),
        rotation: gsap.utils.distribute({ base: -26, amount: 52 }),
        svgOrigin: '151 240',
      });
      gsap.set(portalLeaf, {
        scale: 0.3,
        autoAlpha: 0,
        y: -52,
        rotation: 28,
        svgOrigin: '204 58',
      });

      // Gentle continuous organic breathing on the camera rig while rolling
      const rigFloat = gsap.to(cameraRig, {
        y: -9,
        rotation: 2.2,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 2. Prepare Hero elements so they emerge smoothly as the leaf portal & wave canopy lift
      const heroWaveTargets = [
        '#hero-logo-target',
        '.hero-garden__title .title-line',
        '.hero-garden__lead',
        '.pebble-channels .pebble',
        '.hero-garden__actions > *',
        '.hero-garden__bonus',
      ];
      gsap.set(heroWaveTargets, { autoAlpha: 0, y: 26 });
      gsap.set('#hero-monolith', { autoAlpha: 0, scale: 0.88, y: 34 });
      gsap.set('#organic-nav', { autoAlpha: 0, y: -18 });

      const masterTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // Helper to compute exact yPercent for each odometer strip index
      // colHundreds: 2 items (0, 1)
      // colTens: 11 items (0..9, 0)
      // colUnits: 21 items (0..9, 0..9, 0)
      const tensY = (idx) => (-idx / 11) * 100;
      const unitsY = (idx) => (-idx / 21) * 100;

      // BEAT 1 (0.0s): Organic blossoming of the 4 Orange Brain Lobes + Green Leaf synchronized with the 4 stops
      masterTl.addLabel('startRoll', 0);

      masterTl.to(
        brainLobes,
        {
          scale: 1,
          autoAlpha: 1,
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.85,
          stagger: { each: 0.22, from: 'center' },
          ease: 'elastic.out(1, 0.68)',
        },
        'startRoll+=0.1'
      );

      masterTl.to(
        portalLeaf,
        {
          scale: 1,
          autoAlpha: 1,
          y: 0,
          rotation: 0,
          duration: 1.65,
          ease: 'elastic.out(1, 0.62)',
        },
        'startRoll+=1.15'
      );

      // =====================================================
      // 4 NATURAL PERCENTAGE STOPS ON THE 3-COLUMN ODOMETER
      // Stop 1: 018% (hold) -> Stop 2: 046% (hold) -> Stop 3: 079% (hold) -> Stop 4: 100% (hold)
      // =====================================================

      // --- STOP 1: Roll from 000% to 018% (0.10s -> 0.85s), pause until 1.22s ---
      masterTl.add(() => {
        if (preloaderStatus) preloaderStatus.textContent = 'Germinando ecossistema • Nutrir Competências';
      }, 'startRoll+=0.05');

      masterTl.to(
        colTens,
        { yPercent: tensY(1), duration: 0.75, ease: 'power3.inOut' },
        'startRoll+=0.10'
      );
      masterTl.to(
        colUnits,
        { yPercent: unitsY(8), duration: 0.78, ease: 'back.out(1.15)' },
        'startRoll+=0.10'
      );
      masterTl.to(
        editorialFill,
        { scaleX: 0.18, duration: 0.78, ease: 'power3.inOut' },
        'startRoll+=0.10'
      );

      // --- STOP 2: Roll from 018% to 046% (1.22s -> 2.02s), pause until 2.42s ---
      masterTl.add(() => {
        if (preloaderStatus) preloaderStatus.textContent = 'Semeando 3 aulas ao vivo de IA para Nutricionistas';
      }, 'startRoll+=1.22');

      masterTl.to(
        colTens,
        { yPercent: tensY(4), duration: 0.78, ease: 'power3.inOut' },
        'startRoll+=1.22'
      );
      masterTl.to(
        colUnits,
        { yPercent: unitsY(16), duration: 0.82, ease: 'back.out(1.15)' },
        'startRoll+=1.22'
      );
      masterTl.to(
        editorialFill,
        { scaleX: 0.46, duration: 0.82, ease: 'power3.inOut' },
        'startRoll+=1.22'
      );

      // --- STOP 3: Roll from 046% to 079% (2.42s -> 3.22s), pause until 3.65s ---
      masterTl.add(() => {
        if (preloaderStatus) preloaderStatus.textContent = 'Destravando o maior desconto de todos os tempos...';
      }, 'startRoll+=2.42');

      masterTl.to(
        colTens,
        { yPercent: tensY(7), duration: 0.78, ease: 'power3.inOut' },
        'startRoll+=2.42'
      );
      masterTl.to(
        colUnits,
        { yPercent: unitsY(19), duration: 0.82, ease: 'back.out(1.15)' },
        'startRoll+=2.42'
      );
      masterTl.to(
        editorialFill,
        { scaleX: 0.79, duration: 0.82, ease: 'power3.inOut' },
        'startRoll+=2.42'
      );

      // --- STOP 4: Roll from 079% to 100% (3.65s -> 4.50s), celebratory hold at 100% ---
      masterTl.add(() => {
        if (preloaderStatus) preloaderStatus.textContent = '100% • Bem-vindo ao jardim secreto da Black';
      }, 'startRoll+=3.65');

      masterTl.to(
        colHundreds,
        { yPercent: -50, duration: 0.82, ease: 'back.out(1.4)' },
        'startRoll+=3.68'
      );
      masterTl.to(
        colTens,
        { yPercent: tensY(10), duration: 0.82, ease: 'power3.inOut' },
        'startRoll+=3.65'
      );
      masterTl.to(
        colUnits,
        { yPercent: unitsY(20), duration: 0.85, ease: 'back.out(1.3)' },
        'startRoll+=3.65'
      );
      masterTl.to(
        editorialFill,
        { scaleX: 1, duration: 0.85, ease: 'power3.inOut' },
        'startRoll+=3.65'
      );

      // BEAT 3 (4.52s -> 5.05s): Celebratory Hold at 100% + Organic Pulse before the Zoom
      masterTl.addLabel('hold100', 'startRoll+=4.52');

      masterTl.to(
        '.preloader__odometer',
        {
          scale: 1.06,
          color: '#f2c14e',
          duration: 0.28,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        },
        'hold100'
      );

      // Micro-Anticipation (compress symbol slightly before diving through the leaf)
      masterTl.addLabel('anticipation', 'hold100+=0.44');

      masterTl.add(() => {
        rigFloat.kill();
      }, 'anticipation');

      masterTl.to(
        cameraRig,
        {
          scale: 0.86,
          y: 8,
          rotation: -4,
          duration: 0.35,
          ease: 'power2.inOut',
        },
        'anticipation'
      );

      masterTl.to(
        [odometerWrap, '#preloader-halo', '#preloader-halo-outer'],
        {
          autoAlpha: 0,
          y: (i) => (i === 0 ? 28 : -18),
          duration: 0.42,
          ease: 'power2.in',
        },
        'anticipation+=0.06'
      );

      // BEAT 4 (4.52s): ORGANIC LEAF ZOOM-THROUGH + BEEVRAC CURVED WAVE CANOPY LIFT!
      masterTl.addLabel('zoomThrough', 'anticipation+=0.35');

      // Brain lobes peel outward like petals opening while the camera dives into the green leaf
      masterTl.to(
        brainLobes,
        {
          x: (i) => (i % 2 === 0 ? -90 : 90),
          y: 50,
          rotation: (i) => (i % 2 === 0 ? -25 : 25),
          scale: 0.7,
          autoAlpha: 0,
          svgOrigin: '151 240',
          duration: 0.65,
          ease: 'power3.in',
        },
        'zoomThrough'
      );

      masterTl.to(
        zoomSymbol,
        {
          scale: 26,
          x: -34,
          y: 115,
          rotation: -12,
          duration: 1.25,
          ease: 'expo.inOut',
        },
        'zoomThrough'
      );

      // Lift the backdrop with its curved SVG wave skirt upward like an organic Beevrac curtain
      masterTl.to(
        preloaderBackdrop,
        {
          yPercent: -112,
          duration: 1.22,
          ease: 'expo.inOut',
        },
        'zoomThrough+=0.18'
      );

      masterTl.to(
        portalLeaf,
        {
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power2.inOut',
          onComplete: () => {
            preloader.classList.add('is-done');
            preloader.style.display = 'none';
            document.body.classList.remove('is-loading');
            window.ScrollTrigger.refresh();
          },
        },
        'zoomThrough+=0.68'
      );

      // BEAT 5: Overlapping Hero wave entrance following the rising curved wave skirt
      masterTl.to(
        '#hero-monolith',
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.95,
          ease: 'power3.out',
        },
        'zoomThrough+=0.42'
      );

      masterTl.to(
        heroWaveTargets,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.78,
          stagger: { amount: 0.44, ease: 'power2.out' },
          ease: 'power3.out',
        },
        'zoomThrough+=0.5'
      );

      masterTl.to(
        '#organic-nav',
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
        },
        'zoomThrough+=0.7'
      );
    } else if (preloader) {
      // Fallback for reduced-motion or offline
      preloader.classList.add('is-done');
      preloader.style.display = 'none';
      document.body.classList.remove('is-loading');
    }

    // =====================================================
    // 2. GSAP SCROLLTRIGGER ORGANIC CHOREOGRAPHY
    // =====================================================
    if (hasGSAP && !reduceMotion) {
      const gsap = window.gsap;

      // A. Hero Mandala & Official Vector Symbol Petals Scrub
      gsap.to('#hero-mandala svg', {
        rotation: 140,
        scale: 1.18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('#petal-orange', {
        y: -70,
        x: -35,
        rotation: -38,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('#petal-leaf', {
        y: 80,
        x: 42,
        rotation: 45,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      // B. Curved SVG Ribbon Text Scrub along Bezier Curve
      const curvedText1 = document.getElementById('curved-text-1');
      if (curvedText1) {
        gsap.to(curvedText1, {
          attr: { startOffset: '-22%' },
          ease: 'none',
          scrollTrigger: {
            trigger: '#scene-ia',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      // C. Immersive Pinned Horizontal Journey Stage (Scene 04: Print 1 Upgrade!)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        const track = document.getElementById('horizontal-track');
        const pinWrap = document.getElementById('horizontal-pin');
        const hVine = document.getElementById('horizontal-vine-progress');
        const compassFill = document.getElementById('journey-compass-fill');
        const activeLabel = document.getElementById('journey-active-label');
        const bgSymbol = document.getElementById('journey-bg-symbol');
        const stations = Array.from(document.querySelectorAll('.trail-station'));

        if (track && pinWrap) {
          let vineLen = 0;
          if (hVine && typeof hVine.getTotalLength === 'function') {
            vineLen = hVine.getTotalLength();
            hVine.style.strokeDasharray = `${vineLen}`;
            hVine.style.strokeDashoffset = `${vineLen}`;
          }

          const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 110);

          gsap.to(track, {
            x: getScrollAmount,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scene-trilha',
              pin: pinWrap,
              start: 'top top',
              end: () => `+=${Math.max(1800, track.scrollWidth - window.innerWidth)}`,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                if (hVine && vineLen > 0) {
                  hVine.style.strokeDashoffset = `${(vineLen * (1 - p)).toFixed(1)}`;
                }
                if (compassFill) {
                  compassFill.style.transform = `scaleX(${Math.max(0.16, p).toFixed(3)})`;
                }
                if (bgSymbol) {
                  bgSymbol.style.transform = `rotate(${(p * 160).toFixed(1)}deg) scale(${(1 + p * 0.25).toFixed(2)})`;
                }
                if (stations.length && activeLabel) {
                  const idx = Math.min(stations.length - 1, Math.floor(p * stations.length));
                  const label = stations[idx].getAttribute('data-station-label');
                  if (label && activeLabel.textContent !== label) {
                    activeLabel.textContent = label;
                  }
                }
              },
            },
          });
        }
      });

      // D. Staggered Organic Arch Pods Parallax (Scene 06)
      gsap.utils.toArray('.arch-pod').forEach((pod, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          pod,
          { y: 45, rotation: dir * 2.2 },
          {
            y: -25,
            rotation: dir * -1.2,
            ease: 'none',
            scrollTrigger: {
              trigger: pod,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });
    }
  });

  // =====================================================
  // 3. PRECISION COUNTDOWN (26/11/2026 20:00:00 UTC-3)
  // =====================================================
  const TARGET_ISO = '2026-11-26T20:00:00-03:00';
  const targetMs = new Date(TARGET_ISO).getTime();
  const countdownEl = document.getElementById('countdown');

  const unitEls = {
    days: countdownEl?.querySelector('[data-unit="days"]'),
    hours: countdownEl?.querySelector('[data-unit="hours"]'),
    minutes: countdownEl?.querySelector('[data-unit="minutes"]'),
    seconds: countdownEl?.querySelector('[data-unit="seconds"]'),
  };

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function updateCountdown() {
    if (!countdownEl) return false;
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (unitEls.days) unitEls.days.textContent = '00';
      if (unitEls.hours) unitEls.hours.textContent = '00';
      if (unitEls.minutes) unitEls.minutes.textContent = '00';
      if (unitEls.seconds) unitEls.seconds.textContent = '00';
      return false;
    }
    const totalSeconds = Math.floor(diff / 1000);
    if (unitEls.days) unitEls.days.textContent = pad(Math.floor(totalSeconds / 86400));
    if (unitEls.hours) unitEls.hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    if (unitEls.minutes) unitEls.minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    if (unitEls.seconds) unitEls.seconds.textContent = pad(totalSeconds % 60);
    return true;
  }

  if (updateCountdown()) {
    const timer = window.setInterval(() => {
      if (!updateCountdown()) window.clearInterval(timer);
    }, 1000);
  }

  // =====================================================
  // 4. 2D SPRING PHYSICS ON HERO BLOB STAGE & MAGNETIC CTA
  // =====================================================
  const heroEl = document.getElementById('hero');
  const heroMonolith = document.getElementById('hero-monolith');
  const magneticBtn = document.getElementById('hero-magnetic-cta');
  const magneticInner = magneticBtn?.querySelector('.btn__magnetic-inner');

  if (heroEl && heroMonolith && canHoverFine && !reduceMotion) {
    const sx = { pos: 0, vel: 0, target: 0 };
    const sy = { pos: 0, vel: 0, target: 0 };
    let rafId = null;

    function stepSpring(s) {
      const f = -120 * (s.pos - s.target) - 14 * s.vel;
      s.vel += f * (1 / 60);
      s.pos += s.vel * (1 / 60);
    }

    function tick() {
      stepSpring(sx);
      stepSpring(sy);
      heroMonolith.style.transform = `rotateX(${sx.pos.toFixed(2)}deg) rotateY(${sy.pos.toFixed(2)}deg)`;

      if (
        Math.abs(sx.pos - sx.target) > 0.02 ||
        Math.abs(sy.pos - sy.target) > 0.02 ||
        Math.abs(sx.vel) > 0.02 ||
        Math.abs(sy.vel) > 0.02
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    heroEl.addEventListener('pointermove', (e) => {
      const rect = heroMonolith.getBoundingClientRect();
      const nx = Math.max(-1.3, Math.min(1.3, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1.3, Math.min(1.3, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      sy.target = nx * 9;
      sx.target = -ny * 9;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    });

    heroEl.addEventListener('pointerleave', () => {
      sx.target = 0;
      sy.target = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    });
  }

  if (magneticBtn && magneticInner && canHoverFine && !reduceMotion) {
    const mx = { pos: 0, vel: 0, target: 0 };
    const my = { pos: 0, vel: 0, target: 0 };
    let magRaf = null;

    function stepMag(s) {
      const f = -160 * (s.pos - s.target) - 16 * s.vel;
      s.vel += f * (1 / 60);
      s.pos += s.vel * (1 / 60);
    }

    function tickMag() {
      stepMag(mx);
      stepMag(my);
      magneticInner.style.transform = `translate3d(${mx.pos.toFixed(1)}px, ${my.pos.toFixed(1)}px, 0)`;
      if (Math.abs(mx.pos - mx.target) > 0.05 || Math.abs(my.pos - my.target) > 0.05) {
        magRaf = window.requestAnimationFrame(tickMag);
      } else {
        magRaf = null;
      }
    }

    magneticBtn.addEventListener('pointermove', (e) => {
      const rect = magneticBtn.getBoundingClientRect();
      mx.target = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      my.target = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      if (!magRaf) magRaf = window.requestAnimationFrame(tickMag);
    });

    magneticBtn.addEventListener('pointerleave', () => {
      mx.target = 0;
      my.target = 0;
      if (!magRaf) magRaf = window.requestAnimationFrame(tickMag);
    });
  }

  // =====================================================
  // 5. HOLD-TO-DECRYPT VAULT + CIPHER SCRAMBLE
  // =====================================================
  const holdBtn = document.getElementById('hold-vault-btn');
  const holdLabel = document.getElementById('hold-vault-label');
  const lockStateEl = document.getElementById('vault-lock-state');
  const vaultPriceText = document.getElementById('vault-price-text');
  let holdTimer = null;
  let cipherInterval = null;

  function setVaultUnlocked(unlocked) {
    if (!heroMonolith) return;
    heroMonolith.classList.toggle('is-unlocked', unlocked);
    if (lockStateEl) {
      lockStateEl.textContent = unlocked ? '🔓 Revelação na Aula 3' : '🔒 Valor exclusivo do grupo';
    }
    if (holdLabel) {
      holdLabel.textContent = unlocked
        ? '✓ Revelado: 26/11 às 20h no grupo'
        : '🔒 Segure para escanear o cofre';
    }
  }

  if (holdBtn) {
    const startHold = () => {
      holdBtn.classList.add('is-holding');
      window.clearTimeout(holdTimer);
      window.clearInterval(cipherInterval);
      const glyphs = '0123456789#?%';
      cipherInterval = window.setInterval(() => {
        if (vaultPriceText) {
          const r = () => glyphs[Math.floor(Math.random() * glyphs.length)];
          vaultPriceText.textContent = `R$ ${r()}.${r()}${r()}${r()}`;
        }
      }, 55);
      holdTimer = window.setTimeout(() => {
        window.clearInterval(cipherInterval);
        setVaultUnlocked(true);
      }, 360);
    };

    const endHold = () => {
      holdBtn.classList.remove('is-holding');
      window.clearTimeout(holdTimer);
      window.clearInterval(cipherInterval);
      if (vaultPriceText) vaultPriceText.textContent = 'R$ 9.999';
      setVaultUnlocked(false);
    };

    holdBtn.addEventListener('pointerdown', startHold);
    holdBtn.addEventListener('pointerup', endHold);
    holdBtn.addEventListener('pointerleave', endHold);
    holdBtn.addEventListener('pointercancel', endHold);
  }

  // =====================================================
  // 6. AI WORKSHOP DUPLICATE-VIEW CLIP-PATH TABS + HEIGHT MORPHING
  // =====================================================
  const AI_EXAMPLES = {
    plano: {
      tag: 'Entrega em minutos',
      time: 'Conduta validada por você',
      title: 'Plano alimentar organizado',
      desc: 'Transforme suas definições clínicas em um plano estruturado por refeições, substituições equivalentes e lista de compras pronta para o paciente.',
      rows: [
        ['Café da manhã & matriz de substituições', 'Estruturado'],
        ['Ajuste de metas, fibras e micronutrientes', 'Personalizado'],
        ['Lista de compras semanal automatizada', 'Pronto p/ PDF'],
      ],
    },
    orientacao: {
      tag: 'Atendimento ágil',
      time: 'Sem perder o rigor clínico',
      title: 'Orientação pronta para o paciente',
      desc: 'Gere guias de hidratação, preparo de alimentos, leitura de rótulos e cuidados específicos adaptados à rotina real de cada paciente.',
      rows: [
        ['Guia prático de rotina e preparo semanal', 'Entregável'],
        ['Checklist quinzenal de acompanhamento', 'Alta adesão'],
      ],
    },
    post: {
      tag: 'Marketing com ética',
      time: 'Autoridade nas redes',
      title: 'Post para o Instagram',
      desc: 'Estruture roteiros de carrosséis e legendas educativas com base científica, mantendo ética profissional e clareza para o seu público.',
      rows: [
        ['Roteiro de carrossel educativo de consultório', 'Estruturado'],
        ['Chamada ética para programa de acompanhamento', 'Conversão'],
        ['Adaptação de artigo científico para linguagem simples', 'Autoridade'],
      ],
    },
  };

  const aiTrack = document.getElementById('ai-tabs-track');
  const aiTabs = Array.from(document.querySelectorAll('[data-ai-tab]'));
  const aiPreviewShell = document.getElementById('ai-preview-shell');
  const aiPreview = document.getElementById('ai-preview');
  const aiTag = document.getElementById('ai-preview-tag');
  const aiTime = document.getElementById('ai-preview-time');
  const aiTitle = document.getElementById('ai-preview-title');
  const aiDesc = document.getElementById('ai-preview-desc');
  const aiRows = document.getElementById('ai-preview-rows');
  let aiSwapTimer = null;

  function syncTabClip(tabEl) {
    if (!aiTrack || !tabEl) return;
    const trackWidth = aiTrack.clientWidth - 10;
    if (trackWidth <= 0) return;
    const leftPx = tabEl.offsetLeft - 5;
    const rightPx = trackWidth - (leftPx + tabEl.offsetWidth);
    const leftPct = Math.max(0, (leftPx / trackWidth) * 100);
    const rightPct = Math.max(0, (rightPx / trackWidth) * 100);
    aiTrack.style.setProperty('--clip-left', `${leftPct.toFixed(2)}%`);
    aiTrack.style.setProperty('--clip-right', `${rightPct.toFixed(2)}%`);
  }

  const initialTab = aiTabs.find((t) => t.classList.contains('is-active')) || aiTabs[0];
  if (initialTab) {
    syncTabClip(initialTab);
    window.addEventListener('resize', () => {
      const current = aiTabs.find((t) => t.classList.contains('is-active'));
      if (current) syncTabClip(current);
    });
  }

  aiTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-ai-tab');
      const data = AI_EXAMPLES[key];
      if (!data || !aiPreview || tab.classList.contains('is-active')) return;

      const prevHeight = aiPreview.offsetHeight;
      if (aiPreviewShell) aiPreviewShell.style.height = `${prevHeight}px`;

      aiTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      syncTabClip(tab);
      window.clearTimeout(aiSwapTimer);
      aiPreview.classList.add('is-transitioning');

      aiSwapTimer = window.setTimeout(() => {
        if (aiTag) aiTag.textContent = data.tag;
        if (aiTime) aiTime.textContent = data.time;
        if (aiTitle) aiTitle.textContent = data.title;
        if (aiDesc) aiDesc.textContent = data.desc;
        if (aiRows) {
          aiRows.innerHTML = '';
          data.rows.forEach(([label, pill]) => {
            const row = document.createElement('div');
            row.className = 'ai-preview__row';
            const labelSpan = document.createElement('span');
            labelSpan.textContent = label;
            const pillSpan = document.createElement('span');
            pillSpan.className = 'ai-preview__pill';
            pillSpan.textContent = pill;
            row.append(labelSpan, pillSpan);
            aiRows.append(row);
          });
        }

        if (aiPreviewShell) {
          const nextHeight = aiPreview.offsetHeight;
          const delta = Math.abs(nextHeight - prevHeight);
          const durationMs = Math.min(Math.max((delta / 500) * 1000, 160), 270);
          aiPreviewShell.style.transitionDuration = `${Math.round(durationMs)}ms`;
          aiPreviewShell.style.height = `${nextHeight}px`;
          window.setTimeout(() => {
            aiPreviewShell.style.height = '';
          }, 280);
        }

        aiPreview.classList.remove('is-transitioning');
      }, 125);
    });
  });

  // =====================================================
  // 7. SCENE 03: PINNED 3D ORGANIC SEED-POD CAROUSEL
  // =====================================================
  const whereTunnel = document.getElementById('scene-canais');
  const portalCards = Array.from(document.querySelectorAll('.portal-card'));
  const tunnelHudBtns = Array.from(document.querySelectorAll('[data-tunnel-step]'));
  const tunnelRingBg = document.getElementById('tunnel-ring-bg');
  const tunnelMeterFill = document.getElementById('tunnel-meter-fill');

  let tunnelTargetIndex = 0;
  let tunnelCurrentIndex = 0;
  let tunnelRaf = null;

  function renderTunnel3D() {
    tunnelCurrentIndex += (tunnelTargetIndex - tunnelCurrentIndex) * 0.14;
    const isMobile = window.innerWidth <= 768;
    const spreadX = isMobile ? 165 : 360;
    const depthZ = isMobile ? 210 : 280;

    portalCards.forEach((card, idx) => {
      const delta = idx - tunnelCurrentIndex;
      const absDelta = Math.abs(delta);
      const tx = delta * spreadX;
      const tz = -absDelta * depthZ;
      const rotY = delta * -38;
      const rotX = absDelta * 6;
      const scale = Math.max(0.78, 1 - absDelta * 0.12);
      const opacity = Math.max(0.18, 1 - absDelta * 0.55);

      card.style.transform = `translate3d(${tx.toFixed(1)}px, 0, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(Math.round(100 - absDelta * 30));
      card.classList.toggle('is-active', absDelta < 0.45);
    });

    const nearestIdx = Math.max(0, Math.min(2, Math.round(tunnelCurrentIndex)));
    tunnelHudBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === nearestIdx);
    });

    if (tunnelRingBg) {
      const deg = tunnelCurrentIndex * 110;
      tunnelRingBg.style.transform = `rotateX(18deg) rotateZ(${deg.toFixed(1)}deg) scale(${(1 + tunnelCurrentIndex * 0.08).toFixed(2)})`;
    }

    if (tunnelMeterFill) {
      const fillScale = Math.max(0.2, Math.min(1, (tunnelCurrentIndex + 0.5) / 2.5));
      tunnelMeterFill.style.transform = `scaleX(${fillScale.toFixed(3)})`;
    }

    if (Math.abs(tunnelTargetIndex - tunnelCurrentIndex) > 0.005) {
      tunnelRaf = window.requestAnimationFrame(renderTunnel3D);
    } else {
      tunnelRaf = null;
    }
  }

  function setTunnelTarget(val) {
    tunnelTargetIndex = Math.max(0, Math.min(2, val));
    if (!tunnelRaf) tunnelRaf = window.requestAnimationFrame(renderTunnel3D);
  }

  function scrollToTunnelStep(stepIdx) {
    if (!whereTunnel) {
      setTunnelTarget(stepIdx);
      return;
    }
    const rect = whereTunnel.getBoundingClientRect();
    const tunnelTopDoc = window.scrollY + rect.top;
    const scrollable = Math.max(1, whereTunnel.offsetHeight - window.innerHeight);
    const targetScrollY = tunnelTopDoc + (stepIdx / 2) * scrollable;
    if (lenis) {
      lenis.scrollTo(targetScrollY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
    setTunnelTarget(stepIdx);
  }

  tunnelHudBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      scrollToTunnelStep(Number(btn.getAttribute('data-tunnel-step') || 0));
    });
  });

  portalCards.forEach((card, idx) => {
    card.addEventListener('click', () => scrollToTunnelStep(idx));
  });

  renderTunnel3D();

  // =====================================================
  // 8. INTERACTIVE 11 TOPICS & MEASURED FAQ ACCORDION
  // =====================================================
  const topicPills = Array.from(document.querySelectorAll('.topic-pill'));
  const topicReadout = document.getElementById('topic-inspector-readout');
  let topicTimer = null;

  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const info = pill.getAttribute('data-topic-info');
      if (!info || !topicReadout) return;
      topicPills.forEach((p) => p.classList.toggle('is-selected', p === pill));
      window.clearTimeout(topicTimer);
      topicReadout.classList.add('is-swapping');
      topicTimer = window.setTimeout(() => {
        topicReadout.textContent = info;
        topicReadout.classList.remove('is-swapping');
      }, 110);
    });
  });

  const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));
  function setFaqOpen(trigger, open) {
    const item = trigger.closest('.faq-item');
    const panel = item?.querySelector('.faq-panel');
    const inner = item?.querySelector('.faq-panel__inner');
    if (!item || !panel || !inner) return;
    trigger.setAttribute('aria-expanded', String(open));
    item.classList.toggle('is-open', open);
    panel.style.height = open ? `${inner.scrollHeight}px` : '0px';
  }

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      faqTriggers.forEach((other) => {
        if (other !== trigger) setFaqOpen(other, false);
      });
      setFaqOpen(trigger, !isOpen);
    });
  });

  // =====================================================
  // 9. VAUL-STYLE 1:1 DRAG-TO-DISMISS BOTTOM SHEET
  // =====================================================
  function rubberband(overshoot, dimension, constant = 0.55) {
    return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
  }

  const sheet = document.getElementById('schedule-sheet');
  const sheetBackdrop = document.getElementById('sheet-backdrop');
  const openSheetBtns = [document.getElementById('open-sheet-btn')].filter(Boolean);
  const closeSheetBtn = document.getElementById('close-sheet-btn');
  let sheetCloseTimer = null;

  function openSheet() {
    if (!sheet || !sheetBackdrop) return;
    window.clearTimeout(sheetCloseTimer);
    sheet.hidden = false;
    sheetBackdrop.hidden = false;
    sheet.style.transform = '';
    sheetBackdrop.style.opacity = '';
    window.requestAnimationFrame(() => {
      sheet.setAttribute('data-closed', 'false');
      sheetBackdrop.classList.add('is-open');
    });
  }

  function closeSheet() {
    if (!sheet || !sheetBackdrop) return;
    sheet.style.transition = '';
    sheetBackdrop.style.transition = '';
    sheet.style.transform = '';
    sheetBackdrop.style.opacity = '';
    sheet.setAttribute('data-closed', 'true');
    sheetBackdrop.classList.remove('is-open');
    window.clearTimeout(sheetCloseTimer);
    sheetCloseTimer = window.setTimeout(() => {
      sheet.hidden = true;
      sheetBackdrop.hidden = true;
    }, 500);
  }

  openSheetBtns.forEach((btn) => btn.addEventListener('click', openSheet));
  closeSheetBtn?.addEventListener('click', closeSheet);
  sheetBackdrop?.addEventListener('click', closeSheet);

  if (sheet && sheetBackdrop) {
    let sheetDragging = false;
    let sheetPointerId = null;
    let dragStartY = 0;
    let dragStartTime = 0;
    let currentDragY = 0;

    sheet.addEventListener('pointerdown', (e) => {
      if (sheetDragging || e.target.closest('[data-vaul-no-drag], button, a')) return;
      sheetDragging = true;
      sheetPointerId = e.pointerId;
      dragStartY = e.clientY;
      dragStartTime = Date.now();
      currentDragY = 0;
      sheet.style.transition = 'none';
      sheetBackdrop.style.transition = 'none';
      sheet.setPointerCapture(e.pointerId);
    });

    sheet.addEventListener('pointermove', (e) => {
      if (!sheetDragging || e.pointerId !== sheetPointerId) return;
      const rawY = e.clientY - dragStartY;
      const sheetHeight = sheet.offsetHeight || 400;
      currentDragY = rawY < 0 ? -rubberband(Math.abs(rawY), sheetHeight, 0.25) : rawY;
      sheet.style.transform = `translateY(${currentDragY.toFixed(1)}px)`;
      const progress = Math.max(0, Math.min(1, currentDragY / sheetHeight));
      sheetBackdrop.style.opacity = String((1 - progress).toFixed(3));
    });

    const finishSheetDrag = (e) => {
      if (!sheetDragging || e.pointerId !== sheetPointerId) return;
      sheetDragging = false;
      sheetPointerId = null;
      const elapsed = Math.max(1, Date.now() - dragStartTime);
      const velocity = currentDragY / elapsed;
      const threshold = (sheet.offsetHeight || 360) * 0.36;
      if (currentDragY > threshold || velocity > 0.11) {
        closeSheet();
      } else {
        sheet.style.transition = 'transform 380ms var(--ease-drawer)';
        sheetBackdrop.style.transition = 'opacity 380ms var(--ease-drawer)';
        sheet.style.transform = 'translateY(0px)';
        sheetBackdrop.style.opacity = '1';
      }
    };

    sheet.addEventListener('pointerup', finishSheetDrag);
    sheet.addEventListener('pointercancel', finishSheetDrag);
  }

  // =====================================================
  // 10. CONTINUOUS BEEVRAC WINDING TRAIL + CONCEPT 1 LIVING VINE SCROLLBAR & BLOOMING SEED POD
  // =====================================================
  const trailDraw = document.getElementById('beevrac-trail-draw');
  const floatVecs = Array.from(document.querySelectorAll('.float-vec'));
  let trailLength = 0;

  if (trailDraw && typeof trailDraw.getTotalLength === 'function') {
    trailLength = trailDraw.getTotalLength();
    trailDraw.style.strokeDasharray = `${trailLength}`;
    trailDraw.style.strokeDashoffset = `${trailLength}`;
  }

  // Concept 1 Elements: Blooming Seed Pod Header + Living Botanical Vine Scrollbar
  const bloomingPod = document.getElementById('blooming-pod');
  const bloomingPodTrigger = document.getElementById('blooming-pod-trigger');
  const podActiveChapter = document.getElementById('pod-active-chapter');
  const podPetals = Array.from(document.querySelectorAll('.pod-petal'));

  const vineStage = document.getElementById('vine-scroll-stage');
  const vineSapPath = document.getElementById('vine-scroll-sap');
  const vineTraveler = document.getElementById('vine-traveler');
  const vineLeafNodes = Array.from(document.querySelectorAll('.vine-leaf-node'));

  const VINE_CHAPTERS = [
    { id: '#topo', title: 'O Desconto Secreto', progress: 0.0 },
    { id: '#scene-ia', title: 'Workshop IA', progress: 0.2 },
    { id: '#scene-canais', title: 'Onde Vai Aparecer', progress: 0.4 },
    { id: '#scene-trilha', title: 'As 3 Aulas ao Vivo', progress: 0.6 },
    { id: '#scene-mentora', title: 'Carmen Zita', progress: 0.8 },
    { id: '#scene-faq', title: 'Dúvidas', progress: 0.98 },
  ];

  let vineTotalLength = 0;
  if (vineSapPath && typeof vineSapPath.getTotalLength === 'function') {
    vineTotalLength = vineSapPath.getTotalLength();
    vineSapPath.style.strokeDasharray = `${vineTotalLength}`;
    vineSapPath.style.strokeDashoffset = `${vineTotalLength}`;
  }

  // Position the 6 leaf nodes along the exact S-curve coordinates of the vine SVG path (viewBox 56 x 600)
  function layoutVineLeafNodes() {
    if (!vineSapPath || vineTotalLength <= 0) return;
    vineLeafNodes.forEach((node) => {
      const nodeP = Number(node.getAttribute('data-vine-progress') || 0);
      const pt = vineSapPath.getPointAtLength(nodeP * vineTotalLength);
      const leftPct = (pt.x / 56) * 100;
      const topPct = (pt.y / 600) * 100;
      node.style.left = `${leftPct.toFixed(2)}%`;
      node.style.top = `${topPct.toFixed(2)}%`;
    });
  }
  layoutVineLeafNodes();

  // Helper to smoothly scroll to any target selector or pixel position (using Lenis when active)
  function smoothScrollToTarget(target) {
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.2 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // 1. Blooming Seed Pod Header interactions (Toggle on click + auto-close outside)
  if (bloomingPod && bloomingPodTrigger) {
    bloomingPodTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = bloomingPod.classList.toggle('is-bloomed');
      bloomingPodTrigger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (bloomingPod.classList.contains('is-bloomed') && !bloomingPod.contains(e.target)) {
        bloomingPod.classList.remove('is-bloomed');
        bloomingPodTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  podPetals.forEach((petal) => {
    petal.addEventListener('click', (e) => {
      const href = petal.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        smoothScrollToTarget(href);
        bloomingPod?.classList.remove('is-bloomed');
        bloomingPodTrigger?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // 2. Click on any sprouting leaf along the vine to travel to that chapter
  vineLeafNodes.forEach((node) => {
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetSel = node.getAttribute('data-vine-target');
      if (targetSel) smoothScrollToTarget(targetSel);
    });
  });

  // 3. Click / Drag Scrubbing directly along the Botanical Vine Stem & Traveler Pod
  let isVineScrubbing = false;
  let vineDragMoved = false;

  function scrubPageFromVineEvent(e, useSmooth = false) {
    if (!vineStage) return;
    const rect = vineStage.getBoundingClientRect();
    const clampedP = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    const vh = window.innerHeight || 1;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const targetY = clampedP * docHeight;

    if (lenis) {
      if (useSmooth) {
        lenis.scrollTo(targetY, { duration: 0.7 });
      } else {
        lenis.scrollTo(targetY, { immediate: true });
      }
    } else {
      window.scrollTo({ top: targetY, behavior: useSmooth ? 'smooth' : 'auto' });
    }
    updateOrganicScroll();
  }

  if (vineStage) {
    vineStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.vine-leaf-node')) return;
      e.preventDefault();
      isVineScrubbing = true;
      vineDragMoved = false;
      vineStage.classList.add('is-dragging');
      try {
        vineStage.setPointerCapture(e.pointerId);
      } catch (_) {
        // Ignore pointer capture errors
      }
      scrubPageFromVineEvent(e, false);
    });

    window.addEventListener('pointermove', (e) => {
      if (!isVineScrubbing) return;
      vineDragMoved = true;
      scrubPageFromVineEvent(e, false);
    });

    const endVineScrub = () => {
      if (!isVineScrubbing) return;
      isVineScrubbing = false;
      vineStage.classList.remove('is-dragging');
    };
    window.addEventListener('pointerup', endVineScrub);
    window.addEventListener('pointercancel', endVineScrub);
  }

  let scrollTicking = false;
  function updateOrganicScroll() {
    scrollTicking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 1;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = Math.max(0, Math.min(1, scrollY / docHeight));

    if (trailDraw && trailLength > 0) {
      trailDraw.style.strokeDashoffset = `${(trailLength * (1 - p)).toFixed(1)}`;
    }

    // Update Concept 1 Living Vine Sap & Sliding Nutrir Seed Traveler along the exact S-curve
    if (vineSapPath && vineTotalLength > 0) {
      const drawnLen = vineTotalLength * p;
      vineSapPath.style.strokeDashoffset = `${(vineTotalLength - drawnLen).toFixed(1)}`;

      if (vineTraveler) {
        const pt = vineSapPath.getPointAtLength(drawnLen);
        const leftPct = (pt.x / 56) * 100;
        const topPct = (pt.y / 600) * 100;
        vineTraveler.style.left = `${leftPct.toFixed(2)}%`;
        vineTraveler.style.top = `${topPct.toFixed(2)}%`;
      }
    }

    // Detect active chapter & sprout leaves that the sap has reached
    let activeChapterIdx = 0;
    const probeY = scrollY + vh * 0.36;
    VINE_CHAPTERS.forEach((chap, idx) => {
      const el = document.querySelector(chap.id);
      if (el) {
        const topDoc = window.scrollY + el.getBoundingClientRect().top;
        if (probeY >= topDoc) {
          activeChapterIdx = idx;
        }
      }
    });

    const activeChap = VINE_CHAPTERS[activeChapterIdx] || VINE_CHAPTERS[0];
    if (podActiveChapter) {
      podActiveChapter.textContent = activeChap.title;
    }

    vineLeafNodes.forEach((node, idx) => {
      const nodeP = Number(node.getAttribute('data-vine-progress') || 0);
      const isSprouted = p + 0.03 >= nodeP || idx <= activeChapterIdx;
      node.classList.toggle('is-sprouted', isSprouted);
      node.classList.toggle('is-current', idx === activeChapterIdx);
    });

    podPetals.forEach((petal, idx) => {
      petal.classList.toggle('is-active', idx === activeChapterIdx);
    });

    if (!reduceMotion) {
      floatVecs.forEach((vec) => {
        const py = Number(vec.getAttribute('data-parallax') || 120) * p;
        const rot = Number(vec.getAttribute('data-rotate') || 60) * p;
        vec.style.transform = `translate3d(0, ${py.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });
    }

    if (whereTunnel) {
      const wRect = whereTunnel.getBoundingClientRect();
      const scrollable = Math.max(1, whereTunnel.offsetHeight - vh);
      const rawP = -wRect.top / scrollable;
      if (rawP >= -0.15 && rawP <= 1.15) {
        setTunnelTarget(Math.max(0, Math.min(1, rawP)) * 2);
      }
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateOrganicScroll);
      }
    },
    { passive: true }
  );

  updateOrganicScroll();
})();
