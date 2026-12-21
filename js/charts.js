// SVG components share a coordinate system independent of screen size.
const svg=(title,box,body)=>`<svg viewBox="${box}" role="img" aria-label="${title}">${body}</svg>`;
const line=(x,y,X,Y,c="#cad5cd",dash="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-dasharray="${dash}"/>`;
const label=(x,y,t,a="middle")=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const point=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="#214e40"/>`;
const range=n=>Array.from({length:n},(_,i)=>i);

// Isometric height field. Draw each strip back to front to hide lower mesh lines.
function surface(){
 const height=(x,y)=>155*Math.exp(-3*((x-.19)**2+(y-.45)**2))+92*Math.exp(-4*((x-.78)**2+(y-.84)**2))-42*Math.exp(-5*((x-.65)**2+(y-.18)**2));
 const project=(x,y,z=height(x,y))=>[250+226*x-203*y,206+83*x+99*y-z].map(v=>v.toFixed(2));
 const axis=(a,b)=>line(...a,...b,"#82988c","4 5");
 let body=axis(project(0,1,0),project(0,1,180))+label(47,114,"z");
 const n=38;
 for(let j=0;j<n;j++){
 const row=k=>range(n+1).map(i=>project(i/n,k/n));
 const a=row(j),b=row(j+1);
 body+=`<polygon points="${a.concat([...b].reverse()).join(" ")}" fill="var(--paper)" stroke="#356954" stroke-width=".85"/>`;
 for(let i=1;i<n;i++)body+=line(...a[i],...b[i],"#356954");
 }
 body+=axis(project(0,1,0),project(1.12,1,0))+axis(project(1,0,0),project(1,1.12,0))+label(311,406,"x")+label(237,408,"y");
 return '<div class="surface">'+svg("A mathematical surface on a three-dimensional grid","18 72 480 355",body)+'</div>';
}

const titles={follow:"Requisition follow-up · December 5",errors:"Absolute price errors",prices:"How a large error changes the average",gridflex:"Projected annual peak demand",orders:"Recruiting record reconciliation",aging:"Illustrative assignment aging",brands:"Brand performance",campaign:"Cumulative campaign sales",ads:"Advertising format comparison",track:"Local planning on a curved track",laps:"Spielberg simulation",hall:"Hall voltage versus magnetic field"};
const note="Illustrative data. Original business information has been withheld for confidentiality.";
function table(headers,rows){
 return `<table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>`<td data-label="${headers[i]}">${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function orders(){
 const headers=["Order ID","Assigned Date","Submissions","Status"];
 return `<h4>A — Recruiter Weekly Report</h4>${table(headers,data.weekly)}
 <h4>B — Recruiting System</h4>${table(headers,data.system)}
 <div class="links"><button class="primary" id="run">Run Reconciliation</button><button id="reset">Reset</button></div><output id="findings"></output>`;
}
function reconcile(reset=false){
 const area=document.querySelector("#orders");
 area.querySelectorAll(".flag").forEach(c=>c.classList.remove("flag"));
 const out=area.querySelector("output");
 out.textContent="";
 if(reset)return;
 const maps=[data.weekly,data.system].map((rows,i)=>new Map(rows.map((r,j)=>[r[0],{r,cells:area.querySelectorAll("tbody")[i].rows[j].cells}])));
 const counts=[0,0,0,0], affected=new Set();
 for(const id of new Set(maps.flatMap(m=>[...m.keys()]))){
 const [a,b]=maps.map(m=>m.get(id));
 if(!a||!b){
 counts[0]++; affected.add(id);
 Array.from((a||b).cells).forEach(c=>c.classList.add("flag"));
 }else for(let k=1;k<4;k++){
 if(a.r[k]!==b.r[k]){
 counts[k]++;affected.add(id);
 for(const row of [a,b])row.cells[k].classList.add("flag");
 }
 }
 }
 out.textContent=`${affected.size} unique requisitions with ${counts.reduce((a,b)=>a+b,0)} discrepancies (${[...affected].join(", ")}). ${counts[0]} missing record. ${counts[2]} submission count mismatch. ${counts[1]} date mismatch. ${counts[3]} status mismatch.`;
}
function bars(rows,target=false){
 const lo=Math.min(0,...rows.map(r=>r[1])),hi=Math.max(target?120:0,...rows.map(r=>r[1]));
 const pos=v=>100*(v-lo)/(hi-lo||1);
 return rows.map(([name,v,unit])=>`<div class="metric"><span>${name}</span><div class="scale"><i style="left:${pos(Math.min(0,v))}%;width:${Math.abs(pos(v)-pos(0))}%;background:${v<0?"#a56044":"#386954"}"></i><b style="left:${pos(target?100:0)}%"></b></div><strong>${v}${unit}</strong></div>`).join("");
}
function series(grid){
 const colors=["#577494","#214e40","#ac643c"];
 const x=t=>55+(t-(grid?0:1))*390/(grid?10:9);
 const y=v=>240-(v-(grid?8:0))*190/(grid?9:5000);
 const peak=(g,t)=>data.peak*(1+g/100)**t;
 const times=range(grid?11:10).map(i=>grid?i:i+1);
 const sets=grid?data.growth.map(g=>times.map(t=>peak(g,t))):[times.map(t=>t*500),data.campaign];
 const crossing=times.find(t=>peak(5,t)>data.capacity); let body=label(10,22,grid?"Peak demand (MW)":"Sales (fictional units)","start");
 for(const v of grid?[8,10,12,14,16]:[0,1000,2000,3000,4000,5000])body+=line(55,y(v),445,y(v))+label(48,y(v)+5,v,"end");
 for(const t of times)body+=label(x(t),262,t);
 body+=label(250,287,grid?"Year":"Campaign day");
 sets.forEach((s,i)=>body+=`<polyline points="${s.map((v,j)=>[x(times[j]),y(v)].join(",")).join(" ")}" fill="none" stroke="${colors[i]}" stroke-width="3"/>`);
 if(grid){
 const t=crossing;
 body+=line(55,y(data.capacity),445,y(data.capacity),"#555","5 4")+point(x(t),y(peak(5,t)))+label(x(t)+12,y(peak(5,t))-30,"Year "+t,"end")+line(x(t),y(peak(5,t))-24,x(t),y(peak(5,t))-6,"#214e40")+label(445,y(data.capacity)+20,data.capacity+" MW capacity","end");
 }
 return '<div class="legend">'+(grid?data.growth.map(g=>g+"% growth"):["Planned","Actual"]).map((v,i)=>`<span style="border-color:${colors[i]}">${v}</span>`).join("")+'</div>'+svg(grid?titles.gridflex:titles.campaign,"0 0 465 300",body)+(grid?`<small>Peak(t) = ${data.peak} × (1 + g)ᵗ · First annual peak above capacity at 5% growth is in Year ${crossing}.</small>`:"");
}
function track(){
 return svg(titles.track,"0 0 500 300",`
 <path d="M95 290 Q95 90 255 90H495" fill="none" stroke="#507364" stroke-width="140"/>
 <path d="M95 290 Q95 90 255 90H495" fill="none" stroke="#e8efea" stroke-width="135"/>
 ${[[28,266],[34,220],[47,168],[73,111],[112,69],[171,36],[245,79],[202,157],[172,202],[165,245]].map(p=>line(95,260,...p,"#849fba")).join("")}
 <path d="M95 260Q95 125 210 124T360 95H494" fill="none" stroke="#214e40" stroke-width="4" stroke-dasharray="9 5"/>
 <rect x="80" y="239" width="30" height="50" rx="5" fill="#214e40"/><rect x="84" y="249" width="22" height="12" fill="white"/>
 <g fill="#af6740"><circle cx="245" cy="70" r="17"/><circle cx="399" cy="138" r="17"/></g>
 ${label(335,62,"Obstacles")}${line(294,60,262,69,"#af6740")}${line(370,62,399,118,"#af6740")}
 ${label(315,196,"Candidate trajectory")}${line(315,177,301,113,"#214e40")}
 ${label(245,235,"LiDAR rays")}${line(198,230,132,215,"#849fba")}${label(229,276,"Vehicle")}${line(193,270,112,270,"#214e40")}`)+"<small>Conceptual illustration of a local planning decision.</small>";
}
function hall(){
 return svg(titles.hall,"0 0 450 250",line(20,125,425,125,"#69756b")+line(225,25,225,230,"#69756b")+line(58,211,392,39,"#214e40")+label(235,23,"Hall voltage (V)","start")+label(430,148,"Field (T)","end")+label(211,146,"0")+label(30,116,"−")+label(421,116,"+")+label(213,38,"+")+label(214,225,"−"))+"<small>Theoretical positive slope at fixed current and thickness. Axes are schematic. No measured data.</small>";
}
const select=options=>`<select aria-label="Choose a metric or configuration">${options.map(t=>`<option>${t}</option>`).join("")}</select><div class="result" aria-live="polite"></div>`;
function chart(id){
 const synthetic=["orders","follow","aging","brands","campaign","ads"].includes(id);
 const render={
 gridflex:()=>series(true),orders,track,hall,prices,
 follow:()=>table(["ID","Assignment status","Days since assignment","Recorded submissions","Recommended follow-up"],data.follow),
 errors:()=>bars(data.vehicles.map(([id,a,p])=>["Car "+id,Math.abs(a-p)," USD"]))+"<small>Fictional prices for three vehicles, separate from model evaluation.</small>",
 aging:()=>bars(Object.entries(data.aging).map(([n,v])=>[n,v,""]))+"<small>Assignment counts by time outstanding</small>",
 campaign:()=>series(false),
 brands:()=>select(["Target Achievement","Year-over-Year Growth"])+
 "<small>Dashed marker in target view = 100% of plan<br>Target Achievement = Actual Sales / Target Sales<br>YoY Growth = (Current Sales − Prior Sales) / Prior Sales</small>"+
 table(["Brand","Actual","Target","Prior year"],data.brands.map((r,i)=>["ABCDE"[i],...r])),
 ads:()=>select(["Click-Through Rate","Engagement Rate"])+
 "<small>CTR = Clicks / Impressions<br>Engagement Rate = Interactions / Impressions</small>"+table(["Format","Impressions","Clicks","Interactions"],data.ads),
 laps:()=>select(Object.keys(data.laps))+table(["Configuration","Lap (s)","Δ vs. baseline (s)"],Object.entries(data.laps).map(([k,v])=>[k,v.toFixed(2),(v-data.laps.Baseline).toFixed(2)]))+"<small>One recorded lap per configuration.</small>"
 };
 return `<figure id="${id}"><figcaption>${titles[id]}${["orders","prices"].includes(id)?"":'<button class="zoom" aria-label="Enlarge visualization">Enlarge ⤢</button>'}</figcaption>${synthetic?`<small class="notice">Illustrative example using synthetic data. ${note}</small>`:""}${render[id]()}</figure>`;
}
function dollars(n){
 return n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
}
function prices(){
 return `<small>Educational demonstration with fictional vehicles. These are not trained model predictions.</small>
 ${table(["Vehicle","Actual","Prediction","Absolute error"],data.vehicles.map(([id,a,p])=>[id,dollars(a),dollars(p),dollars(Math.abs(a-p))]))}
 <label for="prediction">Vehicle C prediction</label>
 <input type="range" id="prediction" min="25000" max="51000" step="100" value="${data.vehicles[2][2]}">
 <output for="prediction"></output>
 <small>MAE averages absolute errors. RMSE squares each error before averaging and taking the square root. Doubling an error doubles its contribution to the absolute total but quadruples its contribution to the squared total. Try moving C toward $38,000.</small>
 <button id="restore">Reset</button>`;
}
function setupCharts(){
 const slider=document.querySelector("#prediction");
 if(slider){
 const panel=slider.closest("figure");
 slider.oninput=()=>{
 const price=Number(slider.value);
 const errors=data.vehicles.map(([,a,p],i)=>Math.abs(a-(i===2?price:p)));
 const cells=panel.querySelector("tbody").rows[2].cells;
 cells[2].textContent=dollars(price);
 cells[3].textContent=dollars(errors[2]);
 const mean=values=>values.reduce((a,b)=>a+b,0)/values.length;
 slider.setAttribute("aria-valuetext",dollars(price));
 panel.querySelector("output").textContent=`C · ${dollars(price)}　 MAE ${dollars(mean(errors))}　 RMSE ${dollars(Math.sqrt(mean(errors.map(e=>e*e))))}`;
 };
 panel.querySelector("#restore").onclick=()=>{slider.value=slider.defaultValue;slider.oninput()};
 slider.oninput();
 }
 if(document.querySelector("#orders")){
 document.querySelector("#run").onclick=()=>reconcile();
 document.querySelector("#reset").onclick=()=>reconcile(true);
 }
 document.querySelectorAll("figure select").forEach(s=>{
 const id=s.closest("figure").id;
 s.onchange=()=>{
 const i=s.selectedIndex, result=s.nextElementSibling;
 if(id==="brands")result.innerHTML=bars(data.brands.map(([v,t,p],j)=>["Brand "+"ABCDE"[j],+(100*(i?(v-p)/p:v/t)).toFixed(1),"%"]),!i);
 if(id==="ads")result.innerHTML=bars(data.ads.map(r=>[r[0],+(100*r[2+i]/r[1]).toFixed(2),"%"]));
 if(id==="laps"){
 const b=data.laps.Baseline,v=data.laps[s.value],d=b-v;
 result.textContent=`${v===Math.min(...Object.values(data.laps))?"Best lap · ":""}${v.toFixed(2)} s vs. baseline ${b.toFixed(2)} s. ${Math.abs(d).toFixed(2)} s ${d>=0?"faster":"slower"} (${Math.abs(100*d/b).toFixed(2)}% ${d>=0?"reduction":"increase"}).`;
 if(!d)result.textContent="Baseline lap · "+b.toFixed(2)+" s (0.00 s difference).";
 s.closest("figure").querySelectorAll("tbody tr").forEach((tr,j)=>tr.classList.toggle("chosen",j===i));
 }
 };
 s.onchange();
 });
}
