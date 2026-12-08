(() => {
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // ==========================================================================
  // 1. Dual Atmosphere Switcher: Alabaster Paper (default) <-> Warm Charcoal
  // ==========================================================================
  const themeBtn = document.querySelector('#theme-toggle');
  const themeText = document.querySelector('#theme-toggle-text');
  const metaTheme = document.querySelector('#meta-theme-color');
  const themeListeners = [];

  function applyTheme(mode, persist = false) {
    const theme = mode === 'cosmos' ? 'cosmos' : 'paper';
    root.dataset.theme = theme;
    if (metaTheme) metaTheme.setAttribute('content', theme === 'cosmos' ? '#141211' : '#faf8f5');
    if (themeBtn && themeText) {
      themeText.textContent = theme === 'cosmos' ? themeBtn.dataset.light : themeBtn.dataset.dark;
      themeBtn.setAttribute('aria-pressed', String(theme === 'cosmos'));
    }
    if (persist) {
      try { localStorage.setItem('yd-theme-v2', theme); } catch {}
    }
    themeListeners.forEach(fn => fn(theme));
  }
  applyTheme(root.dataset.theme || 'paper', false);
  themeBtn?.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'cosmos' ? 'paper' : 'cosmos', true);
  });

  // ==========================================================================
  // 2. Full-Viewport Deep-Space Starfield & Boltzmann Shooting-Star Canvas
  // ==========================================================================
  const cosmosCanvas = document.querySelector('#cosmos-canvas');
  if (cosmosCanvas) {
    const cctx = cosmosCanvas.getContext('2d');
    let cw = window.innerWidth;
    let ch = window.innerHeight;
    let cdpr = 1;
    const stars = [];
    const STAR_COUNT = 115;
    let meteor = null;
    let nextMeteorAt = 240;
    let tick = 0;

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        z: 0.25 + Math.random() * 0.75,
        r: Math.random() < 0.12 ? 1.7 : (Math.random() < 0.4 ? 1.15 : 0.7),
        crimson: i % 9 === 0,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.02
      });
    }

    function resizeCosmos() {
      cw = window.innerWidth;
      ch = window.innerHeight;
      cdpr = Math.min(window.devicePixelRatio || 1, 2);
      cosmosCanvas.width = Math.round(cw * cdpr);
      cosmosCanvas.height = Math.round(ch * cdpr);
      cctx.setTransform(cdpr, 0, 0, cdpr, 0, 0);
      drawCosmos();
    }

    function drawCosmos() {
      cctx.clearRect(0, 0, cw, ch);
      const isCosmos = root.dataset.theme === 'cosmos';
      if (!isCosmos) return;
      const scrollY = window.scrollY || 0;

      for (const s of stars) {
        const px = s.x * cw;
        const py = ((s.y * ch - scrollY * 0.12 * s.z) % ch + ch) % ch;
        const twinkle = reducedMotion.matches ? 0.75 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(tick * s.speed + s.phase));

        cctx.fillStyle = s.crimson
          ? `rgba(217, 122, 106, ${(twinkle * 0.65).toFixed(3)})`
          : `rgba(239, 234, 230, ${(twinkle * 0.42 * s.z).toFixed(3)})`;
        cctx.beginPath();
        cctx.arc(px, py, s.r, 0, Math.PI * 2);
        cctx.fill();
      }

      if (!reducedMotion.matches) {
        if (!meteor && tick > nextMeteorAt) {
          meteor = {
            x: cw * (0.15 + Math.random() * 0.65),
            y: ch * (0.06 + Math.random() * 0.32),
            vx: 6.5 + Math.random() * 3,
            vy: 2.8 + Math.random() * 1.8,
            life: 0,
            maxLife: 42
          };
        }
        if (meteor) {
          meteor.x += meteor.vx;
          meteor.y += meteor.vy;
          meteor.life++;
          const alpha = Math.sin((meteor.life / meteor.maxLife) * Math.PI) * 0.55;
          const grad = cctx.createLinearGradient(
            meteor.x,
            meteor.y,
            meteor.x - meteor.vx * 11,
            meteor.y - meteor.vy * 11
          );
          grad.addColorStop(0, `rgba(239, 234, 230, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.4, `rgba(217, 122, 106, ${(alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(217, 122, 106, 0)');
          cctx.strokeStyle = grad;
          cctx.lineWidth = 1.2;
          cctx.beginPath();
          cctx.moveTo(meteor.x, meteor.y);
          cctx.lineTo(meteor.x - meteor.vx * 11, meteor.y - meteor.vy * 11);
          cctx.stroke();
          if (meteor.life >= meteor.maxLife) {
            meteor = null;
            nextMeteorAt = tick + 360 + Math.random() * 360;
          }
        }
      }
    }

    themeListeners.push(() => drawCosmos());

    function stepCosmos() {
      if (document.hidden || reducedMotion.matches) return;
      tick++;
      drawCosmos();
      requestAnimationFrame(stepCosmos);
    }

    window.addEventListener('resize', resizeCosmos, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !reducedMotion.matches) requestAnimationFrame(stepCosmos);
    });
    resizeCosmos();
    if (!reducedMotion.matches) requestAnimationFrame(stepCosmos);
  }

  // ==========================================================================
  // 3. Navigation & Mobile Menu
  // ==========================================================================
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  function closeMenu() {
    if (!menu) return;
    menu.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('is-open');
  }
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  matchMedia('(min-width:1121px)').addEventListener('change', e => { if (e.matches) closeMenu(); });
  document.addEventListener('click', e => {
    if (menu?.getAttribute('aria-expanded') === 'true' && !e.target.closest('.site-header')) closeMenu();
  });

  // ==========================================================================
  // 4. High-Intensity 3D Perspective Universe Engine (#latent-canvas)
  //    Modes: 'data' (3D Hyper-Lattice) | 'models' (3D Spiral Galaxy) | 'agents' (3D Dyson Sphere)
  // ==========================================================================
  const tabs = [...document.querySelectorAll('[data-layer]')];
  const visual = document.querySelector('.research-visual');
  const stageCode = document.querySelector('#visual-stage-code');
  const telemetryEl = document.querySelector('#stage-telemetry');
  let activeMode = visual?.dataset.active || 'models';
  let renderStaticUniverse = null;

  function selectLayer(tab, focus = false) {
    const key = tab.dataset.layer;
    activeMode = key;
    tabs.forEach(t => {
      t.setAttribute('aria-selected', String(t === tab));
      t.tabIndex = t === tab ? 0 : -1;
    });
    if (visual) visual.dataset.active = key;
    if (stageCode && tab.dataset.stage) stageCode.textContent = tab.dataset.stage;
    const kickerEl = document.querySelector('#loop-kicker');
    const descEl = document.querySelector('#loop-description');
    const linkEl = document.querySelector('#loop-link');
    const panelEl = document.querySelector('#loop-panel');
    if (kickerEl) kickerEl.textContent = tab.dataset.kicker;
    if (descEl) descEl.textContent = tab.dataset.description;
    if (linkEl) {
      linkEl.textContent = tab.dataset.link + ' ↗';
      linkEl.href = tab.dataset.href;
    }
    if (panelEl) panelEl.setAttribute('aria-labelledby', tab.id);
    if (focus) tab.focus();
    if (renderStaticUniverse && reducedMotion.matches) renderStaticUniverse();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectLayer(tab));
    tab.addEventListener('keydown', e => {
      let next;
      if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {
        e.preventDefault();
        selectLayer(tabs[next], true);
      }
    });
  });

  document.querySelectorAll('[data-node-target]').forEach(node => {
    node.addEventListener('click', () => {
      const targetTab = tabs.find(t => t.dataset.layer === node.dataset.nodeTarget);
      if (targetTab) selectLayer(targetTab);
    });
  });

  const initialSelected = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
  if (initialSelected) selectLayer(initialSelected);

  const canvas = document.querySelector('#latent-canvas');
  const stage = document.querySelector('#network-stage');
  if (canvas && stage) {
    const ctx = canvas.getContext('2d');
    const N = 220;
    const nodes = [];
    let width = 520;
    let height = 400;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    let time = 0;

    // 3D Camera Angles (interactive drag + gentle autonomous precession)
    let rotY = 0.42;
    let rotX = 0.48;
    let velY = 0;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N;
      const golden = i * 2.399963229728653;
      nodes.push({
        i,
        u,
        golden,
        x: 0,
        y: 0,
        z: 0,
        hot: i % 5 === 0,
        core: i < 24
      });
    }

    function target3D(p, t) {
      if (activeMode === 'data') {
        // 3D Spatial R-Tree Hyper-Lattice (6 x 6 x 6 Tensor Cube)
        const idx = p.i % 216;
        const ix = (idx % 6) - 2.5;
        const iy = (Math.floor(idx / 6) % 6) - 2.5;
        const iz = (Math.floor(idx / 36) % 6) - 2.5;
        const spacing = 36;
        const pulse = Math.sin(t * 1.6 + ix * 0.7 + iz * 0.7) * 4;
        return {
          x: ix * spacing,
          y: iy * spacing + pulse,
          z: iz * spacing
        };
      }

      if (activeMode === 'models') {
        // 3D Logarithmic Spiral Galaxy & Neural Accretion Core
        if (p.i < 26) {
          const phi = Math.acos(1 - 2 * ((p.i + 0.5) / 26));
          const theta = p.golden + t * 0.9;
          const r = 22 + Math.sin(t * 2 + p.i) * 3;
          return {
            x: r * Math.sin(phi) * Math.cos(theta),
            y: r * Math.cos(phi) * 0.75,
            z: r * Math.sin(phi) * Math.sin(theta)
          };
        }
        const arm = p.i % 3;
        const radNorm = Math.pow((p.i - 26) / (N - 26), 0.72);
        const radius = 26 + radNorm * 138;
        const swirl = radNorm * 4.6 + (arm * Math.PI * 2) / 3 - t * 0.45;
        const spread = Math.sin(p.golden * 3) * (10 + radNorm * 14);
        const verticalWave = Math.cos(radNorm * 6 - t * 1.1 + arm) * 16 * (1 - radNorm * 0.45);
        return {
          x: Math.cos(swirl) * radius + Math.cos(p.golden) * spread * 0.4,
          y: verticalWave,
          z: Math.sin(swirl) * radius + Math.sin(p.golden) * spread * 0.4
        };
      }

      // 'agents': Sovereign Human Core + 3 Inclined Gyroscopic Dyson Orbits
      if (p.i < 34) {
        const phi = Math.acos(1 - 2 * ((p.i + 0.5) / 34));
        const theta = p.golden - t * 0.7;
        const r = 28;
        return {
          x: r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.cos(phi),
          z: r * Math.sin(phi) * Math.sin(theta)
        };
      }
      const ring = p.i % 3;
      const tiltX = ring === 0 ? 0.35 : (ring === 1 ? -0.85 : 0.95);
      const tiltZ = ring === 0 ? -0.45 : (ring === 1 ? 0.55 : 0.25);
      const phase = ((p.i - 34) / (N - 34)) * Math.PI * 6 + t * (0.75 + ring * 0.18);
      const rOrbit = 108 + ring * 20;
      let ox = Math.cos(phase) * rOrbit;
      let oy = Math.sin(phase) * rOrbit * 0.24;
      let oz = Math.sin(phase) * rOrbit;
      // Rotate ring by tiltX and tiltZ
      const y1 = oy * Math.cos(tiltX) - oz * Math.sin(tiltX);
      const z1 = oy * Math.sin(tiltX) + oz * Math.cos(tiltX);
      const x2 = ox * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
      const y2 = ox * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
      return { x: x2, y: y2, z: z1 };
    }

    function resizeStage() {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion.matches) drawUniverse(0, true);
    }

    function drawUniverse(dt, instant = false) {
      time += dt;
      if (!dragging && !reducedMotion.matches) {
        rotY += 0.0042 + velY;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
        velY *= 0.92;
        velX *= 0.92;
      }
      if (telemetryEl) {
        const norm = (((rotY % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)).toFixed(2);
        telemetryEl.textContent = `θ = ${norm} rad`;
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.49;
      const scaleFactor = Math.min(width / 520, height / 400);
      const fov = 360;

      // Central core glow (theme-aware muted terracotta)
      const isDark = root.dataset.theme === 'cosmos';
      const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 155 * scaleFactor);
      if (isDark) {
        coreGlow.addColorStop(0, 'rgba(217, 122, 106, 0.18)');
        coreGlow.addColorStop(0.45, 'rgba(168, 74, 59, 0.06)');
        coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        coreGlow.addColorStop(0, 'rgba(168, 74, 59, 0.11)');
        coreGlow.addColorStop(0.45, 'rgba(168, 74, 59, 0.03)');
        coreGlow.addColorStop(1, 'rgba(250, 248, 245, 0)');
      }
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = [];
      for (const p of nodes) {
        const tgt = target3D(p, time);
        if (instant || reducedMotion.matches) {
          p.x = tgt.x;
          p.y = tgt.y;
          p.z = tgt.z;
        } else {
          p.x += (tgt.x - p.x) * 0.085;
          p.y += (tgt.y - p.y) * 0.085;
          p.z += (tgt.z - p.z) * 0.085;
        }

        // Rotate Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const persp = fov / (fov + z2 + 120);
        projected.push({
          sx: cx + x1 * persp * scaleFactor,
          sy: cy + y2 * persp * scaleFactor,
          z: z2,
          persp,
          hot: p.hot,
          core: p.core
        });
      }

      ctx.save();
      if (isDark) ctx.globalCompositeOperation = 'lighter';

      const maxLink = 46 * scaleFactor;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < N; i += 2) {
        const a = projected[i];
        for (let j = i + 1; j < N; j += 3) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          if (Math.abs(dx) > maxLink || Math.abs(dy) > maxLink) continue;
          const d = Math.hypot(dx, dy);
          if (d < maxLink) {
            const alpha = (1 - d / maxLink) * (isDark ? 0.19 : 0.16) * a.persp;
            ctx.strokeStyle = isDark
              ? `rgba(217, 122, 106, ${alpha.toFixed(3)})`
              : `rgba(168, 74, 59, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      projected.sort((a, b) => b.z - a.z);
      for (const pt of projected) {
        const depthAlpha = Math.max(0.18, Math.min(1, pt.persp * 1.1));
        const r = (pt.core ? 2.4 : (pt.hot ? 2.0 : 1.3)) * pt.persp;

        if (pt.hot || pt.core) {
          ctx.fillStyle = isDark
            ? `rgba(217, 122, 106, ${(depthAlpha * 0.18).toFixed(3)})`
            : `rgba(168, 74, 59, ${(depthAlpha * 0.12).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        if (isDark) {
          ctx.fillStyle = pt.core
            ? `rgba(239, 234, 230, ${depthAlpha.toFixed(3)})`
            : (pt.hot
              ? `rgba(217, 122, 106, ${depthAlpha.toFixed(3)})`
              : `rgba(186, 174, 168, ${(depthAlpha * 0.6).toFixed(3)})`);
        } else {
          ctx.fillStyle = pt.core
            ? `rgba(168, 74, 59, ${(depthAlpha * 0.9).toFixed(3)})`
            : (pt.hot
              ? `rgba(168, 74, 59, ${(depthAlpha * 0.72).toFixed(3)})`
              : `rgba(110, 99, 94, ${(depthAlpha * 0.5).toFixed(3)})`);
        }
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    renderStaticUniverse = () => drawUniverse(0, true);
    themeListeners.push(() => { if (reducedMotion.matches) drawUniverse(0, true); });

    function loop() {
      if (!visible || reducedMotion.matches) {
        rafId = 0;
        return;
      }
      drawUniverse(0.016, false);
      rafId = requestAnimationFrame(loop);
    }

    stage.addEventListener('pointerdown', e => {
      if (e.target.closest('[data-node-target]')) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.setPointerCapture?.(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.009;
      rotX = Math.max(-1.15, Math.min(1.15, rotX + dy * 0.009));
      velY = dx * 0.0008;
      velX = dy * 0.0008;
      if (reducedMotion.matches) drawUniverse(0, true);
    });
    const stopDrag = () => { dragging = false; };
    stage.addEventListener('pointerup', stopDrag);
    stage.addEventListener('pointercancel', stopDrag);

    const io = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !rafId && !reducedMotion.matches) rafId = requestAnimationFrame(loop);
    }, { threshold: 0.05 });
    io.observe(stage);

    window.addEventListener('resize', resizeStage, { passive: true });
    resizeStage();
    drawUniverse(0, true);
    if (!reducedMotion.matches) rafId = requestAnimationFrame(loop);
  }

  // ==========================================================================
  // 5. Spotlight Cards, 3D Portrait Tilt & Scroll Reveal
  // ==========================================================================
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  if (!reducedMotion.matches) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${(nx * 4).toFixed(2)}deg) rotateX(${(-ny * 4).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length && !reducedMotion.matches && 'IntersectionObserver' in window) {
    document.body.classList.add('has-reveal');
    const revealIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    revealItems.forEach(el => revealIO.observe(el));
  }

  // ==========================================================================
  // 6. Blog Category Filter & Publications Search + Era Filter
  // ==========================================================================
  const blogFilterBtns = [...document.querySelectorAll('[data-blog-filter]')];
  if (blogFilterBtns.length) {
    const groups = [...document.querySelectorAll('[data-blog-group]')];
    blogFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.blogFilter;
        blogFilterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
        groups.forEach(g => {
          g.hidden = mode !== 'all' && g.dataset.blogGroup !== mode;
        });
      });
    });
  }

  const search = document.querySelector('#paper-search');
  const eraBtns = [...document.querySelectorAll('[data-era]')];
  let currentEra = 'all';

  function setParam(key, value) {
    const url = new URL(location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    history.replaceState(null, '', url);
  }

  function filterPapers() {
    if (!search) return;
    const query = search.value.trim().toLocaleLowerCase();
    const rows = [...document.querySelectorAll('.archive-paper')];
    let count = 0;
    rows.forEach(row => {
      const matchQuery = !query || row.textContent.toLocaleLowerCase().includes(query);
      const matchEra = currentEra === 'all' || row.dataset.paperEra === currentEra;
      row.hidden = !(matchQuery && matchEra);
      if (!row.hidden) count++;
    });
    const status = document.querySelector('#paper-count');
    if (status) {
      status.textContent = status.dataset.template.replace('{count}', count).replace('{total}', rows.length) + ' · ' + status.dataset.equal;
    }
    const emptyEl = document.querySelector('#paper-empty');
    if (emptyEl) emptyEl.hidden = count !== 0;
  }

  if (search) {
    search.value = new URLSearchParams(location.search).get('q') || '';
    filterPapers();
    search.addEventListener('input', () => {
      filterPapers();
      setParam('q', search.value.trim());
    });
  }

  eraBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentEra = btn.dataset.era;
      eraBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      filterPapers();
    });
  });

  window.addEventListener('popstate', () => {
    if (search) {
      search.value = new URLSearchParams(location.search).get('q') || '';
      filterPapers();
    }
  });

  document.querySelectorAll('[data-locale-link]').forEach(link => link.addEventListener('click', () => {
    const url = new URL(link.href);
    if (location.hash) url.hash = location.hash;
    const query = new URLSearchParams(location.search).get('q');
    if (query && search) url.searchParams.set('q', query);
    link.href = url.href;
  }));

  // ==========================================================================
  // 7. Article Sticky TOC Scroll-Spy, View Counter & Reading Progress
  // ==========================================================================
  const tocLinks = [...document.querySelectorAll('[data-toc-link]')];
  if (tocLinks.length) {
    const sections = tocLinks
      .map(link => document.getElementById(link.getAttribute('href').slice(1)))
      .filter(Boolean);
    const updateToc = () => {
      let currentId = sections[0]?.id;
      const offset = window.scrollY + 160;
      for (const sec of sections) {
        if (sec.offsetTop <= offset) currentId = sec.id;
      }
      tocLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
      });
    };
    window.addEventListener('scroll', updateToc, { passive: true });
    updateToc();
  }

  const viewCount = document.querySelector('[data-view-count]');
  if (viewCount) {
    const value = document.querySelector('#busuanzi_value_page_pv');
    const baseViews = Math.max(0, Number(viewCount.dataset.baseViews) || 0);
    const formatViews = (n) => Number(n).toLocaleString(document.documentElement.lang);

    if (location.hostname === 'dongyuyang.github.io') {
      const counter = document.createElement('script');
      let finished = false;
      const unavailable = () => {
        if (finished) return;
        finished = true;
        observer.disconnect();
        if (baseViews > 0) {
          value.textContent = formatViews(baseViews);
          viewCount.dataset.state = 'ready';
        } else {
          value.textContent = viewCount.dataset.unavailable;
          viewCount.dataset.state = 'unavailable';
        }
      };
      const observer = new MutationObserver(() => {
        const raw = value.textContent.trim();
        if (!/^\d+$/.test(raw) || !Number.isSafeInteger(Number(raw))) return;
        finished = true;
        clearTimeout(timeout);
        observer.disconnect();
        value.textContent = formatViews(baseViews + Number(raw));
        viewCount.dataset.state = 'ready';
      });
      observer.observe(value, { childList: true, subtree: true, characterData: true });
      const timeout = setTimeout(unavailable, 10000);
      counter.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
      counter.async = true;
      counter.onerror = unavailable;
      document.head.append(counter);
    } else if (baseViews > 0 && value) {
      value.textContent = formatViews(baseViews);
      viewCount.dataset.state = 'ready';
    }
  }

  const progress = document.querySelector('#reading-progress');
  const article = document.querySelector('#article-content');
  if (progress && article) {
    let pending = false;
    function update() {
      const start = article.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.25;
      const length = Math.max(1, article.offsetHeight - window.innerHeight * 0.5);
      progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (window.scrollY - start) / length)) + ')';
      pending = false;
    }
    window.addEventListener('scroll', () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
