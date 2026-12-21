const cases=[...experience,...projects.filter(p=>!p.external)];
const item=cases.find(p=>p.id===new URLSearchParams(location.search).get("id"));
main.className="wrap study";
if(!item){
 main.innerHTML='<h1>Case study unavailable</h1><a href="index.html">← Return to portfolio</a>';
}else{
 const work=experience.includes(item), group=work?"Experience":"Projects";
 const labels=({
 optimal:["Reporting context","Missing activity","Record matching","Reconciliation demo","Management reviews","Record definitions"],
 fosun:["Brand reporting","Comparability","Validation","Campaign analysis","Quarterly review","Lessons learned"],
 rednote:["Campaign context","Audience intent","Search analysis","Format comparison","Knowledge sharing","Choosing a metric"],
 f1tenth:["Planning problem","Simulation setup","LiDAR clearance","Speed control","Lap times","Limits of one lap"],
 physics:["Hall effect","Thermal behavior","Model selection","Parameter fitting","Interpretation","Measurement limits"],
 "used-car":["Pricing question","Age and mileage","Feature engineering","Regression","Error calculator","Model limitations"]
 })[item.id] || (work?["Business Context","The Challenge","My Approach","Analysis & Visualization","Business Outcomes","My Takeaways"]:["Research Question","Background","Methodology","Implementation","Results","Limitations & Takeaways"]);
 const next=cases[(cases.indexOf(item)+1)%cases.length];
 document.title=(item.title||item.name)+" — "+profile.name;
 nav.querySelector('[href="index.html#'+group.toLowerCase()+'"]').setAttribute("aria-current","location");
 main.innerHTML=`<a href="index.html#${group.toLowerCase()}">← Back to ${group}</a>
 <div class="lead"><strong>${work?item.name+" · ":""}${item.role}</strong>
 <h1>${item.title||item.name}</h1><p>${item.question}</p>${work?meta(item):repo(item)}</div>
 <div class="reading"><aside><nav aria-label="Case study sections">${labels.map((t,i)=>`<a href="#s${i}">0${i+1}　${t}</a>`).join("")}</nav></aside>
 <article>${item.sections.map(([title,copy,...graphics],i)=>`<section id="s${i}"><small>0${i+1}　${labels[i]}</small><h2>${title}</h2><p>${copy}</p>${graphics.map(g=>g==="flow"?`<div class="flow">${data.flows[item.id]}</div>`:chart(g)).join("")}</section>`).join("")}
 <a href="case-study.html?id=${next.id}">Next case study · ${next.name} →</a></article></div>`;
 setupCharts();
}
