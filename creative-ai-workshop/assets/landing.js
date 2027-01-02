/* Motion for the landing page (from home-mas/home.js; added: line breaks in the statement, old section links). Dot rule from the guideline: a dot never moves, turns or stretches; only its size and the orange change. */
(function(){
var PHI=(1+Math.sqrt(5))/2,still=matchMedia("(prefers-reduced-motion:reduce)").matches,INK="#F8F0E6",OR="#F7762A",GR="#151009";
var clamp=function(v){return v<0?0:v>1?1:v},seg=function(t,a,b){return clamp((t-a)/(b-a))},lerp=function(a,b,p){return a+(b-a)*p};
var outCubic=function(p){return 1-Math.pow(1-p,3)},inOut=function(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2};
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function fit(cv,max){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,max||1.5),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;return true}return false}
function progress(el){var r=el.getBoundingClientRect(),t=r.height-innerHeight;return t>0?clamp(-r.top/t):0}
function dot(c,cx,cy,s){if(s<.4)return;var h=s/2;if(c.roundRect&&s>3)c.roundRect(cx-h,cy-h,s,s,s*.309);else c.rect(cx-h,cy-h,s,s)}
/* the mark's stroke, any number of squares, square side 1, centred on square k */
function strokePath(n,k,dir){var h=PHI/2,R=1/(2*PHI),r=R/PHI,right=[],left=[],i,x=function(i){return (i-k)*.5*dir-.5},y=function(i){return (i-k)*h-.5};
 right.push([x(0)+1,y(0)]);left.push([x(0),y(0)]);
 for(i=1;i<n;i++){var top=y(i),bot=y(i-1)+1,yr=dir>0?top:bot,yl=dir>0?bot:top;right.push([x(i-1)+1,yr],[x(i)+1,yr]);left.push([x(i-1),yl],[x(i),yl])}
 right.push([x(n-1)+1,y(n-1)+1]);left.push([x(n-1),y(n-1)+1]);
 var p=right.concat(left.reverse()),P=new Path2D(),m=p.length;
 for(i=0;i<m;i++){var a=p[(i+m-1)%m],b=p[i],c=p[(i+1)%m],ux=Math.sign(b[0]-a[0]),uy=Math.sign(b[1]-a[1]),vx=Math.sign(c[0]-b[0]),vy=Math.sign(c[1]-b[1]),q=ux*vy-uy*vx>0?R:r;
  P[i?"lineTo":"moveTo"](b[0]-ux*q,b[1]-uy*q);P.arcTo(b[0],b[1],b[0]+vx*q,b[1]+vy*q,q)}
 P.closePath();return P}

/* ---------- hero ---------- */
var hero=$(".opn"),hc=$(".opn canvas"),ctx=hc.getContext("2d"),img=new Image(),F=null,t0=0,ptr={x:-1e4,y:-1e4,a:0},rings=[],band=strokePath(13,6,-1),FX=.52,FY=.73;
function cover(W,H,z){var k=Math.max(W/img.width,H/img.height)*(z||1),w=img.width*k,h=img.height*k,x=Math.min(0,Math.max(W-w,W*.5-w*FX)),y=Math.min(0,Math.max(H-h,H*.78-h*FY));return [x,y,w,h]}
function field(){var W=hc.width,H=hc.height,d=W/hc.clientWidth,cell=Math.max(5.6,Math.min(12,hc.clientWidth/160))*d,nx=Math.ceil(W/cell)+1,ny=Math.ceil(H/cell)+1,o=document.createElement("canvas");
 o.width=nx;o.height=ny;var c=o.getContext("2d",{willReadFrequently:true}),b=cover(W,H),n=nx*ny,i,v=new Float32Array(n);
 c.imageSmoothingQuality="high";c.drawImage(img,b[0]/cell,b[1]/cell,b[2]/cell,b[3]/cell);
 try{var px=c.getImageData(0,0,nx,ny).data}catch(e){return null}
 /* quiet zone behind the headline: the dots stay at rest there */
 var cb=hc.getBoundingClientRect(),box=[$(".opn__t"),$(".opn__l"),$(".opn__n")].map(function(e){var r=e.getBoundingClientRect();return [(r.left-cb.left)*d,(r.top-cb.top)*d,(r.right-cb.left)*d,(r.bottom-cb.top)*d]}),m=70*d;
 for(i=0;i<n;i++){var x=(i%nx)*cell,y=((i/nx)|0)*cell,l=Math.max(px[i*4],px[i*4+1]*1.05)/255,q=1;for(var k=0;k<box.length;k++){var z=box[k];q=Math.min(q,clamp((Math.hypot(Math.max(z[0]-x,0,x-z[2]),Math.max(z[1]-y,0,y-z[3]))-10*d)/m))}
  v[i]=Math.pow(clamp((l-.14)/.74),1.25)*q}
 return {cell:cell,nx:nx,ny:ny,v:v,b:b,fx:b[0]+b[2]*FX,fy:b[1]+b[3]*FY,d:d}}
function drawHero(now){var W=hc.width,H=hc.height,p=still?0:progress(hero),T=still?9:(now-t0)/1000,i,x,y;
 if(!F)return;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=GR;ctx.fillRect(0,0,W,H);
 var photo=seg(p,.04,.34),swell=seg(p,0,.3),win=inOut(seg(p,.42,.96)),far=Math.hypot(W,H)*.75,c=F.cell,d=F.d;
 if(photo<1){var wave=outCubic(seg(T,.15,2.3))*1.35;ctx.fillStyle=INK;ctx.beginPath();
  rings=rings.filter(function(r){return now-r.t<2600});
  for(i=0;i<F.v.length;i++){x=(i%F.nx)*c;y=((i/F.nx)|0)*c;
   var dist=Math.hypot(x-F.fx,y-F.fy)/far,on=clamp((wave-dist)/.35),s=lerp(.13,.13+.82*F.v[i],on);
   if(on>0&&on<1)s+=.5*Math.sin(on*Math.PI)*(.25+F.v[i]);
   if(ptr.a>.01){var e=((x-ptr.x)*(x-ptr.x)+(y-ptr.y)*(y-ptr.y))/(9000*d*d);if(e<5)s+=.42*ptr.a*Math.exp(-e)}
   for(var k=0;k<rings.length;k++){var g=rings[k],q=(Math.hypot(x-g.x,y-g.y)-(now-g.t)*.55*d)/(46*d);if(q>-2.4&&q<2.4)s+=.34*Math.exp(-q*q)*(1-(now-g.t)/2600)}
   s=lerp(s,1,swell*F.v[i]);dot(ctx,x,y,Math.min(s,1)*c)}
  ctx.fill()}
 if(photo>0){ctx.globalAlpha=photo;
  if(win>0){ctx.globalAlpha=1;ctx.fillStyle=GR;ctx.fillRect(0,0,W,H);
   var s0=Math.max(W,H)*2.1,s1=Math.min(H*.5,W*.62),sz=Math.exp(lerp(Math.log(s0),Math.log(s1),win));
   ctx.save();ctx.translate(lerp(F.fx,W*.5,win),lerp(F.fy,H*.5,win));ctx.scale(sz,sz);ctx.clip(band);ctx.setTransform(1,0,0,1,0,0);
   var b=cover(W,H,1+.1*win);ctx.drawImage(img,b[0],b[1],b[2],b[3]);ctx.restore()}
  else ctx.drawImage(img,F.b[0],F.b[1],F.b[2],F.b[3]);
  ctx.globalAlpha=1}
 var out=seg(p,.36,.5);hero.style.setProperty("--ph",photo*(1-win));$(".opn__t").style.cssText="opacity:"+(1-out)+";transform:translateY("+(-60*out)+"px);visibility:"+(out>=1?"hidden":"visible");$(".opn__f").style.cssText="opacity:"+(1-out)+";visibility:"+(out>=1?"hidden":"visible")}
if(!still){hero.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var r=hc.getBoundingClientRect(),d=hc.width/r.width;ptr.x=(e.clientX-r.left)*d;ptr.y=(e.clientY-r.top)*d;ptr.to=1});
 hero.addEventListener("pointerleave",function(){ptr.to=0});
 hero.addEventListener("pointerdown",function(e){var r=hc.getBoundingClientRect(),d=hc.width/r.width;rings.push({x:(e.clientX-r.left)*d,y:(e.clientY-r.top)*d,t:performance.now()})})}
var lastRing=0;
function setHero(){fit(hc,innerWidth<900?2:1.5);F=field()}
img.onload=function(){(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){setHero();t0=performance.now();lastRing=t0;$(".opn__pin").classList.add("in");if(still)drawHero(0)})};
img.src=$(".opn canvas").dataset.src;

/* ---------- statement, word by word ---------- */
var say=$(".say"),words;
function setSay(){var box=$("t-x",say)||say,out=[];[].forEach.call(box.childNodes,function(n){if(n.nodeType===3)n.textContent.split(/\s+/).forEach(function(w){if(w){var s=document.createElement("span");s.textContent=w;out.push(s.outerHTML)}});else out.push(n.nodeName==="BR"?"<br>":"<span>"+n.outerHTML+"</span>")});box.innerHTML=out.join(" ");words=$$("span",say)}
setSay();if(document.documentElement.classList.contains("ed"))window.edSay=function(){setSay();onScroll()};
/* links to the old page's sections */
var OLD={"#package":"inside","#classrooms":"inside","#quiz":"inside","#faq":"inside","#ciw":"formula","#about":"majid","#offer":"join","#final":"join","#testimonials":"work","#community":"inside"}[location.hash];if(OLD)addEventListener("load",function(){setTimeout(function(){document.getElementById(OLD).scrollIntoView({behavior:"auto"})},400)});

/* ---------- work rail ---------- */
var rail=$(".rail"),row=$(".rail__row"),travel=0;
function setRail(){if(innerWidth<=900||still){rail.style.removeProperty("--rail");travel=0;if(still&&innerWidth>900){row.style.overflowX="auto";row.style.inlineSize="100%"}return}travel=row.scrollWidth-innerWidth;rail.style.setProperty("--rail",travel+innerHeight+"px")}

/* ---------- inside: four drawings on one fixed grid ---------- */
var ac=$(".in2__art canvas"),ax=ac.getContext("2d"),N=52,ART=[],cur=0,prev=0,ta=-1e4,items=$$(".in2 li");
function rr(u,v,x,y,w,h,r){var qx=Math.abs(u-x-w/2)-w/2+r,qy=Math.abs(v-y-h/2)-h/2+r;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-r}
var DRAW=[
 function(u,v){var best=[0,0];for(var j=0;j<3;j++)for(var i=0;i<3;i++){var d=rr(u,v,.1+i*.275,.1+j*.275,.24,.24,.05);if(d<0){var o=i===1&&j===1;return [o?.96:.5+.42*(1-(v-.1-j*.275)/.24)*(i===j?1:.8),o]}}return best},
 function(u,v){if(rr(u,v,.1,.12,.8,.1,.03)<0)return [.92,0];for(var j=0;j<5;j++)for(var i=0;i<7;i++){if(rr(u,v,.1+i*.116,.28+j*.126,.09,.095,.02)<0){if((j===0&&i>4)||(j===4&&i<3))return [.2,0];var o=j===2&&i===4;return [o?.98:.56,o]}}return [0,0]},
 function(u,v){var a=rr(u,v,.1,.12,.58,.38,.09),t=u>.52&&u<.62&&v>=.48&&v<.6&&(v-.48)<(u-.52)*1.2;if(a<0||t){for(var k=0;k<3;k++)if(Math.hypot(u-.27-k*.12,v-.31)<.034)return [0,0];return [.55+.4*(1-v/.5),0]}
  var b=rr(u,v,.42,.58,.48,.27,.08),w=u>.48&&u<.58&&v>=.83&&v<.94&&(v-.83)<(.58-u)*1.2;return b<0||w?[.94,1]:[0,0]},
 function(u,v){var R=[[.78,3,.96,.115],[.53,4,.62,.095],[.31,5,.36,.078]];for(var k=0;k<3;k++){var g=R[k],r=g[3];for(var i=0;i<g[1];i++){var x=.5+(i-(g[1]-1)/2)*r*2.55,y=g[0]-r*1.15,o=k===0&&i===1;if(Math.hypot(u-x,v-y)<r*.58||(v>y+r*.74&&v<y+r*2.1&&Math.pow((u-x)/(r*1.16),2)+Math.pow((v-y-r*2.1)/(r*1.36),2)<1))return [g[2],o]}}return [0,0]}];
DRAW.forEach(function(f){var a=new Float32Array(N*N),o=new Uint8Array(N*N);for(var i=0;i<N*N;i++){var q=f((i%N+.5)/N,(((i/N)|0)+.5)/N);a[i]=.13+.83*q[0];o[i]=q[1]?1:0}ART.push({a:a,o:o})});
function drawArt(now){fit(ac,2);var W=ac.width,c=W/N,A=ART[prev],B=ART[cur],t=still?9:(now-ta)/1000,i;ax.clearRect(0,0,W,W);
 for(var pass=0;pass<2;pass++){ax.fillStyle=pass?OR:INK;ax.beginPath();for(i=0;i<N*N;i++){var x=i%N,y=(i/N)|0,dl=Math.hypot(x-N/2,y-N/2)/N*.75,p=clamp((t-dl)/.5),e=outCubic(p),o=p>.5?B.o[i]:A.o[i];if(o!==pass)continue;
  var s=p<.5?lerp(A.a[i],.13,p*2):lerp(.13,B.a[i],(p-.5)*2);dot(ax,(x+.5)*c,(y+.5)*c,s*c)}ax.fill()}}

/* ---------- formula ---------- */
var fx=$(".fx"),rc=$$(".fx rect"),st=$$(".fx__s li"),stage=-1;
function setStage(i){if(i===stage)return;stage=i;rc.forEach(function(r,k){r.setAttribute("class",k<i||i>=7?"past":k===i?"now":"")});st.forEach(function(l,k){l.classList.toggle("on",k===Math.min(i,7))});fx.classList.toggle("done",i>=7)}

/* ---------- reveals ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.18,rootMargin:"0px 0px -8% 0px"});
$$("[data-in]").forEach(function(e){io.observe(e)});

/* ---------- testimonials: the film loads only when asked for ---------- */
$$(".vid").forEach(function(b){b.addEventListener("click",function(){if(b.classList.contains("play"))return;var v=document.createElement("video");v.src=b.dataset.v;v.controls=true;v.playsInline=true;v.autoplay=true;v.className="";var d=document.createElement("div");d.className="vid play";d.appendChild(v);b.replaceWith(d);v.focus()})});

/* ---------- one loop ---------- */
var bar=$(".bar"),ly=scrollY;
function onScroll(){var y=scrollY,past=y>hero.offsetHeight-innerHeight*.6;bar.classList.toggle("solid",past);bar.classList.toggle("away",past&&y>ly+2&&!bar.contains(document.activeElement));if(y<ly-2||!past)bar.classList.remove("away");ly=y;
 var r=say.getBoundingClientRect(),n=still?1e3:Math.round(clamp((innerHeight*.82-r.top)/(r.height+innerHeight*.28))*words.length);words.forEach(function(w,i){w.classList.toggle("on",i<n)});
 if(travel){var p=progress(rail);row.style.transform="translate3d("+p*travel+"px,0,0)";$$("li",row).forEach(function(l){var b=l.getBoundingClientRect();l.style.setProperty("--px",((b.left+b.width/2)/innerWidth-.5).toFixed(3))})}
 var best=0,bd=1e9,mid=innerHeight*(innerWidth<=900?.68:.5);items.forEach(function(l,i){var b=l.getBoundingClientRect(),d=Math.abs(b.top+b.height/2-mid);if(d<bd){bd=d;best=i}});
 if(best!==cur){prev=cur;cur=best;ta=performance.now()}items.forEach(function(l,i){l.classList.toggle("on",i===cur)});
 setStage(Math.min(7,Math.floor(progress(fx)*8.4)))}
addEventListener("scroll",onScroll,{passive:true});
var vis={h:true,a:false};
new IntersectionObserver(function(e){vis.h=e[e.length-1].isIntersecting}).observe(hero);new IntersectionObserver(function(e){vis.a=e[e.length-1].isIntersecting}).observe(ac);
function loop(now){if(vis.h&&F){ptr.a+=((ptr.to||0)-ptr.a)*.08;if(now-lastRing>6500&&now-t0>3000){rings.push({x:F.fx,y:F.fy,t:now});lastRing=now}drawHero(now)}if(vis.a&&now-ta<1700)drawArt(now);requestAnimationFrame(loop)}
var lw=0;function resize(){if(innerWidth===lw&&matchMedia("(pointer:coarse)").matches)return;lw=innerWidth;if(img.complete&&img.width&&F)setHero();setRail();onScroll();drawArt(still?0:performance.now());if(still)drawHero(0)}
addEventListener("resize",resize);addEventListener("load",resize);ta=performance.now()-5e3;drawArt(performance.now());setRail();onScroll();if(!still)requestAnimationFrame(loop);
})();

/* the footer year, as on the live home page */
document.querySelectorAll("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear()});

/* ambassador links: carried over from the live page */
(function(){
  // Referral ref: capture from URL (30-day last-touch) + forward onto any checkout link.
  try{
    var u=new URLSearchParams(location.search), r=u.get('ref');
    if(r){ localStorage.setItem('ma_ref', JSON.stringify({v:r,exp:Date.now()+30*864e5})); }
    var st=JSON.parse(localStorage.getItem('ma_ref')||'null');
    var ref=(st&&st.exp>Date.now())?st.v:null;
    if(ref){
      document.querySelectorAll('a[href*="checkout"]').forEach(function(a){
        try{ var url=new URL(a.href, location.href);
          if(!url.searchParams.get('ref')){ url.searchParams.set('ref',ref); a.href=url.toString(); }
        }catch(e){}
      });
    }
  }catch(e){}
})();
