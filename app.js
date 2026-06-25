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
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));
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
  return `<div class="er" onclick="showD('${d.id}')"><div class="er-accent" style="background:${effortClass==='ef-m'?'var(--gold)':'var(--sage)'}"></div><div class="er-em">${d.em}</div><div class="er-i"><div class="er-n">${escapeHtml(d.title)}</div><div class="er-s">${escapeHtml(d.loc)} · ${escapeHtml(d.sSub||'Accessible route check available')}</div></div><div class="er-right"><div class="er-b ${effortClass}">${escapeHtml(d.bdg||'Check')}</div><div class="er-sc">${escapeHtml(String(d.score||'--'))}/100</div></div></div>`;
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
  document.getElementById('d-hero').style.background=d.bg;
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
