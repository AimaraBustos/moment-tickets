const eventsData = [
  {
    id: 'neon-matrix',
    name: 'NEON MATRIX FESTIVAL 2025',
    displayTitle: 'NEON MATRIX<br />FESTIVAL 2025',
    tag: 'FESTIVAL · ÚLTIMAS ENTRADAS',
    category: 'Festival',
    moment: 'popular',
    isHero: true,
    date: 'Sáb 15 nov · 22:00 hrs',
    venue: 'Espacio Riesco, Huechuraba',
    minPrice: 18000,
    totalTickets: 300,
    ticketsLeft: 18,
    daysLeft: 3,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVSl_wbv1ki80y12ZmteWDCXQfm1-rFHvtUfwBdnplPbU0Xxsx0-EVtcQDQJGjGogxJFDCoxfxy_XVZzAmvopyO0bNJyMgR4UJYnEGJUN7QOzWWKAd-FK8qGpmpH8X8mpTMSzyhVyFqyZKZU3coS29xIBZ7DhcwSV7fVz-4yzz8ILPoqV4BHyOHjKxutfihKtejz-D6ueYlOQIZQX1m1kVhs0Yu9tgyd-al4VkDYqwKAwr0vmkAUgwEw',
    description:
      'Festival masivo de música electrónica en Espacio Riesco con láseres neón magenta, visuales inmersivas y DJs internacionales hasta el amanecer.',
    tiers: [
      { id: 'gen', name: 'General Fase 2', desc: 'Acceso a pista principal', price: 18000 },
      { id: 'vip', name: 'VIP Standing', desc: 'Barra preferencial y zona elevada', price: 32000 },
      { id: 'back', name: 'Backstage Experience', desc: 'Acceso tras escenario y welcome drink', price: 58000 }
    ]
  },
  {
    id: 'club-subterraneo',
    name: 'Club Subterráneo Nights',
    displayTitle: 'Club Subterráneo<br />Nights',
    tag: 'DISCOTECA · QUEDAN 14',
    category: 'Discoteca',
    moment: 'today',
    isHero: false,
    date: 'Hoy · 23:00 hrs',
    venue: 'Paseo Orrego Luco, Providencia',
    minPrice: 8000,
    totalTickets: 120,
    ticketsLeft: 14,
    daysLeft: 0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB1OpTaJAmy0Zd-g-q77kmr_rYyaxuQ9iFruKg05uWKNnYruNBc6EOMfHIBUjHJkekoz_aCFCo72P9_4Pc33lq3yi6MBCXBepb942JOvglJXBUhQHZQ7am0atgSH5aEsFcE4Q1AjveiO5SaCSQJBMJacKG8jTIG_eU1igsXa45Hj9NP72XJOSmExzilSlfTaJ8nFw-5fFs5r7rkVZsd2JpSfsru2tXK4VCAfUfg4-H66nmdcnkUgEYAA',
    description:
      'Noche underground en Providencia con iluminación neón, residentes de house y pista principal hasta las 04:30 hrs.',
    tiers: [
      { id: 'gen', name: 'Entrada General', desc: 'Acceso válido toda la noche', price: 8000 },
      { id: 'cover', name: 'General + Cover', desc: 'Incluye 1 trago nacional o cerveza', price: 12000 }
    ]
  },
  {
    id: 'techno-metronomo',
    name: 'Techno Room @ Metrónomo',
    displayTitle: 'Techno Room<br />@ Metrónomo',
    tag: 'FIESTA · LISTA ACTIVA',
    category: 'Fiesta',
    moment: 'today',
    isHero: false,
    date: 'Hoy · 23:30 hrs',
    venue: 'Sala Metrónomo, Recoleta',
    minPrice: 12000,
    totalTickets: 180,
    ticketsLeft: 62,
    daysLeft: 0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnaOVBKzeiQyRV0sYJDfmNdsrUlJhvGFgepaN6hWwSW41dQt1RWDhY3wuzSlu3XZ1-_KqRO-dClHykAZMFy7-5OeWFL9Bi5GSNu0ZN3OimqexomOiezk8y1BjC60HwXBBZcLjNSBCEvbBdVtVshzTx-6K0kYWGHNBEgR4wgtbAiEthFsD78HzVl7-l46ZfcW1l3r87WH2NkGpwUXWVAROniIkvXSkp88zZeN9i5RAjl3DV5j7bsB4ymg',
    description:
      'Warehouse techno session en Recoleta con sistema de sonido Funktion-One y visuales estroboscópicas.',
    tiers: [
      { id: 'prev2', name: 'Preventa 2', desc: 'Acceso general sin horario límite', price: 12000 },
      { id: 'vip', name: 'Mesa Balcón', desc: 'Acceso preferencial segundo piso', price: 24000 }
    ]
  },
  {
    id: 'club-amanda',
    name: 'Club Amanda: Pop & Hits Live',
    displayTitle: 'Club Amanda:<br />Pop & Hits Live',
    tag: 'DISCOTECA · VITACURA',
    category: 'Discoteca',
    moment: 'today',
    isHero: false,
    date: 'Hoy · 22:30 hrs',
    venue: 'Embajador Doussinague, Vitacura',
    minPrice: 10000,
    totalTickets: 160,
    ticketsLeft: 40,
    daysLeft: 0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmc72U7KfGvpO3x1xLSL3vNzPLQwkbs_DRA3WnJ2czZJJRDazaNXOjuzB9sU9682y4X8Ty95FE4tAPJsK0_BTEtyWmPQDcGK8rxmEXfmtLOfanu-EWzQsFKT7szydFotTFApQUz7B7OmNDYs5OJG2OnDyIcn3ZwkfUdHvRvvd1Lj6FxTkncCezZ9-En7QMmP8otIhR04d-fPCt_XZy_MsCDo_peuXDmQCD_DDlFBa88Hww1nA0WblCUQ',
    description:
      'Banda en vivo con lo mejor del pop actual y DJ set bailable en los salones de Club Amanda.',
    tiers: [
      { id: 'gen', name: 'Acceso c/cover', desc: 'Incluye cover de bienvenida', price: 10000 },
      { id: 'vip', name: 'Salón VIP', desc: 'Acceso preferencial y barra exclusiva', price: 20000 }
    ]
  },
  {
    id: 'el-clan',
    name: 'Sesiones Bellavista @ El Clan',
    displayTitle: 'Sesiones Bellavista<br />@ El Clan',
    tag: 'CONCIERTO · ÍNTIMO',
    category: 'Concierto',
    moment: 'today',
    isHero: false,
    date: 'Hoy · 21:00 hrs',
    venue: 'Bombero Núñez, Bellavista',
    minPrice: 7000,
    totalTickets: 110,
    ticketsLeft: 28,
    daysLeft: 0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbCybswi3d5diiB2BexM0aVOpjUKdpREQ5v2FkmGhjqgemFJwbTUgr5v7gc_9xh8tZJ_NLsj4eFO0NEUsRr0yqagLIjYvNEzzgU9dULzkccPIEIlfzv_heIdvYDhJaaGOIY8j1E0NzLTdsXNTNswH4oGhHkS5n0ls2MVtg1GRoy9xgpD79VAKEdS1e5nmc_8v3N5HjlGqGRFjTYmJDCzd4RIMH_W_5ilYilDksKproL3NyV00WKYURvQ',
    description:
      'Ciclo de bandas indie chilenas en vivo en el corazón de Bellavista con ambiente bohemio y terraza.',
    tiers: [
      { id: 'puerta', name: 'Entrada Puerta', desc: 'Acceso general al show + fiesta', price: 7000 },
      { id: 'doble', name: 'Promo 2×1', desc: 'Dos entradas generales', price: 12000 }
    ]
  },
  {
    id: 'sundance-sunset',
    name: 'Sundance Sunset Open-Air',
    displayTitle: 'Sundance Sunset<br />Open-Air',
    tag: 'FESTIVAL AL AIRE LIBRE · PREVENTA 1',
    category: 'Festival',
    moment: 'weekend',
    isHero: true,
    date: 'Sáb 15 nov · 16:00 hrs',
    venue: 'Club Hípico, Santiago Centro',
    minPrice: 15000,
    totalTickets: 400,
    ticketsLeft: 76,
    daysLeft: 3,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6tC2hgCVMO_JwWu3lgneQ24sZAHr3rbJnUAut7Nf0l4wWXjYoqNztDJdSaLHzA9COnHroiqNI7bPXCVdT7YtUQ2yIfNqiGREIo-KzXDBlpd_zxfcJU5WKpaAZqsNO_wANkyX997YJHpLNjwj6sTM4srUW0MNQgsenK_REsdCG0OBe2_1xYsrUxfM2Z8olv9O4JJrelYLPR7WHBJgSP-5zsI8ao-r53ybN-KppzmBxNhuKy43KqsN2AA',
    description:
      '10 horas de música ininterrumpida con 2 escenarios simultáneos, patio de foodtrucks y barras de autor en los jardines de Club Hípico.',
    tiers: [
      { id: 'prev1', name: 'Preventa 1 General', desc: 'Acceso a ambos escenarios', price: 15000 },
      { id: 'vip', name: 'VIP Sunset Deck', desc: 'Zona sombra, baños VIP y barras rápidas', price: 28000 }
    ]
  },
  {
    id: 'fabrizio-copano',
    name: 'Fabrizio Copano: Solo en Santiago',
    displayTitle: 'Fabrizio Copano:<br />Solo en Santiago',
    tag: 'STAND-UP · ÚLTIMAS BUTACAS',
    category: 'Stand-Up',
    moment: 'weekend',
    isHero: false,
    date: 'Dom 16 nov · 20:00 hrs',
    venue: 'Teatro Nescafé de las Artes, Providencia',
    minPrice: 14000,
    totalTickets: 220,
    ticketsLeft: 22,
    daysLeft: 4,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlEr1R2PA9K-2HsqzGuCjhEh5DtLiSoTk6dg-Hj4svZoCrzdFZ55ODgn4Luyy9xJROorDBObynhO2ct9fp0ILGi3txDnn95n4nnFrRM4GMep1-rsdOMKRryhNyJPmN5nxK4_NV2rXfyVM9zQ72Mh7lczaqpa8ox1RwQxPONNL-c8n2-woge2xkKweIX4sJgLUmQKvfo3CR6uHCwO5W11i5eP5ETTZNTuTXfQZalrX8deTSVk1v2bENTg',
    description:
      'Nuevo espectáculo de comedia inédito en Santiago antes de su gira internacional.',
    tiers: [
      { id: 'platea-alta', name: 'Platea Alta', desc: 'Asiento numerado', price: 14000 },
      { id: 'platea-baja', name: 'Platea Baja Preferencial', desc: 'Primeras 10 filas', price: 24000 }
    ]
  },
  {
    id: 'trap-neoperreo',
    name: 'Trap & NeoPerreo Fest Vol. 4',
    displayTitle: 'Trap & NeoPerreo<br />Fest Vol. 4',
    tag: 'URBANO · CAUPOLICÁN',
    category: 'Urbano',
    moment: 'weekend',
    isHero: false,
    date: 'Vie 14 nov · 22:00 hrs',
    venue: 'Teatro Caupolicán, Santiago Centro',
    minPrice: 11000,
    totalTickets: 260,
    ticketsLeft: 65,
    daysLeft: 2,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY4AO1r1Twz91fkS8LfbaF-84jacd8_mVgle_oPHV_iZy7vddr81VDPXKmmo-SpEwOP5DffguGzpgSUrBpYdu9AXbPxsafth-_64BSQAy3v30HYp9_G1m_aH1ecLtrZDIXQw4U91vDJlJuIrr5-gAksG1hPpe6hELy-pA4tXC7uniSDcLUJJe_34lyyJt-B7V-R7A0ZlPSUzOtLZvKiWnKeNJUHRf6SLJ2I8u1GJkI3LMZ89VG86iXsg',
    description:
      'Los exponentes más fuertes de la escena urbana nacional junto a DJs invitados en el Caupolicán.',
    tiers: [
      { id: 'cancha', name: 'Cancha General', desc: 'Acceso a pista central', price: 11000 },
      { id: 'palco', name: 'Palco VIP', desc: 'Vista panorámica y barra exclusiva', price: 25000 }
    ]
  },
  {
    id: 'bierfest-santiago',
    name: 'Bierfest Santiago Primavera',
    displayTitle: 'Bierfest Santiago<br />Primavera',
    tag: 'GASTRONOMÍA · AL AIRE LIBRE',
    category: 'Gastronomía',
    moment: 'weekend',
    isHero: false,
    date: 'Sáb 15 nov · 13:00 hrs',
    venue: 'Parque Padre Hurtado, La Reina',
    minPrice: 9000,
    totalTickets: 350,
    ticketsLeft: 120,
    daysLeft: 3,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb_xvQBBZl17pB_hrD3psulSACbFaqdmHOjbU4FVp_GdEptkqfWuHsG_NwXjQVt0_nR2d-yqUnwroutyUyDALBg3V25CQnzUjiUgxwPFjwTh1CGiRdQ8kLjmn_1d7PCn1QrLYVNvjkdl9kp2IVh3cyXGkEPL_PBieAGpyAn46hDCRZnN3jwWlUWZBLk0MYphnuRIUItAsSdUO-vjV62fYMj5chEVxI07LTdXRkVDOhj3Upnp6nYxCUsQ',
    description:
      'Más de 40 cervecerías artesanales chilenas, música en vivo y zona gastronómica familiar.',
    tiers: [
      { id: 'gen', name: 'Entrada General', desc: 'Acceso al parque y escenarios', price: 9000 },
      { id: 'degust', name: 'Pack Vaso + 3 Degustaciones', desc: 'Incluye vaso oficial', price: 16000 }
    ]
  },
  {
    id: 'fauna-primavera',
    name: 'Fauna Primavera 2025',
    displayTitle: 'Fauna Primavera<br />2025',
    tag: 'FESTIVAL · TENDENCIA NACIONAL',
    category: 'Festival',
    moment: 'popular',
    isHero: true,
    date: 'Vie 21 & Sáb 22 nov',
    venue: 'Ciudad Empresarial, Huechuraba',
    minPrice: 65000,
    totalTickets: 500,
    ticketsLeft: 85,
    daysLeft: 9,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXWBvkeOLG4O-6tGc84xJsJj5aFqSfeoGDn9dpYWgvvOefY6WusHfRdzwNALScheDigrSWDURWfTIfA262Uc7Zu8-ZH0hQt0Ytu1BfA1JODidEBlKND_9socBOwbKOBVdf1LIKuTUjrdELSlC5fpfOlKXhdpDw2i6hJrbZunK59DITpA0klrzY47-KolW_3kz9mmf5MiT_scJIpuhZOBVgrwM_qFWS-zX7GRq6MX3P8Lxbs5N383Xa1A',
    description:
      'El festival indie y alternativo más emblemático del cono sur vuelve con cartel internacional estelar y zona gastronómica.',
    tiers: [
      { id: 'diario', name: 'Pase Diario General', desc: 'Válido para 1 jornada', price: 65000 },
      { id: 'abono', name: 'Abono 2 Días', desc: 'Acceso completo viernes y sábado', price: 115000 },
      { id: 'vip', name: 'VIP Upgrade 2 Días', desc: 'Zonas exclusivas y fast pass', price: 175000 }
    ]
  },
  {
    id: 'ultra-chile',
    name: 'Ultra Chile Santiago 2025',
    displayTitle: 'Ultra Chile<br />Santiago 2025',
    tag: 'ELECTRÓNICA · ÚLTIMOS 150 PASES',
    category: 'Festival',
    moment: 'popular',
    isHero: true,
    date: 'Sáb 29 nov · 14:00 hrs',
    venue: 'Espacio Broadway, Santiago',
    minPrice: 72000,
    totalTickets: 600,
    ticketsLeft: 54,
    daysLeft: 17,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGsbmBK-_HuS4EAoMkwTAyM3E7mr_neOeKpn-GCj7HrjeGgsso3J72LXaHEDX3D74HSlPBvjz6xz3NIGgapETEBGQGxb9LIZOcMs38SVi_wzMeFk-vnx5WaNxN82MYshLZDm2JHnk3lAdzjIK-fwZdJgDVFRQX77h0FeP6t5F-NBSD43gurRNKB0Yct-WV7DbF5OuZLHW7bY82CfWU6ld_2v-bvbTfhNC_DhrTrbNRm6BROu3IcM9u9A',
    description:
      'Los mayores DJs del mundo en 3 escenarios gigantescos: Mainstage, Resistance y Worldwide Stage.',
    tiers: [
      { id: 'tier3', name: 'General Tier 3', desc: 'Acceso a los 3 escenarios', price: 72000 },
      { id: 'vip', name: 'PGA / VIP Experience', desc: 'Ingreso preferencial y deck elevado', price: 128000 }
    ]
  },
  {
    id: 'grado-3',
    name: 'Fiesta Grado 3: Tour 2025',
    displayTitle: 'Fiesta Grado 3:<br />Tour 2025',
    tag: 'FIESTA RETRO · PREVENTA EARLY',
    category: 'Fiesta',
    moment: 'popular',
    isHero: false,
    date: 'Sáb 06 dic · 16:00 hrs',
    venue: 'Ciudad Empresarial, Huechuraba',
    minPrice: 22000,
    totalTickets: 320,
    ticketsLeft: 96,
    daysLeft: 24,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiRGLbmUFSwmIydoR9glrs-bBPu2fQxsnLsO6E0xZq-oxi4scz5-HdttoaLhUuhC0PJ-qtxZ1NLq8i2l8ZPuepel9GYq7had7eaa3wO8NbTNKqaFbBAgmX_kAZPsMk4kN6R1zpYROytg695spsUHpUIxriTUk_t94bFATMRw_CwE0D6JaTzF-Zo0n0bfdIj_DtNIpDt5BPHnWT_JUxpbvwLDL0xPKOzzm0wnTbcKsFeHk8euMCrqFErQ',
    description:
      'El homenaje más grande a los 90s y 2000s con artistas internacionales en vivo, tributos y fiesta extendida.',
    tiers: [
      { id: 'gen', name: 'General Early', desc: 'Acceso pista principal', price: 22000 },
      { id: 'vip', name: 'VIP Nostalgia', desc: 'Barra exclusiva y zona techada', price: 38000 }
    ]
  }
];

const nearbySpots = [
  {
    id: 'microteatro',
    dist: '800 m',
    zone: 'Bellavista',
    title: 'Microteatro Nocturno & Bar',
    venue: 'Teatro Mori Bellavista · 21:30 hrs',
    price: 10000,
    eventId: 'el-clan'
  },
  {
    id: 'cata-jazz',
    dist: '1.4 km',
    zone: 'Providencia',
    title: 'Cata a Ciegas & Jazz Acústico',
    venue: 'Cava Bellas Artes · 20:00 hrs',
    price: 16500,
    eventId: 'club-subterraneo'
  },
  {
    id: 'synthwave-80s',
    dist: '2.1 km',
    zone: 'Manuel Montt',
    title: 'Synthwave & Retro 80s Party',
    venue: 'Bar Radicales · 23:00 hrs',
    price: 6000,
    eventId: 'techno-metronomo'
  }
];

const myTickets = [
  {
    code: '#MOM-4108',
    event: 'NEON MATRIX FESTIVAL 2025',
    meta: 'Sáb 15 nov · Espacio Riesco',
    tier: '1 × General Fase 2'
  },
  {
    code: '#MOM-3874',
    event: 'Club Subterráneo Nights',
    meta: 'Hoy · Paseo Orrego Luco, Providencia',
    tier: '1 × Entrada General'
  }
];

let activeMoment = 'all';
let activeCategory = 'all';
let searchQuery = '';
let heroIndex = 0;
let currentPurchaseEvent = null;
let selectedTier = null;
let selectedQty = 1;
let currentExploreEvent = null;

const heroEvents = () => eventsData.filter((e) => e.isHero);

function formatCLP(num) {
  return '$' + num.toLocaleString('es-CL');
}

function getBookedPct(event) {
  const booked = Math.max(0, event.totalTickets - event.ticketsLeft);
  return Math.min(100, Math.round((booked / event.totalTickets) * 100));
}

function getRingColor(pct) {
  if (pct >= 85) return '#FF4E6A';
  if (pct >= 70) return '#42E3A4';
  return '#F2B84B';
}

/* ================= HERO CAROUSEL ================= */
function renderHero() {
  const list = heroEvents();
  const ev = list[heroIndex % list.length];
  const pct = getBookedPct(ev);

  const heroContent = document.getElementById('heroContent');
  heroContent.classList.add('is-switching');

  setTimeout(() => {
    document.getElementById('heroTag').textContent = ev.tag;
    document.getElementById('heroTitle').innerHTML = ev.displayTitle;
    document.getElementById('heroSpots').textContent = ev.ticketsLeft;
    document.getElementById('heroBooked').textContent = `${pct}%`;
    document.getElementById('heroDate').textContent = ev.date;
    document.getElementById('heroPrice').textContent = `Desde ${formatCLP(ev.minPrice)} CLP`;
    document.getElementById('heroVenue').textContent = `• ${ev.venue}`;
    document.getElementById('heroImage').src = ev.image;
    document.getElementById('heroImage').alt = ev.name;

    const heroBuyBtn = document.getElementById('heroBuyBtn');
    heroBuyBtn.disabled = ev.ticketsLeft === 0;
    heroBuyBtn.textContent = ev.ticketsLeft === 0 ? 'AGOTADO' : 'ASEGURAR TICKETS';
    heroBuyBtn.onclick = () => openTicketModal(ev.id);

    heroContent.classList.remove('is-switching');
  }, 140);

  const dotsWrap = document.getElementById('heroDots');
  dotsWrap.innerHTML = list
    .map(
      (_, i) =>
        `<button class="hero__dot ${i === heroIndex ? 'active' : ''}" aria-label="Ir al destacado ${i + 1}" data-dot="${i}"></button>`
    )
    .join('');

  dotsWrap.querySelectorAll('.hero__dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      heroIndex = Number(dot.dataset.dot);
      renderHero();
    });
  });
}

/* ================= EVENTS GRID ================= */
function renderEvents() {
  const grid = document.getElementById('eventsGrid');
  const emptyState = document.getElementById('emptyState');

  const filtered = eventsData.filter((ev) => {
    const matchesMoment = activeMoment === 'all' || ev.moment === activeMoment;
    const matchesCat = activeCategory === 'all' || ev.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ev.name.toLowerCase().includes(q) ||
      ev.venue.toLowerCase().includes(q) ||
      ev.category.toLowerCase().includes(q);
    return matchesMoment && matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const radius = 30;
  const circumference = 2 * Math.PI * radius;

  grid.innerHTML = filtered
    .map((ev) => {
      const pct = getBookedPct(ev);
      const offset = circumference - (pct / 100) * circumference;
      const strokeColor = getRingColor(pct);
      const daysText =
        ev.daysLeft === 0 ? 'Es hoy' : `${ev.daysLeft} ${ev.daysLeft === 1 ? 'día restante' : 'días restantes'}`;

      return `
      <article class="event-card">
        <div class="event-card__media">
          <img src="${ev.image}" alt="${ev.name}" loading="lazy" />
          <span class="event-card__badge">${ev.category.toUpperCase()}</span>
          <span class="event-card__price-tag">Desde ${formatCLP(ev.minPrice)}</span>
        </div>
        <div class="event-card__body">
          <div class="event-card__top">
            <div>
              <h3 class="event-card__title">${ev.name}</h3>
              <p class="event-card__date">${ev.date}</p>
              <div class="event-card__stats">
                <span class="event-card__stat">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z"/>
                    <circle cx="12" cy="11" r="2"/>
                  </svg>
                  ${ev.venue}
                </span>
                <span class="event-card__stat">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
                  </svg>
                  Quedan ${ev.ticketsLeft} · ${daysText}
                </span>
              </div>
            </div>

            <div class="ring-wrap" aria-label="${pct}% reservado">
              <svg class="ring-svg" width="70" height="70" viewBox="0 0 70 70">
                <circle class="ring-bg" cx="35" cy="35" r="${radius}" />
                <circle
                  class="ring-progress"
                  cx="35"
                  cy="35"
                  r="${radius}"
                  stroke="${strokeColor}"
                  stroke-dasharray="${circumference.toFixed(2)}"
                  stroke-dashoffset="${offset.toFixed(2)}"
                />
              </svg>
              <div class="ring-label">
                <strong>${pct}%</strong>
                <span>Reservado</span>
              </div>
            </div>
          </div>

          <div class="event-card__actions">
            <button
              class="btn-card-buy"
              data-buy="${ev.id}"
              ${ev.ticketsLeft === 0 ? 'disabled' : ''}
            >
              ${ev.ticketsLeft === 0 ? 'AGOTADO' : 'VER TICKETS'}
            </button>
            <button class="btn-card-explore" data-explore="${ev.id}">EXPLORAR</button>
          </div>
        </div>
      </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-buy]').forEach((btn) => {
    btn.addEventListener('click', () => openTicketModal(btn.dataset.buy));
  });

  grid.querySelectorAll('[data-explore]').forEach((btn) => {
    btn.addEventListener('click', () => openExploreModal(btn.dataset.explore));
  });
}

function renderNearby() {
  const nearbyGrid = document.getElementById('nearbyGrid');
  nearbyGrid.innerHTML = nearbySpots
    .map(
      (spot) => `
      <div class="nearby-card">
        <div>
          <div class="nearby-card__top">
            <span class="dist-pill">${spot.dist}</span>
            <span class="zone-text">${spot.zone}</span>
          </div>
          <h4>${spot.title}</h4>
          <p>${spot.venue}</p>
        </div>
        <div class="nearby-card__foot">
          <strong>${formatCLP(spot.price)} CLP</strong>
          <button class="btn-card-explore" data-nearby-buy="${spot.eventId}">Ver tickets</button>
        </div>
      </div>
    `
    )
    .join('');

  nearbyGrid.querySelectorAll('[data-nearby-buy]').forEach((btn) => {
    btn.addEventListener('click', () => openTicketModal(btn.dataset.nearbyBuy));
  });
}

/* ================= TICKET MODAL ================= */
function openTicketModal(eventId) {
  const ev = eventsData.find((item) => item.id === eventId);
  if (!ev || ev.ticketsLeft <= 0) return;

  currentPurchaseEvent = ev;
  selectedTier = ev.tiers[0];
  selectedQty = 1;

  document.getElementById('checkoutStep').hidden = false;
  document.getElementById('successStep').hidden = true;
  document.getElementById('checkoutForm').reset();

  document.getElementById('modalEventImg').src = ev.image;
  document.getElementById('modalEventImg').alt = ev.name;
  document.getElementById('modalEventTag').textContent = ev.category.toUpperCase();
  document.getElementById('ticketModalTitle').textContent = ev.name;
  document.getElementById('modalEventMeta').textContent = `${ev.date} • ${ev.venue}`;
  document.getElementById('modalEventAvail').textContent = `${ev.ticketsLeft} tickets disponibles`;

  renderTiers();
  updateSummary();
  openModal('ticketModal');
}

function renderTiers() {
  const tierList = document.getElementById('tierList');
  tierList.innerHTML = currentPurchaseEvent.tiers
    .map(
      (tier) => `
      <div class="tier-option ${tier.id === selectedTier.id ? 'selected' : ''}" data-tier="${tier.id}">
        <div>
          <div class="tier-option__name">${tier.name}</div>
          <div class="tier-option__desc">${tier.desc}</div>
        </div>
        <div class="tier-option__price">${formatCLP(tier.price)}</div>
      </div>
    `
    )
    .join('');

  tierList.querySelectorAll('.tier-option').forEach((el) => {
    el.addEventListener('click', () => {
      selectedTier = currentPurchaseEvent.tiers.find((t) => t.id === el.dataset.tier);
      renderTiers();
      updateSummary();
    });
  });
}

function updateSummary() {
  const subtotal = selectedTier.price * selectedQty;
  const fee = Math.round(subtotal * 0.1);
  const total = subtotal + fee;

  document.getElementById('qtyValue').textContent = selectedQty;
  document.getElementById('summarySubtotal').textContent = `${formatCLP(subtotal)} CLP`;
  document.getElementById('summaryFee').textContent = `${formatCLP(fee)} CLP`;
  document.getElementById('summaryTotal').textContent = `${formatCLP(total)} CLP`;
}

/* ================= EXPLORE & MY TICKETS ================= */
function openExploreModal(eventId) {
  const ev = eventsData.find((item) => item.id === eventId);
  if (!ev) return;

  currentExploreEvent = ev;
  const pct = getBookedPct(ev);

  document.getElementById('exploreImg').src = ev.image;
  document.getElementById('exploreImg').alt = ev.name;
  document.getElementById('exploreTag').textContent = ev.tag;
  document.getElementById('exploreModalTitle').textContent = ev.name;
  document.getElementById('exploreDesc').textContent = ev.description;
  document.getElementById('exploreDateTime').textContent = ev.date;
  document.getElementById('exploreVenue').textContent = ev.venue;
  document.getElementById('exploreAvail').textContent = `${ev.ticketsLeft} disp. (${pct}% reservado)`;

  const buyBtn = document.getElementById('exploreToBuyBtn');
  buyBtn.disabled = ev.ticketsLeft === 0;
  buyBtn.textContent = ev.ticketsLeft === 0 ? 'ENTRADAS AGOTADAS' : 'ASEGURAR TICKETS AHORA';

  openModal('exploreModal');
}

function renderMyTickets() {
  document.getElementById('ticketsBadge').textContent = myTickets.length;
  const list = document.getElementById('myTicketsList');
  list.innerHTML = myTickets
    .map(
      (t) => `
      <div class="digital-ticket" style="margin-bottom:0;">
        <div class="digital-ticket__left">
          <span class="digital-ticket__code">${t.code}</span>
          <h4>${t.event}</h4>
          <p>${t.meta}</p>
          <div class="digital-ticket__pill">${t.tier}</div>
        </div>
        <div class="digital-ticket__qr">
          <svg viewBox="0 0 100 100" width="66" height="66">
            <rect width="100" height="100" rx="8" fill="#ffffff"/>
            <path d="M12 12h24v24H12zm6 6v12h12V18zm46-6h24v24H64zm6 6v12h12V18zM12 64h24v24H12zm6 6v12h12V70z" fill="#0B0C1A"/>
            <path d="M44 12h8v8h-8zm0 16h12v8H44zm-32 16h8v12h-8zm16 0h16v8H28zm24 0h8v16h-8zm16 0h20v8H68zm-24 20h12v8H44zm20 0h12v12H64zm16 12h8v12h-8z" fill="#0B0C1A"/>
          </svg>
        </div>
      </div>
    `
    )
    .join('');
}

/* ================= MODAL HELPERS & TOAST ================= */
function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ================= INIT & LISTENERS ================= */
document.addEventListener('DOMContentLoaded', () => {
  renderHero();
  renderEvents();
  renderNearby();
  renderMyTickets();

  // Carousel controls
  document.getElementById('heroPrev').addEventListener('click', () => {
    const total = heroEvents().length;
    heroIndex = (heroIndex - 1 + total) % total;
    renderHero();
  });

  document.getElementById('heroNext').addEventListener('click', () => {
    const total = heroEvents().length;
    heroIndex = (heroIndex + 1) % total;
    renderHero();
  });

  // Moment filter pills
  document.querySelectorAll('.pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.pill').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      activeMoment = pill.dataset.filter;
      renderEvents();
    });
  });

  // Category chips
  document.querySelectorAll('.cat-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cat-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category;
      renderEvents();
    });
  });

  // Search input
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderEvents();
  });

  // City toggle
  const cities = ['Santiago (RM)', 'Valparaíso / Viña', 'Concepción'];
  let cityIdx = 0;
  document.getElementById('cityBtn').addEventListener('click', () => {
    cityIdx = (cityIdx + 1) % cities.length;
    document.getElementById('cityLabel').textContent = cities[cityIdx];
    showToast(`Ubicación cambiada a ${cities[cityIdx]}`);
  });

  // Quantity controls
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (selectedQty > 1) {
      selectedQty--;
      updateSummary();
    }
  });

  document.getElementById('qtyPlus').addEventListener('click', () => {
    const maxAllowed = Math.min(8, currentPurchaseEvent.ticketsLeft);
    if (selectedQty < maxAllowed) {
      selectedQty++;
      updateSummary();
    } else {
      showToast(`Máximo ${maxAllowed} entradas por operación`);
    }
  });

  // Checkout submit
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('buyerEmail').value.trim();
    const method = document.getElementById('payMethod').value;

    currentPurchaseEvent.ticketsLeft = Math.max(0, currentPurchaseEvent.ticketsLeft - selectedQty);

    const orderNum = Math.floor(1000 + Math.random() * 9000);
    const code = `#MOM-${orderNum}`;
    const tierText = `${selectedQty} × ${selectedTier.name}`;

    myTickets.unshift({
      code,
      event: currentPurchaseEvent.name,
      meta: `${currentPurchaseEvent.date} • ${currentPurchaseEvent.venue}`,
      tier: tierText
    });
    renderMyTickets();

    document.getElementById('confirmedEmail').textContent = email;
    document.getElementById('ticketOrderCode').textContent = code;
    document.getElementById('ticketConfirmedEvent').textContent = currentPurchaseEvent.name;
    document.getElementById('ticketConfirmedMeta').textContent = `${currentPurchaseEvent.date} • ${currentPurchaseEvent.venue}`;
    document.getElementById('ticketConfirmedTier').textContent = `${tierText} (${method})`;

    document.getElementById('checkoutStep').hidden = true;
    document.getElementById('successStep').hidden = false;

    renderHero();
    renderEvents();
    showToast(`¡Compra confirmada vía ${method}!`);
  });

  // Presale reminders
  document.querySelectorAll('.btn-remind').forEach((btn) => {
    btn.addEventListener('click', () => {
      const active = btn.classList.toggle('is-active');
      btn.textContent = active ? 'Recordatorio activo ✓' : 'Recordar';
      showToast(active ? 'Te avisaremos antes de la preventa' : 'Recordatorio desactivado');
    });
  });

  // Friends CTA
  document.getElementById('syncFriendsBtn').addEventListener('click', () => {
    showToast('Sincronización de contactos Moment activada');
  });

  // Explore -> Buy transition
  document.getElementById('exploreToBuyBtn').addEventListener('click', () => {
    closeModal('exploreModal');
    if (currentExploreEvent) {
      openTicketModal(currentExploreEvent.id);
    }
  });

  // My Tickets & Auth Modals
  document.getElementById('openMyTicketsBtn').addEventListener('click', () => {
    renderMyTickets();
    openModal('myTicketsModal');
  });

  document.getElementById('openSignupBtn').addEventListener('click', () => {
    openModal('infoModal');
  });

  document.getElementById('infoModalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal('infoModal');
    showToast('¡Bienvenido a Moment Tickets Chile!');
  });

  // Close buttons & backdrop click
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Mobile menu
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('is-open');
  });
});
