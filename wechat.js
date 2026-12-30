// Signing-service contract: POST {url} -> {appId,timestamp,nonceStr,signature}.
// The backend must validate the host and keep credentials and tickets server-side.
(() => {
  if(!/MicroMessenger/i.test(navigator.userAgent))return;
  const endpoint=document.currentScript.dataset.endpoint;
  const meta=key=>document.querySelector('meta[property="'+key+'"]');
  const icon=new URL('/wechat-icon.png',location.origin).href;
  function payload(){
    const zh=document.documentElement.lang==='zh';
    const page=document.body.dataset.page;
    const link=new URL('/wechat/'+(page?page+'/':''),location.origin);
    if(zh)link.searchParams.set('lang','zh');
    return {
      title:zh?'Jiahao Chen — 细胞生物学与显微成像':'Jiahao Chen — Cell Biology & Microscopy',
      desc:zh?'香港大学牙医学院 CytoArchiLab · Research Specialist。超分辨与膨胀显微成像。':'Research Specialist at CytoArchiLab, The University of Hong Kong. Super-resolution & expansion microscopy.',
      imgUrl:icon,link:link.href
    };
  }
  let generation=0,loading;
  function sdk(){
    if(window.wx?.config)return Promise.resolve(window.wx);
    return loading??=new Promise((resolve,reject)=>{
      const s=document.createElement('script');
      s.src='https://res.wx.qq.com/open/js/jweixin-1.6.0.js';
      s.onload=()=>resolve(window.wx);
      s.onerror=reject;
      document.head.append(s);
    });
  }
  async function update(){
    const id=++generation;
    const data=payload();
    const values={title:data.title,description:data.desc,url:data.link,image:icon,'image:width':512,'image:height':512,'image:alt':'Jiahao Chen — JC'};
    for(const [key,value] of Object.entries(values))meta('og:'+key).content=value;
    if(!endpoint)return;
    try{
      const url=location.href.split('#')[0];
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url}),cache:'no-store',credentials:'omit'});
      if(!response.ok)return;
      const {appId,nonceStr,timestamp,signature}=await response.json();
      if(!appId||!nonceStr||!Number(timestamp)||!signature||id!==generation)return;
      const wx=await sdk();
      if(id!==generation)return;
      wx.config({debug:false,appId,nonceStr,timestamp:Number(timestamp),signature,jsApiList:['updateAppMessageShareData','updateTimelineShareData']});
      wx.ready(()=>{
        if(id!==generation)return;
        wx.updateAppMessageShareData(data);
        wx.updateTimelineShareData({title:data.title,link:data.link,imgUrl:icon});
      });
    }catch{ /* Keep the square metadata if the SDK or signing service is unavailable. */ }
  }
  update();
  document.getElementById('lang').addEventListener('click',update);
})();
