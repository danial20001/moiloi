const DEST_PHOTOS={
  'hoan-kiem':'https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?w=600&q=80&fit=crop',
  'van-mieu':'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80&fit=crop',
  'hoi-an':'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=600&q=80&fit=crop',
  'imperial-citadel':'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=600&q=80&fit=crop',
  'trang-an':'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80&fit=crop',
  'ethnology':'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80&fit=crop',
  'my-khe':'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80&fit=crop',
};

const DESTS={
  'hoan-kiem':{id:'hoan-kiem',em:'🪷',bdg:'Low effort',title:'Hoàn Kiếm Lake',loc:'Hoàn Kiếm District, Hanoi',lat:21.0285,lon:105.8542,bg:'linear-gradient(160deg,#5A9E52,#88C87A)',score:'96',sTitle:'Excellent for your profile',sSub:'Step-free · Shade throughout · Medical 2.1 km',walk:'1.2 km loop',time:'60–90 min',heat:'Checking live weather…',stairs:'None on main path',btime:'Best visited <strong>7–9 AM</strong> — quietest and coolest for wheelchair users',alert:'Shade at north pavilion and café row. Ngọc Sơn Temple has 3 steps — ask staff for portable ramp.',acc:[{ok:1,t:'Step-free paved lakeside route'},{ok:1,t:'Shade and benches nearby'},{ok:1,t:'Accessible toilet search available'},{ok:0,t:'Ngọc Sơn Temple has steps'}],rp:'Build me a 2-hour wheelchair-accessible morning route around Hoàn Kiếm Lake. Include rest stops every 20 min, shade points, accessible toilets, and a safe breakfast café.'},
  'van-mieu':{id:'van-mieu',em:'⛩️',bdg:'Low effort',title:'Temple of Literature',loc:'Đống Đa District, Hanoi',lat:21.0280,lon:105.8359,bg:'linear-gradient(160deg,#5A64A8,#8890C8)',score:'98',sTitle:'Perfect for your profile',sSub:'Fully flat · Ramps everywhere · Quiet mornings',walk:'0.6 km total',time:'45–60 min',heat:'Checking live weather…',stairs:'Ramp at all 5 gates',btime:'Best visited <strong>8–10 AM weekdays</strong> — minimal crowds, cool under ancient trees',alert:'Five flat stone courtyards with ramps connecting each. Ancient trees provide deep shade throughout.',acc:[{ok:1,t:'Flat courtyard flow'},{ok:1,t:'Ramp-friendly gates'},{ok:1,t:'Deep tree shade'},{ok:1,t:'Quiet weekday mornings'}],rp:'Plan a calm 1-hour accessible visit to the Temple of Literature for a wheelchair user with anxiety. Key highlights, rest points, what makes each courtyard special.'},
  'hoi-an':{id:'hoi-an',em:'🏮',bdg:'Moderate',title:'Hội An Old Town',loc:'Hội An, Quảng Nam Province',lat:15.8801,lon:108.3380,bg:'linear-gradient(160deg,#C87820,#E8A848)',score:'78',sTitle:'Good with some planning',sSub:'Some cobblestone · Evening recommended · Medical near',walk:'0.8 km core area',time:'90–120 min',heat:'Checking live weather…',stairs:'2–4 steps some entries',btime:'Best visited <strong>5–7 PM</strong> — cooler, lanterns lit, fewer crowds',alert:'Evening visits are more accessible — cooler temperatures and thinner crowds make navigation easier.',acc:[{ok:0,t:'Some cobblestone areas'},{ok:1,t:'Riverside routes smoother'},{ok:1,t:'Evening is cooler'},{ok:0,t:'Heritage houses can have steps'}],rp:'Plan an accessible evening route through Hội An for a wheelchair user. Avoid cobblestone, best lantern viewing spots, accessible dining and riverside rest stops.'},
  'imperial-citadel':{id:'imperial-citadel',em:'🏰',bdg:'Low effort',title:'Imperial Citadel, Hanoi',loc:'Ba Đình District, Hanoi',lat:21.0355,lon:105.8404,bg:'linear-gradient(160deg,#9C4F7A,#D28CB0)',score:'91',sTitle:'Good accessible heritage option',sSub:'Wide paths · museum lift · shade varies',walk:'0.9 km route',time:'60–90 min',heat:'Checking live weather…',stairs:'Some historic thresholds',btime:'Best visited <strong>8–10 AM</strong> before tour groups arrive',alert:'Wide outdoor paths with some uneven heritage surfaces. Museum areas are easier than ruins.',acc:[{ok:1,t:'Wide outdoor paths'},{ok:1,t:'Museum lift access'},{ok:0,t:'Some uneven surfaces'},{ok:1,t:'Good taxi drop-off'}],rp:'Build a low-effort route through the Imperial Citadel in Hanoi with rest stops and accessible museum areas.'},
  'trang-an':{id:'trang-an',em:'🚣',bdg:'Low effort',title:'Tràng An',loc:'Ninh Bình Province',lat:20.2522,lon:105.9188,bg:'linear-gradient(160deg,#3E9E97,#86D2CB)',score:'99',sTitle:'Low walking, boat-based experience',sSub:'Boat route · transfer help needed · scenic',walk:'Very low walking',time:'2–3 hours',heat:'Checking live weather…',stairs:'Boat transfer required',btime:'Best visited <strong>early morning</strong> for cooler weather',alert:'Excellent low-walking route, but boat transfer support should be arranged.',acc:[{ok:1,t:'Boat-based experience'},{ok:1,t:'Very low walking'},{ok:0,t:'Boat transfer needed'},{ok:1,t:'Scenic calm route'}],rp:'Plan a low-stamina accessible visit to Tràng An with transfer advice and rest timing.'},
  'ethnology':{id:'ethnology',em:'🏛️',bdg:'Low effort',title:'Museum of Ethnology',loc:'Cầu Giấy District, Hanoi',lat:21.0405,lon:105.7980,bg:'linear-gradient(160deg,#63718E,#A2AEC7)',score:'97',sTitle:'Strong indoor backup',sSub:'Lift access · audio guide · calmer pace',walk:'0.7 km indoor/outdoor',time:'60–120 min',heat:'Checking live weather…',stairs:'Lift access inside',btime:'Best visited <strong>weekday morning</strong> for quiet rooms',alert:'Good indoor option during heat or rain. Outdoor houses may have steps.',acc:[{ok:1,t:'Indoor lift access'},{ok:1,t:'Audio guide potential'},{ok:1,t:'Good heat backup'},{ok:0,t:'Outdoor heritage houses may have steps'}],rp:'Plan an accessible museum visit to the Museum of Ethnology with indoor priority and quiet rest points.'},
  'my-khe':{id:'my-khe',em:'🏖️',bdg:'Low effort',title:'Mỹ Khê Beach',loc:'Đà Nẵng',lat:16.0544,lon:108.2476,bg:'linear-gradient(160deg,#5DB4C5,#A5E2EB)',score:'93',sTitle:'Accessible beach planning needed',sSub:'Beach mats in some zones · calm sections',walk:'0.4 km promenade',time:'60–90 min',heat:'Checking live weather…',stairs:'Promenade mostly flat',btime:'Best visited <strong>sunset</strong> for cooler air',alert:'Use promenade and accessible beach access points; avoid midday heat.',acc:[{ok:1,t:'Flat promenade'},{ok:1,t:'Calm sections available'},{ok:0,t:'Sand access needs planning'},{ok:1,t:'Sunset is cooler'}],rp:'Plan an accessible beach visit to Mỹ Khê with low walking, shade, and accessible drop-off advice.'}
};

const CL={mobility:'ti-wheelchair',elderly:'ti-walk',vision:'ti-eye-off',hearing:'ti-ear-off',cognitive:'ti-brain',diabetes:'ti-droplet',anxiety:'ti-leaf',speech:'ti-message-circle'};
const CN={mobility:'Wheelchair',elderly:'Low stamina',vision:'Low vision',hearing:'Hearing loss',cognitive:'Simple mode',diabetes:'Diabetes',anxiety:'Calm routes',speech:'Phrases'};
let sel=new Set(['mobility']);
let activeDestinationId='hoan-kiem';
let customCounter=0;

const ORIGINS={
  'old-quarter':{label:'Old Quarter, Hanoi',short:'Old Quarter',lat:21.0338,lon:105.8520},
  ptit:{label:'PTIT Hanoi campus',short:'PTIT',lat:20.9803,lon:105.7874},
  hotel:{label:'Demo hotel near French Quarter',short:'Hotel',lat:21.0056,lon:105.8469},
  current:{label:'My current location',short:'My location',lat:null,lon:null}
};
let selectedOriginId='old-quarter';

function getSelectedOrigin(){
  const origin=ORIGINS[selectedOriginId] || ORIGINS['old-quarter'];
  if(Number.isFinite(Number(origin.lat)) && Number.isFinite(Number(origin.lon))){
    return {lat:Number(origin.lat),lon:Number(origin.lon),label:origin.label};
  }
  return {lat:ORIGINS['old-quarter'].lat,lon:ORIGINS['old-quarter'].lon,label:'Old Quarter, Hanoi'};
}

function renderOrigin(){
  const origin=ORIGINS[selectedOriginId] || ORIGINS['old-quarter'];
  const label=document.getElementById('origin-label');
  if(label) label.textContent=origin.short || origin.label;
  document.querySelectorAll('.origin-pill').forEach(btn=>btn.classList.toggle('on',btn.dataset.origin===selectedOriginId));
}

function setOrigin(id){
  if(!ORIGINS[id]) return;
  selectedOriginId=id;
  renderOrigin();
  if(document.getElementById('s-det')?.classList.contains('on')) hydrateDetailWithGoogleMaps(activeDestinationId);
}

async function searchOrigin(){
  const input=document.getElementById('origin-search');
  const q=String(input?.value||'').trim();
  if(!q) return;
  const label=document.getElementById('origin-label');
  if(label) label.textContent='Searching…';
  try{
    const data=await searchPlace(q,'origin');
    if(!data.place) throw new Error('No place found');
    ORIGINS.custom={label:data.place.name || data.place.address || q,short:(data.place.name||q).slice(0,18),lat:data.place.lat,lon:data.place.lon};
    selectedOriginId='custom';
    renderOrigin();
    if(input) input.value='';
    if(document.getElementById('s-det')?.classList.contains('on')) hydrateDetailWithGoogleMaps(activeDestinationId);
  }catch(error){
    console.error(error);
    if(label) label.textContent='Search failed';
  }
}

function useCurrentLocation(){
  selectedOriginId='current';
  renderOrigin();
  if(!navigator.geolocation){
    ORIGINS.current.label='Location unavailable — using Old Quarter';
    ORIGINS.current.short='Unavailable';
    renderOrigin();
    return;
  }
  const label=document.getElementById('origin-label');
  if(label) label.textContent='Locating…';
  navigator.geolocation.getCurrentPosition(pos=>{
    ORIGINS.current.lat=pos.coords.latitude;
    ORIGINS.current.lon=pos.coords.longitude;
    ORIGINS.current.label='My current location';
    ORIGINS.current.short='My location';
    selectedOriginId='current';
    renderOrigin();
    if(document.getElementById('s-det')?.classList.contains('on')) hydrateDetailWithGoogleMaps(activeDestinationId);
  },()=>{
    selectedOriginId='old-quarter';
    renderOrigin();
    const alertEl=document.getElementById('d-alert');
    if(alertEl) alertEl.textContent='Location permission blocked — using Old Quarter as the start point.';
  },{enableHighAccuracy:false,timeout:7000,maximumAge:600000});
}

function show(id){
  document.querySelectorAll('.screen').forEach(s=>{s.classList.remove('on');s.style.display='none'});
  const el=document.getElementById(id);
  if(!el) return;
  if(id==='s-explore') renderExploreList();
  el.style.display='flex';
  syncBottomNav(el,id);
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));
}

function syncBottomNav(screenEl,id){
  const active={
    's-home':'home',
    's-explore':'explore',
    's-det':'explore',
    's-voice':'linh',
    's-vision':'vision',
    's-needs':'needs'
  }[id];
  if(!active) return;
  screenEl.querySelectorAll('.nav button,.nav-dark button').forEach(btn=>{
    const label=(btn.textContent||'').trim().toLowerCase();
    const isActive=
      (active==='home' && label.includes('home')) ||
      (active==='explore' && label.includes('explore')) ||
      (active==='linh' && label.includes('linh')) ||
      (active==='vision' && label.includes('vision')) ||
      (active==='needs' && label.includes('needs'));
    btn.classList.toggle('on',isActive);
  });
}

function backToExplore(){
  renderOrigin();
  renderExploreList(document.getElementById('dest-search')?.value || '');
  show('s-explore');
}

function toggleN(el){
  const k=el.dataset.k;
  if(sel.has(k)){if(sel.size>1)sel.delete(k);}else sel.add(k);
  document.querySelectorAll('.nc').forEach(c=>c.classList.toggle('sel',sel.has(c.dataset.k)));
}

function goHome(){
  const h=new Date().getHours();
  const msgs=[
    'Good morning! I can combine your needs with live weather, route and nearby place data. Pick where you are starting from, then choose any place in Explore.',
    'Good afternoon! I’ll prioritise cooler, shaded routes and nearby rest stops based on your profile.',
    'Good evening! Great time for calmer routes. Choose a start point and I’ll build an accessible path with Linh.'
  ];
  document.getElementById('linh-msg').textContent=h<12?msgs[0]:h<17?msgs[1]:msgs[2];
  document.getElementById('p-chips').innerHTML=[...sel].map(k=>`<div class="p-chip"><i class="ti ${CL[k]}" aria-hidden="true"></i>${CN[k]}</div>`).join('');
  show('s-home');
}

function renderExploreList(filter=''){
  const list=document.getElementById('explore-list');
  if(!list) return;
  const q=String(filter||'').trim();
  const entries=Object.values(DESTS).filter(d=>!d.custom);
  const intro=q
    ? `<div class="search-empty search-ready"><i class="ti ti-map-search"></i><strong>Search live in Vietnam</strong><span>Press Enter or the search button to find “${escapeHtml(q)}” with Google Places.</span></div>`
    : `<div class="suggested-title"><span>Suggested accessible cultural routes</span><small>or search any destination above</small></div>`;
  list.innerHTML=intro+entries.map(renderDestinationRow).join('');
}

function renderDestinationRow(d){
  const effortClass=d.bdg?.toLowerCase().includes('moderate')?'ef-m':'ef-e';
  const effortColor=effortClass==='ef-m'?'var(--gold)':'var(--sage)';
  const photo=DEST_PHOTOS[d.id];
  const imgHtml=photo
    ? `<div class="er-photo" style="background-image:url('${photo}')"><div class="er-photo-fade"></div><div class="er-photo-score"><div class="score-n">${escapeHtml(String(d.score||'--'))}</div><div class="score-l">safe</div></div></div>`
    : `<div class="er-em">${d.em}</div>`;
  return `<div class="er ${photo?'er-has-photo':''}" onclick="showD('${d.id}')"><div class="er-accent" style="background:${effortColor}"></div>${imgHtml}<div class="er-i"><div class="er-n">${escapeHtml(d.title)}</div><div class="er-s">${escapeHtml(d.loc)}</div><div class="er-tags"><span class="er-tag er-tag-${effortClass==='ef-m'?'mod':'low'}">${escapeHtml(d.bdg||'Check')}</span></div></div></div>`;
}

async function searchDestinations(){
  const input=document.getElementById('dest-search');
  const q=String(input?.value||'').trim();
  if(!q){renderExploreList('');return;}
  const list=document.getElementById('explore-list');
  if(list) list.innerHTML=`<div class="search-live"><i class="ti ti-loader-2"></i> Searching live Google Places across Vietnam for “${escapeHtml(q)}”…</div>`;
  try{
    const data=await searchPlace(q,'destination');
    if(!data.place) throw new Error('No Google place found');
    const id=`custom-${++customCounter}`;
    const p=data.place;
    DESTS[id]={
      id,em:'📍',bdg:'Live place',title:p.name||q,loc:p.address||'Google Places result',lat:p.lat,lon:p.lon,bg:'linear-gradient(160deg,#6B5245,#D4952A)',score:'--',sTitle:'Live Google place',sSub:'Route, weather and nearby support will be checked live',walk:'Checking route…',time:'Checking time…',heat:'Checking weather…',stairs:'Unknown until checked',btime:'Best time will depend on live weather and route context.',alert:'This destination came from Google Places. Linh will check live route, weather, breakfast, medical and rest-stop context.',acc:[{ok:1,t:'Live Google destination selected'},{ok:1,t:'Route checked from your start point'},{ok:1,t:'Nearby support searched with Places API'},{ok:0,t:'Physical accessibility still needs verification'}],rp:`Build an accessible route from my selected start point to ${p.name||q}. Include walking time, nearby rest stops, medical help, food options and accessibility cautions.`,custom:true
    };
    renderExploreList('');
    showD(id);
  }catch(error){
    console.error(error);
    const live=document.querySelector('.search-live');
    if(live) live.innerHTML=`<i class="ti ti-alert-triangle"></i> Search failed: ${escapeHtml(error.message)}. Check Places API key/restrictions.`;
  }
}

async function searchPlace(query,type){
  const city=type==='destination'?'Vietnam':'Hanoi';
  const params=new URLSearchParams({query,city,type});
  const response=await fetch(`/api/place-search?${params.toString()}`);
  const data=await response.json();
  if(!response.ok || !data.ok) throw new Error(data.error || 'Place search failed');
  return data;
}

function showD(key){
  activeDestinationId=key;
  const d=DESTS[key];if(!d)return;
  document.getElementById('d-em').textContent=d.em;
  document.getElementById('d-bdg').textContent=d.bdg;
  document.getElementById('d-title').textContent=d.title;
  document.getElementById('d-loc').textContent=d.loc;
  const heroEl=document.getElementById('d-hero');
  const heroPhoto=DEST_PHOTOS[key];
  if(heroPhoto){
    heroEl.style.backgroundImage=`url('${heroPhoto}')`;
    heroEl.style.backgroundSize='cover';
    heroEl.style.backgroundPosition='center';
    heroEl.classList.add('d-hero-photo');
  } else {
    heroEl.style.backgroundImage='';
    heroEl.style.background=d.bg;
    heroEl.classList.remove('d-hero-photo');
  }
  document.getElementById('d-score').textContent=d.score;
  document.getElementById('d-score-title').textContent=d.sTitle;
  document.getElementById('d-score-sub').textContent=d.sSub;
  document.getElementById('d-btime').innerHTML=d.btime;
  document.getElementById('d-walk').textContent=d.walk;
  document.getElementById('d-time').textContent=d.time;
  document.getElementById('d-heat').textContent=d.heat;
  document.getElementById('d-stairs').textContent=d.stairs;
  document.getElementById('d-alert').textContent=d.alert;
  document.getElementById('d-al').innerHTML=renderAccessCards(d.acc);
  document.getElementById('d-rb').onclick=()=>sendPrompt(d.rp);
  show('s-det');
  hydrateWeatherForDestination(key);
  hydrateDetailWithGoogleMaps(key);
}

function renderAccessCards(items=[]){
  return `<div class="access-summary-grid">${items.slice(0,4).map(a=>`<div class="access-card ${a.ok?'ok':'warn'}"><i class="ti ti-${a.ok?'circle-check':'alert-triangle'}" aria-hidden="true"></i><span>${escapeHtml(a.t)}</span></div>`).join('')}</div>`;
}

function renderLiveCards(rows=[]){
  if(!rows.length) return '';
  return `<div class="live-support-grid">${rows.map(r=>`<div class="live-support-card ${r.ok?'ok':'warn'}"><i class="ti ti-${r.icon||'map-pin'}"></i><div><strong>${escapeHtml(r.label)}</strong><span>${escapeHtml(r.text)}</span></div></div>`).join('')}</div>`;
}

async function hydrateWeatherForDestination(destinationId){
  const d=DESTS[destinationId];
  const heatEl=document.getElementById('d-heat');
  if(!d || !Number.isFinite(Number(d.lat)) || !Number.isFinite(Number(d.lon))) return;
  if(heatEl) heatEl.textContent='Checking…';
  try{
    const params=new URLSearchParams({lat:String(d.lat),lon:String(d.lon)});
    const response=await fetch(`/api/weather?${params.toString()}`);
    const data=await response.json();
    if(!response.ok || !data.ok) throw new Error(data.error || 'Weather request failed');
    const w=data.weather||{};
    if(heatEl) heatEl.textContent=`${w.temperatureC ?? '—'}°C`;
    const btime=document.getElementById('d-btime');
    if(btime && w.safetyNote){
      btime.innerHTML=`<strong>Live weather:</strong> ${escapeHtml(w.condition||'Current conditions')} · ${escapeHtml(w.safetyNote)}`;
    }
  }catch(error){
    console.error(error);
    if(heatEl) heatEl.textContent='Weather unavailable';
  }
}

async function hydrateDetailWithGoogleMaps(destinationId){
  const d=DESTS[destinationId];
  const alertEl=document.getElementById('d-alert');
  const walkEl=document.getElementById('d-walk');
  const timeEl=document.getElementById('d-time');
  const checklistEl=document.getElementById('d-al');
  const origin=getSelectedOrigin();
  if(alertEl) alertEl.textContent=`Checking Google Maps from ${origin.label}…`;
  try{
    const params=new URLSearchParams({
      destinationId,
      city:d?.loc?.includes('Hội An')?'Hội An':d?.loc?.includes('Đà Nẵng')?'Đà Nẵng':'Hanoi',
      profile:[...sel].join(','),
      lat:String(origin.lat),
      lon:String(origin.lon),
      label:origin.label,
      destLat:String(d.lat),
      destLon:String(d.lon),
      destLabel:d.title
    });
    const response=await fetch(`/api/map-context?${params.toString()}`);
    const data=await response.json();
    if(!response.ok || !data.ok) throw new Error(data.error || 'Google Maps request failed');
    const maps=data.maps || {};
    const route=maps.route || {};
    const placeBucket=maps.places?.places || {};

    if((route.localizedDistance || Number.isFinite(route.distanceKm)) && walkEl){
      walkEl.textContent=route.localizedDistance || `${route.distanceKm} km`;
    }
    if(route.estimatedMinutes && timeEl) timeEl.textContent=`${route.estimatedMinutes} min`;

    const breakfast=placeBucket.breakfast?.place?.name;
    const medical=placeBucket.medical?.place?.name;
    const restroom=placeBucket.restroom?.place?.name;
    const bits=[];
    if(route.source==='google-routes') bits.push(`Route: ${route.localizedDistance || route.distanceKm+' km'} from ${origin.label}`);
    if(breakfast) bits.push(`Breakfast: ${breakfast}`);
    if(medical) bits.push(`Medical: ${medical}`);
    if(restroom) bits.push(`Rest: ${restroom}`);
    if(alertEl) alertEl.textContent=bits.length?bits.join(' · '):(maps.status || 'Google Maps key not configured yet.');

    if(checklistEl){
      const base=renderAccessCards(d.acc);
      const liveRows=[];
      if(route.source==='google-routes') liveRows.push({ok:1,icon:'route',label:'Live route',text:`${route.localizedDistance || route.distanceKm+' km'} · ${route.estimatedMinutes} min`});
      if(breakfast) liveRows.push({ok:1,icon:'coffee',label:'Breakfast nearby',text:breakfast});
      if(medical) liveRows.push({ok:1,icon:'first-aid-kit',label:'Medical nearby',text:medical});
      if(restroom) liveRows.push({ok:1,icon:'toilet-paper',label:'Rest/toilet search',text:restroom});
      if(route.googleError) liveRows.push({ok:0,icon:'alert-triangle',label:'Routes issue',text:route.googleError});
      if(maps.places?.error) liveRows.push({ok:0,icon:'alert-triangle',label:'Places issue',text:maps.places.error});
      checklistEl.innerHTML=base+renderLiveCards(liveRows);
    }
    console.log('Google Maps context:', maps);
  }catch(error){
    console.error(error);
    if(alertEl) alertEl.textContent=`Google Maps not connected yet: ${error.message}`;
  }
}

let lst=false;
function toggleV(){
  lst=!lst;
  document.getElementById('vr').classList.toggle('lst',lst);
  document.getElementById('vr-i').className=lst?'ti ti-player-stop':'ti ti-microphone';
  document.getElementById('vr-t').textContent=lst?'Linh is listening…':'Tap to speak to Linh';
  document.getElementById('vr-d').textContent=lst?'Tap again to stop. Speak your destination or request…':'Ask for a route, describe a sign, or get help in Vietnamese';
}

async function sendPrompt(prompt){
  const chat=document.querySelector('#s-voice .linh-chat p');
  const clean=String(prompt||'').trim();
  const destination=DESTS[activeDestinationId];
  if(chat){
    chat.textContent = clean
      ? `Linh is thinking… I’m checking your profile, weather and route context for: ${clean}`
      : 'Linh is thinking…';
  }
  show('s-voice');
  try{
    const response=await fetch('/api/linh',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        prompt:clean || 'Help me plan an accessible cultural route.',
        profile:[...sel],
        destinationId:activeDestinationId,
        destination:destination?{id:destination.id,name:destination.title,city:destination.loc,lat:destination.lat,lon:destination.lon,accessibilityScore:destination.score,effort:destination.bdg}:undefined,
        city:'Hanoi',
        location:getSelectedOrigin()
      })
    });
    const data=await response.json();
    if(!response.ok || !data.ok) throw new Error(data.error || 'Backend request failed');
    if(chat) chat.textContent=data.reply;
    window.lastLinhRoutePlan = data.routePlan || null;
    window.lastLinhContext = data.context || null;
    console.log('Linh provider:', data.provider, data.model);
    console.log('Linh route plan for future route screen:', data.routePlan);
    console.log('Linh backend context:', data.context);
  }catch(error){
    console.error(error);
    if(chat) chat.textContent=`AI request failed: ${error.message}. Check .env provider/model/key, then restart npm run dev.`;
  }
}

function escapeHtml(value){
  return String(value??'').replace(/[&<>"]/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
}

window.addEventListener('load',()=>{
  const params=new URLSearchParams(location.search);
  if(params.get('clean')==='1') document.body.classList.add('clean');
  const demo=params.get('demo');
  const routes={home:'s-home',explore:'s-explore',voice:'s-voice',linh:'s-voice',needs:'s-needs',profile:'s-needs'};
  renderOrigin();
  renderExploreList();
  const search=document.getElementById('dest-search');
  if(search) search.addEventListener('input',e=>renderExploreList(e.target.value));
  if(demo==='detail'){showD('hoan-kiem');return;}
  if(routes[demo]){if(demo==='home') goHome(); else show(routes[demo]);return;}
  setTimeout(()=>show('s-ob'),1600);
});

function fitLongDemoPhone(){
  const targetW=393,targetH=900,pad=18;
  const scale=Math.min(1,(window.innerWidth-pad)/targetW,(window.innerHeight-pad)/targetH);
  document.documentElement.style.setProperty('--phone-scale',Math.max(0.62,scale).toFixed(3));
}
fitLongDemoPhone();
window.addEventListener('resize',fitLongDemoPhone);
window.addEventListener('orientationchange',fitLongDemoPhone);

/* ══════════════════════════════════════════════════
   VISION SCREEN — demo logic
══════════════════════════════════════════════════ */
const VIS_SCENES=[
  {
    scene:0,
    label:'Outdoor stairs — temple entrance',
    result:{
      icon:'ti-stairs-up', iconClass:'warn',
      label:'Stairs detected',
      conf:'Temple entrance ahead',
      badge:'Review', badgeClass:'warn',
      desc:'6 steps · ramp not visible. Use Guide me for voice directions, or choose Safer route to avoid this entrance.',
      tags:[{t:'No ramp visible',c:'warn'},{t:'No handrail',c:'warn'},{t:'Well lit',c:'ok'}],
      overlays:[
        {txt:'6 steps',cls:'vdt-warn',icon:'ti-stairs-up',top:'38%',left:'20%',delay:0},
        {txt:'No ramp',cls:'vdt-warn',icon:'ti-alert-triangle',top:'28%',left:'52%',delay:220},
        {txt:'Well lit',cls:'vdt-ok',icon:'ti-sun',top:'55%',left:'58%',delay:400},
      ]
    }
  },
  {
    scene:1,
    label:'Restaurant menu — Vietnamese',
    result:{
      icon:'ti-writing', iconClass:'info',
      label:'Menu — translated',
      conf:'94% confidence',
      badge:'✓ Readable', badgeClass:'ok',
      desc:'Phở Bò — Beef noodle soup with herbs · 65,000 VND. Cơm Tấm — Broken rice with pork · 55,000 VND. Ask staff about allergens — dairy and nut info not shown.',
      tags:[{t:'Vietnamese menu',c:'info'},{t:'Prices shown',c:'ok'},{t:'Allergen unclear',c:'warn'}],
      overlays:[
        {txt:'Menu detected',cls:'vdt-ok',icon:'ti-writing',top:'30%',left:'14%',delay:0},
        {txt:'Translated',cls:'vdt-ok',icon:'ti-language',top:'20%',left:'50%',delay:200},
        {txt:'Allergen info missing',cls:'vdt-warn',icon:'ti-alert-triangle',top:'55%',left:'30%',delay:380},
      ]
    }
  },
  {
    scene:2,
    label:'Entrance — ramp & accessibility sign',
    result:{
      icon:'ti-accessible', iconClass:'ok',
      label:'Accessible entrance',
      conf:'99% confidence',
      badge:'✓ Clear', badgeClass:'ok',
      desc:'Ramp detected at entrance, gradient looks gentle. Accessible symbol visible. Automatic door likely — surface is smooth and dry.',
      tags:[{t:'Ramp present',c:'ok'},{t:'Auto door',c:'ok'},{t:'Smooth surface',c:'ok'}],
      overlays:[
        {txt:'Ramp found',cls:'vdt-ok',icon:'ti-accessible',top:'52%',left:'12%',delay:0},
        {txt:'Gradient: gentle',cls:'vdt-ok',icon:'ti-trending-up',top:'36%',left:'48%',delay:200},
        {txt:'Auto door likely',cls:'vdt-ok',icon:'ti-door-enter',top:'22%',left:'20%',delay:380},
      ]
    }
  },
  {
    scene:3,
    label:'Street surface — cobblestone',
    result:{
      icon:'ti-road', iconClass:'warn',
      label:'Uneven surface',
      conf:'91% confidence',
      badge:'⚠ Caution', badgeClass:'warn',
      desc:'Cobblestone or rough paving detected. May be difficult for wheelchairs and walking aids. A parallel smooth path may be available — ask Linh for alternatives.',
      tags:[{t:'Cobblestone',c:'warn'},{t:'Wheelchair risk',c:'warn'},{t:'Cane users: careful',c:'warn'}],
      overlays:[
        {txt:'Cobblestone',cls:'vdt-warn',icon:'ti-road',top:'60%',left:'10%',delay:0},
        {txt:'Wheelchair risk',cls:'vdt-warn',icon:'ti-wheelchair',top:'40%',left:'50%',delay:200},
        {txt:'Wet surface',cls:'vdt-warn',icon:'ti-droplet',top:'25%',left:'20%',delay:380},
      ]
    }
  }
];

let visSceneIdx=0;
let visScanning=false;
let visScanned=false;

let visCameraStream=null;
let visCameraActive=false;

function visInit(){
  const feed=document.getElementById('vis-feed');
  if(feed){
    feed.className='vis-feed scene-'+visSceneIdx;
    feed.style.opacity='1';
  }
  const video=document.getElementById('vis-video');
  if(video){
    video.classList.remove('active');
    video.srcObject=null;
  }
  document.querySelectorAll('.vis-cam-banner,.vis-demo-badge').forEach(el=>el.remove());
  updateVisSceneLabel();
  setVisStatus('detected','Camera live');
  visShowDemoBadge(false);
}

async function visStartCamera(){
  // Remove any existing banner
  document.querySelectorAll('.vis-cam-banner,.vis-demo-badge').forEach(el=>el.remove());

  // If already streaming, do nothing
  if(visCameraActive && visCameraStream) return;

  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    visShowDemoBadge();
    return;
  }

  try{
    const stream = await navigator.mediaDevices.getUserMedia({
      video:{ facingMode:{ideal:'environment'}, width:{ideal:1280}, height:{ideal:720} },
      audio:false
    });
    visCameraStream=stream;
    visCameraActive=true;

    const video=document.getElementById('vis-video');
    if(video){
      video.srcObject=stream;
      video.classList.add('active');
      // front cam doesn't need mirror, rear cam (environment) shouldn't either
      video.style.transform='scaleX(1)';
    }

    // Show live indicator
    setVisStatus('detected','Live camera');
    const pill=document.getElementById('vis-status-pill');
    if(pill){ pill.style.background='rgba(74,122,58,.2)'; pill.style.borderColor='rgba(143,191,127,.5)'; }
    const dot=document.getElementById('vis-status-dot');
    if(dot){ dot.style.background='var(--sage-m)'; dot.style.animation='pulse 1.5s infinite'; }
    const txt=document.getElementById('vis-status-text');
    if(txt) txt.textContent='Camera live';

    // Hide the static demo feed
    const feed=document.getElementById('vis-feed');
    if(feed){ feed.style.opacity='0'; }

    // Show small demo-scan badge so user knows they can still demo
    visShowDemoBadge(true);

  } catch(err){
    visCameraActive=false;
    visCameraStream=null;
    console.log('Camera unavailable:',err.name);

    // Show banner asking to enable
    if(err.name==='NotAllowedError' || err.name==='PermissionDeniedError'){
      visShowPermissionBanner();
    } else {
      visShowDemoBadge();
    }
  }
}

function visStopCamera(){
  if(visCameraStream){
    visCameraStream.getTracks().forEach(t=>t.stop());
    visCameraStream=null;
    visCameraActive=false;
  }
  const video=document.getElementById('vis-video');
  if(video){ video.srcObject=null; video.classList.remove('active'); }
}

function visShowPermissionBanner(){
  const finder=document.getElementById('vis-finder');
  if(!finder) return;
  const banner=document.createElement('div');
  banner.className='vis-cam-banner';
  banner.innerHTML=`
    <i class="ti ti-camera"></i>
    <div class="vis-cam-banner-text">
      <strong>Enable camera for live scanning</strong>
      <span>Demo scenes shown below — tap to allow camera access</span>
    </div>
    <button class="vis-cam-btn" onclick="visStartCamera()">Allow</button>`;
  finder.appendChild(banner);
}

function visShowDemoBadge(cameraLive=false){
  const finder=document.getElementById('vis-finder');
  if(!finder) return;
  const badge=document.createElement('div');
  badge.className='vis-demo-badge';
  badge.innerHTML='<i class="ti ti-sparkles"></i> Demo scan mode';
  finder.appendChild(badge);
}

function updateVisSceneLabel(){
  const lbl=document.getElementById('vis-scene-label');
  const scene=VIS_SCENES[visSceneIdx];
  if(lbl) lbl.textContent=`Scene ${visSceneIdx+1} of ${VIS_SCENES.length} · ${scene.label}`;
  const dots=document.getElementById('vis-scene-dots');
  if(dots){
    dots.innerHTML=VIS_SCENES.map((_,i)=>`<span class="${i===visSceneIdx?'on':''}"></span>`).join('');
  }
}

function visChangeDemo(dir){
  if(visScanning) return;
  visReset();
  visSceneIdx=(visSceneIdx+dir+VIS_SCENES.length)%VIS_SCENES.length;
  const feed=document.getElementById('vis-feed');
  if(feed) feed.className='vis-feed scene-'+visSceneIdx;
  updateVisSceneLabel();
}

function visScan(){
  if(visScanning) return;
  if(visScanned){ visReset(); return; }

  visScanning=true;
  visScanned=false;

  // hide idle chips
  const idle=document.getElementById('vis-idle');
  if(idle) idle.classList.add('hidden');

  // update status
  setVisStatus('scanning','Scanning…');

  // activate scanline
  const sl=document.getElementById('vis-scanline');
  if(sl) sl.classList.add('active');

  // shutter state
  const shutter=document.getElementById('vis-shutter');
  const icon=document.getElementById('vis-shutter-icon');
  if(shutter) shutter.classList.add('scanning');
  if(icon){ icon.className='ti ti-loader-2'; icon.style.animation='spin 1s linear infinite'; }

  // Add spin keyframe if not present
  if(!document.getElementById('spin-style')){
    const st=document.createElement('style');
    st.id='spin-style';
    st.textContent='@keyframes spin{to{transform:rotate(360deg)}}';
    document.head.appendChild(st);
  }

  const scene=VIS_SCENES[visSceneIdx];

  // drop detection tag overlays one by one
  scene.result.overlays.forEach(ov=>{
    setTimeout(()=>{
      if(!visScanning) return;
      const tags=document.getElementById('vis-detect-tags');
      if(!tags) return;
      const el=document.createElement('div');
      el.className=`vdt ${ov.cls}`;
      el.style.top=ov.top;
      el.style.left=ov.left;
      el.innerHTML=`<i class="ti ${ov.icon}"></i>${ov.txt}`;
      tags.appendChild(el);
    }, 600+ov.delay);
  });

  // After 1.8s — show result
  setTimeout(()=>{
    if(!visScanning) return;
    visScanning=false;
    visScanned=true;

    // stop scanline
    if(sl) sl.classList.remove('active');

    // update shutter
    if(shutter){ shutter.classList.remove('scanning'); shutter.classList.add('detected'); }
    if(icon){ icon.className='ti ti-check'; icon.style.animation=''; }

    setVisStatus('detected','Detected');

    // populate result card
    const r=scene.result;
    const ri=document.getElementById('vis-result-icon');
    if(ri){ ri.className=`vis-result-icon ${r.iconClass}`; ri.innerHTML=`<i class="ti ${r.icon}"></i>`; }
    setText('vis-result-label',r.label);
    setText('vis-result-conf',r.conf);
    const rb=document.getElementById('vis-result-badge');
    if(rb){ rb.className=`vis-result-badge ${r.badgeClass}`; rb.textContent=r.badge; }
    setText('vis-result-desc',r.desc);

    const tagsRow=document.getElementById('vis-tags-row');
    if(tagsRow) tagsRow.innerHTML=r.tags.map(t=>`<span class="vis-tag vis-tag-${t.c}">${t.t}</span>`).join('');

    const res=document.getElementById('vis-result');
    if(res) res.classList.add('show');

  }, 1850);
}

function visReset(){
  visScanning=false;
  visScanned=false;

  const sl=document.getElementById('vis-scanline');
  if(sl) sl.classList.remove('active');

  const shutter=document.getElementById('vis-shutter');
  const icon=document.getElementById('vis-shutter-icon');
  if(shutter){ shutter.classList.remove('scanning','detected'); }
  if(icon){ icon.className='ti ti-camera'; icon.style.animation=''; }

  setVisStatus('detected','Camera live');

  const tags=document.getElementById('vis-detect-tags');
  if(tags) tags.innerHTML='';

  const res=document.getElementById('vis-result');
  if(res) res.classList.remove('show');

  const idle=document.getElementById('vis-idle');
  if(idle) idle.classList.remove('hidden');
}

function setVisStatus(cls,text){
  const pill=document.getElementById('vis-status-pill');
  const txt=document.getElementById('vis-status-text');
  if(pill){ pill.className='vis-status-pill '+(cls||''); }
  if(txt) txt.textContent=text;
}

function visAskLinh(){
  const scene=VIS_SCENES[visSceneIdx];
  const r=scene.result;
  const prompt=`I just scanned "${scene.label}" with my camera. The Vision AI detected: ${r.label}. ${r.desc} What should I do as an accessible traveller?`;
  visReset();
  show('s-voice');
  setTimeout(()=>sendPrompt(prompt),300);
}

function visSaveResult(){
  const btn=document.querySelector('.vis-act-save');
  if(btn){
    btn.innerHTML='<i class="ti ti-check"></i> Saved';
    btn.style.background='var(--sage-l)';
    btn.style.color='var(--sage)';
    setTimeout(()=>{
      btn.innerHTML='<i class="ti ti-bookmark"></i> Save';
      btn.style.background='';
      btn.style.color='';
    },1800);
  }
}

function setText(id,t){ const el=document.getElementById(id); if(el) el.textContent=t; }

// Hook into show() to init vision
const _origShow=show;
// patch show to init vision screen
const _showOrig=window.show;
window.show=function(id){
  // Stop camera when leaving vision screen
  if(id!=='s-vision' && visCameraActive){
    visStopCamera();
  }
  _origShow(id);
  if(id==='s-vision'){ visReset(); visInit(); }
};



/* ==============================
   V9.6 Vision simplification fix
   ============================== */
let visMode='access';
let visCurrentResult=null;
const VIS_MODE_RESULTS={
  access:{
    icon:'ti-stairs-up',
    label:'Possible access barrier',
    conf:'Demo accessibility scan',
    desc:'This view may include stairs or an uneven entrance. If you need step-free access, ask staff or let Linh suggest a safer approach.'
  },
  translate:{
    icon:'ti-language',
    label:'Sign or text detected',
    conf:'Demo translation scan',
    desc:'This looks like a sign or notice. In the full version, Linh can read and explain the text in simple English.'
  },
  menu:{
    icon:'ti-menu-2',
    label:'Menu detected',
    conf:'Demo menu scan',
    desc:'This looks like a menu or food board. Linh can help with ingredients, dietary needs and useful Vietnamese phrases.'
  }
};
const VIS_MODE_HINTS={
  access:'Tap the shutter to check stairs, ramps or entrances.',
  translate:'Tap the shutter to read signs or basic text.',
  menu:'Tap the shutter to check a menu or food board.'
};

function visSetMode(mode, btn){
  visMode=mode;
  document.querySelectorAll('#s-vision .vis-mode-pill').forEach(el=>el.classList.toggle('on', el.dataset.mode===mode));
  const hint=document.getElementById('vis-idle-hint');
  if(hint) hint.textContent=VIS_MODE_HINTS[mode] || VIS_MODE_HINTS.access;
  const sub=document.getElementById('vis-placeholder-sub');
  if(sub){
    sub.textContent = mode==='access'
      ? 'Quickly check entrances, steps or ramps. Turn on the camera or use demo scan.'
      : mode==='translate'
      ? 'Point the camera at a sign for a quick translation demo.'
      : 'Point the camera at a menu for a simple food-help demo.';
  }
  visReset();
}

function visInit(){
  const feed=document.getElementById('vis-feed');
  const video=document.getElementById('vis-video');
  const result=document.getElementById('vis-result');
  const idle=document.getElementById('vis-idle');
  if(result) result.classList.remove('show');
  if(idle) idle.classList.remove('hidden');
  if(video && visCameraActive){ video.classList.add('active'); }
  if(feed){ feed.style.opacity = visCameraActive ? '0' : '1'; }
  setVisStatus(visCameraActive ? 'detected' : '', visCameraActive ? 'Camera live' : 'Camera off');
  document.querySelectorAll('#s-vision .vis-mode-pill').forEach(el=>el.classList.toggle('on', el.dataset.mode===visMode));
  const hint=document.getElementById('vis-idle-hint');
  if(hint) hint.textContent=VIS_MODE_HINTS[visMode] || VIS_MODE_HINTS.access;
}

async function visStartCamera(){
  if(visCameraActive && visCameraStream){
    const feed=document.getElementById('vis-feed');
    const video=document.getElementById('vis-video');
    if(feed) feed.style.opacity='0';
    if(video) video.classList.add('active');
    setVisStatus('detected','Camera live');
    return;
  }
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    setVisStatus('', 'Demo only');
    return;
  }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({ video:{ facingMode:{ideal:'environment'} }, audio:false });
    visCameraStream=stream;
    visCameraActive=true;
    const video=document.getElementById('vis-video');
    if(video){ video.srcObject=stream; video.classList.add('active'); video.style.transform='scaleX(1)'; }
    const feed=document.getElementById('vis-feed');
    if(feed) feed.style.opacity='0';
    setVisStatus('detected','Camera live');
  }catch(err){
    console.log('Camera unavailable:', err?.name || err);
    visCameraActive=false;
    visCameraStream=null;
    const feed=document.getElementById('vis-feed');
    if(feed) feed.style.opacity='1';
    setVisStatus('', 'Demo only');
    const sub=document.getElementById('vis-placeholder-sub');
    if(sub) sub.textContent='Camera access is off, but you can still use demo scan for the presentation.';
  }
}

function visStopCamera(){
  if(visCameraStream){ visCameraStream.getTracks().forEach(t=>t.stop()); }
  visCameraStream=null;
  visCameraActive=false;
  const video=document.getElementById('vis-video');
  if(video){ video.srcObject=null; video.classList.remove('active'); }
  const feed=document.getElementById('vis-feed');
  if(feed) feed.style.opacity='1';
}

function visScan(){
  if(visScanning) return;
  visScanning=true;
  visScanned=false;
  const idle=document.getElementById('vis-idle');
  if(idle) idle.classList.add('hidden');
  setVisStatus('scanning','Scanning…');
  const shutter=document.getElementById('vis-shutter');
  const icon=document.getElementById('vis-shutter-icon');
  if(shutter) shutter.classList.add('scanning');
  if(icon){ icon.className='ti ti-loader-2'; icon.style.animation='spin 1s linear infinite'; }
  if(!document.getElementById('spin-style')){
    const st=document.createElement('style');
    st.id='spin-style';
    st.textContent='@keyframes spin{to{transform:rotate(360deg)}}';
    document.head.appendChild(st);
  }
  setTimeout(()=>{
    visScanning=false;
    visScanned=true;
    if(shutter){ shutter.classList.remove('scanning'); shutter.classList.add('detected'); }
    if(icon){ icon.className='ti ti-check'; icon.style.animation=''; }
    setVisStatus('detected','Result ready');
    visCurrentResult = VIS_MODE_RESULTS[visMode] || VIS_MODE_RESULTS.access;
    const r=visCurrentResult;
    const ri=document.getElementById('vis-result-icon');
    if(ri) ri.innerHTML=`<i class="ti ${r.icon}"></i>`;
    setText('vis-result-label', r.label);
    setText('vis-result-conf', r.conf);
    setText('vis-result-desc', r.desc);
    const res=document.getElementById('vis-result');
    if(res) res.classList.add('show');
  }, 850);
}

function visReset(){
  visScanning=false;
  visScanned=false;
  const shutter=document.getElementById('vis-shutter');
  const icon=document.getElementById('vis-shutter-icon');
  if(shutter) shutter.classList.remove('scanning','detected');
  if(icon){ icon.className='ti ti-camera'; icon.style.animation=''; }
  const res=document.getElementById('vis-result');
  if(res) res.classList.remove('show');
  const idle=document.getElementById('vis-idle');
  if(idle) idle.classList.remove('hidden');
  setVisStatus(visCameraActive ? 'detected' : '', visCameraActive ? 'Camera live' : 'Camera off');
}

function visAskLinh(){
  const r = visCurrentResult || VIS_MODE_RESULTS[visMode] || VIS_MODE_RESULTS.access;
  const prompt = `I used Linh Lens in ${visMode} mode. It detected: ${r.label}. ${r.desc} Give me short accessible travel advice and a useful phrase if needed.`;
  visReset();
  show('s-voice');
  setTimeout(()=>sendPrompt(prompt), 250);
}

window.show = function(id){
  if(id!=='s-vision' && visCameraActive){ visStopCamera(); }
  _origShow(id);
  if(id==='s-vision'){ visInit(); }
};


/* ==============================
   V9.8 Vision add-photo / auto-scan patch
   ============================== */

function visApplyUploadedPhoto(){
  const feed=document.getElementById('vis-feed');
  const video=document.getElementById('vis-video');
  if(!feed || !visUploadedPhotoUrl) return;
  const photoBg=`linear-gradient(180deg, rgba(8,6,4,.50) 0%, rgba(8,6,4,.06) 36%, rgba(8,6,4,.66) 100%), url("${visUploadedPhotoUrl}")`;
  feed.classList.add('custom-photo');
  feed.style.setProperty('--vision-photo-bg', photoBg);
  feed.style.setProperty('background-image', photoBg, 'important');
  feed.style.setProperty('background-size', 'cover', 'important');
  feed.style.setProperty('background-position', 'center center', 'important');
  feed.style.opacity='1';
  if(video){
    video.srcObject=null;
    video.classList.remove('active');
  }
}

let visUploadedPhotoUrl=null;
let visUploadedPhotoName='Uploaded photo';

function visPickImage(){
  const input=document.getElementById('vis-photo-input');
  if(input) input.click();
}

function visLoadVisionPhoto(event){
  const file=event?.target?.files?.[0];
  if(!file) return;
  if(visUploadedPhotoUrl){
    try{ URL.revokeObjectURL(visUploadedPhotoUrl); }catch(e){}
  }
  visUploadedPhotoUrl=URL.createObjectURL(file);
  visUploadedPhotoName=file.name || 'Uploaded photo';

  // Use uploaded image instead of live camera, so demo looks controlled.
  if(typeof visStopCamera==='function') visStopCamera();

  const screen=document.getElementById('s-vision');
  if(screen){ screen.classList.add('photo-ready'); screen.classList.remove('has-result'); }

  visApplyUploadedPhoto();

  setVisStatus('detected','Photo ready');
  visReset();
  const hint=document.getElementById('vis-idle-hint');
  if(hint) hint.textContent='Photo added — scanning now…';

  // Auto-scan after upload for the demo wow moment.
  setTimeout(()=>{
    if(document.getElementById('s-vision')?.classList.contains('on')) visScan();
  }, 450);
}

function visInit(){
  const screen=document.getElementById('s-vision');
  if(screen) screen.classList.remove('has-result');
  const result=document.getElementById('vis-result');
  const idle=document.getElementById('vis-idle');
  if(result) result.classList.remove('show');
  if(idle) idle.classList.remove('hidden');
  document.querySelectorAll('#s-vision .vis-mode-pill').forEach(el=>el.classList.toggle('on', el.dataset.mode===visMode));
  const hint=document.getElementById('vis-idle-hint');
  if(hint) hint.textContent=VIS_MODE_HINTS[visMode] || VIS_MODE_HINTS.access;

  const feed=document.getElementById('vis-feed');
  const video=document.getElementById('vis-video');
  if(visUploadedPhotoUrl && feed){
    visApplyUploadedPhoto();
    if(screen) screen.classList.add('photo-ready');
    setVisStatus('detected','Photo ready');
    return;
  }
  if(feed){ feed.style.opacity = visCameraActive ? '0' : '1'; }
  if(video && visCameraActive){ video.classList.add('active'); }
  setVisStatus('detected', visCameraActive ? 'Camera live' : 'Demo ready');
}

async function visStartCamera(){
  if(visUploadedPhotoUrl){
    visUploadedPhotoUrl=null;
    const input=document.getElementById('vis-photo-input');
    if(input) input.value='';
    const screen=document.getElementById('s-vision');
    if(screen) screen.classList.remove('photo-ready','has-result');
    const feed=document.getElementById('vis-feed');
    if(feed){
      feed.classList.remove('custom-photo');
      feed.style.removeProperty('--vision-photo-bg');
      feed.style.removeProperty('background-image');
      feed.style.removeProperty('background-size');
      feed.style.removeProperty('background-position');
    }
  }
  if(visCameraActive && visCameraStream){
    const feed=document.getElementById('vis-feed');
    const video=document.getElementById('vis-video');
    if(feed) feed.style.opacity='0';
    if(video) video.classList.add('active');
    setVisStatus('detected','Camera live');
    return;
  }
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    setVisStatus('detected', 'Demo ready');
    return;
  }
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
    visCameraStream=stream;
    visCameraActive=true;
    const video=document.getElementById('vis-video');
    if(video){ video.srcObject=stream; video.classList.add('active'); video.style.transform='scaleX(1)'; }
    const feed=document.getElementById('vis-feed');
    if(feed) feed.style.opacity='0';
    setVisStatus('detected','Camera live');
  }catch(err){
    console.log('Camera unavailable:', err?.name || err);
    visCameraActive=false;
    visCameraStream=null;
    const feed=document.getElementById('vis-feed');
    if(feed) feed.style.opacity='1';
    setVisStatus('detected','Demo ready');
  }
}

function visScan(){
  if(visScanning) return;
  visScanning=true;
  visScanned=false;
  const screen=document.getElementById('s-vision');
  if(screen) screen.classList.remove('has-result');
  const idle=document.getElementById('vis-idle');
  if(idle) idle.classList.add('hidden');
  setVisStatus('scanning','Scanning…');
  const shutter=document.getElementById('vis-shutter');
  const icon=document.getElementById('vis-shutter-icon');
  if(shutter) shutter.classList.add('scanning');
  if(icon){ icon.className='ti ti-loader-2'; icon.style.animation='spin 1s linear infinite'; }
  if(!document.getElementById('spin-style')){
    const st=document.createElement('style');
    st.id='spin-style';
    st.textContent='@keyframes spin{to{transform:rotate(360deg)}}';
    document.head.appendChild(st);
  }
  setTimeout(()=>{
    visScanning=false;
    visScanned=true;
    if(shutter){ shutter.classList.remove('scanning'); shutter.classList.add('detected'); }
    if(icon){ icon.className='ti ti-check'; icon.style.animation=''; }
    setVisStatus('detected','Result ready');
    visCurrentResult=VIS_MODE_RESULTS[visMode] || VIS_MODE_RESULTS.access;
    const r=visCurrentResult;
    const ri=document.getElementById('vis-result-icon');
    if(ri) ri.innerHTML=`<i class="ti ${r.icon}"></i>`;
    setText('vis-result-label', r.label);
    setText('vis-result-conf', visUploadedPhotoUrl ? 'Uploaded photo scan' : r.conf);
    setText('vis-result-desc', r.desc);
    const res=document.getElementById('vis-result');
    if(res) res.classList.add('show');
    if(screen) screen.classList.add('has-result');
  }, 720);
}

function visReset(){
  visScanning=false;
  visScanned=false;
  const screen=document.getElementById('s-vision');
  if(screen) screen.classList.remove('has-result');
  const shutter=document.getElementById('vis-shutter');
  const icon=document.getElementById('vis-shutter-icon');
  if(shutter) shutter.classList.remove('scanning','detected');
  if(icon){ icon.className='ti ti-camera'; icon.style.animation=''; }
  const res=document.getElementById('vis-result');
  if(res) res.classList.remove('show');
  const idle=document.getElementById('vis-idle');
  if(idle) idle.classList.remove('hidden');
  setVisStatus('detected', visUploadedPhotoUrl ? 'Photo ready' : (visCameraActive ? 'Camera live' : 'Demo ready'));
}

function visAskLinh(){
  const r=visCurrentResult || VIS_MODE_RESULTS[visMode] || VIS_MODE_RESULTS.access;
  const source=visUploadedPhotoUrl ? `from uploaded photo "${visUploadedPhotoName}"` : 'from the camera view';
  const prompt=`I used Linh Lens in ${visMode} mode ${source}. It detected: ${r.label}. ${r.desc} Give me short accessible travel advice and one useful Vietnamese phrase if needed.`;
  visReset();
  show('s-voice');
  setTimeout(()=>sendPrompt(prompt),250);
}

window.show=function(id){
  if(id!=='s-vision' && visCameraActive){ visStopCamera(); }
  _origShow(id);
  if(id==='s-vision'){ visInit(); }
};
