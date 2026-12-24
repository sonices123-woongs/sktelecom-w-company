const stores=[
{ name:"동성로점", placeId:"1283016324", type:"direct", number:"053-421-3018", photo:"/assets/store-dongseongro-20261223.webp", photoWidth:1100, photoHeight:677, photoPosition:"50% 75%" },
{ name:"강촌점", placeId:"2040379708", type:"direct", number:"053-983-9114", photo:"/assets/store-gangchon.webp", photoWidth:1853, photoHeight:2048, photoPosition:"50% 24%" },
{ name:"대구센터", placeId:"1273106303", type:"direct", number:"053-243-0888", photo:"/assets/store-daegu-center.webp", photoWidth:2048, photoHeight:1445, photoPosition:"50% 45%" },
{ name:"구미 원평점", placeId:"1810641856", type:"direct", number:"054-604-0777", photo:"/assets/store-wonpyeong.webp", photoWidth:2048, photoHeight:841, photoPosition:"50% 50%", photoFit:"contain" },
{ name:"서부센터", placeId:"1203925885", type:"direct", number:"053-243-6060", photo:"/assets/store-seobu-center-20261223.webp", photoWidth:862, photoHeight:640, photoPosition:"50% 8%" },
{ name:"만촌센터", placeId:"1732387886", type:"direct", number:"053-216-5566", photo:"/assets/store-manchon-20261223.webp", photoWidth:825, photoHeight:1100, photoPosition:"50% 45%" },
{ name:"시지점", placeId:"1991145148", type:"consigned", number:"053-795-4944", photo:"/assets/store-siji-20261223.webp", photoWidth:1100, photoHeight:825, photoPosition:"50% 60%" },
{ name:"중산직영점", placeId:"1959846841", type:"consigned", number:"070-7457-2222" },
{ name:"검단점", placeId:"1894179637", type:"consigned", number:"053-243-0999" },
{ name:"각산점", placeId:"1358487691", type:"consigned", number:"053-247-3344", photo:"/assets/store-gaksan-20261223.webp", photoWidth:1100, photoHeight:825, photoPosition:"50% 45%" },
{ name:"도남센터", placeId:"1567389462", type:"consigned", number:"053-241-0110", photo:"/assets/store-donam-center-20261223.webp", photoWidth:1361, photoHeight:1448, photoPosition:"50% 12%" },
{ name:"범물점", placeId:"2099429879", type:"consigned", number:"070-7456-1111", photo:"/assets/store-beommul-20261223.webp", photoWidth:992, photoHeight:992, photoPosition:"50% 43%" }
];
const grid=document.getElementById("store-grid"), input=document.getElementById("store-search"), count=document.getElementById("store-count"), filters=[...document.querySelectorAll(".filter")];
// Enable temporary sample thumbnails only on the stores page while reviewing the design.
const exampleStorePhoto="/assets/store-seobu-center-20261223.webp";
const showStorePhotos=grid?.dataset.photoPreview==="true";
let active="all";
function renderStores(){
 const q=input.value.trim().toLowerCase().replace(/\s/g,"");
 const list=stores.filter(s=>(active==="all"||active===s.type)&&[s.name,s.number].some(v=>v.toLowerCase().replace(/\s/g,"").includes(q)));
 count.textContent=list.length+"개 매장";
 grid.replaceChildren();
 if(!list.length){let empty=document.createElement("div");empty.className="empty";empty.textContent="검색 결과가 없습니다. 다른 매장명으로 검색해 보세요.";grid.append(empty);return;}
 for(const s of list){
 const el=document.createElement("article");el.className="store";
 const type=s.type==="direct"?"직영":"위탁";
 const map="https://map.naver.com/p/search/"+encodeURIComponent("SK텔레콤 더블유 "+s.name);
 const details='<div class="store-top"><h3>'+s.name+'</h3><span class="store-type '+s.type+'">'+type+'</span></div><div class="number">'+s.number+'</div><div class="store-actions"><a href="tel:'+s.number.replace(/-/g,"")+'" aria-label="'+s.name+' 전화 문의">전화 문의</a><a href="'+map+'" target="_blank" rel="noopener" aria-label="'+s.name+' 지도에서 검색">지도 검색</a></div>';
 const photo=showStorePhotos?(s.photo||exampleStorePhoto):"";
 if(photo){
  const example=!s.photo;
  const label=example?'<span class="store-photo-example">예시 사진 · 서부센터</span>':"";
  const alt=example?"서부센터 외관 예시 사진":s.name+" 외관 사진";
  const width=s.photoWidth||862, height=s.photoHeight||640;
  const position=s.photoPosition||s.photoFit||example?' style="object-position:'+(s.photoPosition||(example?"50% 8%":"50% 50%"))+';object-fit:'+(s.photoFit||"cover")+'"':"";
  el.classList.add("has-photo");
  const place="https://map.naver.com/p/entry/place/"+s.placeId;
  const placeLabel=s.name+" 네이버 플레이스 열기 (새 탭)";
  el.innerHTML='<a class="store-photo store-place-link" href="'+place+'" target="_blank" rel="noopener noreferrer" aria-label="'+placeLabel+'" title="'+placeLabel+'"><img src="'+photo+'" alt="'+alt+'" width="'+width+'" height="'+height+'"'+position+' loading="lazy" decoding="async">'+label+'<span class="store-place-badge" aria-hidden="true"><b>N</b> 네이버 플레이스 <span>↗</span></span></a><div class="store-body">'+details+'</div>';
 }else{el.innerHTML=details;}
 grid.append(el);
 }
}
if(grid && input && count){
filters.forEach(b=>b.addEventListener("click",()=>{active=b.dataset.filter;filters.forEach(f=>{const sel=f===b;f.classList.toggle("active",sel);f.setAttribute("aria-pressed",String(sel));});renderStores();}));
input.addEventListener("input",renderStores);renderStores();
}
const menu=document.querySelector(".menu-toggle"), nav=document.querySelector("#nav");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","메뉴 열기");}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"메뉴 닫기":"메뉴 열기");});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
document.getElementById("copy-address")?.addEventListener("click",async()=>{const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText("대구광역시 중구 달구벌대로 2068, 5층 (남산동)");status.textContent="주소를 복사했습니다.";}catch{status.textContent="복사할 수 없습니다. 위 주소를 직접 선택해 주세요.";}});document.getElementById("year").textContent=new Date().getFullYear();
