(()=>{
const chooseText=(en,cn)=>zh?cn:en;
const captions=[['Foundation','Working knowledge','Proficient','Advanced'],['入门','掌握','熟练','精通']];
const skills=inventory.map(([en,cn,lines])=>lines.trim().split('\n').map(line=>{
  let [id,short,title,detail,translation,level,basis]=line.split('|');
  return {id,label:[short,title],name:[detail,translation],original:Number(level),basis,group:[en,cn]}
}));
const profile=$('#profile'),detail=$('#detail'),search=$('#searchSkills'),rack=$('#board'),tip=$('#skillTip');
const storageKey='jc-skill-drafts-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
let active='all',point=null;
function record(s){
  const r=saved[s.id],level=s.original;
  if(!r||!/^\d{4}-(0[1-9]|1[0-2])$/.test(r.from)||r.from>now())return {level};
  if(!r.ongoing&&(!/^\d{4}-(0[1-9]|1[0-2])$/.test(r.until)||r.until<r.from||r.until>now()))return {level};
  return {level,from:r.from,until:r.until,ongoing:r.ongoing}
}
function grade(s){return captions[zh][record(s).level-1]}
function now(){
  let p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Hong_Kong',year:'numeric',month:'2-digit'}).formatToParts(new Date());
  let val=t=>p.find(e=>e.type===t).value;
  return val('year')+'-'+val('month')
}
const month=x=>Number(x.slice(0,4))*12+Number(x.slice(5));
function elapsed(r){
  if(!r.from||(!r.until&&!r.ongoing))return '';
  const diff=month(r.ongoing?now():r.until)-month(r.from);
  if(diff<0)return '';
  let y=Math.floor(diff/12),m=diff%12;
  if(!diff)return chooseText('Under one month','不足 1 个月');
  let year=y?chooseText(y+(y===1?' year':' years'),y+' 年'):'';
  let months=m?chooseText(m+(m===1?' month':' months'),m+' 个月'):'';
  return [year,months].filter(Boolean).join(' ')
}
function closeTip(){tip.hidden=true;point=null}
function explain(key,s){
  if(profile.open)return;
  point=key;
  const box=key.getBoundingClientRect(),time=elapsed(record(s));
  tip.textContent=s.name[zh];
  let info=document.createElement('span');info.textContent=grade(s)+(time?' · '+time:'');
  tip.append(info);tip.hidden=false;
  const b=tip.getBoundingClientRect();
  tip.style.left=Math.max(7,Math.min(document.documentElement.clientWidth-b.width-7,box.left+(box.width-b.width)/2))+'px';
  const boundary=Math.max(6,$('.racktop').getBoundingClientRect().bottom+8);
  const above=box.top-b.height-24,below=box.bottom+10;
  const y=above>=boundary?above:below;
  if(y<boundary||y+b.height>innerHeight-5){tip.hidden=true;return}
  tip.style.top=y+'px'
}
const shortLabels={electro:'Electropor.',agro:'Agro.',arab:'Arabidopsis',design:'Devices',pressure:'Pressure',standard:'Standards',topography:'Surface',inhib:'Inhibition'};
function draw(){
  closeTip();
  let count=0,groups=0;
  const q=search.value.toLowerCase().trim(),frag=document.createDocumentFragment();
  for(const group of skills){
    let bank=document.createElement('div');bank.className='bank';
    let h=document.createElement('h3');h.textContent=group[0].group[zh];
    let slots=document.createElement('div');slots.className='slots';
    for(const s of group){
      const l=record(s).level;
      if(active!=='all'&&active!==l)continue;
      if(q&&![s.id,...s.group,...s.label,...s.name].join(' ').toLowerCase().includes(q))continue;
      count++;
      let k=document.createElement('button');k.className='rod';k.dataset.l=l;k.dataset.key=s.id;
      const label=zh?s.label[1]:(shortLabels[s.id]||s.label[0]);
      k.setAttribute('aria-label',s.label[zh]+' · '+s.name[zh]+' · '+grade(s));
      k.setAttribute('aria-haspopup','dialog');
      const bars=Array.from({length:4},(_,i)=>'<i class="'+(l>i?'on':'')+'"></i>').join('');
      k.innerHTML='<span class="shaft"></span><span class="cap"><b class="'+(label.length>9?'wide':'')+'">'+label+'</b><small aria-hidden="true">'+bars+'</small></span>';
      k.onpointerenter=e=>{if(e.pointerType!=='touch')explain(k,s)};
      k.onfocus=()=>{if(k.matches(':focus-visible'))explain(k,s)};
      k.onpointerleave=k.onblur=()=>{if(point===k)closeTip()};
      k.onclick=()=>{closeTip();showSkill(s);profile.showModal()};
      slots.append(k)
    }
    if(slots.children.length){bank.append(h,slots);frag.append(bank);groups++}
  }
  if(!count){let p=document.createElement('p');p.className='empty';p.textContent=chooseText('No matching skills.','没有匹配的技能。');frag.append(p)}
  rack.replaceChildren(frag);
  $('#summary').textContent=chooseText(count+(count===1?' skill':' skills')+' · '+groups+(groups===1?' field':' fields'),count+' 项技能 · '+groups+' 个领域');
  for(const b of all('#levels button'))b.setAttribute('aria-pressed',b.dataset.filterLevel===String(active));
  $('#clearFilter').hidden=active==='all'&&!q;
}
function refresh(){
  const levels=$('#levels');levels.replaceChildren();
  levels.setAttribute('aria-label',chooseText('Filter by proficiency','按熟练度筛选'));
  for(const v of ['all',1,2,3,4]){
    const b=document.createElement('button');b.dataset.filterLevel=v;
    if(v!=='all'){b.dataset.l=v;b.innerHTML='<i aria-hidden="true"></i>'}
    b.append(v==='all'?chooseText('All','全部'):captions[zh][v-1]);
    b.onclick=()=>{active=v===active?'all':v;draw()};levels.append(b)
  }
  search.placeholder=chooseText('Search skills','搜索技能');
  search.setAttribute('aria-label',search.placeholder);
  $('#dismiss').setAttribute('aria-label',chooseText('Close','关闭'));
  draw()
}
function heading(s){
  detail.innerHTML='<div class="eyebrow">'+s.group[zh]+'</div><h2 id="profileName">'+s.label[zh]+'</h2><p class="fullname">'+s.name[zh]+'</p>';
}
function showSkill(s){
  heading(s);
  const r=record(s);
  const flag='<div class="leveltext"><span class="skillflag" data-l="'+r.level+'"><i></i>'+grade(s)+'</span></div>';
  detail.insertAdjacentHTML('beforeend',flag+'<p>'+basisText[s.basis][zh]+'</p>');
  if(r.from){
    const dates=document.createElement('p');
    dates.textContent=r.from+' – '+(r.ongoing?chooseText('Present','至今'):r.until)+' · '+elapsed(r);
    detail.append(dates)
  }
  profile.scrollTop=0
}
$('#dismiss').onclick=()=>profile.close();
profile.onclick=e=>{if(e.target!==profile)return;const b=profile.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)profile.close()};
$('#clearFilter').onclick=()=>{active='all';search.value='';draw();search.focus()};
search.oninput=draw;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeTip();
  if(!e.target.matches('.rod'))return;
  let current=e.target,keys=all('.rod'),i=keys.indexOf(current),rect=current.getBoundingClientRect();
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();keys[i+(e.key==='ArrowLeft'?-1:1)]?.focus()
  }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    let direction=e.key==='ArrowDown'?1:-1;
    const next=keys.map(key=>{let r=key.getBoundingClientRect();return {key,dy:(r.top-rect.top)*direction,dx:Math.abs(rect.left-r.left)}}).filter(o=>o.dy>2).sort((a,b)=>a.dy-b.dy||a.dx-b.dx);
    next[0]?.key.focus()
  }
});
window.addEventListener('scroll',()=>{if(point===document.activeElement&&point){let s=skills.flat().find(s=>s.id===point.dataset.key);if(s)explain(point,s)}else closeTip()});
window.addEventListener('resize',closeTip);
window.refreshSkills=refresh;refresh()
})();
