(function(){
  "use strict";
  const cfg=window.LANDING_CONFIG||{};
  const mainUrl=cfg.mainRedirectUrl||"https://fast.klfms.top/HY1ZzI";
  const pixelId=String(cfg.pixelId||"1158234576846851").trim();
  const backups=cfg.backupNumbers||["393792531509","393476430634","393455259765"];
  document.getElementById("year").textContent=new Date().getFullYear();

  // Meta Pixel: una sola inizializzazione per questa pagina.
  if(pixelId && /^\d+$/.test(pixelId) && !window.fbq){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init',pixelId);
    window.fbq('track','PageView');
  }

  let lastEventAt=0;
  function trackContact(label){
    const now=Date.now();
    if(now-lastEventAt<1800)return;
    lastEventAt=now;
    if(typeof window.fbq==="function"){
      window.fbq('trackCustom','ContactClick',{contact_type:label});
    }
  }
  document.querySelectorAll("[data-main-contact]").forEach(el=>{
    el.href=mainUrl;
    el.addEventListener("click",()=>trackContact("main_whatsapp_redirect"));
  });
  document.querySelectorAll("[data-backup]").forEach(el=>{
    const index=Number(el.dataset.backup);
    const digits=String(backups[index]||"").replace(/\D/g,"");
    el.href=digits ? "https://wa.me/"+digits : "#";
    el.target="_blank"; el.rel="noopener noreferrer";
    el.addEventListener("click",()=>trackContact("backup_whatsapp_"+(index+1)));
  });

  const toggle=document.getElementById("backup-toggle");
  const panel=document.getElementById("backup-panel");
  const close=document.getElementById("backup-close");
  const chevron=document.getElementById("backup-chevron");
  function setPanel(open){
    panel.hidden=!open;
    toggle.setAttribute("aria-expanded",String(open));
    chevron.textContent=open?"−":"＋";
  }
  toggle.addEventListener("click",()=>setPanel(panel.hidden));
  close.addEventListener("click",()=>setPanel(false));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")setPanel(false)});
})();