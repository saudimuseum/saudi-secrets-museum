/* The Secrets of Saudi Arabia — Interactive Digital Museum Engine */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const PG = [
  ['index', 'Ch. 1: Entrance'],
  ['history', 'Ch. 2: Secrets of the Past'],
  ['traditions', 'Ch. 3: Our Traditions'],
  ['landmarks', 'Ch. 4: Hidden Treasures'],
  ['future', 'Ch. 5: Future Unveiled']
];

const CHAPTERS = ['index', 'history', 'traditions', 'landmarks', 'future'];
const K_VIS = 'sm_visited';
const K_SEC = 'sm_secrets';
const page = document.body.dataset.page || 'index';

const vis = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(K_VIS));
    return Array.isArray(raw) ? raw : [];
  } catch (e) {
    return [];
  }
};

const svVis = (arr) => {
  try {
    localStorage.setItem(K_VIS, JSON.stringify([...new Set(arr)]));
  } catch (e) {}
};

const getSec = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(K_SEC));
    return Array.isArray(raw) ? raw : [];
  } catch (e) {
    return [];
  }
};

const addSec = (id) => {
  const cur = getSec();
  if (!cur.includes(id)) {
    cur.push(id);
    try {
      localStorage.setItem(K_SEC, JSON.stringify(cur));
    } catch (e) {}
  }
};

const resetAllProgress = () => {
  try {
    localStorage.removeItem(K_VIS);
    localStorage.removeItem(K_SEC);
  } catch (e) {}
};

const completedChapters = () => vis().filter((x) => CHAPTERS.includes(x));
const allFiveUnlocked = () => CHAPTERS.every((c) => vis().includes(c));

/* Fallback Vector Illustrations */
const SH = {
  dunes: '<path d="M0 150Q60 110 120 140T240 130V200H0Z" fill="#B8903A"/><path d="M0 170Q80 140 160 165T240 160V200H0Z" fill="#593A25"/><circle cx="190" cy="46" r="20" fill="#FAF4EA" opacity="0.85"/>',
  tomb: '<path d="M0 200V145L45 112h55l22 28 32-38 42 42v56z" fill="#7C5336"/><rect x="96" y="132" width="26" height="45" fill="#211C18"/><path d="M88 132h42l-21-15z" fill="#B8903A"/>',
  mud: '<rect x="30" y="108" width="180" height="92" fill="#C49A58"/><path d="M30 108l10-12 10 12 10-12 10 12 10-12 10 12 10-12 10 12 10-12 10 12 10-12 10 12 10-12 10 12 10-12 10 12 10-12 10 12z" fill="#B8903A"/><rect x="102" y="150" width="32" height="50" fill="#0E4D31"/>',
  fort: '<rect x="60" y="100" width="120" height="100" fill="#DFC7A1"/><rect x="42" y="76" width="32" height="124" fill="#B8903A"/><rect x="166" y="76" width="32" height="124" fill="#B8903A"/><path d="M96 200v-42a24 24 0 0148 0v42z" fill="#211C18"/>',
  tower: '<rect x="18" y="150" width="32" height="50" fill="#593A25"/><path d="M95 200V48q25-28 50 0v152h-14V78q-11-14-22 0v122z" fill="#0E4D31"/><rect x="170" y="118" width="44" height="82" fill="#593A25"/>',
  mount: '<path d="M0 200L68 68l42 62 42-82 88 152z" fill="#0E4D31"/><path d="M18 200v-30h32v30zM70 200v-42h32v42zM132 200v-36h32v36z" fill="#B8903A"/>',
  house: '<rect x="38" y="88" width="164" height="112" fill="#DFC7A1"/><rect x="58" y="110" width="30" height="46" fill="#593A25"/><rect x="106" y="110" width="30" height="46" fill="#593A25"/><rect x="154" y="110" width="30" height="46" fill="#593A25"/><rect x="28" y="78" width="184" height="12" fill="#593A25"/>',
  cup: '<ellipse cx="120" cy="172" rx="72" ry="12" fill="#593A25"/><path d="M96 88h48l-8 72h-32z" fill="#B8903A"/><path d="M120 56q-18 16 0 28" stroke="#FAF4EA" stroke-width="4" fill="none"/>',
  cloth: '<path d="M84 58h72l22 142H62z" fill="#FAF4EA" stroke="#B8903A" stroke-width="2"/><path d="M84 58h72l-10 26H94z" fill="#0E4D31"/><path d="M74 192h92" stroke="#B8903A" stroke-width="5"/>',
  dish: '<ellipse cx="120" cy="152" rx="92" ry="28" fill="#593A25"/><ellipse cx="120" cy="142" rx="76" ry="20" fill="#B8903A"/><circle cx="98" cy="136" r="6" fill="#FAF4EA"/><circle cx="132" cy="139" r="6" fill="#0E4D31"/>',
  fest: '<path d="M28 190l32-62 26 42 32-74 32 62 26-32 42 64z" fill="#0E4D31"/><circle cx="60" cy="68" r="8" fill="#B8903A"/><circle cx="120" cy="48" r="8" fill="#FAF4EA"/><circle cx="180" cy="68" r="8" fill="#B8903A"/>',
  city: '<rect x="18" y="140" width="42" height="60" fill="#593A25"/><rect x="70" y="96" width="32" height="104" fill="#0E4D31"/><path d="M130 200V66l26 32 26-32v134z" fill="#B8903A"/><rect x="190" y="126" width="34" height="74" fill="#593A25"/>'
};

const art = (k, old = 0) =>
  `<svg viewBox="0 0 240 200" role="img" aria-label="Museum illustration"><rect width="240" height="200" fill="${old ? '#DFC7A1' : '#95B8AF'}"/>${SH[k] || SH.dunes}</svg>`;

/* Verified Wikimedia Commons References */
const _HEGRA = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Qasr_al-Bint_necropolis%2C_Hegra_%28Mada%27in_Salih%29%2C_the_kingdom%27s_second_Nabatean_capital_after_Petra%2C_Saudi_Arabia.jpg?width=900',
  credit: 'Carole Raddato · Wikimedia Commons · CC BY-SA'
};
const _DIRIYAH = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/At-Turaif_District.jpg?width=900',
  credit: 'xiquinhosilva · Wikimedia Commons · CC BY 2.0'
};
const _ALULA = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Elephant_rock%2C_Al-%27Ula_%282024%29.jpg?width=900',
  credit: 'Wikimedia Commons Contributor · CC BY-SA 4.0'
};
const _JEDDAH = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Balad%2C_Jeddah.jpg?width=900',
  credit: 'Tahir mq · Wikimedia Commons · CC BY-SA 4.0'
};
const _RIYADH_FORT = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al_Masmak%2C_Riyadh%2C_Saudi_Arabia_%284845552452%29.jpg?width=900',
  credit: 'Michael Pick · Wikimedia Commons · CC BY 2.0'
};
const _RIYADH_MODERN = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kingdom_Centre%2C_Riyadh_%286129688934%29.jpg?width=900',
  credit: 'Wajahat Mahmood · Wikimedia Commons · CC BY-SA 2.0'
};
const _RIJAL_ALMAA = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rijal_Almaa_village_2021.jpg?width=900',
  credit: 'Richard Mortel · Wikimedia Commons · CC BY 2.0'
};
const _DESERT = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sands_of_al-Dahna%2C_eastern_Saudi_Arabia_%284%29_%2850620707316%29.jpg?width=900',
  credit: 'Richard Mortel · Wikimedia Commons · CC BY 2.0'
};

const MEDIA = {
  'home-history': _HEGRA,
  'home-traditions': _JEDDAH,
  'home-landmarks': _DIRIYAH,
  'home-future': _RIYADH_MODERN,
  'time-0': _ALULA,
  'time-1': _HEGRA,
  'time-2': _DIRIYAH,
  'time-3': _RIYADH_FORT,
  'time-4': _RIYADH_MODERN,
  'place-diriyah': _DIRIYAH,
  'place-alula': _ALULA,
  'place-hegra': _HEGRA,
  'place-jabal': _DESERT,
  'place-historic': _JEDDAH,
  'place-riyadh': _RIYADH_FORT,
  'place-abha': _RIJAL_ALMAA,
  'place-rijal': _RIJAL_ALMAA,
  'then-1': _DIRIYAH,
  'now-1': _RIYADH_MODERN
};

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const fig = (n, caption, k) => {
  const m = MEDIA[n];
  const alt = escAttr(caption);
  const capText = escAttr(caption + (m ? ' · ' + m.credit : ''));
  return `<figure class="fig" data-k="${k}" data-c="${alt}" tabindex="0" role="button" aria-label="Inspect image: ${alt}">
    <img src="images/${n}.jpg" ${m ? `data-r="${escAttr(m.src)}"` : ''} alt="${alt}" loading="lazy" onerror="fbk(this,'${k}')">
    <figcaption>${capText}</figcaption>
  </figure>`;
};

function fbk(img, k) {
  if (img.dataset.r && !img.dataset.t) {
    img.dataset.t = '1';
    img.src = img.dataset.r;
    return;
  }
  const f = img.closest('figure');
  if (f) {
    const cap = f.querySelector('figcaption');
    if (cap) cap.textContent = f.dataset.c + ' · Museum illustration (local photo not included)';
  }
  img.outerHTML = art(k, 1);
}

const cmpimg = (n, k, old) => {
  const m = MEDIA[n];
  return `<img src="images/${n}.jpg" ${m ? `data-r="${escAttr(m.src)}"` : ''} alt="" onerror="if(this.dataset.r&&!this.dataset.t){this.dataset.t='1';this.src=this.dataset.r}else{this.outerHTML=art('${k}',${old ? 1 : 0})}">`;
};

/* Lightbox Gallery */
let LI = 0;
function openLightbox(idx) {
  const L = $$('.fig');
  if (!L.length) return;
  LI = ((idx % L.length) + L.length) % L.length;
  const f = L[LI];
  const mediaEl = f.querySelector('img, svg');
  const capHtml = f.querySelector('figcaption') ? f.querySelector('figcaption').innerHTML : f.dataset.c;
  modal(
    `<h3>${f.dataset.c} (${LI + 1} / ${L.length})</h3>
     ${mediaEl ? mediaEl.outerHTML : ''}
     <p>${capHtml}</p>
     <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.75rem">
       <button class="btn alt sm" id="pv" type="button">◀ PREVIOUS</button>
       <button class="btn alt sm" id="nx2" type="button">NEXT ▶</button>
     </div>`
  );
  const pv = $('#pv');
  const nx2 = $('#nx2');
  if (pv) pv.onclick = () => openLightbox(LI - 1);
  if (nx2) nx2.onclick = () => openLightbox(LI + 1);
}

document.addEventListener('keydown', (e) => {
  const m = $('#modal');
  if (!m) return;
  if (e.key === 'Escape') m.classList.remove('on');
  if (!$('#pv') || !m.classList.contains('on')) return;
  if (e.key === 'ArrowLeft') openLightbox(LI - 1);
  if (e.key === 'ArrowRight') openLightbox(LI + 1);
});

/* Secret Discoveries */
let secretCounter = 0;
const sec = (text) => {
  secretCounter += 1;
  const id = 'sec_' + page + '_' + secretCounter;
  const found = getSec().includes(id);
  return `<button type="button" class="secret ${found ? 'found' : ''}" data-sid="${id}" title="Secret Discovery" aria-label="Reveal hidden secret discovery" data-f="${escAttr(text)}">✦</button>`;
};

function modal(html) {
  const m = $('#modal');
  const box = $('#modal .box');
  if (!m || !box) return;
  box.innerHTML = html + '<p style="margin-top:1rem"><button type="button" class="btn alt sm" id="x">CLOSE</button></p>';
  m.classList.add('on');
  const x = $('#x');
  if (x) x.onclick = () => m.classList.remove('on');
}

const brandSvg = `<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
  <polygon points="16,2 30,16 16,30 2,16" fill="none" stroke="#DEC07B" stroke-width="2"/>
  <polygon points="16,8 24,16 16,24 8,16" fill="#0E4D31" stroke="#B8903A" stroke-width="1.5"/>
  <circle cx="16" cy="16" r="3" fill="#DEC07B"/>
</svg>`;

const hero = (title, subtitle, bodyHtml, isSmall) =>
  `<header class="hero ${isSmall ? 'small' : ''}">
    <div class="hero-inner">
      <h2>${subtitle}</h2>
      <h1>${title}</h1>
      ${bodyHtml || ''}
    </div>
  </header>`;

/* Quiz Engine */
function renderQuiz(el, qs, title) {
  if (!el) return;
  let i = 0;
  let score = 0;

  const draw = () => {
    if (i >= qs.length) {
      const msg =
        score === qs.length
          ? 'Perfect score! You explored every detail.'
          : score >= Math.ceil(qs.length / 2)
          ? 'Well done! You know your Saudi history and culture.'
          : 'Good start — review the cards above and try again.';
      el.innerHTML = `<h3>${title}</h3>
        <p class="date">${score} / ${qs.length}</p>
        <p>${msg}</p>
        <button type="button" class="btn" id="re">TRY AGAIN</button>`;
      $('#re', el).onclick = () => {
        i = 0;
        score = 0;
        draw();
      };
      return;
    }

    const q = qs[i];
    el.innerHTML = `<h3>${title}</h3>
      <p><b>Question ${i + 1} of ${qs.length}</b> · Score: ${score}</p>
      <p>${q[0]}</p>
      <div>${q[1].map((opt, j) => `<button type="button" class="opt" data-j="${j}">${opt}</button>`).join('')}</div>
      <div id="fb" aria-live="polite"></div>`;

    $$('.opt', el).forEach((btn) => {
      btn.onclick = () => {
        const chosen = +btn.dataset.j;
        $$('.opt', el).forEach((b) => (b.disabled = true));
        $$('.opt', el)[q[2]].classList.add('ok');
        if (chosen === q[2]) score += 1;
        else btn.classList.add('no');
        const prefix = chosen === q[2] ? '✔ Correct! ' : '✘ Not quite. ';
        $('#fb', el).innerHTML = `<p style="margin-top:.7rem"><b>${prefix}</b>${q[3]}</p>
          <button type="button" class="btn sm" id="nx">${i + 1 < qs.length ? 'NEXT QUESTION ▶' : 'SEE RESULTS'}</button>`;
        $('#nx', el).onclick = () => {
          i += 1;
          draw();
        };
      };
    });
  };

  draw();
}

/* Historical Timeline & Time Machine Data */
const TL = [
  [
    '6th–1st c. BCE',
    'Dadan & the Lihyanite Kingdom',
    'Located in the AlUla oasis along ancient trade routes, Dadan flourished under the Lihyanite kingdom with rock-cut tombs, stone sculptures, and inscriptions.',
    'dunes',
    'Caravans linked southern Arabian incense lands with northern trade networks.'
  ],
  [
    '1st c. BCE–1st c. CE',
    'Nabataeans & Hegra',
    'The Nabataeans shaped Hegra (Al-Hijr) as a major desert city with more than 110 monumental sandstone tombs and engineered wells and cisterns.',
    'tomb',
    'Hegra became Saudi Arabia’s first UNESCO World Heritage Site in 2008.'
  ],
  [
    '1727–1818',
    'The First Saudi State',
    'Founded in 1727 by Imam Muhammad bin Saud with Diriyah (At-Turaif) as its capital, establishing state governance and stability in central Arabia.',
    'mud',
    'At-Turaif in Diriyah is inscribed as a UNESCO World Heritage Site.'
  ],
  [
    '1824–1891',
    'The Second Saudi State',
    'Re-established in 1824 by Imam Turki bin Abdullah with Riyadh as its capital, maintaining statehood across central Arabia.',
    'fort',
    'Historic Al Masmak Fortress in Riyadh recalls this era.'
  ],
  [
    '1902–1932',
    'Unification of Saudi Arabia',
    'Beginning with King Abdulaziz regaining Riyadh in 1902 and uniting regions over three decades, the Kingdom of Saudi Arabia was proclaimed on 23 September 1932.',
    'city',
    '23 September is celebrated nationwide as Saudi National Day.'
  ]
];

/* Eight Landmarks Data */
const PL = [
  [
    'Diriyah & At-Turaif',
    380,
    215,
    'mud',
    'Birthplace of the First Saudi State in 1727 and a UNESCO World Heritage Site.',
    'Center of early Saudi statehood and Najdi mud-brick architecture.',
    'Mud-brick walls, clay plaster, and tamarisk timber suited desert summers and winters.',
    'At-Turaif links historic governance with modern cultural renewal.'
  ],
  [
    'AlUla',
    152,
    118,
    'mount',
    'An ancient desert oasis valley in northwest Arabia framed by sandstone canyons and palm groves.',
    'Fertile water springs sustained trade settlements and cultural exchange for millennia.',
    'Natural sandstone formations such as Elephant Rock rise from golden sand.',
    'AlUla blends archaeology, desert landscapes, and contemporary arts.'
  ],
  [
    'Hegra (Al-Hijr)',
    132,
    92,
    'tomb',
    'Southern Nabataean city and Saudi Arabia’s first UNESCO World Heritage Site (2008).',
    'Over 110 monumental tombs carved into sandstone cliffs reflect ancient caravan wealth.',
    'Carved facades and rock-cut water channels show advanced desert engineering.',
    'Hegra preserves Nabataean stone monuments in a quiet desert setting.'
  ],
  [
    'Jabal Ikmah',
    176,
    96,
    'dunes',
    'A sandstone canyon in AlUla often called an “open-air library.”',
    'Hundreds of ancient inscriptions in Dadanitic, Minaic, Thamudic, and early Arabic record travel and devotion.',
    'Carved into sheer rock walls inside a sheltered desert gorge.',
    'It offers direct glimpses into ancient Arabian scripts and journeys.'
  ],
  [
    'Historic Jeddah (Al-Balad)',
    112,
    292,
    'house',
    'Historic Red Sea port district of Jeddah and a UNESCO World Heritage Site.',
    'Long served as a vital trade and pilgrimage gateway connecting Arabia and the wider world.',
    'Coral-stone houses feature carved wooden rawashin (bay windows) for airflow and shade.',
    'Al-Balad preserves coastal merchant architecture beside modern Jeddah.'
  ],
  [
    'Riyadh & Its Landmarks',
    332,
    258,
    'tower',
    'Saudi Arabia’s capital city, bridging historic fortresses and modern urban landmarks.',
    'Central to the Second Saudi State and twentieth-century national unification.',
    'Al Masmak Fortress and Murabba Palace stand beside modern towers like Kingdom Centre.',
    'Riyadh showcases rapid modern growth rooted in central Arabian history.'
  ],
  [
    'Abha & the Asir Region',
    205,
    395,
    'mount',
    'Highland mountain region in southwestern Saudi Arabia known for cool air and mist.',
    'Celebrated for mountain hospitality, folk traditions, and Al-Qatt Al-Asiri wall art.',
    'High elevations and green mountain slopes contrast with desert dunes.',
    'Asir offers cool climate, terraced slopes, and distinct regional heritage.'
  ],
  [
    'Rijal Almaa',
    172,
    418,
    'fort',
    'A historic stone village set in a lush valley of the Asir mountains.',
    'Connected highland routes with lower valleys and Red Sea coastal trade.',
    'Multi-story stone and mud-brick tower houses cluster along the valley slope.',
    'Its stepped stone towers create an unforgettable mountain panorama.'
  ]
];

const QZ = {
  history: [
    [
      'Where was the First Saudi State established in 1727?',
      ['Riyadh', 'Diriyah', 'Jeddah'],
      1,
      'Imam Muhammad bin Saud founded the First Saudi State in 1727 with Diriyah as its capital.'
    ],
    [
      'Who re-established the Second Saudi State in 1824?',
      ['Imam Turki bin Abdullah', 'King Abdulaziz', 'Imam Faisal'],
      0,
      'Imam Turki bin Abdullah established the Second Saudi State in 1824 with Riyadh as its capital.'
    ],
    [
      'In which year was the Kingdom of Saudi Arabia unified?',
      ['1727', '1824', '1932'],
      2,
      'The Kingdom of Saudi Arabia was unified on 23 September 1932.'
    ],
    [
      'Which civilization carved the sandstone tombs at Hegra?',
      ['The Nabataeans', 'The Vikings', 'The Aztecs'],
      0,
      'The Nabataeans carved Hegra’s tombs, making it Saudi Arabia’s first UNESCO World Heritage Site (2008).'
    ],
    [
      'Which ancient oasis kingdom in AlUla left rock inscriptions at Jabal Ikmah?',
      ['Dadan and the Lihyanites', 'Carthage', 'Angkor'],
      0,
      'Dadan was the capital of the Lihyanite kingdom along ancient trade routes.'
    ]
  ],
  traditions: [
    [
      'What is traditional Saudi Arabic coffee called?',
      ['Gahwa', 'Espresso', 'Matcha'],
      0,
      'Gahwa is lightly roasted coffee often spiced with cardamom and served with dates.'
    ],
    [
      'Which cloak is worn over a thobe on formal occasions?',
      ['Bisht', 'Parka', 'Poncho'],
      0,
      'The bisht is a traditional cloak worn on special and formal occasions.'
    ],
    [
      'What is Saudi Ardah?',
      ['A heritage performance with drums, poetry, and swords', 'A sea pearl-diving tool', 'A desert camel race'],
      0,
      'Al-Ardah Al-Najdiyah combines drums, poetry, and movement and is on UNESCO’s Intangible Cultural Heritage list.'
    ],
    [
      'Where are carved wooden rawashin (bay windows) found?',
      ['Historic Jeddah (Al-Balad)', 'Rub’ al Khali dunes', 'Najran oasis'],
      0,
      'Rawashin in Historic Jeddah cool interiors while offering shade and privacy.'
    ],
    [
      'Which dates mark Founding Day and Saudi National Day?',
      ['22 February and 23 September', '1 January and 1 May', '10 June and 10 July'],
      0,
      'Founding Day is 22 February and Saudi National Day is 23 September.'
    ]
  ]
};

/* Chapters */
const C = {};

C.index = () =>
  hero(
    'THE SECRETS OF SAUDI ARABIA',
    'A JOURNEY THROUGH TIME',
    `<p><b>Travel Through Time · Discover Living Traditions · Explore Hidden Treasures · Look Toward Vision 2030</b></p>
     <p>Enter an interactive digital museum across five chapters. Click gold stars (<span style="color:var(--gold-soft)">✦</span>) to uncover hidden facts, test your knowledge, and unlock the Final Secret.</p>
     <div style="display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap;margin-top:1rem">
       <a class="btn" href="#chapters">BEGIN YOUR JOURNEY</a>
       <a class="btn alt" style="color:var(--cream);border-color:var(--gold-soft)" href="history.html">CHAPTER 2: PAST ▶</a>
     </div>`
  ) +
  `<section>
    <h2 class="t">The Journey at a Glance</h2>
    <p class="lead">Select a date to preview key historical eras from ancient trade routes to the unification of the Kingdom.</p>
    <div class="tl" id="tp"></div>
    <div class="card" id="tpt" style="margin-top:.8rem"><b>${TL[0][0]} — ${TL[0][1]}:</b> ${TL[0][2]}</div>
  </section>
  <section class="band" id="chapters">
    <div>
      <h2 class="t">Five Chapters</h2>
      <p class="lead">Visit all five chapters to complete your museum journey and unlock the Final Secret in Chapter 5.</p>
      <div class="grid">
        <div class="card">
          <div class="meta-tag">Chapter 1 · Entrance</div>
          <h3>The Entrance</h3>
          <p>Opening hall introducing the museum concept, timeline preview, and chapter guide. ${sec('Visiting all five chapters unlocks the Final Secret in Chapter 5.')}</p>
          <div class="fact-box"><a href="#chapters">At The Entrance ↑</a></div>
        </div>` +
  [
    ['history', 'Chapter 2: Secrets of the Past', 'Ancient Arabia, Dadan, Nabataeans, Hegra, the First and Second Saudi States, and 1932 Unification.', 'tomb'],
    ['traditions', 'Chapter 3: Secrets of Our Traditions', 'Clothing, hospitality, gahwa, food, Ardah, celebrations, architecture, and daily customs.', 'cup'],
    ['landmarks', 'Chapter 4: Hidden Treasures', 'Interactive map and gallery for Diriyah, AlUla, Hegra, Jabal Ikmah, Jeddah Al-Balad, Riyadh, Abha, and Rijal Almaa.', 'mud'],
    ['future', 'Chapter 5: The Future Unveiled', 'Vision 2030, NEOM, The Red Sea Project, Qiddiya, innovation, Then vs. Now slider, and Final Secret.', 'city']
  ]
    .map(
      (c) => `<div class="card">
        ${fig('home-' + c[0], c[1], c[3])}
        <h3>${c[1]}</h3>
        <p>${c[2]}</p>
        <div class="fact-box"><a href="${c[0]}.html">Enter Chapter →</a></div>
      </div>`
    )
    .join('') +
  `</div>
    </div>
  </section>`;

C.history = () =>
  hero(
    'SECRETS OF THE PAST',
    'CHAPTER 2 · HISTORICAL JOURNEY',
    '<p>From ancient caravan routes and Hegra to the First and Second Saudi States and 1932 Unification</p>',
    true
  ) +
  `<section>
    <h2 class="t">Interactive Time Machine &amp; Timeline</h2>
    <p class="lead">Click a date button or move the slider to explore Saudi Arabia’s historical eras.</p>
    <div class="tl" id="tl"></div>
    <label for="tr" style="display:block;font-size:.85rem;font-weight:700;color:var(--brown)">Time Machine Slider:</label>
    <input type="range" id="tr" min="0" value="0" aria-label="Time machine slider">
    <div class="tm">
      <div id="tf"></div>
      <div>
        <div class="date" id="td"></div>
        <h3 id="tt"></h3>
        <p id="tx"></p>
        <p class="fact-box" id="th"></p>
      </div>
    </div>
  </section>
  <section class="band">
    <div>
      <h2 class="t">Ancient Arabia &amp; Trade Routes</h2>
      <div class="grid">
        <div class="card">
          <div class="meta-tag">Ancient Trade</div>
          <h3>Caravan &amp; Trade Routes</h3>
          <p>Trade networks connected southern Arabia’s incense and spice regions with northern centers and Red Sea ports. ${sec('Desert oases and wells made long-distance caravan travel possible.')}</p>
        </div>
        <div class="card">
          <div class="meta-tag">AlUla Oasis</div>
          <h3>Dadan &amp; The Lihyanites</h3>
          <p>Dadan was the capital of the Lihyanite kingdom, known for monumental rock tombs, sculptures, and inscriptions in northwest Arabia.</p>
        </div>
        <div class="card">
          <div class="meta-tag">Nabataean Heritage</div>
          <h3>The Nabataeans &amp; Hegra</h3>
          <p>The Nabataeans carved over 110 sandstone tombs at Hegra and built water channels and wells. ${sec('Hegra became Saudi Arabia’s first UNESCO World Heritage Site in 2008.')}</p>
        </div>
      </div>
    </div>
  </section>
  <section>
    <h2 class="t">The Saudi States &amp; Unification</h2>
    <div class="grid">
      <div class="card">
        <div class="meta-tag">Founded 1727</div>
        <h3>The First Saudi State</h3>
        <p>Founded in 1727 by Imam Muhammad bin Saud with Diriyah (At-Turaif) as its capital, lasting until 1818.</p>
      </div>
      <div class="card">
        <div class="meta-tag">Founded 1824</div>
        <h3>The Second Saudi State</h3>
        <p>Established in 1824 by Imam Turki bin Abdullah with Riyadh as its capital, lasting until 1891.</p>
      </div>
      <div class="card">
        <div class="meta-tag">23 September 1932</div>
        <h3>Unification of the Kingdom</h3>
        <p>After regaining Riyadh in 1902 and uniting regions over three decades, King Abdulaziz proclaimed the Kingdom of Saudi Arabia in 1932. ${sec('23 September is marked as Saudi National Day.')}</p>
      </div>
    </div>
  </section>
  <section class="beige-band">
    <div>
      <h2 class="t">Historical Quiz</h2>
      <div id="qz" class="card"></div>
    </div>
  </section>`;

C.traditions = () =>
  hero(
    'SECRETS OF OUR TRADITIONS',
    'CHAPTER 3 · CULTURAL IDENTITY',
    '<p>Attire, hospitality, gahwa, cuisine, Ardah, celebrations, architecture, and everyday customs</p>',
    true
  ) +
  `<section>
    <h2 class="t">Traditions &amp; Everyday Life</h2>
    <p class="lead">Click any photograph to view it in the lightbox. Cultural customs vary across regions while sharing warmth and generosity.</p>
    <div class="grid">` +
  [
    [
      'Traditional Clothing',
      'cloth',
      'Men wear the thobe with a ghutra or shemagh and a bisht on formal occasions; women wear the abaya, with distinct regional styles and embroidery across Najd, Hejaz, Asir, and beyond.',
      'Garments reflect regional climate, craft, and occasion.'
    ],
    [
      'Saudi Hospitality & Gahwa',
      'cup',
      'Gahwa (Arabic coffee) is lightly roasted, often spiced with cardamom, poured into small cups, and served with dates as a welcoming custom.',
      'Arabic coffee culture is on UNESCO’s Intangible Cultural Heritage list.'
    ],
    [
      'Traditional Saudi Food',
      'dish',
      'Shared dishes like spiced rice kabsa, crushed wheat jareesh, regional breads, and dates anchor family tables and gatherings.',
      'Hospitality at the table brings families and guests together.'
    ],
    [
      'Saudi Ardah & Traditional Dances',
      'fest',
      'Al-Ardah Al-Najdiyah combines drums, poetry, and movement alongside regional dances and traditional music across the Kingdom.',
      'Al-Ardah Al-Najdiyah is inscribed on UNESCO’s Intangible Cultural Heritage list.'
    ],
    [
      'Weddings, Celebrations & Customs',
      'dunes',
      'Weddings, Eid gatherings, Founding Day (22 February), and National Day (23 September) celebrate heritage and community life. ${sec("Founding Day is celebrated on 22 February.")}',
      'Celebrations pass stories and customs across generations.'
    ],
    [
      'Traditional Architecture',
      'house',
      'Najdi mud-brick homes with geometric patterns, Historic Jeddah coral-stone houses with rawashin bay windows, and Asir stone buildings suit local climates.',
      'Rawashin in Jeddah help ventilate and shade homes.'
    ]
  ]
    .map(
      (c) => `<div class="card">
        ${fig('trad-' + c[1], c[0], c[1])}
        <h3>${c[0]}</h3>
        <p>${c[2]}</p>
        <div class="fact-box"><b>Cultural Note:</b> ${c[3]}</div>
      </div>`
    )
    .join('') +
  `</div>
  </section>
  <section class="band">
    <div>
      <h2 class="t">Cultural Quiz</h2>
      <div id="qz" class="card"></div>
    </div>
  </section>`;

C.landmarks = () =>
  hero(
    'HIDDEN TREASURES',
    'CHAPTER 4 · REMARKABLE DESTINATIONS',
    '<p>Explore 8 destinations across Saudi Arabia with an interactive map and photo gallery</p>',
    true
  ) +
  `<section>
    <h2 class="t">Interactive Map of Saudi Arabia</h2>
    <p class="lead">Select a pin on the map to read each destination’s history, cultural significance, interesting facts, and why it is special. ${sec('Jabal Ikmah in AlUla features hundreds of ancient rock inscriptions.')}</p>
    <div class="map-layout">
      <div class="map">
        <svg viewBox="0 0 600 500" role="img" aria-label="Interactive map of Saudi Arabia">
          <path d="M62 82L205 58L310 138L435 225L542 332L468 432L325 452L242 422L185 382L115 302L78 198Z" fill="#DFC7A1" stroke="#593A25" stroke-width="3"/>
          <g id="pins"></g>
        </svg>
      </div>
      <div class="card" id="pi" aria-live="polite">
        <div class="meta-tag">Destination Details</div>
        <h3>${PL[0][0]}</h3>
        <p>${PL[0][4]}</p>
        <p><b>Historical &amp; Cultural Significance:</b> ${PL[0][5]}</p>
        <p><b>Interesting Fact:</b> ${PL[0][6]}</p>
        <div class="fact-box"><b>Why It Is Special:</b> ${PL[0][7]}</div>
      </div>
    </div>
  </section>
  <section class="band">
    <div>
      <h2 class="t">Destination Gallery</h2>
      <div class="grid" id="gal"></div>
    </div>
  </section>`;

C.future = () =>
  hero(
    'THE FUTURE UNVEILED',
    'CHAPTER 5 · HERITAGE & TOMORROW',
    '<p>Vision 2030, NEOM, The Red Sea Project, Qiddiya, modern innovation, Then vs. Now, and the Final Secret</p>',
    true
  ) +
  `<section>
    <h2 class="t">Connecting Past, Present &amp; Future</h2>
    <p class="lead">Saudi Arabia’s development pairs cultural preservation and community values with tourism, modern architecture, and innovation. ${sec('Saudi Vision 2030 was launched in 2016.')}</p>
    <div class="grid">
      <div class="card"><h3>Tourism &amp; Culture</h3><p>Expanding cultural heritage sites, museums, and travel experiences connects Saudi history with visitors worldwide.</p></div>
      <div class="card"><h3>Modern Architecture</h3><p>Contemporary buildings, urban planning, and restored historic quarters shape modern cities.</p></div>
      <div class="card"><h3>Technology &amp; Innovation</h3><p>Digital services, sustainability initiatives, and research support future growth and opportunity.</p></div>
    </div>
  </section>
  <section class="dark">
    <div>
      <h2 class="t">Vision 2030 Initiatives</h2>
      <div class="grid">` +
  [
    ['NEOM', 'A planned region in northwest Saudi Arabia focused on urban design, clean energy, technology, and sustainability.'],
    ['The Red Sea Project', 'A coastal tourism destination along Red Sea islands, lagoons, and desert landscapes.'],
    ['Qiddiya', 'A planned entertainment, sports, and arts destination near Riyadh.'],
    ['Diriyah Gate', 'Cultural and urban development around historic Diriyah linking heritage and modern visitors.']
  ]
    .map(
      (item) => `<div class="card" style="background:rgba(255,255,255,0.06);color:var(--cream)">
        <h3>${item[0]}</h3>
        <p>${item[1]}</p>
      </div>`
    )
    .join('') +
  `</div>
      
    </div>
  </section>
  <section>
    <h2 class="t">Then vs. Now Comparison Slider</h2>
    <div class="cmp">
      <div>${cmpimg('then-1', 'mud', 1)}<span class="lab">THEN: Historic Mud-Brick Heritage</span></div>
      <div id="nw" style="clip-path:inset(0 0 0 50%)">${cmpimg('now-1', 'city', 0)}<span class="lab right">NOW: Modern Saudi Arabia</span></div>
    </div>
    <label for="cr" style="display:block;font-size:.85rem;font-weight:700;color:var(--brown)">Adjust Comparison Slider:</label>
    <input type="range" id="cr" min="0" max="100" value="50" aria-label="Then and Now slider">
  </section>
  <section class="band">
    <div>
      <h2 class="t">The Final Secret</h2>
      <div id="fin" class="final"></div>
    </div>
  </section>`;

const AUD = {
  traditions: [
    ['Ardah: traditional performance', 'ardah'],
    ['Arabic coffee being prepared', 'coffee'],
    ['Traditional instruments', 'instruments']
  ],
  landmarks: [['Desert ambience', 'desert']]
};

const NAR = {
  index: [
    'Welcome',
    'Welcome to The Secrets of Saudi Arabia. Over five chapters you will travel from ancient caravan routes to the Vision 2030 era. Look for the gold stars: each one hides a discovery.'
  ],
  history: [
    'Ancient Arabia and Diriyah',
    'Long before the Kingdom, the Arabian Peninsula lay on trade routes that carried incense and spices. At Dadan the Lihyanites built a kingdom, and at Hegra the Nabataeans carved tombs into sandstone. In 1727, Imam Muhammad bin Saud founded the First Saudi State at Diriyah.'
  ],
  traditions: [
    'Hospitality',
    'Hospitality in Saudi Arabia often begins with gahwa, Arabic coffee, served with dates. It is poured in small cups, and guests are welcomed warmly.'
  ],
  landmarks: [
    'AlUla',
    'AlUla is a valley of sandstone cliffs and oases in northwest Saudi Arabia. Its Hegra site became the Kingdom’s first UNESCO World Heritage Site in 2008.'
  ],
  future: [
    'Vision 2030',
    'Saudi Vision 2030, launched in 2016, sets goals to diversify the economy and grow tourism, technology and education. Projects such as the Red Sea destination, Qiddiya and Diriyah Gate are part of that plan.'
  ]
};

const VIDEOS = [];

function mediaInit() {
  const a = AUD[page] || [];
  const n = NAR[page];
  const v = VIDEOS.filter((x) => x.page === page);

  let h = '<section class="band" id="media"><div><h2 class="t">Sounds, Stories &amp; Film</h2>';
  h += '<p class="lead">Authentic cultural audio recordings and embed-verified video clips were not included in this build because outbound media download was unavailable. Narration scripts and verified reference links are provided below.</p>';
  if (n) {
    h += `<div class="card"><b>Narrated introduction: ${n[0]}</b>
      <p class="nf">No local narration audio file is bundled in this archive.</p>
      <details open><summary>Narration script</summary><p>${n[1]}</p></details>
    </div>`;
  }
  if (a.length) {
    h += '<div class="grid" style="margin-top:.75rem">' + a
      .map(
        (x) => `<div class="card"><b>${x[0]}</b>
          <p class="nf" style="margin-top:.45rem">Authentic recording not included (external media download unavailable in this environment).</p>
        </div>`
      )
      .join('') + '</div>';
  }
  if (v.length) {
    h += v
      .map(
        (x) => `<div class="card" style="margin-top:1rem"><b>${x.title}</b>
          <div style="aspect-ratio:16/9"><iframe style="width:100%;height:100%;border:0" src="https://www.youtube-nocookie.com/embed/${x.id}" title="${x.title}" loading="lazy" allowfullscreen></iframe></div>
        </div>`
      )
      .join('');
  } else if (page === 'landmarks' || page === 'future') {
    h += `<div class="card" style="margin-top:1rem">
      <b>Official Heritage &amp; Tourism Video Channel</b>
      <p style="margin:.45rem 0">No unverified video embed IDs are preloaded. View official heritage and destination videos on <a href="https://www.youtube.com/@ExperienceAlUla" target="_blank" rel="noopener">Experience AlUla on YouTube</a>.</p>
    </div>`;
  }

  const footer = $('footer');
  if (footer) footer.insertAdjacentHTML('beforebegin', h + '</div></section>');
}

function init() {
  secretCounter = 0;

  const v = vis();
  if (CHAPTERS.includes(page) && !v.includes(page)) {
    v.push(page);
    svVis(v);
  }

  const doneCount = completedChapters().length;
  const totalCount = CHAPTERS.length;
  const pct = Math.round((doneCount / totalCount) * 100);

  const a = document.getElementById('app');
  if (!a) return;

  a.innerHTML = `<nav aria-label="Primary Museum Navigation">
    <div class="brand-wrap">${brandSvg}<b>THE SECRETS OF SAUDI ARABIA</b></div>
    ${PG.map((p) => `<a href="${p[0]}.html" class="${p[0] === page ? 'on' : ''}">${p[1]}</a>`).join('')}
    <div class="prog-wrap">
      <span>Progress: ${doneCount}/${totalCount} Chapters (${pct}%) · Secrets: ${getSec().length}</span>
      <div class="prog"><i id="pb" style="width:${pct}%"></i></div>
    </div>
  </nav>
  <main>${(C[page] || C.index)()}</main>
  <footer>
    <div class="foot-inner">
      <p><b>Sources:</b>
        <a href="https://www.visitsaudi.com" target="_blank" rel="noopener">visitsaudi.com</a> ·
        <a href="https://whc.unesco.org/en/list/1293" target="_blank" rel="noopener">UNESCO Hegra</a> ·
        <a href="https://whc.unesco.org/en/list/1329" target="_blank" rel="noopener">UNESCO At-Turaif</a> ·
        <a href="https://www.vision2030.gov.sa" target="_blank" rel="noopener">Vision 2030</a>
      </p>
      <p>See <a href="CREDITS.md">CREDITS.md</a> for photo attributions and <a href="MEDIA-TODO.md">MEDIA-TODO.md</a> for missing media.
        <a href="index.html">Home</a> ·
        <button type="button" class="btn alt sm" id="rs" style="padding:.25rem .65rem;color:var(--sand);border-color:var(--sand)">RESET PROGRESS</button>
      </p>
    </div>
  </footer>
  <div id="modal" role="dialog" aria-modal="true" aria-label="Museum detail dialog"><div class="box"></div></div>`;

  const rs = $('#rs');
  if (rs) {
    rs.onclick = () => {
      resetAllProgress();
      location.href = 'index.html';
    };
  }

  document.addEventListener('click', (e) => {
    const s = e.target.closest('.secret');
    if (s) {
      if (s.dataset.sid) addSec(s.dataset.sid);
      s.classList.add('found');
      modal('<h3>✦ Secret Discovered</h3><p>' + s.dataset.f + '</p>');
      return;
    }
    const f = e.target.closest('.fig');
    if (f) openLightbox($$('.fig').indexOf(f));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const f = e.target.closest('.fig');
      if (f) {
        e.preventDefault();
        openLightbox($$('.fig').indexOf(f));
      }
    }
  });

  const modalEl = $('#modal');
  if (modalEl) {
    modalEl.onclick = (e) => {
      if (e.target.id === 'modal') modalEl.classList.remove('on');
    };
  }

  if (page === 'index') {
    const tp = $('#tp');
    if (tp) {
      tp.innerHTML = TL.map((t, idx) => `<button type="button" class="${idx === 0 ? 'on' : ''}">${t[0]}</button>`).join('');
      $$('#tp button').forEach((btn, idx) => {
        btn.onclick = () => {
          $$('#tp button').forEach((x) => x.classList.remove('on'));
          btn.classList.add('on');
          const tpt = $('#tpt');
          if (tpt) tpt.innerHTML = `<b>${TL[idx][0]} — ${TL[idx][1]}:</b> ${TL[idx][2]} <span style="color:var(--brown)">(${TL[idx][4]})</span>`;
        };
      });
    }
  }

  if (page === 'history') {
    const g = (idx) => {
      const safe = Math.max(0, Math.min(TL.length - 1, Number(idx) || 0));
      $$('#tl button').forEach((b, j) => b.classList.toggle('on', safe === j));
      const tr = $('#tr');
      if (tr) tr.value = safe;
      const td = $('#td');
      const tt = $('#tt');
      const tx = $('#tx');
      const th = $('#th');
      const tf = $('#tf');
      if (td) td.textContent = TL[safe][0];
      if (tt) tt.textContent = TL[safe][1];
      if (tx) tx.textContent = TL[safe][2];
      if (th) th.innerHTML = `<b>Highlight:</b> ${TL[safe][4]}`;
      if (tf) tf.innerHTML = fig('time-' + safe, TL[safe][1], TL[safe][3]);
    };
    const tl = $('#tl');
    if (tl) tl.innerHTML = TL.map((t) => `<button type="button">${t[0]}</button>`).join('');
    const tr = $('#tr');
    if (tr) {
      tr.max = TL.length - 1;
      tr.oninput = (e) => g(+e.target.value);
    }
    $$('#tl button').forEach((b, idx) => (b.onclick = () => g(idx)));
    g(0);
    renderQuiz($('#qz'), QZ.history, 'The Mystery Challenge');
  }

  if (page === 'traditions') {
    renderQuiz($('#qz'), QZ.traditions, 'Guess the Tradition');
  }

  if (page === 'landmarks') {
    const pins = $('#pins');
    if (pins) {
      pins.innerHTML = PL.map(
        (p, idx) => `<g class="pin ${idx === 0 ? 'on' : ''}" data-i="${idx}" tabindex="0" role="button" aria-label="${p[0]}">
          <circle cx="${p[1]}" cy="${p[2]}" r="11"/>
          <text x="${p[1] + 15}" y="${p[2] + 4}">${p[0]}</text>
        </g>`
      ).join('');
      const choosePin = (p) => {
        const l = PL[+p.dataset.i];
        if (!l) return;
        $$('.pin').forEach((x) => x.classList.remove('on'));
        p.classList.add('on');
        const pi = $('#pi');
        if (pi) {
          pi.innerHTML = `<div class="meta-tag">Destination ${+p.dataset.i + 1} of ${PL.length}</div>
            <h3>${l[0]}</h3>
            <p>${l[4]}</p>
            <p><b>Historical &amp; Cultural Significance:</b> ${l[5]}</p>
            <p><b>Interesting Fact:</b> ${l[6]}</p>
            <div class="fact-box"><b>Why It Is Special:</b> ${l[7]}</div>`;
        }
      };
      $$('.pin').forEach((p) => {
        p.onclick = () => choosePin(p);
        p.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            choosePin(p);
          }
        };
      });
    }
    const gal = $('#gal');
    if (gal) {
      gal.innerHTML = PL.map((p) => {
        const slug = p[0].split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
        return `<div class="card">
          ${fig('place-' + slug, p[0], p[3])}
          <h3>${p[0]}</h3>
          <p>${p[4]}</p>
          <div class="fact-box">${p[7]}</div>
        </div>`;
      }).join('');
    }
  }

  if (page === 'future') {
    const cr = $('#cr');
    const nw = $('#nw');
    if (cr && nw) {
      cr.oninput = (e) => {
        nw.style.clipPath = `inset(0 0 0 ${e.target.value}%)`;
      };
    }
    const fin = $('#fin');
    if (fin) {
      if (allFiveUnlocked()) {
        fin.innerHTML = `<blockquote>“The greatest treasure of Saudi Arabia is not hidden beneath its land or inside its ancient walls. It lives in its history, its people, its traditions, and the generations who continue to shape its future.”</blockquote>
          <p>All <b>${CHAPTERS.length}/${CHAPTERS.length}</b> chapters explored.</p>
          <button type="button" class="btn" id="rj">RESTART THE JOURNEY</button>`;
        const rj = $('#rj');
        if (rj) {
          rj.onclick = () => {
            resetAllProgress();
            location.href = 'index.html';
          };
        }
      } else {
        fin.innerHTML = `<p>Visit all five chapters to unlock the final secret (${doneCount}/${totalCount} chapters explored).</p>`;
      }
    }
  }

  mediaInit();
}

init();
