const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
let zh=Number(document.documentElement.lang==='zh');
const englishTitle=document.title, stage=$('.stage'), dialog=$('#contact');
function language(){
  document.documentElement.lang=zh?'zh':'en';
  document.title=zh?'Jiahao Chen — '+document.body.dataset.title:englishTitle;
  all('[data-zh]').forEach(el=>{
    el.dataset.en??=el.textContent;
    el.textContent=zh?el.dataset.zh:el.dataset.en
  });
  all('[data-alt]').forEach(el=>{
    el.dataset.enAlt??=el.alt;
    el.alt=zh?el.dataset.alt:el.dataset.enAlt
  });
  all('a[data-route]').forEach(a=>{
    let url=new URL(a.href);
    if(zh)url.searchParams.set('lang','zh');else url.searchParams.delete('lang');
    a.href=url.pathname+url.search+url.hash
  });
  $('#close').setAttribute('aria-label',zh?'关闭':'Close');
  $('#lang').setAttribute('aria-label',zh?'切换至英语':'Switch to Chinese');
  $('#appearance-toggle').title=zh?'外观':'Appearance';
  $('#menu').setAttribute('aria-label',zh?'菜单':'Menu');
  if(stage){
    $('#play').dataset.pause=zh?'暂停':'Pause';$('#play').dataset.play=zh?'播放':'Play';
    $('#model').setAttribute('aria-label',zh?'中心粒示意图，拖动或使用方向键旋转':'Illustrative centriole. Drag or use the arrow keys to rotate.');
    $('#expand').setAttribute('aria-label',zh?'放大':'Expand');
    window.updateControl?.()
  }
  window.refreshSkills?.()
}
language();
$('#lang').onclick=()=>{
  zh=1-zh;
  const u=new URL(location.href);
  if(zh)u.searchParams.set('lang','zh');else u.searchParams.delete('lang');
  history.replaceState(null,'',u);
  language()
};
const copy=$('#copy'),signature=$('#signature');
let copyTimer;
function resetCopy(){clearTimeout(copyTimer);copy.textContent=zh?'复制签名':'Copy signature'}
copy.onclick=async()=>{
  let ok=false;
  try{await navigator.clipboard.writeText(signature.textContent);ok=true}
  catch{
    const range=document.createRange(),selection=getSelection();
    range.selectNodeContents(signature);
    selection.removeAllRanges();selection.addRange(range);
    try{ok=document.execCommand('copy')}catch{}
    if(ok)selection.removeAllRanges()
  }
  copy.textContent=ok?(zh?'已复制':'Copied'):(zh?'请手动复制选中文字':'Copy selected text manually');
  clearTimeout(copyTimer);copyTimer=setTimeout(resetCopy,2800)
};
all('[data-contact]').forEach(b=>b.onclick=()=>{resetCopy();dialog.showModal();dialog.scrollTop=0});
function menu(v){$('#nav').classList.toggle('show',v);$('#menu').setAttribute('aria-expanded',v)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  if(e.target!==dialog)return;
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
};
const newsToggle=$('#news-toggle');
if(newsToggle)newsToggle.onclick=()=>{
  const expanded=newsToggle.getAttribute('aria-expanded')==='true';
  for(const row of all('#news-list li:nth-child(n+6)'))row.hidden=expanded;
  newsToggle.setAttribute('aria-expanded',String(!expanded))
};
function expand(v){
  document.body.classList.toggle('expanded',v);
  for(let el of all('header,.intro,.bio,.news,footer'))el.inert=v;
  $('#expand').setAttribute('aria-label',v?(zh?'缩小':'Collapse'):(zh?'放大':'Expand'));
  $('#expand path').setAttribute('d',v?'M4 10h6V4m4 0v6h6m0 4h-6v6m-4 0v-6H4':'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6');
  (v?$('#model'):$('#expand')).focus({preventScroll:true})
}
if(stage)$('#expand').onclick=()=>expand(!document.body.classList.contains('expanded'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);if(document.body.classList.contains('expanded'))expand(false)}})
