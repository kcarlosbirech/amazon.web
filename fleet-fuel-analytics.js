const key="fleetops-data";
let data;
try{data=JSON.parse(localStorage.getItem(key)||"null")||{vehicles:[],fuel:[]}}catch{data={vehicles:[],fuel:[]}}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toFixed(2)}`;
function showToast(message){const t=$("#fuel-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function vehicleName(id){return data.vehicles.find(v=>v.id===id)?.name||"Unknown vehicle"}
function render(){
  const totalCost=data.fuel.reduce((n,f)=>n+Number(f.cost),0);
  const totalLiters=data.fuel.reduce((n,f)=>n+Number(f.liters),0);
  const averageLiter=totalLiters?totalCost/totalLiters:0;
  const odometer=data.vehicles.reduce((n,v)=>n+Number(v.odometer),0);
  $("#fuel-analytics-cost").textContent=money(totalCost);
  $("#fuel-analytics-liters").textContent=`${totalLiters.toLocaleString()} L`;
  $("#fuel-average-liter").textContent=money(averageLiter);
  $("#fuel-cost-km").textContent=odometer?money(totalCost/odometer):"$0.00";
  const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const values=months.map((_,i)=>data.fuel.filter(f=>new Date(`${f.date}T12:00:00`).getMonth()===i).reduce((n,f)=>n+Number(f.cost),0));
  const max=Math.max(...values,1);
  $("#fuel-chart").innerHTML=months.map((m,i)=>`<i style="height:${Math.max(8,values[i]/max*100)}%"><span>${m}</span></i>`).join("");
  const costs=data.vehicles.map(v=>({name:v.name,cost:data.fuel.filter(f=>f.vehicleId===v.id).reduce((n,f)=>n+Number(f.cost),0)})).sort((a,b)=>b.cost-a.cost);
  const maxCost=Math.max(...costs.map(c=>c.cost),1);
  $("#vehicle-fuel-breakdown").innerHTML=costs.length?costs.map(c=>`<div class="fuel-row"><div><strong>${esc(c.name)}</strong><small>${money(c.cost)}</small></div><div class="fuel-bar"><span style="width:${c.cost/maxCost*100}%"></span></div></div>`).join(""):'<p style="padding:20px">No fuel data.</p>';
}
$("#fuel-period").addEventListener("change",()=>showToast(`Fuel report updated for ${$("#fuel-period").selectedOptions[0].text}`));
$("#export-fuel").addEventListener("click",()=>{
  const rows=[["Vehicle","Date","Liters","Cost","Odometer"],...data.fuel.map(f=>[vehicleName(f.vehicleId),f.date,f.liters,f.cost,f.odometer])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="fleet-fuel-report.csv";link.click();URL.revokeObjectURL(url);showToast("Fuel report exported");
});
render();
