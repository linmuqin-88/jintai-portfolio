(() => {
  'use strict';
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nav = one('.chapter-nav');
  const navLinks = all('a', nav);
  const chapters = navLinks.map((link) => document.getElementById(link.hash.slice(1)));
  const galleries = new Map();
  const pressed = (el, v) => el.setAttribute('aria-pressed', String(v));
  const number = (n) => String(n).padStart(2, '0');
  const normalClick = (e) =>
    !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

  // Keep vertical movement entirely native. A completed horizontal gesture consumes just its own click.
  function gestures(el, move, enabled = () => true) {
    let start,
      suppress = 0;
    el.addEventListener(
      'pointerdown',
      (e) => {
        suppress = 0;
        if (e.button || !e.isPrimary || !enabled()) {
          start = null;
          return;
        }
        start = { x: e.clientX, y: e.clientY, pointer: e.pointerId };
        if (e.pointerType === 'mouse') e.target.setPointerCapture?.(e.pointerId);
      },
      { passive: true }
    );
    el.addEventListener('pointercancel', () => {
      start = null;
    });
    el.addEventListener(
      'pointerup',
      (e) => {
        if (!start || start.pointer !== e.pointerId) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        start = null;
        if (Math.abs(dx) < 34 || Math.abs(dx) <= Math.abs(dy) * 1.15) return;
        suppress = performance.now() + 460;
        move(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );
    el.addEventListener('dragstart', (e) => e.preventDefault());
    el.addEventListener(
      'click',
      (e) => {
        if (performance.now() < suppress && e.detail !== 0) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );
  }

  // The location marks belong to the first photograph only.
  const tour = one('.tour');
  const marks = all('.pin button', tour);
  const expanded = () => marks.find((button) => button.getAttribute('aria-expanded') === 'true');
  function chooseMark(selected = null) {
    marks.forEach((button) => {
      const active = button === selected;
      button.setAttribute('aria-expanded', String(active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    });
  }
  tour.hidden = false;
  marks.forEach((button) =>
    button.addEventListener('click', () => {
      chooseMark(expanded() === button ? null : button);
    })
  );
  document.addEventListener(
    'click',
    (e) => {
      if (e.target.closest('.pin button') || !expanded()) return;
      if (e.target.closest('.hero-gallery [data-zoom]')) e.preventDefault();
      chooseMark();
    },
    true
  );
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !expanded()) return;
    expanded().focus({ preventScroll: true });
    chooseMark();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && expanded())
      requestAnimationFrame(() => {
        if (!tour.contains(document.activeElement)) chooseMark();
      });
  });

  // The stage, active thumbnail and associated product copy all share one index.
  function setUpGallery(root) {
    const name = root.dataset.gallery;
    const scope = name === 'spring' ? root.closest('section') : root;
    const stage = one('.product-gallery-stage', root);
    const slides = all('.slide', stage);
    const labels = all('[data-gallery-caption]', scope);
    const picks = all('[data-gallery-slide]', scope);
    const progress = one('[data-gallery-progress]', root);
    const gif = one('img[data-gif]', root);
    const poster = gif?.getAttribute('src');
    let current = 0;
    let turn = 0;

    function syncDemo() {
      if (!gif) return;
      const animate = !document.hidden && !motion.matches && !one('#viewer').open && slides[current].contains(gif);
      const src = animate ? gif.dataset.gif : poster;
      if (gif.getAttribute('src') !== src) gif.src = src;
    }
    function show(index) {
      index = (index + slides.length) % slides.length;
      const id = ++turn;
      const activeSlide = slides[index];
      current = index;
      const picture = one('img', activeSlide);
      const hasPreview = picture?.complete && picture.naturalWidth > 0;
      if (picture) {
        picture.loading = 'eager';
        if (picture.dataset.large) {
          const tiny = picture.getAttribute('src');
          picture.addEventListener(
            'error',
            () => {
              picture.removeAttribute('srcset');
              picture.src = tiny;
            },
            { once: true }
          );
          if (picture.dataset.largeSet) picture.srcset = picture.dataset.largeSet;
          picture.src = picture.dataset.large;
          delete picture.dataset.large;
          delete picture.dataset.largeSet;
        }
      }
      function render() {
        if (turn !== id) return;
        root.dataset.active = String(index);
        if (name === 'hero') {
          chooseMark();
          tour.hidden = index !== 0;
        }
        slides.forEach((slide, i) => {
          slide.classList.toggle('is-current', i === index);
          slide.setAttribute('aria-hidden', String(i !== index));
          const link = slide.matches('a') ? slide : one('.drawing-link', slide);
          if (link) link.tabIndex = i === index ? 0 : -1;
        });
        labels.forEach((label, i) => label.setAttribute('aria-hidden', String(i !== index)));
        picks.forEach((pick) => pressed(pick, Number(pick.dataset.gallerySlide) === index));
        progress.textContent = number(index + 1) + ' / ' + number(slides.length);
        syncDemo();
      }
      // Size controls must respond even while a chart or the measurement GIF is loading.
      if (name !== 'size' && picture && !hasPreview && !picture.complete && picture.decode) {
        root.setAttribute('aria-busy', 'true');
        picture
          .decode()
          .catch(() => {})
          .then(() => {
            if (turn === id) {
              root.removeAttribute('aria-busy');
              render();
            }
          });
      } else {
        root.removeAttribute('aria-busy');
        render();
      }
    }
    const step = (amount) => show(current + amount);
    all('[data-gallery-step]', root).forEach((button) =>
      button.addEventListener('click', () => step(Number(button.dataset.galleryStep)))
    );
    picks.forEach((pick) => pick.addEventListener('click', () => show(Number(pick.dataset.gallerySlide))));
    scope.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (!root.contains(e.target) && !picks.includes(e.target)) return;
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? -1 : 1);
      const focusTarget = picks.find((el) => Number(el.dataset.gallerySlide) === current);
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    });
    gestures(stage, step);
    if (gif) {
      motion.addEventListener?.('change', syncDemo);
      document.addEventListener('visibilitychange', syncDemo);
    }
    galleries.set(name, { root, slides, show, syncDemo });
  }
  all('[data-gallery]').forEach(setUpGallery);

  // The inch and centimetre values are DreaME's nominal sizes.
  const dimensions = one('#dimensions');
  const options = all('button[data-size]', dimensions);
  const unitButtons = all('[data-unit]', one('.size-bar'));
  const drawing = one('.drawing');
  const bed = one('.plan-bed');
  let unit = dimensions.dataset.unit;
  let chosen = one('button[aria-pressed="true"]', dimensions);
  function updatePlan() {
    const name = chosen.dataset.size;
    const width = chosen.dataset[unit] + ' ' + unit;
    const length = (unit === 'in' ? '75' : '190') + ' ' + unit;
    options.forEach((option) => pressed(option, option === chosen));
    dimensions.dataset.unit = unit;
    unitButtons.forEach((button) => pressed(button, button.dataset.unit === unit));
    one('#unit-title').textContent = 'Mattress size, width × length (' + unit + ')';
    drawing.setAttribute('aria-label', name + ' mattress, ' + width + ' by ' + length);
    bed.style.setProperty('--bed-width', (Number(chosen.dataset.in) / 75) * 100 + '%');
    bed.classList.toggle('solo', Number(chosen.dataset.in) < 54);
    one('[data-bed]').textContent = name;
    one('[data-width]').textContent = width;
    one('[data-length]').textContent = length;
    one('.fit-advice strong').textContent = name;
    one('.fit-advice span').textContent = chosen.dataset.fit;
    const gallery = galleries.get('size');
    if (gallery.root.dataset.active !== '0') gallery.show(0);
  }
  unitButtons.forEach((button) =>
    button.addEventListener('click', () => {
      unit = button.dataset.unit;
      updatePlan();
    })
  );
  options.forEach((option) =>
    option.addEventListener('click', () => {
      chosen = option;
      updatePlan();
    })
  );

  // Let the location bar record an intentional jump, never a passive scroll.
  // WebKit can restore a deep link before the first animation scroll event.
  // A section already seen by the reader must never stay dim or replay.
  const unseen = new Set(all('[data-aos]'));
  let frame = 0;
  function highlight() {
    frame = 0;
    for (const el of unseen) {
      if (el.getBoundingClientRect().top <= innerHeight - 12) {
        el.classList.add('entered');
        unseen.delete(el);
      }
    }
    const threshold = Math.max(nav.getBoundingClientRect().bottom + 22, Math.min(250, innerHeight * 0.25));
    let current = 0;
    chapters.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold) current = index;
    });
    navLinks.forEach((link, i) => {
      if (current === i) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleHighlight() {
    if (!frame) frame = requestAnimationFrame(highlight);
  }
  window.addEventListener('scroll', scheduleHighlight, { passive: true });
  window.addEventListener('resize', scheduleHighlight);
  window.addEventListener('pageshow', highlight);
  function destination(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    if (hash === '#seven-zones') galleries.get('spring').show(1);
    if (hash === '#pocket-springs-details') galleries.get('spring').show(2);
    if (hash === '#pocket-springs') galleries.get('spring').show(0);
    const panel = target.closest('details');
    if (panel) panel.open = true;
    return target;
  }
  function go(target, smooth) {
    const behavior = smooth && !motion.matches ? 'smooth' : 'instant';
    if (target.id === 'overview') window.scrollTo({ top: 0, behavior });
    else target.scrollIntoView({ block: 'start', behavior });
    scheduleHighlight();
  }
  all('a[href^="#"]').forEach((link) =>
    link.addEventListener('click', (e) => {
      if (!normalClick(e)) return;
      const target = destination(link.hash);
      if (!target) return;
      e.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      go(target, true);
      if (link.classList.contains('skip')) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    })
  );
  function revealHash() {
    const target = destination(location.hash);
    if (target) go(target, false);
  }
  window.addEventListener('hashchange', revealHash);
  if (location.hash) revealHash();
  highlight();

  // No animation stylesheet is needed for the first paint. Content stays visible if AOS is absent.
  const reveals = all('[data-aos]');
  if (window.AOS && !motion.matches) {
    try {
      window.AOS.init({
        duration: 400,
        once: true,
        offset: 12,
        anchorPlacement: 'top-bottom',
        disableMutationObserver: true,
      });
    } catch {
      reveals.forEach((el) => el.removeAttribute('data-aos'));
    }
  }
  document.addEventListener(
    'toggle',
    () => {
      if (window.AOS && !motion.matches) window.AOS.refresh();
      scheduleHighlight();
    },
    true
  );

  const viewer = one('#viewer');
  if (typeof viewer.showModal !== 'function') return;
  const stage = one('.viewer-stage', viewer);
  const label = one('#viewer-title');
  const plus = one('[data-magnify]', viewer);
  const back = one('[data-prev]', viewer);
  const forward = one('[data-next]', viewer);
  let origin, group, shown, savedY;
  function resetScale() {
    stage.classList.remove('enlarged');
    pressed(plus, false);
    plus.setAttribute('aria-label', 'Zoom in');
    const image = one('img', stage);
    if (image) image.style.width = '';
    stage.scrollTop = stage.scrollLeft = 0;
  }
  function zoom(event) {
    const image = one('img', stage);
    if (!image) return;
    if (!image.naturalWidth) {
      // Honour a tap made before the chart has loaded without blocking Close.
      if (image.dataset.zoomPending) return;
      image.dataset.zoomPending = 'true';
      image.addEventListener('load', () => {
        delete image.dataset.zoomPending;
        if (viewer.open && stage.contains(image) && image.naturalWidth && !stage.classList.contains('enlarged')) zoom();
      }, { once: true });
      return;
    }
    if (stage.classList.contains('enlarged')) return resetScale();
    const rect = image.getBoundingClientRect();
    const x = event?.target === image ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event?.target === image ? (event.clientY - rect.top) / rect.height : 0.5;
    const factor = Math.min(4, Math.max(2.25, (stage.clientWidth / rect.width) * 1.6));
    image.style.width = Math.round(rect.width * factor) + 'px';
    stage.classList.add('enlarged');
    pressed(plus, true);
    plus.setAttribute('aria-label', 'Zoom out');
    stage.scrollLeft = image.offsetWidth * x - stage.clientWidth / 2;
    stage.scrollTop = image.offsetHeight * y - stage.clientHeight / 2;
  }
  function photo(link) {
    resetScale();
    const src = one('img', link);
    const image = new Image();
    const title =
      link.dataset.title || link.getAttribute('aria-label')?.replace(/^Enlarge · /, '') || src?.alt || 'DreamCore';
    image.alt = src?.alt || title;
    image.draggable = false;
    const full = src?.dataset.gif && !motion.matches ? new URL(src.dataset.gif, document.baseURI).href : link.href;
    const preview = src?.complete && src.naturalWidth > 0 ? src.currentSrc : link.dataset.preview;
    if (preview && preview !== full && image.decode) {
      image.addEventListener('error', () => {
        if (stage.contains(image) && image.src !== full) image.src = full;
      }, { once: true });
      image.src = preview;
      const highRes = new Image();
      highRes.src = full;
      highRes
        .decode()
        .then(() => {
          if (stage.contains(image)) image.src = full;
        })
        .catch(() => {
          /* Keep the already loaded preview if the full file is unavailable. */
        });
    } else image.src = full;
    image.addEventListener('click', zoom);
    stage.replaceChildren(image);
    label.textContent = title;
    shown = link;
  }
  function play(link) {
    const video = document.createElement('video');
    const filmName = link.dataset.film || link.getAttribute('aria-label') || link.textContent.trim();
    label.textContent = filmName;
    video.setAttribute('aria-label', filmName);
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = link.href;
    video.addEventListener('error', () => {
      if (!viewer.open || !stage.contains(video)) return;
      const fallback = document.createElement('a');
      fallback.href = link.href;
      fallback.textContent = 'Open video file';
      fallback.className = 'button';
      stage.replaceChildren(fallback);
    });
    stage.replaceChildren(video);
    video.play().catch(() => {});
  }
  function step(direction) {
    if (!group) return;
    const images = group.slides.filter((el) => el.matches('a[data-zoom]'));
    const next = images[(images.indexOf(shown) + direction + images.length) % images.length];
    photo(next);
    group.show(group.slides.indexOf(next));
  }
  function open(link) {
    const film = link.pathname.endsWith('.mp4');
    const gallery = link.closest('[data-gallery]');
    origin = link;
    group = gallery && link.matches('.slide') ? galleries.get(gallery.dataset.gallery) : null;
    savedY = window.scrollY;
    back.hidden = forward.hidden = !group;
    viewer.classList.toggle('film', film);
    viewer.showModal();
    if (film) play(link);
    else photo(link);
    history.pushState({ mediaViewer: true }, '', location.href);
  }
  // Safari may dismiss a dialog itself. Clean up once, even if a queued close
  // event arrives after the user has already opened a new chart.
  function finishClose(fromHistory = false) {
    if (viewer.open || !origin) return;
    const focusTarget = group ? shown : origin;
    origin = group = shown = null;
    const video = one('video', stage);
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    resetScale();
    stage.replaceChildren();
    focusTarget?.focus({ preventScroll: true });
    if (window.scrollY !== savedY) window.scrollTo({ top: savedY, behavior: 'instant' });
    galleries.get('size').syncDemo();
    if (!fromHistory && history.state?.mediaViewer) history.back();
  }
  function close(fromHistory = false) {
    if (!viewer.open) return;
    viewer.close();
    finishClose(fromHistory);
  }
  viewer.addEventListener('close', () => finishClose());
  document.addEventListener('click', (e) => {
    if (!normalClick(e)) return;
    const link = e.target.closest('a[data-zoom],a[href$=".mp4"]');
    if (!link || viewer.open) return;
    e.preventDefault();
    open(link);
  });
  one('[data-close]', viewer).addEventListener('click', () => close());
  viewer.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer || e.target === stage) close();
  });
  window.addEventListener('popstate', () => {
    if (viewer.open) close(true);
  });
  viewer.addEventListener('keydown', (e) => {
    if (!group || stage.classList.contains('enlarged')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  plus.addEventListener('click', zoom);
  back.addEventListener('click', () => step(-1));
  forward.addEventListener('click', () => step(1));
  gestures(stage, step, () => group && !stage.classList.contains('enlarged'));
})();
