const key="northfield-school-calendar";
const seed=[
  {id:"EV-1",title:"Term review",category:"Academic",date:"2027-01-15",location:"Auditorium",description:"Review term progress and priorities."},
  {id:"EV-2",title:"Science fair",category:"Activity",date:"2027-01-22",location:"Gymnasium",description:"Student science projects and demonstrations."},
  {id:"EV-3",title:"Faculty meeting",category:"Meeting",date:"2027-01-28",location:"Conference room",description:"Monthly faculty planning meeting."},
  {id:"EV-4",title:"Winter break",category:"Holiday",date:"2027-02-02",location:"School-wide",description:"School closed for winter break."}
];
let events=[];try{events=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(events))events=structuredClone(seed)}catch{events=structuredClone(seed)}
let currentMonth=new Date();currentMonth.setDate(1);
let filter="all";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#calendar-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function render(){
  const year=currentMonth.getFullYear(),month=currentMonth.getMonth();
  $("#calendar-month").textContent=currentMonth.toLocaleDateString(undefined,{month:"long",year:"numeric"});
  const first=new Date(year,month,1),last=new Date(year,month+1,0),offset=first.getDay();
  const cells=[];
  for(let i=0;i<offset;i++)cells.push(null);
  for(let d=1;d<=last.getDate();d++)cells.push(new Date(year,month,d));
  $("#school-calendar-grid").innerHTML=cells.map(date=>{
    if(!date)return '<div class="calendar-day muted"></div>';
    const dateString=date.toISOString().slice(0,10);
    const dayEvents=events.filter(e=>e.date===dateString&&(filter==="all"||e.category===filter));
    return `<div class="calendar-day"><strong>${date.getDate()}</strong>${dayEvents.map(e=>`<div class="calendar-event ${e.category.toLowerCase()}">${esc(e.title)}</div>`).join("")}</div>`;
  }).join("");
}
document.querySelectorAll("[data-calendar-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.calendarFilter;document.querySelectorAll("[data-calendar-filter]").forEach(x=>x.classList.toggle("active",x===b));render()}));
$("#previous-month").addEventListener("click",()=>{currentMonth.setMonth(currentMonth.getMonth()-1);render()});
$("#next-month").addEventListener("click",()=>{currentMonth.setMonth(currentMonth.getMonth()+1);render()});
$("#create-event").addEventListener("click",()=>$("#calendar-event-dialog").showModal());
$("#calendar-event-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#calendar-event-dialog").close());
$("#calendar-event-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));events.push({...values,id:`EV-${Date.now()}`});localStorage.setItem(key,JSON.stringify(events));$("#calendar-event-dialog").close();event.target.reset();render();showToast("School event added")});
render();
