/* Temporary holiday decorations, isolated from the existing site. */
(function(){
  "use strict";
  if(document.getElementById("w-holiday-snow"))return;
  const header=document.querySelector(".header");
  const hero=document.querySelector(".corporate-hero, .page-heading");
  const footer=document.querySelector("footer");
  const make=(tag,cls)=>{const el=document.createElement(tag);el.className=cls;return el;};
  if(header){
    const lights=make("div","w-holiday-lights");lights.setAttribute("aria-hidden","true");
    const colors=[["#b13136","#d55c5b"],["#d4ac56","#f6d383"],["#439169","#75c191"],["#f4d599","#fff2cc"]];
    for(let i=0;i<28;i++){const bulb=make("i","");const color=colors[i%colors.length];bulb.style.setProperty("--holiday-bulb",color[0]);bulb.style.setProperty("--holiday-glow",color[1]);lights.append(bulb);}
    header.append(lights);
  }
  const snow=make("div","w-holiday-snow");snow.id="w-holiday-snow";snow.setAttribute("aria-hidden","true");
  const count=38;
  for(let i=0;i<count;i++){
    const crystal=i%6===0;
    const flake=make("i",crystal?"w-holiday-crystal":"");
    if(crystal)flake.textContent="❄";
    const s=flake.style;
    const time=13+(i*7%13)+Math.random()*3;
    s.setProperty("--snow-x",((i+.15+Math.random()*.7)*100/count).toFixed(2)+"%");
    s.setProperty("--snow-size",(3.4+Math.random()*4.2).toFixed(1)+"px");
    s.setProperty("--snow-alpha",(.52+Math.random()*.36).toFixed(2));
    s.setProperty("--snow-time",time.toFixed(1)+"s");
    s.setProperty("--snow-delay",(-time*Math.random()).toFixed(1)+"s");
    s.setProperty("--snow-drift",(Math.random()*86-43).toFixed(0)+"px");
    s.setProperty("--snow-spin",i%2===0?"160deg":"-160deg");
    snow.append(flake);
  }
  document.body.append(snow);
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  let enabled=!preference.matches;
  try{const saved=sessionStorage.getItem("w-holiday-snow");if(saved!==null)enabled=saved==="on";}catch(_){}
  let toggle=null;
  const apply=()=>{snow.hidden=!enabled;if(toggle){toggle.setAttribute("aria-pressed",String(enabled));toggle.setAttribute("aria-label",enabled?"눈 내리는 효과 끄기":"눈 내리는 효과 켜기");toggle.title=enabled?"눈 내리는 효과 끄기":"눈 내리는 효과 켜기";}};
  if(hero){
    const greeting=make("div","w-holiday-greeting");
    const icon=make("span","w-holiday-tree");icon.setAttribute("aria-hidden","true");
    const label=make("span","w-holiday-greeting-label");label.textContent="Merry Christmas";
    toggle=make("button","w-holiday-toggle");toggle.type="button";toggle.textContent="❄";toggle.setAttribute("aria-controls","w-holiday-snow");
    toggle.addEventListener("click",()=>{enabled=!enabled;try{sessionStorage.setItem("w-holiday-snow",enabled?"on":"off");}catch(_){}apply();});
    greeting.append(icon,label,toggle);hero.append(greeting);
  }
  if(footer){
    // Position only this removable ornament; do not change any existing footer content.
    footer.style.position="relative";
    const ornament=make("div","w-holiday-footer");ornament.setAttribute("aria-hidden","true");
    const left=make("span","");left.textContent="✦";
    const right=make("span","");right.textContent="✦";
    ornament.append(left,document.createTextNode("따뜻하고 행복한 크리스마스 보내세요"),right);footer.append(ornament);
  }
  const onVisibility=()=>snow.classList.toggle("is-paused",document.hidden);
  document.addEventListener("visibilitychange",onVisibility);onVisibility();
  if(preference.addEventListener)preference.addEventListener("change",event=>{if(event.matches){enabled=false;apply();}});
  apply();
})();
