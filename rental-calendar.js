const fleetKey="drivewell-fleet";
const rentalsKey="drivewell-rentals";
const $=s=>document.querySelector(s);
const fleet=[{id:"VEH-101",name:"Nissan Sentra"},{id:"VEH-102",name:"Toyota RAV4"},{id:"VEH-103",name:"BMW 5 Series"},{id:"VEH-104",name:"Ford Transit"}];
let rentals=[];
try{rentals=JSON.parse(localStorage.getItem(rentalsKey)||"[]");if(!Array.isArray(rentals))rentals=[]}catch{rentals=[]}
let currentMonth=new Date();
currentMonth.setDate(1);
function showToast(message){const t=$("#calendar-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function statusForDate(vehicleId,date){
  const day=date.toISOString().slice(0,10);
  const maintenance=["2027-01-12","2027-01-13","2027-02-08","2027-02-09"];
  if(maintenance.includes(day)&&vehicleId==="VEH-101")return "Maintenance";
  return rentals.some(r=>r.vehicleId===vehicleId&&day>=r.pickup&&day<=r.returnDate)?"Reserved":"Available";
}
function renderCalendar(){
  const vehicleId=$("#calendar-vehicle").value;
  $("#calendar-month").textContent=currentMonth.toLocaleDateString(undefined,{month:"long",year:"numeric"});
  const year=currentMonth.getFullYear(),month=currentMonth.getMonth();
  const first=new Date(year,month,1),last=new Date(year,month+1,0);
  const startOffset=first.getDay();
  const days=[];
  for(let i=0;i<startOffset;i++)days.push(null);
  for(let d=1;d<=last.getDate();d++)days.push(new Date(year,month,d));
  const counts={Available:0,Reserved:0,Maintenance:0};
  $("#availability-calendar").innerHTML=days.map(date=>{
    if(!date)return '<div class="calendar-day muted"></div>';
    const status=statusForDate(vehicleId,date);
    counts[status]++;
    return `<div class="calendar-day"><strong>${date.getDate()}</strong><span class="day-status ${status.toLowerCase()}">${status}</span></div>`;
  }).join("");
  $("#calendar-available").textContent=counts.Available;
  $("#calendar-reserved").textContent=counts.Reserved;
  $("#calendar-maintenance").textContent=counts.Maintenance;
}
$("#calendar-vehicle").innerHTML=fleet.map(v=>`<option value="${v.id}">${esc(v.name)}</option>`).join("");
$("#calendar-vehicle").addEventListener("change",renderCalendar);
$("#previous-month").addEventListener("click",()=>{currentMonth.setMonth(currentMonth.getMonth()-1);renderCalendar()});
$("#next-month").addEventListener("click",()=>{currentMonth.setMonth(currentMonth.getMonth()+1);renderCalendar()});
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c])}
renderCalendar();
