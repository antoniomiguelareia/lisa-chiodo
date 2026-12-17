// The pieces of real content that sit around the figure. Facts come from lisavchiodo.com, Spotify and YouTube.
(() => {
  const VIDEOS = [
    { id: 'T3TaWmPq4tA', title: 'Touch Starved', note: 'Visualizer', still: 'maxresdefault' },
    { id: 'Y3hVDujXbvg', title: 'KIRA', note: 'Live at The Creamery', short: 'KIRA live' },
    { id: 'aHWsirJuU9A', title: 'KIRA', note: 'At the New York Public Library', short: 'KIRA at NYPL', still: 'maxresdefault' },
  ];
  const LATEST = { title: 'Reassurance', by: 'Lisa Chiodo × DARGZ × NORY', track: '4bwOFNzYgQwCznRsGV43lq', cover: 'https://i.scdn.co/image/ab67616d0000b2732a1971dacb97fc1a4c653992' };
  const ARTIST = '4hxN9VNXlvarN1hMu5HItt';
  const PRODUCTS = [
    ['Slightly Sour Black Hoodie', 'slightly-sour-black-hoodie'], ['Slightly Sour Black Crewneck', 'slightly-sour-black-crewneck'], ['Slightly Sour Orange Crewneck', 'slightly-sour-orange-crewneck'],
    ['All Night Tote', 'all-night-tote'], ['Chiodo Beret', 'chiodo-beret'],
  ];
  // TODO: real dates from Lisa. Each show: { date, venue, city, tickets }. Empty rows are shown until then.
  const SHOWS = [];
  const showRows = (n) => `<ul class="dates">${(SHOWS.length ? SHOWS.slice(0, n) : Array(n).fill({ date: 'Date', venue: 'Venue to come', city: 'City' })).map((d) => `<li><b>${d.date}</b><span>${d.venue}<small>${d.city}</small></span>${d.tickets ? `<a href="${d.tickets}" target="_blank" rel="noopener">Tickets</a>` : ''}</li>`).join('')}</ul>`;
  const LINKS = [['Instagram', 'https://www.instagram.com/lisavchiodo/'], ['YouTube', 'https://www.youtube.com/@lisachiodo'], ['Spotify', `https://open.spotify.com/artist/${ARTIST}`]];
  // Solid marks; --hole is whatever colour sits behind them
  const ICONS = {
    Instagram: '<rect x="1.5" y="1.5" width="21" height="21" rx="5.2"/><g fill="none" stroke="var(--hole)" stroke-width="1.9"><rect x="4.7" y="4.7" width="14.6" height="14.6" rx="3.3"/><circle cx="12" cy="12" r="3.5"/></g><circle cx="16.3" cy="7.7" r="1.05" fill="var(--hole)"/>',
    YouTube: '<path d="M4.3 4.3Q12 3.6 19.7 4.3 22.3 4.6 22.7 7.2 23.3 12 22.7 16.8 22.3 19.4 19.7 19.7 12 20.4 4.3 19.7 1.7 19.4 1.3 16.8 .7 12 1.3 7.2 1.7 4.6 4.3 4.3Z"/><path d="M9.7 8.2v7.6l6.5-3.8z" fill="var(--hole)"/>',
    Spotify: '<circle cx="12" cy="12" r="10.8"/><g fill="none" stroke="var(--hole)" stroke-linecap="round"><path d="M6 8.8c4.1-1.2 8.6-.8 12.2 1.2" stroke-width="2.1"/><path d="M6.7 12.3c3.5-1 7.2-.6 10.2 1.1" stroke-width="1.8"/><path d="M7.3 15.6c2.8-.7 5.7-.4 8.2 1" stroke-width="1.5"/></g>',
  };
  const links = () => LINKS.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[n]}</svg><span>${n}</span></a>`).join('');
  const spotify = (kind, id, title) => `<iframe src="https://open.spotify.com/embed/${kind}/${id}" title="${title}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;

  const latest = () => `<img src="${LATEST.cover}" alt="${LATEST.title} cover"><div class="txt"><small>Out now</small><strong>${LATEST.title}</strong><span>${LATEST.by}</span><button data-act="latest">Play</button></div>`;
  const cell = (cls, html) => `<div class="cell b-${cls}">${html}</div>`;

  const HOME = 'videos'; // the section the site opens on, and returns to when another one is closed

  // What each menu item opens in the window
  const SECTIONS = {
    music: { name: 'Music', title: ['The', 'music.'], html: () => `<div class="cols">${cell('latest', latest())}${cell('spotify', spotify('artist', ARTIST, 'Lisa Chiodo on Spotify'))}</div>` },
    videos: { name: 'Videos', title: ['The', 'videos.'], html: () => cell('videos', `<div class="in"><div class="screen">${poster(0)}</div><div class="menu">${VIDEOS.map((v, i) => `<button data-act="video" data-i="${i}" aria-label="Play ${v.title}, ${v.note}"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt=""><span>${v.short ?? v.title}</span></button>`).join('')}</div></div>`) },
    merch: { name: 'Merch', title: ['The', 'merch.'], html: () => cell('products', `<div class="grid">${PRODUCTS.map(([n, f]) => `<article><img src="media/${f}.webp" alt="${n}"><div><strong>${n}</strong><span>Price to come</span></div></article>`).join('')}</div>`) },
    shows: { name: 'Shows', title: ['The', 'shows.'], html: () => cell('gigs', `<div class="in">${showRows(5)}<div class="side"><p>Want Lisa at your venue, festival or event?</p><button data-act="open" data-section="contact">Book Lisa</button><p>Hear about new shows first.</p><button data-act="open" data-section="list">Join the guest list</button></div></div>`) },
    contact: { name: 'Contact', title: ['Book', 'Lisa.'], html: () => cell('contact', `<div class="in"><dl><dt>Bookings, press and business</dt><dd>David Schmidt, CASA Entertainment<br><a href="mailto:schmidtcasaentertainment@gmail.com?subject=Booking%20Lisa%20Chiodo">schmidtcasaentertainment<wbr>@gmail.com</a></dd><dt>Write to Lisa</dt><dd><a href="mailto:lisa@lisavchiodo.com">lisa@lisavchiodo.com</a></dd></dl><nav>${links()}</nav></div>`) },
    // not in the menu: opened from the guest list button. The words are from her current site.
    list: { name: 'Guest list', hidden: true, title: ['The guest', 'list.'], html: () => cell('join', `<div class="in"><p>New music, show announcements, and the occasional note from me. Straight to your inbox.</p><label>Email address<input type="email" autocomplete="email" disabled></label><button disabled>Sign up</button><small>Sign-up gets connected when the real site is built.</small></div>`) },
  };
  const sectionHtml = (k) => `<div class="win" role="dialog" aria-label="${SECTIONS[k].name}" tabindex="-1"><header><h2 class="type">${SECTIONS[k].title[0]} <em>${SECTIONS[k].title[1]}</em></h2>${k === HOME ? '' : '<button data-act="close">Close</button>'}</header>${SECTIONS[k].html()}${k === HOME ? '' : '<button class="end" data-act="close">Close</button>'}</div>`;

  // Pieces that can be placed on the page
  const BLOCKS = {
    logo: { name: 'Name', html: () => `<h1>Lisa Chiodo</h1>` },
    menu: { name: 'Menu', html: () => `<nav class="type">${Object.entries(SECTIONS).filter(([, v]) => !v.hidden).map(([k, v]) => `<button data-act="open" data-section="${k}"><span>${v.name}</span></button>`).join('')}</nav>` },
    intro: { name: 'Who she is', html: () => `<p>R&amp;B artist, vocalist &amp; trumpet player</p>` },
    grammy: { name: 'Grammy ballot', html: () => `<button data-act="project" data-i="1" title="Play KIRA (Live at The Creamery)"><small><span class="ln">69th Annual Grammy Awards</span><i> / </i><span class="ln">Official first-round ballot</span></small><strong><span class="ln">KIRA (Live at The Creamery)<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 0v10l9-5z"/></svg></span></strong><span class="ln">Best R&amp;B Solo Performance</span></button>` },
    social: { name: 'Social links', html: () => `<nav>${links()}</nav>` },
    list: { name: 'Guest list', html: () => `<button data-act="open" data-section="list">Join the guest list</button>` },
    window: { name: 'Window', html: () => '' },
  };

  // Sizes each menu word so its ink touches both edges of the column, in both styles (normal, and the italic of the open item)
  const pen = document.createElement('canvas').getContext('2d');
  function ink(span) { // the drawn part of the word, without the empty space fonts leave around letters, in units of its font size
    const c = getComputedStyle(span), word = span.textContent.toUpperCase(), size = parseFloat(c.fontSize);
    pen.font = `${c.fontStyle} ${c.fontWeight} 200px ${c.fontFamily}`; const m = pen.measureText(word);
    const left = -m.actualBoundingBoxLeft / 200, right = (m.width - m.actualBoundingBoxRight) / 200 + (parseFloat(c.letterSpacing) || 0) / size, edge = parseFloat(c.webkitTextStrokeWidth) / size / 2;
    const end = span.querySelector('svg') ? 0 : right; // a play sign at the end reaches the edge by itself
    return { left: left - edge, width: span.offsetWidth / size - left - end + edge * 2 };
  }
  function fitMenu(box) {
    const nav = box.querySelector('nav'), W = box.clientWidth, H = box.clientHeight; let total = 0;
    nav.querySelectorAll('button').forEach((b) => {
      const s = b.querySelector('span'), probe = (italic) => { const t = s.cloneNode(true); t.className = italic ? 'italic' : ''; const h = document.createElement('button'); h.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:auto;font-size:100px`; h.append(t); nav.append(h); const m = ink(t); h.remove(); return m; };
      const plain = probe(false), open = probe(true), size = W / plain.width, k = W / (open.width * size);
      b.style.fontSize = `${size}px`; total += size * .72;
      b.style.setProperty('--plain', `translateX(${-plain.left}em)`); b.style.setProperty('--open', `translateX(${-open.left * k}em) scaleX(${k})`);
    });
    const tall = total + W * .03 * (nav.children.length - 1), squeeze = Math.min(1, H / tall); // a short column squashes the words a little rather than losing the edges
    nav.style.height = `${H / squeeze}px`; nav.style.transform = squeeze < 1 ? `scaleY(${squeeze})` : '';
  }

  // In a narrow block (the phone) every Grammy line runs from edge to edge, like the menu
  function fitLines(box) {
    const tight = box.clientWidth < 260; box.classList.toggle('justified', tight);
    box.querySelectorAll('.ln').forEach((s) => {
      s.style.fontSize = s.style.transform = ''; if (!tight) return;
      s.style.fontSize = '100px'; const m = ink(s); s.style.fontSize = `${box.clientWidth / m.width}px`; s.style.transform = `translateX(${-m.left}em)`;
    });
  }

  function poster(i) {
    const v = VIDEOS[i];
    return `<button class="play" data-act="play" data-i="${i}" aria-label="Play ${v.title}, ${v.note}"><img src="https://i.ytimg.com/vi/${v.id}/${v.still ?? 'hqdefault'}.jpg" alt=""><span><b>${v.title}</b> ${v.note}</span></button>`;
  }

  // Clicks inside blocks. Players load only when someone presses play. show(section or null) opens or closes the window.
  function act(el, show) {
    const { act: a, i, section } = el.dataset, box = el.closest('.cell');
    if (a === 'open') show(section);
    if (a === 'close') show(null);
    if (a === 'project') { show('videos', true); document.querySelector(`.b-window [data-act=video][data-i="${i}"]`)?.click(); }
    if (a === 'latest') box.innerHTML = spotify('track', LATEST.track, `${LATEST.title} on Spotify`);
    if (a === 'play' || a === 'video') {
      const v = VIDEOS[i];
      if (!/^https?:$/.test(location.protocol)) { window.open(`https://www.youtube.com/watch?v=${v.id}`, '_blank', 'noopener'); return; } // YouTube refuses to play inside a file opened from disk
      box.querySelector('.screen').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1" title="${v.title}, ${v.note}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      box.querySelectorAll('.menu button').forEach((b) => b.setAttribute('aria-current', b.dataset.i === i));
    }
  }
  window.Content = { BLOCKS, SECTIONS, sectionHtml, HOME, act, fitMenu, fitLines };
})();
