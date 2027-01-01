const fleetKey="fleetops-data";
let data;
try{data=JSON.parse(localStorage.getItem(fleetKey)||"null")||{vehicles:[],maintenance:[]}}catch{data={vehicles:[],maintenance:[]}}
let currentMonth=new Date();currentMonth.setDate(1);
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#maintenance-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function vehicleName(id){return data.vehicles.find(v=>v.id===id)?.name||"Unknown vehicle"}
function save(){localStorage.setItem(fleetKey,JSON.stringify(data));render()}
function render(){
  const year=currentMonth.getFullYear(),month=currentMonth.getMonth();
  $("#maintenance-month").textContent=currentMonth.toLocaleDateString(undefined,{month:"long",year:"numeric"});
  const first=new Date(year,month,1),last=new Date(year,month+1,0);
  const cells=[];
  for(let i=0;i<first.getDay();i++)cells.push(null);
  for(let d=1;d<=last.getDate();d++)cells.push(new Date(year,month,d));
  $("#maintenance-calendar").innerHTML=cells.map(date=>{
    if(!date)return '<div class="maintenance-day muted"></div>';
    const dateString=date.toISOString().slice(0,10);
    const records=data.maintenance.filter(m=>m.date===dateString);
    return `<div class="maintenance-day"><strong>${date.getDate()}</strong>${records.map(m=>`<div class="maintenance-event ${m.status==="In progress"?"progress":m.status==="Completed"?"completed":""}">${esc(vehicleName(m.vehicleId))}: ${esc(m.service)}</div>`).join("")}</div>`;
  }).join("");
  $("#scheduled-count").textContent=data.maintenance.filter(m=>m.status==="Scheduled").length;
  $("#progress-count").textContent=data.maintenance.filter(m=>m.status==="In progress").length;
  $("#completed-count").textContent=data.maintenance.filter(m=>m.status==="Completed").length;
}
$("#schedule-maintenance").addEventListener("click",()=>{
  $("#maintenance-vehicle").innerHTML=data.vehicles.map(v=>`<option value="${v.id}">${esc(v.name)} · ${esc(v.plate)}</option>`).join("");
  $("#maintenance-calendar-dialog").showModal();
});
$("#maintenance-calendar-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#maintenance-calendar-dialog").close());
$("#maintenance-calendar-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  data.maintenance.push({id:`MNT-${Date.now()}`,vehicleId:$("#maintenance-vehicle").value,service:$("#maintenance-service").value.trim(),date:$("#maintenance-date").value,status:$("#maintenance-status").value,cost:0,odometer:0});
  save();
  $("#maintenance-calendar-dialog").close();
  event.target.reset();
  showToast("Maintenance scheduled");
});
$("#previous-month").addEventListener("click",()=>{currentMonth.setMonth(currentMonth.getMonth()-1);render()});
$("#next-month").addEventListener("click",()=>{currentMonth.setMonth(currentMonth.getMonth()+1);render()});
render();
