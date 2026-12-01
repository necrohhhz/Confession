const STORAGE_KEY = "confessions.posts.v1";
const grid = document.getElementById("confessionGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("wallCount");
const composer = document.getElementById("composer");
const form = document.getElementById("confessionForm");
const textarea = document.getElementById("confessionText");
const charCount = document.getElementById("charCount");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");
const reportDialog = document.getElementById("reportDialog");
let activeFilter = "recentes";
let reportTarget = null;

const starterPosts = [
  {id:"sample-1",text:"Às vezes sinto saudade de uma época em que eu nem sabia que era feliz.",category:"Saudade",createdAt:Date.now()-1000*60*38,likes:12,liked:false},
  {id:"sample-2",text:"Tenho tantas coisas para dizer, mas quando chega a hora, parece que todas as palavras desaparecem.",category:"Desabafo",createdAt:Date.now()-1000*60*60*3,likes:8,liked:false},
  {id:"sample-3",text:"Espero que, daqui a alguns anos, eu olhe para trás e tenha orgulho de não ter desistido.",category:"Esperança",createdAt:Date.now()-1000*60*60*8,likes:21,liked:false},
  {id:"sample-4",text:"É estranho sentir falta de alguém com quem você ainda conversa todos os dias.",category:"Amor",createdAt:Date.now()-1000*60*60*18,likes:5,liked:false},
  {id:"sample-5",text:"Talvez crescer seja aprender que nem toda pergunta precisa de uma resposta imediata.",category:"Pensamento",createdAt:Date.now()-1000*60*60*30,likes:16,liked:false}
];

function loadPosts(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterPosts;
  } catch { return starterPosts; }
}
let posts = loadPosts();
function savePosts(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); }
function escapeHTML(value){
  return value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function timeAgo(timestamp){
  const mins = Math.max(1,Math.floor((Date.now()-timestamp)/60000));
  if(mins<60) return `há ${mins} min`;
  const hours=Math.floor(mins/60);
  if(hours<24) return `há ${hours} h`;
  const days=Math.floor(hours/24);
  return `há ${days} dia${days>1?"s":""}`;
}
function render(){
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  let visible = posts.filter(p => p.text.toLocaleLowerCase("pt-BR").includes(query) || p.category.toLocaleLowerCase("pt-BR").includes(query));
  if(activeFilter==="recentes") visible.sort((a,b)=>b.createdAt-a.createdAt);
  if(activeFilter==="populares") visible.sort((a,b)=>b.likes-a.likes);
  grid.innerHTML = visible.map(p=>`
    <article class="confession-card">
      <div class="card-top"><span class="tag">${escapeHTML(p.category)}</span><span class="card-date">${timeAgo(p.createdAt)}</span></div>
      <p class="card-message">${escapeHTML(p.text)}</p>
      <div class="card-bottom"><div class="card-actions">
        <button class="action ${p.liked?"liked":""}" data-like="${p.id}" aria-label="Curtir confissão">♡ ${p.likes}</button>
        <button class="action report-action" data-report="${p.id}">Reportar</button>
      </div><span class="card-date">ANÔNIMO</span></div>
    </article>`).join("");
  empty.hidden = visible.length!==0;
  grid.hidden = visible.length===0;
  count.textContent = `${posts.length} ${posts.length===1?"pensamento":"pensamentos"}`;
}
function showToast(message){
  toast.textContent=message;toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2500);
}
function openComposer(){form.reset();charCount.textContent="0/500";document.getElementById("formError").textContent="";composer.showModal();textarea.focus();}
document.getElementById("openComposer").addEventListener("click",openComposer);
document.getElementById("heroWrite").addEventListener("click",openComposer);
document.getElementById("emptyWrite").addEventListener("click",openComposer);
document.getElementById("closeComposer").addEventListener("click",()=>composer.close());
document.getElementById("closeReport").addEventListener("click",()=>reportDialog.close());
textarea.addEventListener("input",()=>charCount.textContent=`${textarea.value.length}/500`);
form.addEventListener("submit",e=>{
  e.preventDefault();
  const text=textarea.value.trim();
  const error=document.getElementById("formError");
  if(text.length<8){error.textContent="Escreva um pouco mais antes de publicar.";return;}
  if(/(\+?\d[\d\s().-]{8,}\d)/.test(text)){error.textContent="Por segurança, remova possíveis números de telefone ou dados pessoais.";return;}
  posts.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),text,category:document.getElementById("category").value,createdAt:Date.now(),likes:0,liked:false});
  savePosts();render();composer.close();showToast("Sua confissão foi publicada neste dispositivo.");
});
grid.addEventListener("click",e=>{
  const like=e.target.closest("[data-like]");
  const report=e.target.closest("[data-report]");
  if(like){
    const post=posts.find(p=>p.id===like.dataset.like);if(!post)return;
    post.liked=!post.liked;post.likes=Math.max(0,post.likes+(post.liked?1:-1));savePosts();render();
  }
  if(report){reportTarget=report.dataset.report;document.getElementById("reportMessage").textContent="";reportDialog.showModal();}
});
document.getElementById("reportForm").addEventListener("submit",e=>{
  e.preventDefault();
  // Demo only: reports are not sent to a moderation server.
  reportDialog.close();showToast("Denúncia registrada apenas nesta demonstração.");reportTarget=null;
});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");activeFilter=btn.dataset.filter;render();
}));
searchInput.addEventListener("input",render);
render();