/* The store page: menu bar and cards appearing. */
(function(){
var bar=document.querySelector(".bar"),ly=scrollY;bar.classList.add("solid");
var me=bar.querySelector('nav a:last-child');if(me)me.setAttribute("aria-current","page");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll("[data-in]").forEach(function(e){io.observe(e)});
addEventListener("scroll",function(){var y=scrollY;if(y>ly+2&&y>120&&!bar.contains(document.activeElement))bar.classList.add("away");else if(y<ly-2||y<=120)bar.classList.remove("away");ly=y},{passive:true});
})();

/* the footer year, as on the live home page */
document.querySelectorAll("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear()});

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
