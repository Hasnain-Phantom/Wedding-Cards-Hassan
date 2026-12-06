(() => {
  gsap.registerPlugin(ScrollTrigger, Observer);

  /* ================================================================== */
  /*  Configuration                                                      */
  /* ================================================================== */
  const EVENT = {
    title: 'Valima — Hassan Arshad',
    start: new Date('2026-12-20T12:00:00+05:00'), // Pakistan Standard Time
    end: new Date('2026-12-20T16:00:00+05:00'),
    venue: 'Al-Rafique Banquet, Near Public School Unit # 2, Latifabad, Hyderabad',
    details: 'Valima ceremony of Hassan Arshad. Gathering 12:00 noon · Lunch 01:00 pm. Hosted by Mr. & Mrs. Amjad Ali Arain.',
  };
  // RSVP backend: the Google Apps Script web app URL (ends in /exec) from
  // rsvp-google-sheet/Code.gs. Until it is set, replies are NOT delivered
  // anywhere — they are only logged in the browser.
  const RSVP_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyAa_4oSCAZ3GrWuDSBz2hplYvjUirWNLJDJIzjrug4VLPK_xk1AmXI3D-hHwrKpb-x4A/exec';

  /* ================================================================== */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app');
  const scroller = $('#scroller');
  const cover = $('#cover');
  const audio = $('#bgm'), musicBtn = $('#musicBtn');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) gsap.globalTimeline.timeScale(4);

  ScrollTrigger.defaults({ scroller });

  // Freeze the "one screen" height in px so the on-screen keyboard (which
  // shrinks the viewport) does not squash every section and jump the scroll.
  let lastW = 0;
  const typing = () => /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '');
  function setVh(force) {
    const w = app.clientWidth, h = app.clientHeight;
    if (!force && typing()) return false;
    if (!force && w === lastW && Math.abs(h - parseFloat(app.style.getPropertyValue('--vh'))) < 1) return false;
    lastW = w;
    app.style.setProperty('--vh', h + 'px');
    return true;
  }
  setVh(true);
  document.addEventListener('focusout', () => setTimeout(() => { if (setVh()) { drawHeroFrame(); ScrollTrigger.refresh(); } }, 400));

  // the hero arch & flowers are drawn to the hero's exact shape so they never distort
  const hero = $('#hero');
  let heroRatio = 0;
  function drawHeroFrame() {
    const r = hero.offsetHeight / hero.offsetWidth;
    if (!r || Math.abs(r - heroRatio) < 0.005) return;
    heroRatio = r;
    const H = Math.round(400 * r);
    $('.hero-frame').innerHTML = ART.heroArch(H);
    $('.hero-flowers').innerHTML = ART.heroFlowers(H);
  }
  drawHeroFrame();
  if (document.fonts) document.fonts.ready.then(drawHeroFrame);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // links
  const gcal = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const calUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent(EVENT.title) +
    '&dates=' + gcal(EVENT.start) + '/' + gcal(EVENT.end) +
    '&details=' + encodeURIComponent(EVENT.details) +
    '&location=' + encodeURIComponent(EVENT.venue);
  $('#saveDate').href = calUrl;
  $('#addCal').href = calUrl;
  $('#heroMap').href = $('#directions').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Al-Rafique Banquet Latifabad Hyderabad');

  /* ================================================================== */
  /*  Music                                                              */
  /* ================================================================== */
  let musicOk = true, wantMusic = true;
  audio.addEventListener('error', () => { musicOk = false; musicBtn.hidden = true; });
  function playMusic(fade = 3) {
    if (!musicOk) return;
    musicBtn.hidden = false;
    const p = audio.play();
    if (p && p.then) {
      p.then(() => { musicBtn.classList.remove('paused'); gsap.fromTo(audio, { volume: 0 }, { volume: 0.75, duration: fade }); })
        .catch(() => musicBtn.classList.add('paused'));
    }
  }
  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audio.paused) { wantMusic = true; playMusic(1); }
    else {
      wantMusic = false;
      musicBtn.classList.add('paused');
      gsap.to(audio, { volume: 0, duration: 0.4, onComplete: () => audio.pause() });
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (!musicOk || musicBtn.hidden) return;
    if (document.hidden) audio.pause();
    else if (wantMusic) audio.play().catch(() => {});
  });

  /* ================================================================== */
  /*  01 · Preloader                                                     */
  /* ================================================================== */
  const pct = { v: 0 }, pctEl = $('#plPct');
  const fontsReady = (document.fonts ? document.fonts.ready : Promise.resolve()).catch(() => {});
  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r)));
  const timeout = new Promise((r) => setTimeout(r, 6000));

  gsap.timeline()
    .fromTo('.pl-arch', { strokeDasharray: 480, strokeDashoffset: 480 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
    .from('.pl-base', { scaleX: 0, transformOrigin: '50% 50%', duration: 1, ease: 'power2.out' }, 0.3)
    .from('.pl-lantern', { y: -30, opacity: 0, duration: 1, ease: 'power2.out' }, 0.4)
    .from('.pl-text, .pl-pct', { opacity: 0, y: 10, stagger: 0.15, duration: 0.8 }, 0.6);
  gsap.to('.pl-glow', { opacity: 0.35, scale: 1.15, transformOrigin: '50% 50%', duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.pl-lantern', { rotation: 4, transformOrigin: '80px 20px', duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  const counter = gsap.to(pct, { v: 90, duration: 2.2, ease: 'power1.out', onUpdate: () => (pctEl.textContent = Math.round(pct.v)) });
  Promise.race([Promise.all([fontsReady, loaded]), timeout]).then(() => {
    const finish = () => gsap.to(pct, {
      v: 100, duration: 0.5, ease: 'power1.inOut',
      onUpdate: () => (pctEl.textContent = Math.round(pct.v)),
      onComplete: hidePreloader,
    });
    counter.isActive() ? counter.eventCallback('onComplete', finish) : finish();
  });
  function hidePreloader() {
    buildScrollScenes();
    gsap.timeline()
      .to('.pl-lantern, .pl-text, .pl-pct', { opacity: 0, y: -16, stagger: 0.08, duration: 0.6, ease: 'power2.in' })
      .to('#preloader', { opacity: 0, duration: 0.8, ease: 'power2.inOut', onComplete: () => $('#preloader').remove() }, '-=0.15')
      .add(coverIntro, '-=0.6');
  }

  /* ================================================================== */
  /*  02 · Cover — tap to open                                           */
  /* ================================================================== */
  let opened = false, sealPulse;
  function coverIntro() {
    gsap.set(cover, { display: 'block', opacity: 1 });
    gsap.timeline()
      .from('.env', { scale: 1.06, duration: 1.6, ease: 'power2.out' })
      .from('.cover .lace', { opacity: 0, scale: 0.85, duration: 1.4, ease: 'power2.out', stagger: 0.12 }, 0)
      .from('.seal', { scale: 0.6, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0.4)
      .from('.tap-text', { opacity: 0, y: 12, duration: 0.9 }, 0.8)
      .add(() => { sealPulse = gsap.to('.seal', { scale: 1.05, duration: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut' }); });
  }
  cover.addEventListener('click', openCover);

  function openCover() {
    if (opened) return;
    opened = true;
    if (sealPulse) sealPulse.kill();
    playMusic();
    const tl = gsap.timeline({ onComplete: afterOpen });
    tl.to('.tap-text', { opacity: 0, duration: 0.3 })
      .to('.seal-glow', { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, 0)
      .to('.seal', { scale: 1, duration: 0.2 }, 0)
      .to('.seal .h1', { xPercent: -10, rotation: -14, duration: 0.35, ease: 'power2.out' }, 0.15)
      .to('.seal .h2', { xPercent: 10, rotation: 14, duration: 0.35, ease: 'power2.out' }, 0.15)
      .to('.env', { scale: 0.92, duration: 0.5, ease: 'power2.out' }, 0.15)
      .to('.cover .lace', { opacity: 0, duration: 0.5 }, 0.2)
      .to('.env-top-wrap', { rotationX: 180, duration: 0.75, ease: 'power2.inOut' }, 0.45)
      .to('.seal-glow', { opacity: 0, duration: 0.6 }, 0.6)
      .to('.seal .h1', { y: '140%', xPercent: -40, rotation: -70, duration: 0.8, ease: 'power2.in' }, 0.7)
      .to('.seal .h2', { y: '160%', xPercent: 40, rotation: 80, duration: 0.8, ease: 'power2.in' }, 0.7)
      .to('.env-left', { xPercent: -100, duration: 0.8, ease: 'power2.inOut' }, 0.85)
      .to('.env-right', { xPercent: 100, duration: 0.8, ease: 'power2.inOut' }, 0.85)
      .to('.env-body', { opacity: 0, duration: 0.6 }, 0.95)
      .to('.env-bottom', { yPercent: 100, duration: 0.85, ease: 'power2.in' }, 1.0)
      .to('.env-top-wrap', { yPercent: -100, duration: 0.7, ease: 'power2.in' }, 1.15)
      .to('.env', { scale: 1, duration: 0.6, ease: 'power2.inOut' }, 1.4)
      .add(heroIntro, 1.7)
      .to(cover, { opacity: 0, duration: 0.7, ease: 'power1.inOut' }, 1.75);
  }
  function afterOpen() {
    gsap.set(cover, { display: 'none' });
    scroller.classList.add('open');
    ScrollTrigger.refresh();
  }
  function resetCover() {
    gsap.set($$('#cover *'), { clearProps: 'all' });
    gsap.set(cover, { clearProps: 'all' });
    opened = false;
  }

  /* ================================================================== */
  /*  03 · Hero                                                          */
  /* ================================================================== */
  let heroTl, swings = [];
  function heroIntro() {
    if (heroTl) heroTl.progress(1).kill();
    swings.forEach((s) => s.kill()); swings = [];
    makePetals();
    heroTl = gsap.timeline();
    heroTl
      .from('.lantern-hang', { yPercent: -100, duration: 1.3, ease: 'power3.out', stagger: 0.12, onComplete: swingLanterns })
      .from('.hero-flowers', { opacity: 0, duration: 1.2 }, 0)
      .from('.bismillah', { opacity: 0, y: 10, duration: 0.9 }, 0.5)
      .from('.invite-line', { opacity: 0, y: 8, duration: 0.8 }, 0.8)
      .fromTo('.name-1 span', { clipPath: 'inset(-80% 100% -60% -30%)' }, { clipPath: 'inset(-80% -30% -60% -30%)', clearProps: 'clipPath', duration: 1.4, ease: 'power1.inOut' }, 1.4)
      .from('.son-line:not(.dau-line), .weds', { opacity: 0, y: 6, stagger: 0.25, duration: 0.6 }, 2.3)
      .fromTo('.name-2 span', { clipPath: 'inset(-80% 100% -60% -30%)' }, { clipPath: 'inset(-80% -30% -60% -30%)', clearProps: 'clipPath', duration: 1.6, ease: 'power1.inOut' }, 2.8)
      .from('.dau-line', { opacity: 0, y: 6, duration: 0.6 }, 3.9)
      .from('.inshallah', { opacity: 0, scale: 0.85, duration: 0.8 }, 4.1)
      .from('.sec-hero .divider', { scaleX: 0, opacity: 0, duration: 0.8, ease: 'power2.out' }, 4.4)
      .from('.on-date, .at-venue, .map-btn, .timings', { opacity: 0, y: 10, stagger: 0.15, duration: 0.6 }, 4.6)
      .from('.scroll-hint', { opacity: 0, duration: 0.8 }, 5.3);
  }
  function swingLanterns() {
    $$('.lantern-hang').forEach((l, i) => {
      swings.push(gsap.fromTo(l, { rotation: i ? -2.5 : 2.5 }, { rotation: i ? 2.5 : -2.5, duration: 2.6 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
    });
  }
  let petalsMade = false;
  function makePetals() {
    if (petalsMade || reduce) return;
    petalsMade = true;
    const box = $('.petals');
    const W = () => app.clientWidth, H = () => app.clientHeight;
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      box.appendChild(p);
      const loop = () => {
        gsap.set(p, { x: Math.random() * W(), y: -20, rotation: Math.random() * 360, scale: 0.6 + Math.random() * 0.7 });
        gsap.timeline({ onComplete: loop })
          .to(p, { y: H() + 30, duration: 9 + Math.random() * 5, ease: 'none' }, 0)
          .to(p, { x: '+=' + (Math.random() * 120 - 60), rotation: '+=' + (200 + Math.random() * 300), duration: 3.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0);
      };
      gsap.delayedCall(Math.random() * 8, loop);
    }
  }

  /* ================================================================== */
  /*  Scroll scenes                                                      */
  /* ================================================================== */
  const once = []; // reveal timelines that replay after "Replay"
  function reveal(trigger, build, start = 'top 62%') {
    const tl = gsap.timeline({ paused: true });
    build(tl);
    const st = ScrollTrigger.create({ trigger, start, onEnter: () => tl.play() });
    once.push({ tl, st });
    return tl;
  }

  const paper = $('.paper'), paperInner = $('.paper-inner');
  function letterHeight() {
    gsap.set(paperInner, { scale: 1, yPercent: -50, top: '50%', transformOrigin: '50% 50%' });
    const natural = paperInner.offsetHeight;
    const rollers = $('.roller-top').offsetHeight * 2 + 24;
    const max = app.clientHeight * 0.9 - rollers;
    const scale = Math.min(1, max / natural);
    gsap.set(paperInner, { scale });
    return natural * scale;
  }

  function buildScrollScenes() {
    /* 04 · parchment: pinned, unrolls with the scroll */
    const unroll = gsap.timeline({
      scrollTrigger: {
        trigger: '#letterTrack', start: 'top top', end: 'bottom bottom', scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    unroll
      .fromTo('.unroll-hint', { opacity: 1, y: 0 }, { opacity: 0, y: 20, duration: 0.12 }, 0)
      .fromTo(paper, { height: 0 }, { height: () => letterHeight(), duration: 1, ease: 'power1.inOut' }, 0.05)
      .fromTo($$('.paper-inner > *:not(.mini-seal)'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.04, duration: 0.25 }, 0.3)
      .fromTo('.mini-seal', { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15, ease: 'power3.in' }, 1.0)
      .to({}, { duration: 0.15 });
    reveal('#letter', (tl) => tl
      .from('.sec-letter .lace', { opacity: 0, scale: 0.85, rotation: (i) => (i % 2 ? 20 : -20), duration: 1.3, ease: 'power3.out', stagger: 0.08 })
      .from('.roller-top', { y: -40, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0.15)
      .from('.roller-bottom', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0.15), 'top 75%');

    /* 05 · families: shutters open */
    reveal('#families', (tl) => tl
      .from('.sec-families .eyebrow', { opacity: 0, y: 10, duration: 0.7 })
      .from('.jharokha', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.15 }, 0.1)
      .to('.sh.l', { rotationY: -115, duration: 1.2, ease: 'power2.inOut', stagger: 0.15 }, 0.9)
      .to('.sh.r', { rotationY: 115, duration: 1.2, ease: 'power2.inOut', stagger: 0.15 }, 0.9)
      .to('.shutters', { opacity: 0, duration: 0.4 }, 1.9)
      .from('.jh-text > *', { opacity: 0, y: 6, stagger: 0.06, duration: 0.5 }, 1.4)
      .from('.amp', { opacity: 0, scale: 0.6, duration: 0.7 }, 1.5)
      .fromTo('.garland', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power1.inOut' }, 1.7)
      .from('.request', { opacity: 0, y: 10, duration: 0.8 }, 2.3)
      .fromTo('.fam-names span', { clipPath: 'inset(-80% 100% -60% -30%)' }, { clipPath: 'inset(-80% -30% -60% -30%)', clearProps: 'clipPath', duration: 1.5, ease: 'power1.inOut' }, 2.7)
      .from('.son-of', { opacity: 0, duration: 0.7 }, 3.6));

    /* 06 · celebrations */
    reveal('#events', (tl) => tl
      .from('.sec-events .lace', { opacity: 0, scale: 0.85, duration: 1.2, ease: 'power3.out', stagger: 0.06 })
      .from('.sec-events .eyebrow, .sec-events .title', { opacity: 0, y: 12, stagger: 0.12, duration: 0.8 }, 0.1)
      .from('.event-card', { y: 50, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, 0.3)
      .add(() => animateCardContent(cards[slide]), 0.7)
      .from('.dots', { opacity: 0, duration: 0.6 }, 1));

    /* 07 · countdown */
    reveal('#count', (tl) => tl
      .add(() => { if (!scratchDone) paintGold(); }, 0)
      .from('.strings', { yPercent: -40, opacity: 0, duration: 1.3, ease: 'power3.out' }, 0)
      .from('.sec-count .eyebrow, .sec-count .title', { opacity: 0, y: 12, stagger: 0.12, duration: 0.8 }, 0.2)
      .from('.heart', { scale: 0.7, opacity: 0, duration: 1, ease: 'power3.out' }, 0.5)
      .from('.corner-flower', { opacity: 0, x: (i) => (i ? 20 : -20), duration: 0.9 }, 0.8)
      .add(() => startScratchDemo(), 1.3)
      .from('.sec-count .btn', { opacity: 0, y: 12, duration: 0.7 }, 1.4));

    /* 08 · RSVP */
    reveal('#rsvp', (tl) => tl
      .from('.sec-rsvp .lace', { opacity: 0, scale: 0.85, duration: 1.2, ease: 'power3.out', stagger: 0.06 })
      .from('.sec-rsvp .eyebrow, .sec-rsvp .title', { opacity: 0, y: 12, stagger: 0.12, duration: 0.8 }, 0.1)
      .fromTo('.rsvp-card', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% -5% 0%)', duration: 1.4, ease: 'power2.inOut' }, 0.4)
      .from('.quill', { x: 60, y: -30, rotation: 20, opacity: 0, duration: 1.1, ease: 'power3.out' }, 1.2)
      .from('.rc-corner', { scale: 0, opacity: 0, stagger: 0.08, duration: 0.5 }, 1.2)
      .add(() => gsap.set('.rsvp-card', { clipPath: 'none' })));
    reveal('.stationery', (tl) => tl.from('.stationery', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }), 'top 90%');

    /* 09 · closing */
    reveal('#outro', (tl) => tl
      .from('.moon', { y: 30, opacity: 0, rotation: -20, duration: 1.3, ease: 'power3.out' })
      .from('.float-lantern', { y: 40, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'power2.out' }, 0.1)
      .from('.dua', { opacity: 0, y: 12, duration: 1 }, 0.3)
      .from('.dua-tr, .outro-ref', { opacity: 0, stagger: 0.2, duration: 0.9 }, 0.7)
      .from('.outro-msg', { opacity: 0, y: 8, duration: 0.8 }, 1.0)
      .from('.sec-outro .divider', { scaleX: 0, duration: 0.8 }, 0.9)
      .from('.sec-outro .sign-pre', { opacity: 0, duration: 0.7 }, 1.3)
      .fromTo('.outro-sign', { clipPath: 'inset(-80% 100% -60% -30%)' }, { clipPath: 'inset(-80% -30% -60% -30%)', clearProps: 'clipPath', duration: 1.4, ease: 'power1.inOut' }, 1.5)
      .from('.outro-family', { opacity: 0, y: 6, duration: 0.7 }, 2.4)
      .from('.lantern-btn', { opacity: 0, y: 10, duration: 0.7 }, 2.6)
      .add(() => { releaseLantern(0); releaseLantern(0.9); }, 1.6), 'top 65%');
    gsap.fromTo('.outro-mosque', { yPercent: 18 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#outro', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    $$('.float-lantern').forEach((l, i) => gsap.to(l, { y: -14 - i * 3, rotation: i % 2 ? 3 : -3, duration: 2.4 + i * 0.5, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
    reveal('.sec-footer', (tl) => tl.from('.sec-footer > *', { opacity: 0, y: 12, stagger: 0.12, duration: 0.7 }), 'top 95%');
  }

  /* ================================================================== */
  /*  06 · Card slider                                                   */
  /* ================================================================== */
  const track = $('#track'), cards = $$('.event-card'), dots = $$('#dots i');
  let slide = 0;
  function slideX(i) {
    const c = cards[i];
    return -(c.offsetLeft - (app.clientWidth - c.offsetWidth) / 2);
  }
  function animateCardContent(card) {
    gsap.fromTo(card.querySelector('.ev-art'), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' });
    gsap.fromTo(card.querySelectorAll('.ev-body > *'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.5, delay: 0.2 });
  }
  function goSlide(i, animate = true) {
    const nextI = Math.max(0, Math.min(cards.length - 1, i));
    const changed = nextI !== slide;
    slide = nextI;
    gsap.to(track, { x: slideX(slide), duration: animate ? 0.75 : 0, ease: 'power3.out' });
    dots.forEach((d, k) => d.classList.toggle('on', k === slide));
    if (changed && animate) animateCardContent(cards[slide]);
  }
  Observer.create({
    target: $('#carousel'), type: 'touch,pointer', tolerance: 20, lockAxis: true, dragMinimum: 5,
    onLeft: () => goSlide(slide + 1),
    onRight: () => goSlide(slide - 1),
  });
  dots.forEach((d, k) => d.addEventListener('click', () => goSlide(k)));
  requestAnimationFrame(() => goSlide(0, false));

  /* ================================================================== */
  /*  07 · Scratch heart + countdown                                     */
  /* ================================================================== */
  const canvas = $('#scratch');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let scratchDone = false, totalPx = 0, scratching = false, last = null, moves = 0;
  function paintGold() {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    const w = canvas.width, h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.scale(w / 200, h / 180);
    const heart = new Path2D(window.HEART_PATH);
    const g = ctx.createLinearGradient(0, 0, 200, 180);
    g.addColorStop(0, '#f7e199'); g.addColorStop(0.25, '#d4a440'); g.addColorStop(0.5, '#f5d77e');
    g.addColorStop(0.75, '#b98a2c'); g.addColorStop(1, '#e8c56a');
    ctx.fillStyle = g;
    ctx.fill(heart);
    ctx.clip(heart);
    for (let i = 0; i < 520; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,248,210,.22)' : 'rgba(120,80,10,.16)';
      ctx.beginPath();
      ctx.arc(Math.random() * 200, Math.random() * 180, Math.random() * 3.2 + 0.4, 0, 7);
      ctx.fill();
    }
    ctx.restore();
    const data = ctx.getImageData(0, 0, w, h).data;
    totalPx = 0;
    for (let i = 3; i < data.length; i += 64) if (data[i] > 0) totalPx++;
  }
  function scratchAt(x, y) {
    const r = canvas.getBoundingClientRect();
    const k = canvas.width / r.width;
    const px = (x - r.left) * k, py = (y - r.top) * k;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineWidth = 34 * k;
    ctx.beginPath();
    ctx.moveTo(last ? last[0] : px - 0.1, last ? last[1] : py);
    ctx.lineTo(px, py);
    ctx.stroke();
    last = [px, py];
    if (++moves % 8 === 0) checkScratch();
  }
  function checkScratch() {
    if (scratchDone || !totalPx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let left = 0;
    for (let i = 3; i < data.length; i += 64) if (data[i] > 0) left++;
    if (left / totalPx < 0.5) revealHeart();
  }
  function revealHeart() {
    scratchDone = true;
    $('.scratch-hint').textContent = 'Insha’Allah, see you there';
    gsap.timeline()
      .to(canvas, { opacity: 0, duration: 0.8, ease: 'power2.out' })
      .fromTo('.heart-under > *', { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.18, duration: 0.6, ease: 'power2.out' }, 0.2)
      .fromTo('.heart', { scale: 1 }, { scale: 1.05, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.7)
      .from('.scratch-hint', { opacity: 0, y: 6, duration: 0.6 }, 0.9)
      .set('#cdReveal', { visibility: 'visible' }, 1.4)
      .from('.cd-head', { opacity: 0, y: 10, duration: 0.6 }, 1.4)
      .from('.cd', { rotationX: -90, opacity: 0, transformOrigin: '50% 0%', stagger: 0.12, duration: 0.7, ease: 'power2.out' }, 1.6);
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (scratchDone) return;
    stopScratchDemo();
    scratching = true; last = null;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });
  canvas.addEventListener('pointermove', (e) => { if (scratching && !scratchDone) scratchAt(e.clientX, e.clientY); });
  const endScratch = () => { scratching = false; last = null; checkScratch(); };
  canvas.addEventListener('pointerup', endScratch);
  canvas.addEventListener('pointercancel', endScratch);
  /* demo: a hand shows how to scratch the heart until the guest touches it */
  let demoTl = null;
  const demo = $('.scratch-demo');
  const trails = [demo.querySelector('.sd-trail')];
  while (trails.length < 3) { const t = trails[0].cloneNode(); demo.insertBefore(t, trails[0]); trails.push(t); }
  function startScratchDemo() {
    if (scratchDone) return;
    stopScratchDemo(true);
    const heartEl = $('.heart'), w = heartEl.offsetWidth, h = heartEl.offsetHeight;
    const hand = $('.sd-hand'), ripple = $('.sd-ripple');
    const strokes = [[0.24, 0.34, 0.76, 0.34], [0.28, 0.5, 0.72, 0.5], [0.37, 0.65, 0.63, 0.65]];
    gsap.set(trails, { opacity: 0, width: 0, yPercent: -50 });
    demoTl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
    demoTl.set(hand, { x: w * 0.62, y: h * 1.02, opacity: 0, scale: 1, rotation: -6 }, 0)
      .to(demo, { opacity: 1, duration: 0.3 }, 0)
      .to(hand, { opacity: 1, duration: 0.4 }, 0);
    let t = 0.15;
    strokes.forEach(([x1, y1, x2, y2], i) => {
      const trail = trails[i];
      demoTl.to(hand, { x: w * x1, y: h * y1, duration: 0.5, ease: 'power2.inOut' }, t);
      t += 0.5;
      demoTl.to(hand, { scale: 0.9, duration: 0.12, ease: 'power1.out' }, t)
        .fromTo(ripple, { scale: 0.4, opacity: 0.95 }, { scale: 1.4, opacity: 0, duration: 0.6, ease: 'power1.out' }, t)
        .set(trail, { x: w * x1, y: h * y1, width: 0, opacity: 1 }, t)
        .to(hand, { x: w * x2, y: h * y2, duration: 0.75, ease: 'sine.inOut' }, t + 0.1)
        .to(hand, { rotation: 6, duration: 0.375, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t + 0.1)
        .to(trail, { width: w * (x2 - x1), duration: 0.75, ease: 'sine.inOut' }, t + 0.1)
        .to(hand, { scale: 1, duration: 0.15 }, t + 0.85);
      t += 0.9;
    });
    demoTl.to(trails, { opacity: 0, duration: 0.6, stagger: 0.1 }, t)
      .to(hand, { opacity: 0, y: '+=' + h * 0.12, duration: 0.5, ease: 'power1.in' }, t + 0.1);
  }
  function stopScratchDemo(instant) {
    if (demoTl) { demoTl.kill(); demoTl = null; }
    gsap.to(demo, { opacity: 0, duration: instant ? 0 : 0.35, overwrite: true });
  }

  function resetScratch() {
    stopScratchDemo(true);
    scratchDone = false;
    gsap.set('#cdReveal', { visibility: 'hidden' });
    gsap.set('.heart-under > *, .cd, .cd-head', { clearProps: 'all' });
    gsap.set(canvas, { opacity: 1 });
    $('.scratch-hint').textContent = '';
    paintGold();
  }

  const cd = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
  function tick() {
    let t = Math.max(0, EVENT.start - Date.now()) / 1000;
    const d = Math.floor(t / 86400); t -= d * 86400;
    const h = Math.floor(t / 3600); t -= h * 3600;
    const m = Math.floor(t / 60), s = Math.floor(t - m * 60);
    cd.d.textContent = pad(d); cd.h.textContent = pad(h); cd.m.textContent = pad(m); cd.s.textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);

  /* ================================================================== */
  /*  08 · RSVP form                                                     */
  /* ================================================================== */
  const form = $('#rsvpForm'), status = $('#rsvpStatus');
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const showErr = (k, msg) => { const el = $(`.rc-err[data-for="${k}"]`); if (el) el.textContent = msg; };
  form.elements.name.addEventListener('input', () => showErr('name', ''));
  form.elements.note.addEventListener('input', () => showErr('note', ''));

  // The card shrinks into a letter, slides into an envelope, the flap closes,
  // the seal is stamped, then the thank-you note unfolds in its place.
  // Only transforms & opacity are animated, so it stays smooth on phones.
  function foldIntoEnvelope() {
    if (document.activeElement) document.activeElement.blur();
    const stage = $('#rsvpStage'), env = $('#rsvpEnv'), thanks = $('#rsvpThanks');
    const letter = $('.re-letter'), flap = $('.re-flap');
    const startH = stage.offsetHeight;
    gsap.set(stage, { height: startH });

    // bring the top of the card into view first
    const targetScroll = scroller.scrollTop + stage.getBoundingClientRect().top - app.getBoundingClientRect().top - 70;

    const fw = form.offsetWidth, fh = form.offsetHeight;
    const ew = env.offsetWidth, eh = env.offsetHeight;
    const visible = Math.min(startH, app.clientHeight - 70);
    const envTop = Math.max(eh * 0.75, (visible - eh) / 2 + eh * 0.2);
    const envLeft = (stage.offsetWidth - ew) / 2;
    // the letter inside the envelope (matches .re-letter's inset 8% 6% 6%)
    const lx = envLeft + ew * 0.06, lw = ew * 0.88, lh = eh * 0.86;
    const lift = -eh * 0.62; // how far above its pocket the letter starts
    const ly = envTop + eh * 0.08 + lift;

    gsap.set(env, { top: envTop, visibility: 'visible', opacity: 0 });
    gsap.set(flap, { rotationX: 180, zIndex: 1 });
    gsap.set(letter, { y: lift, opacity: 0, zIndex: 2 });
    gsap.set('.re-front', { zIndex: 3 });
    gsap.set('.re-seal', { opacity: 0, zIndex: 5 });
    gsap.set(form, { willChange: 'transform', transformOrigin: '0 0' });

    gsap.timeline({ defaults: { overwrite: 'auto' } })
      .to(scroller, { scrollTop: targetScroll, duration: 0.7, ease: 'power2.inOut' }, 0)
      .to(form.children, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 0)
      // card → letter
      .to(form, { x: lx, y: ly, scaleX: lw / fw, scaleY: lh / fh, duration: 0.9, ease: 'power3.inOut' }, 0.3)
      .to(env, { opacity: 1, duration: 0.5, ease: 'power1.out' }, 0.75)
      .set(letter, { opacity: 1 }, 1.2)
      .set(form, { opacity: 0 }, 1.2)
      // letter slides into its pocket
      .to(letter, { y: 0, duration: 0.65, ease: 'power2.inOut' }, 1.25)
      // flap closes over it, then the seal is pressed on
      .set(flap, { zIndex: 4 }, 1.95)
      .fromTo(flap, { rotationX: 180 }, { rotationX: 0, duration: 0.6, ease: 'power2.inOut', immediateRender: false }, 1.9)
      .fromTo('.re-seal', { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'power3.in' }, 2.45)
      .to(env, { scale: 1.035, duration: 0.14, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2.78)
      // envelope floats away, thank-you note opens
      .to(env, { y: -50, opacity: 0, scale: 0.92, duration: 0.7, ease: 'power2.in' }, 3.25)
      .add(() => {
        form.hidden = true;
        thanks.hidden = false;
        gsap.set(stage, { height: 'auto' });
        const endH = stage.offsetHeight;
        gsap.set(stage, { height: startH });
        gsap.to(stage, { height: endH, duration: 0.7, ease: 'power2.inOut', onComplete: () => { gsap.set(stage, { clearProps: 'height' }); ScrollTrigger.refresh(); } });
      }, 3.75)
      .fromTo(thanks, { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' }, 3.8)
      .from('.rsvp-thanks > :not(.rc-corner)', { opacity: 0, y: 10, stagger: 0.09, duration: 0.5, ease: 'power2.out' }, 4.0)
      .add(() => { env.style.visibility = 'hidden'; });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const note = form.elements.note.value.trim();
    let ok = true;
    if (name.length < 2) { showErr('name', 'Please write your name'); ok = false; }
    if (note.length < 2) { showErr('note', 'Please write a few words for Hassan'); ok = false; }
    if (!ok) { gsap.fromTo('.rsvp-card', { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' }); return; }

    const payload = { name, note, event: 'Valima', submittedAt: new Date().toISOString() };
    const btn = form.querySelector('.seal-send');
    btn.disabled = true;
    status.textContent = 'Sealing your letter…';
    try {
      if (RSVP_ENDPOINT) {
        // text/plain keeps this a "simple" request, which Google Apps Script web apps accept cross-origin
        const res = await fetch(RSVP_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const reply = await res.json().catch(() => ({}));
        if (reply.ok === false) throw new Error(reply.error || 'Rejected');
      } else {
        console.warn('[RSVP] No RSVP_ENDPOINT configured — note not delivered:', payload);
        await new Promise((r) => setTimeout(r, 600));
      }
      form.classList.add('sent');
      status.textContent = '';
      $('#thMsg').innerHTML = `Jazak Allah khair, <b>${esc(name)}</b>! Your beautiful words have been sealed with love and delivered to Hassan Arshad. ` +
        'Thank you for sharing in our joy — your duas mean the world to us, and we look forward to celebrating together, Insha’Allah.';
      foldIntoEnvelope();
    } catch (err) {
      btn.disabled = false;
      status.textContent = 'Sorry, your letter could not be sent. Please try again.';
    }
  });

  /* ================================================================== */
  /*  09 · Lanterns                                                      */
  /* ================================================================== */
  const sky = $('#skyLanterns'), outro = $('#outro');
  function releaseLantern(delay = 0) {
    const l = document.createElement('div');
    l.className = 'sky-lantern';
    l.innerHTML = window.ART.lantern();
    const W = outro.clientWidth;
    const btn = $('#releaseBtn');
    const startY = btn.offsetTop - btn.offsetHeight * 2.4;
    l.style.left = W * (0.3 + Math.random() * 0.4) + 'px';
    l.style.top = startY + 'px';
    sky.appendChild(l);
    const rise = startY - outro.clientHeight * 0.02;
    const dur = 6 + Math.random() * 2;
    gsap.timeline({ delay, onComplete: () => l.remove() })
      .fromTo(l, { scale: 0.4, opacity: 0 }, { scale: 1.15, opacity: 1, duration: 0.9, ease: 'back.out(1.6)' })
      .to(l, { y: -rise, x: (Math.random() - 0.5) * W * 0.35, scale: 0.35, duration: dur, ease: 'sine.in' }, 0.3)
      .to(l, { rotation: 6, duration: 1.3, yoyo: true, repeat: Math.ceil(dur / 1.3), ease: 'sine.inOut' }, 0)
      .to(l, { opacity: 0, duration: 1.6 }, dur - 1.3);
  }
  $('#releaseBtn').addEventListener('click', () => {
    releaseLantern();
    gsap.fromTo('#releaseBtn', { scale: 0.95 }, { scale: 1, duration: 0.4, ease: 'power2.out' });
  });

  const stars = $('.stars');
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.style.left = 6 + Math.random() * 88 + '%';
    s.style.top = 6 + Math.random() * 85 + '%';
    stars.appendChild(s);
    gsap.fromTo(s, { scale: 0.3, opacity: 0.3 }, { scale: 1 + Math.random() * 0.4, opacity: 1, duration: 1 + Math.random() * 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: Math.random() * 2 });
  }

  /* ================================================================== */
  /*  10 · Replay                                                        */
  /* ================================================================== */
  $('#replayBtn').addEventListener('click', () => {
    gsap.to(app, {
      opacity: 0, duration: 0.6, ease: 'power2.in',
      onComplete() {
        scroller.classList.remove('open');
        scroller.scrollTop = 0;
        ScrollTrigger.update();
        once.forEach(({ tl }) => tl.pause(0));
        gsap.set('.sh', { clearProps: 'transform' });
        gsap.set('.shutters', { opacity: 1 });
        goSlide(0, false);
        resetScratch();
        resetCover();
        drawHeroFrame();
        gsap.to(app, { opacity: 1, duration: 0.6 });
        coverIntro();
      },
    });
  });

  /* ================================================================== */
  /*  Credit → Instagram app (falls back to the website)                 */
  /* ================================================================== */
  const IG_USER = 'hii.hasnain';
  const IG_WEB = 'https://www.instagram.com/' + IG_USER + '/';
  $('#credit').addEventListener('click', (e) => {
    const ua = navigator.userAgent || '';
    const android = /Android/i.test(ua);
    const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!android && !ios) return; // computers: normal link in a new tab
    e.preventDefault();
    if (android) {
      // Android intent: opens the Instagram app, or the website if it is not installed
      location.href = 'intent://instagram.com/_u/' + IG_USER + '/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=' + encodeURIComponent(IG_WEB) + ';end';
      return;
    }
    // iPhone: try the app; if the page is still showing shortly after, open the website instead
    let left = false;
    const onHide = () => { left = true; };
    document.addEventListener('visibilitychange', onHide, { once: true });
    addEventListener('pagehide', onHide, { once: true });
    location.href = 'instagram://user?username=' + IG_USER;
    setTimeout(() => { if (!left && !document.hidden) location.href = IG_WEB; }, 1400);
  });

  addEventListener('resize', () => {
    if (setVh()) { drawHeroFrame(); ScrollTrigger.refresh(); }
    goSlide(slide, false);
    if (!scratchDone) paintGold();
  });

  // tiny test hook for previews: window.__inv.open()
  window.__inv = { open: openCover, goSlide };
})();
