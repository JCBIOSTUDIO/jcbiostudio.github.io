/* Illustrative point drawings. Geometry is stylized, not fitted to microscopy data. */
(()=>{
const tau=Math.PI*2,{sin,cos,exp,sqrt,abs,floor,min,max}=Math;
let seed=8;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const noise=()=>rand()+rand()+rand()-1.5;
let points=[];
function plot(x,y,z,l){points.push(x,y,z,l)}
function centriole(){
  // Triplets of tubules around a common axis
  for(let i=0;i<9;i++){
    let phi=i*tau/9;
    for(let j=0;j<3;j++){
      let lane=j-1, end=1.39+noise()*.061, start=-1.39+noise()*.049;
      for(let k=0;k<13;k++){
        let t=k*tau/13, phase=rand()*tau;
        for(let m=0;m<170;m++){
          let f=(m+rand()*.8)/170, z=start+(end-start)*f, a=phi+z*.063, u=t+z*.16;
          let r=.89+.112*lane+.103*cos(u)+noise()*.012, b=.183*lane+.103*sin(u)+noise()*.012;
          let bright=(.16+rand()**3*1.4)*(.84+.26*sin(f*14+phase))*(1+exp(-f*45)+exp((f-1)*42)*5.8);
          plot(cos(a)*r-sin(a)*b,sin(a)*r+cos(a)*b,z,bright);
        }
      }
      for(let n=0;n<340;n++){
        let a=phi+.063*end,u=tau*rand(),d=.103+noise()*.013,r=.89+lane*.112+cos(u)*d,b=.183*lane+sin(u)*d;
        plot(cos(a)*r-sin(a)*b,sin(a)*r+cos(a)*b,end+noise()*.016,.56+rand()*1.85)
      }
      for(let n=0;n<1150;n++){
        let z=start+(end-start)*rand(),a=phi+.063*z,u=tau*rand(),d=.1+noise()*.06;
        let r=.89+lane*.112+cos(u)*d,b=.183*lane+sin(u)*d;
        plot(cos(a)*r-sin(a)*b,sin(a)*r+cos(a)*b,z,.12+rand()**5*2)
      }
    }
    for(let l=0;l<18;l++) for(let n=0;n<65;n++){
      let z=-1.26+l*.12+noise()*.02,f=n/65,a=phi+z*.063+f*tau/9;
      let r=.83+.13*cos(f*Math.PI)+noise()*.024;
      plot(cos(a)*r,sin(a)*r,z,(.11+rand()*.29)*(l<6?1.5:.7));
    }
    for(let l=0;l<8;l++)for(let n=0;n<95;n++){
      let r=.14+.66*rand(),z=-1.34+l*.065,a=phi+.063*z+noise()*.04;
      plot(cos(a)*r,sin(a)*r,z+noise()*.016,.2+rand()*.5)
    }
  }
  for(let i=0;i<1200;i++){
    let t=tau*rand(),r=.136+noise()*.024;plot(cos(t)*r,sin(t)*r,-1.4+rand()*.54,.4)
  }
  for(let i=0;i<12400;i++){
    let t=tau*rand(),r=.95+noise()*(i%3?1.12:.38);
    plot(cos(t)*r,sin(t)*r,noise()*2.24,rand()**5*1.3+.04)
  }
}
let cloud; if(document.querySelector("#model")){centriole();cloud=new Float32Array(points);points=[];}
function palette(hue){
  const dark=document.documentElement.dataset.theme==='dark';
  let p=new Uint32Array(4096);
  for(let i=0;i<4096;i++){
    let t=i/128, r=255*exp(-hue[0]*t),g=255*exp(-hue[1]*t),b=255*exp(-hue[2]*t);
    if(dark){
      // Increased point density adds light. Preserve the violet gavel and cyan detail.
      const violet=hue[1]>hue[0];
      r=255*(1-exp(-(violet ? .91 : .19)*t));
      g=255*(1-exp(-(violet ? .44 : 1.18)*t));
      b=255*(1-exp(-3.9*t));
    }
    p[i]=255<<24|floor(b)<<16|floor(g)<<8|floor(r)
  }return p
}
function raster(c,w,h,hue){
  c.width=w;c.height=h;
  let ctx=c.getContext('2d',{alpha:false}),img=ctx.createImageData(w,h),pixels=new Uint32Array(img.data.buffer),lut=palette(hue),buf=new Float32Array(w*h);
  function dot(x,y,v){
    if(x<0||y<0||x>=w-1||y>=h-1)return;
    let i=x|0,j=y|0,n=i+j*w,u=x-i,t=y-j;
    buf[n]+=v*(1-u)*(1-t);buf[n+1]+=v*u*(1-t);buf[n+w]+=v*(1-u)*t;buf[n+w+1]+=v*u*t
  }
  function paint(){
    for(let i=0;i<buf.length;i++)pixels[i]=lut[min(buf[i]|0,4095)];
    ctx.putImageData(img,0,0);buf.fill(0)
  }return {dot,paint}
}
if(cloud){
const c=document.querySelector('#model'),box=document.querySelector('.stage'), toggle=document.querySelector('#play');
let turn=.21,tilt=.47,active=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
let w,h,renderer;
function size(){
  let b=c.getBoundingClientRect(),q=min(1.6,1350/b.width,max(1.18,devicePixelRatio));
  w=Math.round(b.width*q);h=Math.round(b.height*q);
  if(w&&h){renderer=raster(c,w,h,[4.5,1.22,.15]);frame()}
}
function frame(){
  if(!renderer)return;
  let s=min(w/4.52,h/4.18),ct=cos(turn),st=sin(turn),ca=cos(tilt),sa=sin(tilt);
  const dot=renderer.dot, gain=295*(s/235)**1.55;
  for(let k=0;k<cloud.length;k+=4){
    let x=ct*cloud[k]-st*cloud[k+1],y=st*cloud[k]+ct*cloud[k+1],z=cloud[k+2];
    let dx=x*ca+sa*z,depth=z*ca-sa*x,d=s*6.9/(7.15-depth);
    let u=w*.5+d*(dx*.778+y*.628),v=h*.53+d*(-dx*.628+y*.778);
    let l=cloud[k+3]*gain*(.65+.33*depth);
    dot(u,v,l);
    if(l>135){let n=l*.15;dot(u-1.2,v,n);dot(u+1.2,v,n);dot(u,v-1.2,n);dot(u,v+1.2,n)}
  }
  renderer.paint()
}
let drag=null,last=0;
function tick(t){
  if(visible&&active&&!drag&&t-last>=42){turn+=min(80,t-last)*.00011;last=t;frame()}
  if(active&&visible)id=requestAnimationFrame(tick);
}
let id;
function run(){
  cancelAnimationFrame(id);toggle.dataset.running=active;
  toggle.setAttribute('aria-label',active?toggle.dataset.pause:toggle.dataset.play);
  if(active&&visible)id=requestAnimationFrame(tick)
}
toggle.onclick=()=>{active=!active;run()};
c.onpointerdown=e=>{if(e.button===0){c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,turn,tilt]}};
c.onpointermove=e=>{if(!drag)return;turn=drag[2]+(e.clientX-drag[0])*.012;tilt=drag[3]+(e.clientY-drag[1])*.012;frame()};
c.onlostpointercapture=()=>{drag=null};
c.onkeydown=e=>{let a=e.key;if(!a.startsWith('Arrow'))return;e.preventDefault();turn+=(a=='ArrowRight')*.13-(a=='ArrowLeft')*.13;tilt+=(a=='ArrowDown')*.13-(a=='ArrowUp')*.13;frame()};
window.addEventListener('palettechange',size);
new ResizeObserver(size).observe(c);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(box);
window.updateControl=run;run();
}
// Independent drawings for the reading index
function draw(c,type){
  seed=48;const w=900,h=570, r=raster(c,w,h,[[3.9,.72,1.02],[1.45,2.8,.21],[.42,1.59,3.4],[3.6,1.45,.23],[2.8,1.23,.23],[1.6,2.5,.54],[3.6,1.2,.21]][type]);
  const d=r.dot;
  if(type===0){
    for(let l=0;l<72;l++){
      let y=rand()*1100-150,p=rand()*tau,f=rand()*60+25,g=rand()**3;
      for(let k=0;k<5;k++)for(let m=0;m<950;m++){
        let x=rand()*w,b=y-x*.5+f*sin(x*.006+p)+13*sin(x*.014+p)+k*4;
        d(x,b+noise()*4,18+g*168*rand())
      }
    }
  }else if(type===1){
    for(let k=0;k<250000;k++){
      let a=rand()*tau,t=rand()*tau,r=172+68*cos(t*3+a*2)+noise()*9;
      d(450+r*cos(a)+170*cos(t),285+r*sin(a)*.79+45*sin(t*2),rand()*95)
    }
  }else if(type===2){
    function shuttle(x,y,z,l){
      let v=y*.91+z*.414;
      d(430+(x*.817-v*.577)*.86,315+(x*.577+v*.817)*.86,l*(.87+.0016*z))
    }
    for(let i=0;i<16;i++){
      let a=tau*i/16;
      for(let k=0;k<8900;k++){
        let t=rand(),b=rand()-.5,f=42+116*t,v=t>.34?b*76*(1-((t-.67)/.34)**4):0;
        if(t<.34&&rand()>.19)continue;
        shuttle(cos(a)*f-sin(a)*v,185-454*t+abs(v)*.55,sin(a)*f+cos(a)*v,abs(b)<.047?210:rand()*122)
      }
    }
    for(let i=0;i<42000;i++){
      let a=rand()*tau,u=rand(),y=166+u*96,f=53*sqrt(1-max(0,(y-209)/53)**2);
      if(i<12000){y=(i%2?123:65)+noise()*6;f=(185-y)*.255+45}
      shuttle(f*cos(a),y,f*sin(a),y>180&&y<197?28:rand()*143)
    }
  }else if(type===3){
    for(let i=0;i<cloud.length;i+=4)d(450+216*cloud[i],286+216*cloud[i+1],130*cloud[i+3])
  }else if(type===4){
    for(let i=0;i<200000;i++){
      let x=rand()*w,y=rand()*h,t=x*.011+sin(y*.009),z=sin(t*2)+sin(y*.029+t);
      d(x,300+(y-280)*.63+z*54,rand()*82)
    }
  }else if(type===6){
    // A front view of a mechanical typewriter, sampled in the same grain as the gavel.
    function band(x,y,w,h,density=1,flare=0){
      const n=w*h*.85*density;
      for(let i=0;i<n;i++){
        let u=rand()-.5,v=rand();
        d(x+u*(w+flare*v)+noise()*1.8,y+v*h+noise()*1.7,rand()*155)
      }
    }
    function oval(x,y,rx,ry,width,n){
      for(let i=0;i<n;i++){
        let a=rand()*tau,t=1-width*rand();
        d(x+rx*t*cos(a)+noise()*1.45,y+ry*t*sin(a)+noise()*1.45,rand()*178)
      }
    }
    // Paper and lines of type
    band(450,37,314,158,.09);
    band(450,37,314,3,2);
    for(let x of [293,607])band(x,37,3,156,2);
    for(let i=0;i<5;i++)
      for(let j=0;j<(i===4?10:23);j++)
        if(j%7!==6)band(326+j*11,74+i*17,8,4,1.45);
    // Carriage return lever, platen, knobs
    band(217,116,121,9,1.5);band(265,124,12,52,1.4);
    band(450,173,575,23,1.8);band(450,202,482,9,1.8);
    for(let x of [158,742])band(x,158,29,51,2);
    for(let x of [279,621]){
      band(x,216,129,56,1.3);
      oval(x,218,52,14,.34,2900);
    }
    for(let i=0;i<35;i++){
      let a=i/34*2.42-1.21;
      for(let j=0;j<430;j++){
        const t=rand()*64+16;
        d(450+1.29*t*sin(a)+noise(),277-t*cos(a)+noise(),rand()*147);
      }
    }
    // Side cheeks, sloping keyboard, round keycaps and space bar
    band(450,275,498,24,1.5,10);
    band(450,303,504,155,.1,74);
    for(let side of [-1,1])for(let k=0;k<14500;k++){
      const v=rand();
      d(450+side*(219+v*41+35*rand()),291+v*174,rand()*140);
    }
    for(let row=0;row<4;row++){
      let count=[11,10,11,10][row];
      for(let k=0;k<count;k++){
        let x=450+(k-(count-1)/2)*(39+row*1.6),y=323+row*32;
        oval(x,y,16,12,.29,630);oval(x,y,4,3,1,46)
      }
    }
    band(450,438,272,15,1.6);
    band(450,465,591,31,1.55);
    for(let x of [223,677])band(x,497,67,14,1.7);
  }else{
    for(let i=0;i<170000;i++){
      let a=rand()*tau,b=rand(),x,y,z;
      if(i<92000){
        x=(b-.5)*300;let r=78+9*cos(b*5*tau)+10*cos(b*9*tau)+16*(abs(x)>110);
        y=r*cos(a);z=r*sin(a)
      }else{
        y=55+492*b;let r=18+13*b+10*exp(-((b-.93)**2)*330)+12*exp(-((b-.15)**2)*900);
        x=r*cos(a);z=r*sin(a)
      }
      d(308+x*.65+y*.72,205-x*.74+y*.52+z*.23,rand()*120)
    }
  }
  for(let i=0;i<9000;i++)d(rand()*w,rand()*h,rand()**5*110);
  r.paint()
}
const thumbnails=document.querySelectorAll('.thumb canvas');
function drawThumbnails(){thumbnails.forEach(canvas=>draw(canvas,Number(canvas.dataset.art)))}
if(thumbnails.length){
  window.addEventListener('palettechange',drawThumbnails);
  drawThumbnails();
}
})();
