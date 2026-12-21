const main = document.querySelector("main");
const isCase = !!document.querySelector('script[src="js/case-study.js"]');
const home = isCase ? "index.html" : "";
const navLinks = ["About","Experience","Projects","Education","Skills"].map(t=>`<a href="${home}#${t.toLowerCase()}">${t}</a>`);
document.querySelector("header").innerHTML = `<div class="wrap bar">
<a class="brand" href="${home}#top">${profile.name}</a>
<button id="menu" aria-expanded="false" aria-controls="nav">Menu ☰</button>
<nav id="nav">${navLinks.join("")}</nav></div>`;
const menu=document.querySelector("#menu"), nav=document.querySelector("#nav");
function toggle(open){
 menu.setAttribute("aria-expanded",open);
 nav.classList.toggle("open",open);
}
menu.onclick=()=>toggle(!nav.classList.contains("open"));
document.addEventListener("click",e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape" && nav.classList.contains("open")){toggle(false);menu.focus()}
});
document.querySelector("footer").innerHTML=`<div class="wrap bar"><span>© 2026 ${profile.name}</span><a href="#top">Back to top ↑</a></div>`;
const figures=p=>`<div class="figures">${p.highlights.map(([number,text])=>`<div><strong>${number}</strong> ${text}</div>`).join("")}</div>`;
const repo=p=>`<a href="${p.repo}">GitHub Repository ↗</a>`;
const study=p=>`<a class="more" href="case-study.html?id=${p.id}" aria-label="View case study for ${p.name}">View Case Study →</a>`;
const meta=p=>`<div class="meta">${p.date}<br>${p.place}</div>`;
const job=p=>`<article class="row"><div><h3>${p.name}</h3>${meta(p)}</div><div><h4>${p.role}</h4>
${p.department?`<small>${p.department}</small>`:""}<p>${p.description}</p>${figures(p)}<small>${p.tools}</small></div>${study(p)}</article>`;
const project=p=>p.external?`<article class="feature"><div class="wide"><h3>${p.name}</h3><strong>${p.role}</strong><h4>${p.question}</h4>${figures(p)}</div>
 <div><p>${p.description}</p><p>${p.forecast}</p><p>${p.methods}</p></div>
${p.id==="gridflex"?chart("gridflex"):""}
<div class="wide outcome"><p>${p.insight}</p><p>${p.scope}</p><div class="links"><a class="primary" href="${p.external}">Explore Interactive Case Study ↗</a>${repo(p)}</div></div></article>`:
`<article class="secondary"><div><h3>${p.name}</h3><strong>${p.role}</strong><p>${p.description}</p>${p.summary?`<p>${p.summary}</p>`:""}<div class="links">${study(p)}${repo(p)}</div></div>${p.preview?chart(p.preview):""}</article>`;

if(!isCase){
 main.innerHTML=`<section id="about"><div class="wrap hero"><div>
 <h1>${profile.name}</h1><div class="interests">${profile.interests}</div>
 ${profile.intro.map(t=>`<p>${t}</p>`).join("")}
 <div class="links actions"><a class="primary" href="#projects">View Projects <span>↓</span></a><a href="#experience">View Experience ↓</a></div>
 </div>
 ${surface()}</div></section>
 <section id="experience"><div class="wrap"><h2>Professional Experience</h2>${experience.map(job).join("")}</div></section>
 <section id="projects"><div class="wrap"><h2>Selected Projects</h2>${projects.map(project).join("")}
 <h3 class="sub">Additional Projects</h3>${additional.map(([n,url,d])=>`<div class="pair"><a href="${url}">${n} ↗</a><span>${d}</span></div>`).join("")}</div></section>
 <section id="education"><div class="wrap"><h2>Education</h2>${education.map(([n,d,c])=>`<article class="pair"><h3>${n}</h3><div><strong>${d}</strong><p>Relevant coursework includes ${c}.</p></div></article>`).join("")}
 </div></section><section id="skills"><div class="wrap"><h2>Technical Skills</h2>${Object.entries(skills).map(([k,v])=>`<div class="pair"><strong>${k}</strong><span>${v}</span></div>`).join("")}</div></section>`;
 const sections=[...main.querySelectorAll("section")];
 function active(){
 const atEnd=innerHeight+scrollY>=document.documentElement.scrollHeight-2;
 const preferred=document.getElementById(location.hash.slice(1));
 const current=atEnd?(preferred?.matches("main>section") && preferred.getBoundingClientRect().top>=74?preferred.id:"skills"):sections.filter(s=>s.getBoundingClientRect().top<120).pop()?.id;
 nav.querySelectorAll("a").forEach(a=>a.hash==="#"+current?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));
 }
 addEventListener("hashchange",active);addEventListener("scroll",active,{passive:true});addEventListener("resize",active);active();
}
const dialog=document.querySelector("dialog");
dialog.querySelector("button").onclick=()=>dialog.close();
document.addEventListener("click",e=>{
 if(!e.target.closest(".zoom")) return;
 const figure=e.target.closest("figure").cloneNode(true);
 figure.removeAttribute("id"); figure.querySelector(".zoom").remove();
 figure.querySelectorAll("select").forEach(s=>s.replaceWith(e.target.closest("figure").querySelector("select").selectedOptions[0].text));
 dialog.querySelector("div").replaceChildren(figure);
 dialog.showModal(); dialog.scrollTop=0;
});
addEventListener("load",()=>{if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})});
