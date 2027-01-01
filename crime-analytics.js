const reportsKey="safe-report-reports";
const casesKey="safe-report-cases";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let reports=[],cases=[];
try{reports=JSON.parse(localStorage.getItem(reportsKey)||"[]");if(!Array.isArray(reports))reports=[]}catch{reports=[]}
try{cases=JSON.parse(localStorage.getItem(casesKey)||"[]");if(!Array.isArray(cases))cases=[]}catch{cases=[]}
function showToast(message){const t=$("#analytics-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function countBy(items,key){return items.reduce((counts,item)=>{const value=item[key]||"Unknown";counts[value]=(counts[value]||0)+1;return counts},{})}
function distribution(container,counts,total){
  $(container).innerHTML=Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([label,count])=>`<div class="distribution-row"><div><strong>${esc(label)}</strong><small>${count} · ${total?Math.round(count/total*100):0}%</small></div><div class="distribution-bar"><span style="width:${total?count/total*100:0}%"></span></div></div>`).join("")||'<p style="padding:20px">No data available.</p>';
}
function render(){
  const open=cases.filter(c=>["Assigned","Under investigation","Pending review"].includes(c.status)).length;
  const high=cases.filter(c=>c.priority==="High").length;
  const closed=cases.filter(c=>c.status==="Closed").length;
  $("#analytics-total").textContent=reports.length;
  $("#analytics-open").textContent=open;
  $("#analytics-high").textContent=high;
  $("#analytics-closure").textContent=`${reports.length?Math.round(closed/reports.length*100):0}%`;
  const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const counts=months.map((_,i)=>reports.filter(r=>new Date(r.submittedAt).getMonth()===i).length);
  const max=Math.max(...counts,1);
  $("#trend-chart").innerHTML=months.map((month,i)=>`<i style="height:${Math.max(8,counts[i]/max*100)}%"><span>${month}</span></i>`).join("");
  distribution("#incident-mix",countBy(reports,"incidentType"),reports.length);
  distribution("#status-distribution",countBy(cases,"status"),cases.length);
  distribution("#priority-distribution",countBy(cases,"priority"),cases.length);
}
$("#analytics-period").addEventListener("change",()=>{showToast(`Analytics updated for ${$("#analytics-period").selectedOptions[0].text}`)});
$("#analytics-export").addEventListener("click",()=>{
  const rows=[["Reference","Incident","Location","Status","Priority"],...cases.map(c=>[c.reference,c.incidentType,c.location,c.status,c.priority])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="investigative-analytics.csv";link.click();URL.revokeObjectURL(url);showToast("Analytics exported");
});
render();
