/* =========================================================
   Utsav — Main site logic (Bengaluru & Mysuru)
   ========================================================= */

/* ---------- City configuration ---------- */
const CITIES = {
  Bengaluru: {
    name: 'Bengaluru',
    tagline: "Bengaluru's Cultural Heartbeat",
    heroSub: 'From tech summits to traditional festivals — find every event happening in Bengaluru.',
    pageTitle: 'Bengaluru Utsav — Local Event & Festival Aggregator',
    brand: 'Bengaluru Utsav',
    email: 'hello@bengaluruutsav.in',
    address: 'MG Road, Bengaluru, Karnataka 560001',
    aboutTitle: 'About Bengaluru Utsav',
    aboutMission: 'To become the single trusted platform where every citizen of Bengaluru can discover, share and celebrate local events — from tech summits to traditional Karaga festivals.',
    aboutVision: 'A culturally vibrant Bengaluru where no event goes unnoticed and every community voice finds its audience.',
    aboutValues: 'Authenticity, inclusivity, and celebration of Bengaluru\'s unique blend of heritage and innovation — from ancient temples to the Silicon City.',
    footerDesc: 'Your gateway to every celebration, festival and gathering in Bengaluru.'
  },
  Mysuru: {
    name: 'Mysuru',
    tagline: "Mysuru's Cultural Heartbeat",
    heroSub: 'From royal Dasara processions to palace exhibitions — find every event happening in Mysuru.',
    pageTitle: 'Mysuru Utsav — Local Event & Festival Aggregator',
    brand: 'Mysuru Utsav',
    email: 'hello@mysuruutsav.in',
    address: 'Palace Road, Mysuru, Karnataka 570001',
    aboutTitle: 'About Mysuru Utsav',
    aboutMission: 'To become the single trusted platform where every citizen of Mysuru can discover, share and celebrate local events — from the royal Dasara to neighbourhood cultural programmes.',
    aboutVision: 'A culturally vibrant Mysuru where no event goes unnoticed and every community voice finds its audience.',
    aboutValues: 'Authenticity, inclusivity, and celebration of Mysuru\'s royal heritage — from the majestic palace to the sacred Chamundi hills.',
    footerDesc: 'Your gateway to every celebration, festival and gathering in Mysuru.'
  }
};

let currentCity = localStorage.getItem('currentCity') || 'Bengaluru';

/* ---------- i18n ---------- */
const I18N = {
  en: {
    nav_home:"Home", nav_explore:"Explore Events", nav_festivals:"Festivals",
    nav_calendar:"Calendar", nav_saved:"Saved", nav_submit:"Submit",
    nav_about:"About", nav_contact:"Contact", nav_admin:"Admin",
    hero_search:"Search",
    stat_events:"Events", stat_festivals:"Festivals", stat_users:"Community Members", stat_org:"Organizers",
    cat_title:"Explore by Category",
    fest_title:"Upcoming Festivals",
    trend_title:"Trending Local Events",
    feat_title:"Featured Events",
    rec_title:"Recommended for You"
  },
  kn: {
    nav_home:"ಮುಖಪುಟ", nav_explore:"ಕಾರ್ಯಕ್ರಮಗಳು", nav_festivals:"ಹಬ್ಬಗಳು",
    nav_calendar:"ಪಂಚಾಂಗ", nav_saved:"ಉಳಿಸಿದವು", nav_submit:"ಸಲ್ಲಿಸಿ",
    nav_about:"ನಮ್ಮ ಬಗ್ಗೆ", nav_contact:"ಸಂಪರ್ಕ", nav_admin:"ನಿರ್ವಾಹಕ",
    hero_search:"ಹುಡುಕಿ",
    stat_events:"ಕಾರ್ಯಕ್ರಮಗಳು", stat_festivals:"ಹಬ್ಬಗಳು", stat_users:"ಸದಸ್ಯರು", stat_org:"ಆಯೋಜಕರು",
    cat_title:"ವರ್ಗದ ಮೂಲಕ ಅನ್ವೇಷಿಸಿ",
    fest_title:"ಮುಂಬರುವ ಹಬ್ಬಗಳು",
    trend_title:"ಟ್ರೆಂಡಿಂಗ್ ಸ್ಥಳೀಯ ಕಾರ್ಯಕ್ರಮಗಳು",
    feat_title:"ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮಗಳು",
    rec_title:"ನಿಮಗಾಗಿ ಶಿಫಾರಸು"
  }
};
let currentLang = localStorage.getItem('lang') || 'en';

function applyLang(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.dataset.i18n;
    if(I18N[currentLang][k]) el.textContent = I18N[currentLang][k];
  });
}

/* ---------- Categories ---------- */
const DEFAULT_CATEGORIES = [
  {id:'religious',name:'Religious Festivals',icon:'fa-om'},
  {id:'cultural',name:'Cultural Events',icon:'fa-masks-theater'},
  {id:'music',name:'Music and Dance',icon:'fa-music'},
  {id:'food',name:'Food Festivals',icon:'fa-utensils'},
  {id:'sports',name:'Sports Events',icon:'fa-futbol'},
  {id:'college',name:'College Events',icon:'fa-graduation-cap'},
  {id:'exhibition',name:'Exhibitions',icon:'fa-palette'},
  {id:'govt',name:'Government Programmes',icon:'fa-landmark'},
  {id:'workshop',name:'Workshops & Seminars',icon:'fa-chalkboard-user'},
  {id:'community',name:'Community & Social',icon:'fa-people-group'},
  {id:'tech',name:'Tech & Innovation',icon:'fa-microchip'},
  {id:'literature',name:'Literature & Arts',icon:'fa-book'}
];

function getCategories(){
  const stored = localStorage.getItem('categories');
  if(stored) return JSON.parse(stored);
  localStorage.setItem('categories',JSON.stringify(DEFAULT_CATEGORIES));
  return DEFAULT_CATEGORIES;
}
function saveCategories(cats){localStorage.setItem('categories',JSON.stringify(cats))}

/* ---------- Sample events (Bengaluru + Mysuru) ---------- */
const SAMPLE_EVENTS = [
  // ===== BENGALURU EVENTS =====
  {id:'b1',name:'Bengaluru Karaga Festival',organizer:'Dharmaraya Swamy Temple Committee',contact:'9845011111',category:'religious',date:'2027-04-10',time:'19:00',city:'Bengaluru',venue:'Dharmaraya Swamy Temple, pete area',fee:'Free',image:'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=800',description:'The ancient Karaga festival is a 9-day spiritual celebration honouring Goddess Draupadi. The highlight is the mesmerising Karaga procession through the streets of Bengaluru pete at midnight, carried by the appointed Karaga bearer.',status:'approved',featured:true,trending:true,festival:true,regLink:''},
  {id:'b2',name:'Lalbagh Spring Flower Show',organizer:'Horticulture Dept. of Karnataka',contact:'080-26578271',category:'exhibition',date:'2027-02-15',time:'09:00',city:'Bengaluru',venue:'Lalbagh Botanical Garden',fee:'₹50',image:'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800',description:'A breathtaking exhibition of themed floral displays, rare orchids, bonsai, and ornamental plants. The 300-year-old Lalbagh garden comes alive with creative topiary and scented gardens.',status:'approved',featured:true,trending:true,festival:false,regLink:''},
  {id:'b3',name:'Bengaluru Tech Summit 2026',organizer:'Karnataka IT/BT Ministry',contact:'080-22347500',category:'tech',date:'2026-12-18',time:'09:00',city:'Bengaluru',venue:'Bangalore International Exhibition Centre (BIEC)',fee:'₹1500',image:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',description:'India\'s flagship technology summit bringing together global tech leaders, startups, and innovators. Keynotes, workshops on AI, cloud, and cybersecurity, plus a massive startup expo.',status:'approved',featured:true,trending:true,festival:false,regLink:''},
  {id:'b4',name:'Bengaluru Literature Festival',organizer:'BLF Foundation',contact:'9845022222',category:'literature',date:'2027-01-24',time:'10:00',city:'Bengaluru',venue:'Bangalore Club, Vasanth Nagar',fee:'Free (registration required)',image:'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',description:'A three-day celebration of books, ideas and conversations featuring bestselling authors, poets, journalists and thinkers. Panel discussions, book launches and storytelling sessions.',status:'approved',featured:false,trending:false,festival:false,regLink:''},
  {id:'b5',name:'Bangalore Music Festival',organizer:'National Centre for Performing Arts',contact:'080-25586778',category:'music',date:'2027-01-10',time:'18:30',city:'Bengaluru',venue:'Chowdiah Memorial Hall, Malleshwaram',fee:'₹300',image:'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800',description:'A week-long celebration of Indian classical music featuring renowned vocalists and instrumentalists from across the country. Evening concerts of Hindustani and Carnatic music.',status:'approved',featured:true,trending:false,festival:false,regLink:''},
  {id:'b6',name:'Bengaluru Food Festival',organizer:'Bengaluru Foodies Club',contact:'9845033333',category:'food',date:'2026-12-28',time:'12:00',city:'Bengaluru',venue:'Palace Grounds, Bengaluru',fee:'₹100 (tasting pass)',image:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',description:'Taste authentic Bengaluru darshini dosa, Mangalorean seafood, North Karnataka jolada rotti, Coorg pork curry and more. 80+ stalls, live cooking demos and celebrity chef sessions.',status:'approved',featured:true,trending:true,festival:false,regLink:''},
  {id:'b7',name:'IIM-B Unmaad Cultural Fest',organizer:'IIM Bangalore',contact:'080-26993200',category:'college',date:'2027-01-17',time:'10:00',city:'Bengaluru',venue:'IIM Bangalore Campus, Bannerghatta Road',fee:'Free for students',image:'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800',description:'India\'s premier B-school cultural fest featuring music, dance, drama, literary competitions, stand-up comedy and a star-studded pro-night with top Bollywood artists.',status:'approved',featured:false,trending:true,festival:false,regLink:''},
  {id:'b8',name:'Bangalore Habba — Cultural Festival',organizer:'Bangalore Habba Foundation',contact:'9845044444',category:'cultural',date:'2027-01-08',time:'16:00',city:'Bengaluru',venue:'JLN Stadium & Ravindra Kalakshetra',fee:'₹50',image:'https://images.unsplash.com/photo-1533174072545-7a4b6ad6a5c3?w=800',description:'A five-day cultural extravaganza showcasing the best of Karnataka\'s art, craft, music, dance, theatre and cuisine. Over 200 artists perform across multiple venues.',status:'approved',featured:true,trending:true,festival:true,regLink:''},

  // ===== MYSURU EVENTS =====
  {id:'m1',name:'Mysuru Dasara — Royal Procession',organizer:'Karnataka Government',contact:'0821-2412001',category:'cultural',date:'2026-09-26',time:'09:00',city:'Mysuru',venue:'Mysuru Palace (Amba Vilas)',fee:'Free (general viewing)',image:'https://images.unsplash.com/photo-1604608672516-34f1b6c36b83?w=800',description:'The world-famous Mysuru Dasara culminates in the magnificent Jamboo Savari procession with decorated elephants, cultural troupes, and the golden throne of Goddess Chamundeshwari. A 10-day state festival celebrating victory of good over evil.',status:'approved',featured:true,trending:true,festival:true,regLink:''},
  {id:'m2',name:'Yuva Dasara — Youth Festival',organizer:'Yuva Dasara Committee',contact:'9845055555',category:'cultural',date:'2026-09-28',time:'17:00',city:'Mysuru',venue:'Bannimantap Grounds',fee:'₹50',image:'https://images.unsplash.com/photo-1533174072545-7a4b6ad6a5c3?w=800',description:'A vibrant youth-focused festival featuring rock bands, dance battles, stand-up comedy, and street food stalls. Celebrate the spirit of young Karnataka with performances from colleges across the state.',status:'approved',featured:false,trending:true,festival:true,regLink:''},
  {id:'m3',name:'Mysuru Flower Show',organizer:'Horticulture Dept. of Karnataka',contact:'0821-2522300',category:'exhibition',date:'2026-10-15',time:'09:00',city:'Mysuru',venue:'Kuppanna Park, Jayalakshmipuram',fee:'₹20',image:'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800',description:'A breathtaking exhibition of floral art, topiary, and themed gardens. Over 100 varieties of roses, chrysanthemums and exotic orchids on display, with creative arrangements depicting Karnataka\'s heritage.',status:'approved',featured:true,trending:false,festival:false,regLink:''},
  {id:'m4',name:'Carnatic Music Concert Series',organizer:'Mysore Music Academy',contact:'0821-2425566',category:'music',date:'2026-12-22',time:'18:30',city:'Mysuru',venue:'Jaganmohan Palace Art Gallery',fee:'₹200',image:'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800',description:'A four-evening series featuring renowned vocalists and instrumentalists in the historic Jaganmohan Palace. An unmissable classical experience in the heart of royal Mysuru.',status:'approved',featured:true,trending:false,festival:false,regLink:''},
  {id:'m5',name:'International Yoga Day',organizer:'AYUSH Ministry / Mysuru District Admin',contact:'0821-2420100',category:'workshop',date:'2027-06-21',time:'06:00',city:'Mysuru',venue:'Karanji Lake Lawn',fee:'Free',image:'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800',description:'Join thousands in a sunrise yoga session by the serene Karanji Lake. Certified instructors, meditation, and Ayurvedic wellness stalls. A perfect start to the longest day of the year.',status:'approved',featured:true,trending:false,festival:false,regLink:''},
  {id:'m6',name:'Palace Heritage Exhibition',organizer:'Karnataka Palace Authority',contact:'0821-2421961',category:'exhibition',date:'2026-12-15',time:'10:00',city:'Mysuru',venue:'Jaganmohan Palace, Mysuru',fee:'₹30',image:'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800',description:'A curated exhibition of royal artifacts, paintings by Raja Ravi Varma, historic photographs, and royal weaponry from the Wodeyar dynasty. Audio guides available in multiple languages.',status:'approved',featured:false,trending:false,festival:false,regLink:''},
  {id:'m7',name:'Mysuru Food Festival',organizer:'Mysuru Foodies Club',contact:'9845066666',category:'food',date:'2026-11-15',time:'12:00',city:'Mysuru',venue:'Devaraja Market Ground',fee:'₹100 (tasting pass)',image:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',description:'Taste authentic Mysuru pak, Dharwad pedha, Mangalorean seafood, and more. 50+ stalls featuring the best of Mysuru\'s culinary heritage, with live cooking demonstrations.',status:'approved',featured:true,trending:true,festival:false,regLink:''},
  {id:'m8',name:'University of Mysuru — Kaustubha Fest',organizer:'University of Mysore',contact:'0821-2419001',category:'college',date:'2026-12-05',time:'10:00',city:'Mysuru',venue:'Manasagangotri Campus',fee:'Free for students',image:'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800',description:'Three days of inter-collegiate music, dance, drama, literary competitions, and a star-studded pro-night. The biggest student fest in the region with participation from 100+ colleges.',status:'approved',featured:false,trending:true,festival:false,regLink:''}
];

/* ---------- Storage helpers ---------- */
function getEvents(){
  const stored = localStorage.getItem('events');
  if(stored) return JSON.parse(stored);
  localStorage.setItem('events',JSON.stringify(SAMPLE_EVENTS));
  return SAMPLE_EVENTS;
}
function saveEvents(ev){localStorage.setItem('events',JSON.stringify(ev))}

function getUsers(){
  const stored = localStorage.getItem('users');
  if(stored) return JSON.parse(stored);
  const defaults = [{id:'u1',name:'Demo User',email:'demo@utsav.com',phone:'9845000000',city:'Bengaluru',pass:'Demo@123',interests:['Music','Food','Sports']}];
  localStorage.setItem('users',JSON.stringify(defaults));
  return defaults;
}
function saveUsers(u){localStorage.setItem('users',JSON.stringify(u))}

function getFeedback(){return JSON.parse(localStorage.getItem('feedback')||'[]')}
function saveFeedback(f){localStorage.setItem('feedback',JSON.stringify(f))}

function getSaved(){return JSON.parse(localStorage.getItem('saved_'+currentUserEmail())||'[]')}
function saveSaved(arr){localStorage.setItem('saved_'+currentUserEmail(),JSON.stringify(arr))}

function currentUserEmail(){return localStorage.getItem('currentUser')||''}
function getCurrentUser(){
  const e = currentUserEmail();
  if(!e) return null;
  return getUsers().find(u=>u.email===e);
}

/* ---------- Utilities ---------- */
function fmtDate(d){return new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
function fmtTime(t){const [h,m]=t.split(':');const hr=+h;const ap=hr>=12?'PM':'AM';return `${hr%12||12}:${m} ${ap}`}
function isExpired(ev){return new Date(ev.date+'T'+ev.time) < new Date()}
function daysUntil(d){return Math.ceil((new Date(d) - new Date().setHours(0,0,0,0))/(1000*60*60*24))}
function catName(id){return (getCategories().find(c=>c.id===id)||{}).name||id}
function isSaved(id){return getSaved().includes(id)}

/* ---------- City branding update ---------- */
function updateCityBranding(){
  const cfg = CITIES[currentCity];
  if(!cfg) return;
  // Tab title
  document.title = cfg.pageTitle;
  // Logo
  const logoText = document.getElementById('logoText');
  if(logoText) logoText.innerHTML = `${cfg.name} <span class="logo-accent">Utsav</span>`;
  // Hero
  const heroBadge = document.getElementById('heroBadge');
  const heroTitle = document.getElementById('heroTitle');
  const heroSub = document.getElementById('heroSub');
  if(heroBadge) heroBadge.textContent = cfg.tagline;
  if(heroTitle) heroTitle.textContent = 'Discover Events, Celebrate Together.';
  if(heroSub) heroSub.textContent = cfg.heroSub;
  // Hero city selector
  const heroCity = document.getElementById('heroCity');
  if(heroCity) heroCity.value = currentCity;
  // City button
  const cityBtnText = document.getElementById('cityBtnText');
  if(cityBtnText) cityBtnText.textContent = cfg.name;
  // About
  const aboutTitle = document.getElementById('aboutTitle');
  const aboutMission = document.getElementById('aboutMission');
  const aboutVision = document.getElementById('aboutVision');
  const aboutValues = document.getElementById('aboutValues');
  if(aboutTitle) aboutTitle.textContent = cfg.aboutTitle;
  if(aboutMission) aboutMission.textContent = cfg.aboutMission;
  if(aboutVision) aboutVision.textContent = cfg.aboutVision;
  if(aboutValues) aboutValues.textContent = cfg.aboutValues;
  // Contact
  const contactAddress = document.getElementById('contactAddress');
  const contactEmail = document.getElementById('contactEmail');
  if(contactAddress) contactAddress.textContent = cfg.address;
  if(contactEmail) contactEmail.textContent = cfg.email;
  // Footer
  const footerBrand = document.getElementById('footerBrand');
  const footerBrandBottom = document.getElementById('footerBrandBottom');
  const footerDesc = document.getElementById('footerDesc');
  const footerCity = document.getElementById('footerCity');
  if(footerBrand) footerBrand.textContent = cfg.brand;
  if(footerBrandBottom) footerBrandBottom.textContent = cfg.brand;
  if(footerDesc) footerDesc.textContent = cfg.footerDesc;
  if(footerCity) footerCity.textContent = cfg.name;
  // City dropdown active state
  document.querySelectorAll('.city-option').forEach(opt=>{
    opt.classList.toggle('active',opt.dataset.city===currentCity);
  });
  // Explore page city label
  const filterCityLabel = document.getElementById('filterCityLabel');
  if(filterCityLabel) filterCityLabel.textContent = cfg.name;
  // Notification banner
  updateNotifBanner();
}

function switchCity(city){
  if(!CITIES[city]) return;
  currentCity = city;
  localStorage.setItem('currentCity',city);
  updateCityBranding();
  // Re-render everything
  const activePage = document.querySelector('.page.active');
  if(activePage){
    const id = activePage.id;
    if(id==='home') renderHome();
    if(id==='explore') renderExplore();
    if(id==='festivals') renderFestivals();
    if(id==='calendar') renderCalendar();
    if(id==='saved') renderSaved();
  } else {
    renderHome();
  }
  // Close dropdown
  document.getElementById('cityDropdown').classList.add('hidden');
  document.getElementById('citySelector').classList.remove('open');
}

/* ---------- Navigation ---------- */
function navigate(section){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const target = document.getElementById(section);
  if(target) target.classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.classList.toggle('active',a.dataset.section===section);
  });
  window.scrollTo({top:0,behavior:'smooth'});
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('userDropdown').classList.add('hidden');

  if(section==='explore') renderExplore();
  if(section==='festivals') renderFestivals();
  if(section==='calendar') renderCalendar();
  if(section==='saved') renderSaved();
  if(section==='submit') populateSubmitCategories();
}

/* ---------- Render: Categories ---------- */
function renderCategories(){
  const cats = getCategories();
  const events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity);
  const grid = document.getElementById('categoryGrid');
  grid.innerHTML = cats.map(c=>{
    const count = events.filter(e=>e.category===c.id).length;
    return `<div class="category-card" data-cat="${c.id}">
      <i class="fa-solid ${c.icon}"></i>
      <h4>${c.name}</h4>
      <small>${count} events</small>
    </div>`;
  }).join('');
  grid.querySelectorAll('.category-card').forEach(card=>{
    card.addEventListener('click',()=>{
      document.getElementById('filterCategory').value = card.dataset.cat;
      navigate('explore');
    });
  });
}

/* ---------- Render: Event card ---------- */
function eventCardHTML(ev){
  const saved = isSaved(ev.id);
  const expired = isExpired(ev);
  const days = daysUntil(ev.date);
  let badge = catName(ev.category);
  if(expired) badge = 'Ended';
  else if(days===0) badge = 'Today!';
  else if(days>0 && days<=7) badge = `In ${days} days`;

  return `<div class="event-card" data-id="${ev.id}">
    <div class="event-img" style="background-image:url('${ev.image||'https://images.unsplash.com/photo-1533174072545-7a4b6ad6a5c3?w=800'}')">
      <span class="event-badge">${badge}</span>
      <button class="event-save ${saved?'saved':''}" data-save="${ev.id}" title="Save">
        <i class="fa-${saved?'solid':'regular'} fa-bookmark"></i>
      </button>
    </div>
    <div class="event-body">
      <h3>${ev.name}</h3>
      <div class="event-meta">
        <span><i class="fa-regular fa-calendar"></i> ${fmtDate(ev.date)} • ${fmtTime(ev.time)}</span>
        <span><i class="fa-solid fa-location-dot"></i> ${ev.venue}, ${ev.city}</span>
        <span><i class="fa-solid fa-tag"></i> ${catName(ev.category)}</span>
        <span><i class="fa-solid fa-indian-rupee-sign"></i> ${ev.fee||'Free'}</span>
      </div>
      <p class="event-desc">${ev.description||''}</p>
      <div class="event-foot">
        <button class="btn btn-primary btn-sm" data-view="${ev.id}"><i class="fa-solid fa-eye"></i> View</button>
        <button class="btn btn-outline btn-sm" data-share="${ev.id}"><i class="fa-brands fa-whatsapp"></i> Share</button>
      </div>
    </div>
  </div>`;
}

function attachCardEvents(container){
  container.querySelectorAll('[data-view]').forEach(btn=>{
    btn.addEventListener('click',e=>{e.stopPropagation();openEventModal(btn.dataset.view)});
  });
  container.querySelectorAll('[data-save]').forEach(btn=>{
    btn.addEventListener('click',e=>{e.stopPropagation();toggleSave(btn.dataset.save)});
  });
  container.querySelectorAll('[data-share]').forEach(btn=>{
    btn.addEventListener('click',e=>{e.stopPropagation();shareEvent(btn.dataset.share)});
  });
  container.querySelectorAll('.event-card').forEach(card=>{
    card.addEventListener('click',()=>openEventModal(card.dataset.id));
  });
}

/* ---------- Render: Home sections ---------- */
function renderHome(){
  const events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity && !isExpired(e));
  const festivals = events.filter(e=>e.festival);
  const trending = events.filter(e=>e.trending);
  const featured = events.filter(e=>e.featured);

  const fg = document.getElementById('festivalGrid');
  fg.innerHTML = festivals.slice(0,6).map(eventCardHTML).join('') || '<p class="empty-state">No upcoming festivals</p>';
  attachCardEvents(fg);

  const tg = document.getElementById('trendingGrid');
  tg.innerHTML = trending.slice(0,6).map(eventCardHTML).join('') || '<p class="empty-state">No trending events</p>';
  attachCardEvents(tg);

  const fg2 = document.getElementById('featuredGrid');
  fg2.innerHTML = featured.slice(0,6).map(eventCardHTML).join('') || '<p class="empty-state">No featured events</p>';
  attachCardEvents(fg2);

  // Stats (city-specific)
  const all = getEvents().filter(e=>e.city===currentCity);
  document.getElementById('statEvents').textContent = all.filter(e=>e.status==='approved').length;
  document.getElementById('statFestivals').textContent = all.filter(e=>e.status==='approved' && e.festival).length;
  document.getElementById('statUsers').textContent = getUsers().filter(u=>u.city===currentCity).length + 847;
  document.getElementById('statOrganizers').textContent = new Set(all.map(e=>e.organizer)).size + 42;

  renderRecommendations();
  renderCategories();
}

function renderRecommendations(){
  const user = getCurrentUser();
  const grid = document.getElementById('recommendGrid');
  const sub = document.getElementById('recSubtitle');
  const events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity && !isExpired(e));
  let recs = [];
  if(user && user.interests && user.interests.length){
    sub.textContent = `Based on your interests: ${user.interests.join(', ')}`;
    const interests = user.interests.map(i=>i.toLowerCase());
    recs = events.filter(e=>{
      const hay = (e.name+' '+e.description+' '+catName(e.category)).toLowerCase();
      return interests.some(i=>hay.includes(i));
    });
  }
  if(!recs.length){
    sub.textContent = user ? 'Tell us your interests to get personalized picks!' : 'Log in to get personalized recommendations.';
    recs = events.slice(0,6);
  }
  grid.innerHTML = recs.slice(0,6).map(eventCardHTML).join('');
  attachCardEvents(grid);
}

/* ---------- Render: Explore ---------- */
function renderExplore(){
  const q = document.getElementById('filterSearch').value.toLowerCase();
  const cat = document.getElementById('filterCategory').value;
  const date = document.getElementById('filterDate').value;
  const entry = document.getElementById('filterEntry').value;
  const time = document.getElementById('filterTime').value;

  let events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity);

  if(q) events = events.filter(e=>(e.name+' '+e.description+' '+e.venue).toLowerCase().includes(q));
  if(cat) events = events.filter(e=>e.category===cat);
  if(date) events = events.filter(e=>e.date===date);
  if(entry==='free') events = events.filter(e=>!e.fee || /free|0/i.test(e.fee));
  if(entry==='paid') events = events.filter(e=>e.fee && !/free/i.test(e.fee) && !/₹?\s*0/.test(e.fee));
  if(time==='today'){
    const t = new Date().toISOString().slice(0,10);
    events = events.filter(e=>e.date===t);
  } else if(time==='weekend'){
    const now = new Date();
    const sat = new Date(now); sat.setDate(now.getDate()+((6-now.getDay()+7)%7||7));
    const sun = new Date(sat); sun.setDate(sat.getDate()+1);
    const s1 = sat.toISOString().slice(0,10), s2 = sun.toISOString().slice(0,10);
    events = events.filter(e=>e.date===s1||e.date===s2);
  } else if(time==='upcoming'){
    const t = new Date().toISOString().slice(0,10);
    events = events.filter(e=>e.date>=t);
  }

  events.sort((a,b)=>a.date.localeCompare(b.date));

  const grid = document.getElementById('exploreGrid');
  grid.innerHTML = events.length ? events.map(eventCardHTML).join('') : '<p class="empty-state"><i class="fa-solid fa-magnifying-glass"></i>No events match your filters.</p>';
  attachCardEvents(grid);
  document.getElementById('resultCount').textContent = events.length;
}

/* ---------- Render: Festivals ---------- */
function renderFestivals(){
  const events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity && e.festival);
  const grid = document.getElementById('festivalsGrid');
  grid.innerHTML = events.length ? events.map(eventCardHTML).join('') : '<p class="empty-state">No festivals yet.</p>';
  attachCardEvents(grid);
}

/* ---------- Render: Saved ---------- */
function renderSaved(){
  const grid = document.getElementById('savedGrid');
  const ids = getSaved();
  const events = getEvents().filter(e=>ids.includes(e.id));
  const empty = document.getElementById('noSaved');
  if(!events.length){
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  grid.innerHTML = events.map(eventCardHTML).join('');
  attachCardEvents(grid);
}

function toggleSave(id){
  if(!currentUserEmail()){
    alert('Please log in to save events.');
    document.getElementById('authModal').classList.remove('hidden');
    return;
  }
  let arr = getSaved();
  if(arr.includes(id)) arr = arr.filter(x=>x!==id);
  else arr.push(id);
  saveSaved(arr);
  renderHome();
  const active = document.querySelector('.page.active').id;
  if(active==='explore') renderExplore();
  if(active==='festivals') renderFestivals();
  if(active==='saved') renderSaved();
}

/* ---------- Share ---------- */
function shareEvent(id){
  const ev = getEvents().find(e=>e.id===id);
  if(!ev) return;
  const msg = `Check out this event on ${CITIES[currentCity].brand}!\n\n*${ev.name}*\n📅 ${fmtDate(ev.date)} at ${fmtTime(ev.time)}\n📍 ${ev.venue}, ${ev.city}\n\n${ev.description}\n\n— Shared via ${CITIES[currentCity].brand}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
}

/* ---------- Event modal ---------- */
function openEventModal(id){
  const ev = getEvents().find(e=>e.id===id);
  if(!ev) return;
  const saved = isSaved(id);
  const expired = isExpired(ev);
  const days = daysUntil(ev.date);
  const mapsQ = encodeURIComponent(ev.venue+', '+ev.city+', Karnataka, India');
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQ}`;
  const icsUrl = `data:text/calendar;charset=utf-8,${encodeURIComponent(buildICS(ev))}`;

  const body = document.getElementById('eventModalBody');
  body.innerHTML = `
    <div class="event-modal-head" style="background-image:url('${ev.image||''}')">
      <button class="modal-close" onclick="document.getElementById('eventModal').classList.add('hidden')"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="event-modal-body">
      <span class="event-badge" style="position:static;display:inline-block;margin-bottom:.8rem">${catName(ev.category)}</span>
      <h2>${ev.name}</h2>
      <p style="color:var(--text-soft);margin-bottom:.5rem">Organized by <strong>${ev.organizer}</strong></p>
      <div class="event-modal-meta">
        <div><i class="fa-regular fa-calendar"></i><div><strong>Date</strong><br>${fmtDate(ev.date)}</div></div>
        <div><i class="fa-regular fa-clock"></i><div><strong>Time</strong><br>${fmtTime(ev.time)}</div></div>
        <div><i class="fa-solid fa-location-dot"></i><div><strong>Venue</strong><br>${ev.venue}, ${ev.city}</div></div>
        <div><i class="fa-solid fa-indian-rupee-sign"></i><div><strong>Entry</strong><br>${ev.fee||'Free'}</div></div>
        <div><i class="fa-solid fa-phone"></i><div><strong>Contact</strong><br>${ev.contact||'N/A'}</div></div>
        <div><i class="fa-solid fa-hourglass-half"></i><div><strong>Status</strong><br>${expired?'Ended':days===0?'Today!':`In ${days} days`}</div></div>
      </div>
      <h4 style="color:var(--purple);margin-top:1rem">About this event</h4>
      <p style="margin-top:.5rem;color:var(--text-soft)">${ev.description||''}</p>
      <div class="event-modal-actions">
        <button class="btn btn-primary" onclick="toggleSave('${id}');openEventModal('${id}')">
          <i class="fa-${saved?'solid':'regular'} fa-bookmark"></i> ${saved?'Saved':'Save Event'}
        </button>
        <button class="btn btn-outline" onclick="shareEvent('${id}')"><i class="fa-brands fa-whatsapp"></i> Share</button>
        <a class="btn btn-gold" href="${mapsUrl}" target="_blank"><i class="fa-solid fa-directions"></i> Get Directions</a>
        <a class="btn btn-outline" href="${icsUrl}" download="${ev.name.replace(/\s+/g,'_')}.ics"><i class="fa-solid fa-calendar-plus"></i> Add to Calendar</a>
        ${ev.regLink?`<a class="btn btn-primary" href="${ev.regLink}" target="_blank"><i class="fa-solid fa-ticket"></i> Register</a>`:''}
      </div>
    </div>`;
  document.getElementById('eventModal').classList.remove('hidden');
}

function buildICS(ev){
  const start = new Date(ev.date+'T'+ev.time);
  const end = new Date(start.getTime()+2*60*60*1000);
  const fmt = d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  return `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${fmt(start)}
DTEND:${fmt(end)}
SUMMARY:${ev.name}
LOCATION:${ev.venue}, ${ev.city}, Karnataka, India
DESCRIPTION:${(ev.description||'').replace(/\n/g,' ')}
END:VEVENT
END:VCALENDAR`;
}

/* ---------- Calendar ---------- */
let calDate = new Date();
function renderCalendar(){
  const y = calDate.getFullYear(), m = calDate.getMonth();
  document.getElementById('calMonthLabel').textContent = calDate.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
  const first = new Date(y,m,1);
  const startDay = first.getDay();
  const daysInMonth = new Date(y,m+1,0).getDate();
  const prevDays = new Date(y,m,0).getDate();
  const today = new Date();
  const events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity);
  const grid = document.getElementById('calendarGrid');
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let html = dayNames.map(d=>`<div class="cal-day-name">${d}</div>`).join('');
  for(let i=startDay-1;i>=0;i--) html += `<div class="cal-day other-month">${prevDays-i}</div>`;
  for(let d=1;d<=daysInMonth;d++){
    const dateStr = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const dayEvents = events.filter(e=>e.date===dateStr);
    const isToday = today.getFullYear()===y && today.getMonth()===m && today.getDate()===d;
    html += `<div class="cal-day ${isToday?'today':''}" data-date="${dateStr}">
      <span>${d}</span>
      ${dayEvents.length?`<span class="event-dot" title="${dayEvents.length} event(s)"></span>`:''}
    </div>`;
  }
  const totalCells = startDay + daysInMonth;
  const remaining = (7 - (totalCells%7))%7;
  for(let i=1;i<=remaining;i++) html += `<div class="cal-day other-month">${i}</div>`;
  grid.innerHTML = html;
  grid.querySelectorAll('.cal-day[data-date]').forEach(cell=>{
    cell.addEventListener('click',()=>{
      grid.querySelectorAll('.cal-day').forEach(c=>c.classList.remove('selected'));
      cell.classList.add('selected');
      showDayEvents(cell.dataset.date);
    });
  });
  document.getElementById('dayEvents').innerHTML = '<h3><i class="fa-solid fa-calendar-check"></i> Select a date to see events</h3>';
}
function showDayEvents(date){
  const events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity && e.date===date);
  const label = fmtDate(date);
  const box = document.getElementById('dayEvents');
  if(!events.length){
    box.innerHTML = `<h3><i class="fa-solid fa-calendar-check"></i> ${label}</h3><p class="empty-state">No events on this day in ${currentCity}.</p>`;
    return;
  }
  box.innerHTML = `<h3><i class="fa-solid fa-calendar-check"></i> ${label} — ${events.length} event(s)</h3><div class="event-grid">${events.map(eventCardHTML).join('')}</div>`;
  attachCardEvents(box);
}

/* ---------- Auth ---------- */
function showAuth(tab='login'){
  document.getElementById('authModal').classList.remove('hidden');
  document.querySelectorAll('.auth-tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===tab));
  document.getElementById('loginForm').classList.toggle('hidden',tab!=='login');
  document.getElementById('registerForm').classList.toggle('hidden',tab!=='register');
}

function doLogin(email,pass){
  const users = getUsers();
  const u = users.find(x=>x.email===email && x.pass===pass);
  if(!u) return false;
  localStorage.setItem('currentUser',u.email);
  updateUserUI();
  return true;
}

function doRegister(data){
  const users = getUsers();
  if(users.find(u=>u.email===data.email)) return {ok:false,msg:'Email already registered.'};
  data.id = 'u'+Date.now();
  data.interests = (data.interests||'').split(',').map(s=>s.trim()).filter(Boolean);
  users.push(data);
  saveUsers(users);
  localStorage.setItem('currentUser',data.email);
  updateUserUI();
  return {ok:true};
}

function logout(){
  localStorage.removeItem('currentUser');
  updateUserUI();
}

function updateUserUI(){
  const u = getCurrentUser();
  const loggedOut = document.getElementById('userLoggedOut');
  const loggedIn = document.getElementById('userLoggedIn');
  if(u){
    loggedOut.classList.add('hidden');
    loggedIn.classList.remove('hidden');
    document.getElementById('ddUserName').textContent = u.name;
  } else {
    loggedOut.classList.remove('hidden');
    loggedIn.classList.add('hidden');
  }
  renderHome();
}

/* ---------- Submit event form ---------- */
function populateSubmitCategories(){
  const sel = document.getElementById('submitCategory');
  sel.innerHTML = '<option value="">Select category</option>' + getCategories().map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}

function checkDuplicate(ev){
  return getEvents().some(e=>
    e.name.toLowerCase()===ev.name.toLowerCase() &&
    e.date===ev.date &&
    e.venue.toLowerCase()===ev.venue.toLowerCase()
  );
}

/* ---------- Notification banner ---------- */
function updateNotifBanner(){
  const events = getEvents().filter(e=>e.status==='approved' && e.city===currentCity && !isExpired(e));
  const soon = events.filter(e=>{const d=daysUntil(e.date);return d>=0 && d<=7;}).sort((a,b)=>a.date.localeCompare(b.date))[0];
  const txt = document.getElementById('notifText');
  if(soon) txt.textContent = `🎉 Coming up in ${currentCity}: ${soon.name} — ${fmtDate(soon.date)} at ${soon.venue}`;
  else txt.textContent = `🎉 Welcome to ${CITIES[currentCity].brand} — Discover events across the city!`;
}

/* ---------- INIT ---------- */
function init(){
  applyLang();
  updateCityBranding();
  renderCategories();
  renderHome();
  populateSubmitCategories();
  populateFilterCategories();
  updateUserUI();

  // City selector
  document.getElementById('cityBtn').addEventListener('click',e=>{
    e.stopPropagation();
    document.getElementById('cityDropdown').classList.toggle('hidden');
    document.getElementById('citySelector').classList.toggle('open');
  });
  document.querySelectorAll('.city-option').forEach(opt=>{
    opt.addEventListener('click',()=>switchCity(opt.dataset.city));
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('#citySelector')){
      document.getElementById('cityDropdown').classList.add('hidden');
      document.getElementById('citySelector').classList.remove('open');
    }
  });

  // Nav
  document.querySelectorAll('[data-section]').forEach(a=>{
    a.addEventListener('click',e=>{e.preventDefault();navigate(a.dataset.section)});
  });

  // Hamburger
  document.getElementById('hamburger').addEventListener('click',()=>{
    document.getElementById('navLinks').classList.toggle('open');
  });

  // Theme
  const themeBtn = document.getElementById('themeToggle');
  if(localStorage.getItem('theme')==='dark'){
    document.body.classList.add('dark');
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
  themeBtn.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    const dark = document.body.classList.contains('dark');
    localStorage.setItem('theme',dark?'dark':'light');
    themeBtn.innerHTML = dark?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';
  });

  // Language
  document.getElementById('langSelect').value = currentLang;
  document.getElementById('langSelect').addEventListener('change',e=>{
    currentLang = e.target.value;
    localStorage.setItem('lang',currentLang);
    applyLang();
  });

  // User dropdown
  document.getElementById('userBtn').addEventListener('click',e=>{
    e.stopPropagation();
    document.getElementById('userDropdown').classList.toggle('hidden');
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('#userDropdown') && !e.target.closest('#userBtn')){
      document.getElementById('userDropdown').classList.add('hidden');
    }
  });
  document.getElementById('openLoginBtn').addEventListener('click',()=>{
    document.getElementById('userDropdown').classList.add('hidden');
    showAuth('login');
  });
  document.getElementById('logoutBtn').addEventListener('click',e=>{
    e.preventDefault();
    logout();
    document.getElementById('userDropdown').classList.add('hidden');
  });

  // Auth tabs
  document.querySelectorAll('.auth-tab').forEach(t=>{
    t.addEventListener('click',()=>showAuth(t.dataset.tab));
  });

  // Login form
  document.getElementById('loginForm').addEventListener('submit',e=>{
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;
    if(doLogin(email,pass)){
      document.getElementById('authModal').classList.add('hidden');
      e.target.reset();
    } else alert('Invalid credentials. Try demo@utsav.com / Demo@123');
  });
  // Register form
  document.getElementById('registerForm').addEventListener('submit',e=>{
    e.preventDefault();
    const data = {
      name:document.getElementById('regName').value.trim(),
      email:document.getElementById('regEmail').value.trim(),
      phone:document.getElementById('regPhone').value.trim(),
      city:document.getElementById('regCity').value,
      pass:document.getElementById('regPass').value,
      interests:document.getElementById('regInterests').value
    };
    const r = doRegister(data);
    if(r.ok){
      document.getElementById('authModal').classList.add('hidden');
      e.target.reset();
    } else alert(r.msg);
  });

  // Modal close
  document.querySelectorAll('[data-close]').forEach(b=>{
    b.addEventListener('click',()=>b.closest('.modal').classList.add('hidden'));
  });
  document.querySelectorAll('.modal').forEach(m=>{
    m.addEventListener('click',e=>{if(e.target===m) m.classList.add('hidden')});
  });

  // Hero search
  document.getElementById('heroSearchBtn').addEventListener('click',()=>{
    document.getElementById('filterSearch').value = document.getElementById('heroSearch').value;
    const heroCityVal = document.getElementById('heroCity').value;
    if(heroCityVal && heroCityVal!==currentCity) switchCity(heroCityVal);
    navigate('explore');
  });
  document.getElementById('heroSearch').addEventListener('keypress',e=>{
    if(e.key==='Enter') document.getElementById('heroSearchBtn').click();
  });

  // Filters
  ['filterSearch','filterCategory','filterDate','filterEntry','filterTime'].forEach(id=>{
    document.getElementById(id).addEventListener('input',renderExplore);
    document.getElementById(id).addEventListener('change',renderExplore);
  });
  document.getElementById('clearFilters').addEventListener('click',()=>{
    ['filterSearch','filterCategory','filterDate','filterEntry','filterTime'].forEach(id=>document.getElementById(id).value='');
    renderExplore();
  });

  // Calendar
  document.getElementById('prevMonth').addEventListener('click',()=>{calDate.setMonth(calDate.getMonth()-1);renderCalendar()});
  document.getElementById('nextMonth').addEventListener('click',()=>{calDate.setMonth(calDate.getMonth()+1);renderCalendar()});

  // Submit event
  document.getElementById('submitForm').addEventListener('submit',e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd);
    const msg = document.getElementById('submitMsg');
    if(checkDuplicate(data)){
      msg.className = 'form-msg show error';
      msg.textContent = '⚠️ A similar event (same name, date and venue) already exists.';
      return;
    }
    const events = getEvents();
    data.id = 'sub'+Date.now();
    data.status = 'pending';
    data.submittedBy = currentUserEmail()||'guest';
    events.push(data);
    saveEvents(events);
    msg.className = 'form-msg show success';
    msg.textContent = '✅ Submitted! Your event is pending admin approval.';
    e.target.reset();
    setTimeout(()=>msg.classList.remove('show'),5000);
  });

  // Feedback form
  const stars = document.querySelectorAll('#starRating i');
  stars.forEach(s=>{
    s.addEventListener('click',()=>{
      const v = +s.dataset.val;
      document.getElementById('ratingVal').value = v;
      stars.forEach(x=>{
        const sv = +x.dataset.val;
        x.className = sv<=v?'fa-solid fa-star':'fa-regular fa-star';
      });
    });
  });
  document.getElementById('feedbackForm').addEventListener('submit',e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd);
    data.date = new Date().toISOString();
    const all = getFeedback();
    all.push(data);
    saveFeedback(all);
    const msg = document.getElementById('feedbackMsg');
    msg.className = 'form-msg show success';
    msg.textContent = '✅ Thank you for your feedback!';
    e.target.reset();
    stars.forEach(x=>x.className='fa-regular fa-star');
    document.getElementById('ratingVal').value = 0;
    setTimeout(()=>msg.classList.remove('show'),4000);
  });

  // Admin login
  document.getElementById('adminLoginForm').addEventListener('submit',e=>{
    e.preventDefault();
    const u = document.getElementById('adminUser').value;
    const p = document.getElementById('adminPass').value;
    const msg = document.getElementById('adminMsg');
    if(u==='admin' && p==='Admin@123'){
      localStorage.setItem('adminAuth','1');
      window.location.href = 'admin.html';
    } else {
      msg.className = 'form-msg show error';
      msg.textContent = '❌ Invalid admin credentials.';
    }
  });

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit',e=>{
    e.preventDefault();
    alert('✅ Subscribed! (Demo)');
    e.target.reset();
  });

  // Notif close
  document.getElementById('notifClose').addEventListener('click',()=>{
    document.getElementById('notifBanner').style.display='none';
  });
}

function populateFilterCategories(){
  const sel = document.getElementById('filterCategory');
  sel.innerHTML = '<option value="">All Categories</option>' + getCategories().map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}

document.addEventListener('DOMContentLoaded',init);