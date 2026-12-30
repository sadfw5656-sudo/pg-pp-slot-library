
const list=document.querySelector("#game-list"),search=document.querySelector("#search");
const buttons=[...document.querySelectorAll("[data-filter]")];let games=[],active="all";
fetch("/data/games.json").then(r=>r.json()).then(d=>{games=d;render()}).catch(()=>{list.innerHTML="<p class='muted'>游戏目录载入失败，请刷新页面。</p>"});
function render(){const q=(search?.value||"").trim().toLowerCase();const found=games.filter(g=>(active==="all"||g.brandKey===active)&&[g.name,g.brand,g.category,g.description,...g.keywords].join(" ").toLowerCase().includes(q));
list.innerHTML=found.map(g=>`<a class="card" href="/${g.brandKey}/${g.id}/"><div class="game-art">${g.brandKey.toUpperCase()}</div><span class="tag">${g.brand} · ${g.category}</span><h3>${g.name}</h3><p>${g.description}</p><div class="keywords">${g.keywords.slice(0,3).map(k=>`<span>${k}</span>`).join("")}</div></a>`).join("")||"<p class='muted'>没有找到匹配的游戏，请尝试其他关键词。</p>"}
search?.addEventListener("input",render);buttons.forEach(b=>b.addEventListener("click",()=>{active=b.dataset.filter;buttons.forEach(x=>x.classList.toggle("active",x===b));render()}));
