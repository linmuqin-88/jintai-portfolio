// Dates identify the featured performance or presentation, not the review's publication.
(() => {
  const shows = [
    {
      id: "skyline",
      date: "2004-03-16",
      type: "stage",
      name: "The College Dropout Tour",
      short: "Dropout",
      place: "North America · Tour opening",
      color: "#ffb027",
      story: "Seven narrow LED screens split a view of the Chicago skyline behind West. The city travelled with him, a strip of home that could fit on a club stage.",
      detail: "Look at the black gaps. Each one breaks a building in two, giving a still skyline the rhythm of a sample.",
      focus: [
        61,
        40
      ],
      alt: "A golden Chicago skyline split across seven panels above a club audience.",
      sources: [
        [
          "Hypebeast",
          "https://hypebeast.com/2016/10/kanye-west-stage-design-guide-history-timeline"
        ]
      ]
    },
    {
      id: "vuitton",
      date: "2009-01-22",
      type: "fashion",
      name: "Louis Vuitton",
      short: "Vuitton",
      place: "Paris · Men’s Fashion Week",
      color: "#ff6b50",
      story: "West wore his own Louis Vuitton sneakers to the house’s menswear show in Paris. One of the collection’s boldest details was a flap rising behind the ankle.",
      detail: "The padded heel rises like a turned-up coat collar. From the back, that single fold does the work of a logo.",
      focus: [
        32,
        32
      ],
      alt: "A sculptural white low-top with a tall quilted heel against a red ground.",
      sources: [
        [
          "Getty Images",
          "https://www.gettyimages.ie/detail/news-photo/paris-kanye-west-wears-louis-vuitton-shoes-he-designed-at-news-photo/84412890"
        ],
        [
          "Sneaker News",
          "https://sneakernews.com/2009/01/22/kanye-west-x-louis-vuitton/"
        ]
      ]
    },
    {
      id: "runaway",
      date: "2010-09-12",
      type: "stage",
      name: "Runaway",
      short: "Runaway",
      place: "Los Angeles · MTV VMAs",
      color: "#ff6855",
      story: "West closed the MTV Video Music Awards in a red suit. He tapped the beat out on a drum machine while ballet dancers moved around him. Pusha T joined for his verse.",
      detail: "The jacket holds a hard red edge against the dancers’ soft outlines. You can almost hear the first piano note before the beat starts.",
      focus: [
        52,
        41
      ],
      alt: "A cut-paper red jacket amid blurred ballet silhouettes above a strip of sampler pads.",
      sources: [
        [
          "Pitchfork",
          "https://pitchfork.com/news/40025-video-kanye-and-other-vma-highlights/"
        ],
        [
          "CBS News",
          "https://www.cbsnews.com/pictures/2010-vmas-highlights/"
        ]
      ]
    },
    {
      id: "coachella",
      date: "2011-04-17",
      type: "stage",
      name: "Coachella",
      short: "Coachella",
      place: "Indio · Festival finale",
      color: "#ecafdc",
      story: "West arrived by crane to close Coachella. Onstage, dancers moved against a backdrop made to look like carved marble. At the microphone, a patterned shirt carried the color.",
      detail: "The border of the shirt frames a stack of chains. Even against a monumental set, there’s a second composition at the scale of the body.",
      focus: [
        45,
        58
      ],
      alt: "Kanye West at the microphone in a patterned shirt with dancers behind him at Coachella.",
      sources: [
        [
          "TheWrap",
          "https://www.thewrap.com/coachella-concludes-kayne-and-clint-26545/"
        ]
      ],
      photo: [
        "Fred von Lohmann",
        "https://commons.wikimedia.org/wiki/File:Kanye_West_Coachella_2011_7.jpg",
        "by"
      ]
    },
    {
      id: "paris",
      date: "2011-10-01",
      type: "fashion",
      name: "Paris debut",
      short: "Paris",
      place: "Paris · Spring 2012 ready-to-wear",
      color: "#8bb8ff",
      story: "For his first Paris womenswear show, West gave summer clothes a surprising weight. Suede and leather met long zippers, crystals and dense beading.",
      detail: "Follow the shoulder from scattered beads to a sharp metal zip. In this sketch, a line of light is what joins the two textures.",
      focus: [
        30,
        32
      ],
      alt: "An imagined black jacket with a beaded shoulder and diagonal zipper against a cobalt brushstroke.",
      sources: [
        [
          "Vogue Runway",
          "https://www.vogue.com/fashion-shows/spring-2012-ready-to-wear/kanye-west"
        ],
        [
          "CBS News",
          "https://www.cbsnews.com/pictures/kanye-wests-paris-fashion-week-debut/"
        ]
      ]
    },
    {
      id: "yeezus",
      date: "2013-12-18",
      type: "stage",
      name: "Yeezus Tour",
      short: "Yeezus",
      place: "Chicago · United Center",
      color: "#a7d1ff",
      story: "A mountain rose from the stage. West performed at its summit, his face concealed. Maison Martin Margiela worked with him on the wardrobe, including the tour’s full-head masks.",
      detail: "The spotlight breaks across the mask. Instead of a facial expression, the photograph gives you a tilted head, a planted foot and the slope below.",
      focus: [
        49,
        43
      ],
      alt: "A shaft of white light catches a masked West atop the Yeezus Tour mountain in Chicago.",
      sources: [
        [
          "ArchDaily",
          "https://www.archdaily.com/461103/interiors-the-yeezus-tour"
        ],
        [
          "United Center",
          "https://www.unitedcenter.com/events/2013/11/07/kanye-west-the-yeezus-tour/"
        ]
      ],
      photo: [
        "Zavala",
        "https://commons.wikimedia.org/wiki/File:Kanye_West_United_Center_2013.jpg",
        "by-sa"
      ]
    },
    {
      id: "season-1",
      date: "2015-02-12",
      type: "fashion",
      name: "Yeezy Season 1",
      short: "Season 1",
      place: "New York · Yeezy × adidas",
      color: "#c4cb94",
      story: "West and performance artist Vanessa Beecroft arranged the first Yeezy collection for adidas in close ranks. Fluorescent lights pulsed as the models advanced together.",
      detail: "Look at the dropped shoulder beside the ribbed knit. One garment traps air, the other falls straight. The repeated stance makes the difference easy to see.",
      focus: [
        45,
        44
      ],
      alt: "A formation of models in muted green outerwear and heavy knitwear under fluorescent tubes.",
      sources: [
        [
          "Vogue",
          "https://www.vogue.com/article/kanye-west-adidas-collaboration-fall-2015-collection-yeezy-boosts"
        ],
        [
          "Vogue Runway",
          "https://www.vogue.com/fashion-shows/fall-2015-ready-to-wear/kanye-west-adidas-originals"
        ]
      ]
    },
    {
      id: "season-3",
      date: "2016-02-11",
      type: "fashion",
      name: "Yeezy Season 3",
      short: "Season 3",
      place: "New York · Madison Square Garden",
      color: "#ff925b",
      story: "As The Life of Pablo played, a huge cloth lifted. West and Vanessa Beecroft had filled the arena floor with people. Models stood on raised platforms above them.",
      detail: "Compare the space between the models with the tightly packed floor. From the upper seats, those gaps are as visible as the clothes.",
      focus: [
        54,
        54
      ],
      alt: "An orange canopy rises above clothing in earth tones and two platforms surrounded by a crowd.",
      sources: [
        [
          "Vogue Runway",
          "https://www.vogue.com/fashion-shows/fall-2016-ready-to-wear/kanye-west-adidas-originals"
        ],
        [
          "Show report",
          "https://www.vogue.com/article/kanye-west-yeezy-season-3-the-life-of-pablo-album"
        ]
      ]
    },
    {
      id: "pablo",
      date: "2016-09-03",
      type: "stage",
      name: "Saint Pablo",
      short: "Saint Pablo",
      place: "Boston · TD Garden",
      color: "#ff6a35",
      story: "At TD Garden, West performed on a suspended platform. As it travelled across the arena, fans followed underneath. The front row moved with it.",
      detail: "Look under the platform. Light falls past the steel edge onto raised hands, drawing a second row of lights out of the crowd.",
      focus: [
        44,
        73
      ],
      alt: "West on a suspended platform between a ceiling of lights and a sea of raised hands at TD Garden.",
      sources: [
        [
          "Boston Globe",
          "https://www.bostonglobe.com/arts/music/2016/09/04/kanye-west-puts-electric-show-for-fans-garden/ORlx1KSyPKltcjnr1QctFK/story.html"
        ],
        [
          "Rolling Stone",
          "https://www.rollingstone.com/music/music-features/how-kanye-west-made-his-saint-pablo-stage-fly-101150/"
        ]
      ],
      photo: [
        "Kenny Sun",
        "https://commons.wikimedia.org/wiki/File:Saint_pablo_tour.jpg",
        "by"
      ]
    },
    {
      id: "house",
      date: "2021-08-26",
      type: "stage",
      name: "Donda",
      short: "Donda",
      place: "Chicago · Soldier Field",
      color: "#79affe",
      story: "For the Donda listening event, a replica of West’s childhood home stood inside Soldier Field. The porch became a stage as dancers circled the house in blue light and fog.",
      detail: "One small doorway fixes the scale of the whole stadium. The pool of amber light in this study pulls your eye back to the porch.",
      focus: [
        52,
        51
      ],
      alt: "A small light on a gabled house surrounded by blue fog in a vast stadium.",
      sources: [
        [
          "WTTW News",
          "https://news.wttw.com/2021/08/27/kanye-west-takes-chicagoans-church-donda-listening-party"
        ]
      ]
    },
    {
      id: "gap",
      date: "2022-07-21",
      type: "fashion",
      name: "Yeezy Gap",
      short: "Yeezy Gap",
      place: "New York · Times Square",
      color: "#c0d0bd",
      story: "Yeezy Gap Engineered by Balenciaga reached the Gap flagship in Times Square. Instead of hanging neatly on rails, the clothes sat in open black bags for shoppers to sift through.",
      detail: "Trace the edge of the hood. Matte fleece gives way to glossy plastic, two shades of black separated almost entirely by reflected light.",
      focus: [
        53,
        66
      ],
      alt: "A slate hood drapes over one of many crinkled black sacks in a bare retail space.",
      sources: [
        [
          "Vogue",
          "https://www.vogue.com/article/yeezy-gap-presents-a-total-shopping-takeover-in-times-square"
        ],
        [
          "Retail TouchPoints",
          "https://www.retailtouchpoints.com/news/gap-nyc-flagship-redesigns-for-brick-and-mortar-debut-of-yeezy-product/112332/"
        ]
      ]
    },
    {
      id: "globe",
      date: "2026-04-01",
      type: "stage",
      name: "Bully at SoFi",
      short: "SoFi",
      place: "Inglewood · SoFi Stadium",
      color: "#bedbfa",
      story: "When the curtain dropped at SoFi Stadium, a curved stage lit up like a turning Earth. Ye performed songs from BULLY above the haze on its surface.",
      detail: "A single figure interrupts the curve of the horizon. Cover that point with a finger and the stage loses its scale.",
      focus: [
        50,
        24
      ],
      alt: "A tiny silhouette above a luminous half-globe in a dark stadium.",
      sources: [
        [
          "Pitchfork",
          "https://pitchfork.com/thepitch/live-review-kanye-wades-through-the-fog-at-sofi-stadium/"
        ],
        [
          "SoFi Stadium",
          "https://www.sofistadium.com/events/detail/ye-april-1"
        ]
      ]
    }
  ];
  const archive = document.getElementById('design');
  const find = selector => archive.querySelector(selector);
  const strip = find('.filmstrip');
  const box = document.querySelector('.lightbox');
  const filters = [...archive.querySelectorAll('[data-filter]')];
  const art = find('.enlarge');
  const detail = find('.study');
  const date = item => new Date(item.date + 'T12:00:00Z').toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC'
  });
  const picture = item => 'design/' + item.id + '.webp';
  const fragment = item => '#design-' + item.id;
  const fromURL = () => shows.find(item => fragment(item) === location.hash);
  let active = fromURL() || shows.find(item => item.id === 'pablo');
  let visible = shows;
  let closeUp = false;

  function link(title, url) {
    const a = document.createElement('a');
    a.textContent = title;
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function credit(node, item, full = false) {
    if (!item.photo) {
      node.textContent = 'AI design study · Not a live photograph';
      return;
    }
    const [name, source, license] = item.photo;
    const terms = link('CC ' + license.toUpperCase() + ' 2.0',
      'https://creativecommons.org/licenses/' + license + '/2.0/');
    node.replaceChildren(full ? item.name + ' · ' : 'Photo · ', link(name, source), ' · ', terms);
  }

  shows.filter(item => item.photo).forEach(item => {
    const entry = document.createElement('p');
    credit(entry, item, true);
    document.querySelector('.photo-credits').append(entry);
  });

  const frames = new Map();
  for (const item of shows) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', item.name + ', ' + date(item));
    const img = new Image();
    img.alt = '';
    img.src = 'design/thumbs/' + item.id + '.webp';
    img.draggable = false;
    const year = document.createElement('time');
    year.dateTime = item.date;
    year.dataset.month = date(item).split(' ')[1].slice(0,3).toUpperCase();
    year.textContent = item.date.slice(0, 4);
    const name = document.createElement('span');
    name.textContent = item.short;
    btn.append(img, year, name);
    btn.onclick = () => select(item);
    strip.append(btn);
    frames.set(item, btn);
  }

  function centerFrame(smooth = false) {
    const btn = frames.get(active);
    const offset = btn.offsetLeft - (strip.clientWidth - btn.clientWidth) / 2;
    strip.scrollTo({left: offset, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'});
  }
  new ResizeObserver(() => centerFrame()).observe(strip);
  // Keep keyboard order matched to the filmstrip's position on narrow screens.
  const narrow = matchMedia('(max-width:760px)');
  function placeStrip() {
    const exhibit = find('.exhibit');
    if (narrow.matches) exhibit.before(strip);
    else exhibit.after(strip);
    centerFrame();
  }
  narrow.addEventListener('change', placeStrip);
  placeStrip();

  function changeDetail(open) {
    closeUp = open;
    art.classList.toggle('magnified', open);
    detail.setAttribute('aria-pressed', String(open));
    detail.lastChild.textContent = open ? 'Full view' : 'View detail';
    const copy = panels.get(active).querySelector('.copy');
    copy.children[0].setAttribute('aria-hidden', String(open));
    copy.children[1].setAttribute('aria-hidden', String(!open));
  }
  detail.onclick = () => changeDetail(!closeUp);

  function fillBox() {
    const image = new Image();
    image.src = picture(active);
    image.alt = active.alt;
    box.querySelector('.uncropped').replaceChildren(image);
    box.querySelector('#lightbox-label').textContent = active.name + ' · ' + date(active);
    credit(box.querySelector('.byline'), active);
  }
  art.onclick = () => {
    fillBox();
    box.showModal();
  };
  box.addEventListener('close', () => box.querySelector('.uncropped').replaceChildren());

  // Overlay the hidden captions in a shared grid cell. The longest caption sets
  // the space at the current font size, including after zoom or rotation.
  const caption = find('.wall-label');
  const panels = new Map();
  caption.replaceChildren();
  for (const item of shows) {
    const panel = document.createElement('div');
    const title = document.createElement('h3');
    const place = document.createElement('p');
    title.textContent = item.name;
    place.className = 'location';
    place.textContent = item.place;
    const copy = document.createElement('div');
    copy.className = 'copy';
    for (const line of [item.story, item.detail]) {
      const paragraph = document.createElement('p');
      paragraph.textContent = line;
      copy.append(paragraph);
    }
    panel.append(title, place, copy);
    caption.append(panel);
    panels.set(item, panel);
  }

  function select(item, update = true) {
    active = item;
    archive.style.setProperty('--signal', item.color);
    art.style.setProperty('--origin', item.focus.join('% ') + '%');
    const image = art.querySelector('img');
    image.alt = item.alt;
    if (image.getAttribute('src') !== picture(item)) {
      image.src = picture(item);
      image.loading = 'eager';
    }
    art.setAttribute('aria-label', 'View full image of ' + item.name);
    credit(find('.byline'), item);
    find('.show-meta time').dateTime = item.date;
    find('.show-meta time').textContent = date(item);
    find('.show-meta span').textContent = item.type;
    for (const [entry, panel] of panels) {
      panel.setAttribute('aria-hidden', String(item !== entry));
    }
    changeDetail(false);
    const sources = find('.references');
    sources.replaceChildren();
    for (const [publisher, url] of item.sources) sources.append(link(publisher, url));
    const index = visible.indexOf(item);
    find('.position').textContent = String(index + 1).padStart(2,'0') + ' / ' + String(visible.length).padStart(2,'0');
    for (const [entry, btn] of frames) {
      btn.hidden = !visible.includes(entry);
      btn.setAttribute('aria-pressed', String(item === entry));
    }
    centerFrame(update);
    if (box.open) fillBox();
    if (update && location.hash !== fragment(item)) history.replaceState(null, '', fragment(item));
  }

  function filterBy(type, preferred) {
    visible = shows.filter(item => type === 'all' || item.type === type);
    filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === type)));
    select(preferred || (visible.includes(active) ? active : visible[0]), !preferred);
  }
  filters.forEach(btn => { btn.onclick = () => filterBy(btn.dataset.filter); });

  function step(direction) {
    const next = (visible.indexOf(active) + direction + visible.length) % visible.length;
    select(visible[next]);
  }
  document.querySelectorAll('[data-step]').forEach(btn => {
    btn.onclick = () => step(Number(btn.dataset.step));
  });

  for (const surface of [archive, box]) {
    surface.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
        if (strip.contains(event.target)) frames.get(active).focus({preventScroll:true});
      } else if (event.key === 'Escape' && closeUp && !box.open) changeDetail(false);
    });
  }

  // Native vertical scroll and pinch zoom take priority over horizontal swipes.
  for (const surface of [art, box.querySelector('.uncropped')]) {
    let start;
    let swiped = false;
    surface.addEventListener('pointerdown', e => {
      swiped = false;
      if (e.pointerType === 'mouse') return;
      start = e.isPrimary ? {x:e.clientX, y:e.clientY} : null;
    });
    // Claim only a clear horizontal drag. A native fling would consume the
    // visitor's next tap; vertical scrolling and two-finger zoom remain native.
    surface.addEventListener('touchmove', e => {
      if (!start || e.touches.length !== 1 || !e.cancelable) return;
      const dx = Math.abs(e.touches[0].clientX - start.x);
      const dy = Math.abs(e.touches[0].clientY - start.y);
      if (dx > 5 && dx > dy * 1.6) e.preventDefault();
    }, {passive:false});
    surface.addEventListener('pointercancel', () => { start = null; });
    surface.addEventListener('pointerup', e => {
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.6) {
        swiped = true;
        step(dx < 0 ? 1 : -1);
      }
    });
    surface.addEventListener('click', e => {
      if (!swiped || e.detail === 0) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
  }

  function openDestination(item, focus) {
    filterBy('all', item);
    if (focus) archive.focus({preventScroll:true});
    archive.scrollIntoView({block:'start', behavior: focus ? 'auto' : 'instant'});
  }
  document.querySelectorAll('.story-design').forEach(a => {
    a.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      a.closest('dialog').close();
      if (location.hash !== a.hash) history.pushState(null, '', a.hash);
      openDestination(fromURL(), true);
    });
  });
  window.addEventListener('hashchange', () => {
    const item = fromURL();
    if (item) openDestination(item, true);
  });
  select(active, false);
  if (fromURL()) document.fonts.ready.then(() => {
    if (fromURL()) openDestination(fromURL(), false);
  });
})();
