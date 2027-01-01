const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const periods=[
  {time:"8:30",course:"Mathematics",teacher:"Sarah Miller",room:"Room 201",role:"Student"},
  {time:"9:30",course:"English",teacher:"James Wilson",room:"Room 105",role:"Student"},
  {time:"10:30",course:"Break",teacher:"",room:"",role:"All"},
  {time:"11:00",course:"Science",teacher:"Noah Kim",room:"Lab 2",role:"Student"},
  {time:"12:00",course:"History",teacher:"Emma Davis",room:"Room 108",role:"Student"}
];
let weekOffset=0;
function showToast(message){const t=$("#timetable-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function getWeekLabel(){
  const now=new Date();now.setDate(now.getDate()+weekOffset*7);
  const start=new Date(now);start.setDate(now.getDate()-now.getDay()+1);
  const end=new Date(start);end.setDate(start.getDate()+4);
  return `${start.toLocaleDateString(undefined,{month:"short",day:"numeric"})} – ${end.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}`;
}
function render(){
  $("#week-label").textContent=getWeekLabel();
  const role=$("#schedule-role").value;
  const days=["Monday","Tuesday","Wednesday","Thursday","Friday"];
  let html='<div class="day-label">Time</div>'+days.map(d=>`<div class="day-label">${d}</div>`).join("");
  periods.forEach((p,row)=>{
    html+=`<div class="time-label">${p.time}</div>`;
    days.forEach((day,col)=>{
      const course=col===2&&row===2?"Break":row===2?"Break":p.course;
      const teacher=course==="Break"?"":p.teacher;
      const room=course==="Break"?"":p.room;
      html+=`<div>${course==="Break"?'<div class="period-block break"><strong>Break</strong></div>':`<div class="period-block"><strong>${esc(course)}</strong><span>${esc(teacher)} · ${esc(room)}</span><button data-period="${row}-${col}" type="button">Details</button></div>`}</div>`;
    });
  });
  $("#timetable-grid").innerHTML=html;
  $("#period-count").textContent=periods.filter(p=>p.course!=="Break").length*5;
  $("#class-count").textContent=new Set(periods.filter(p=>p.course!=="Break").map(p=>p.course)).size;
  $("#conflict-count").textContent=0;
}
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-period]");
  if(!button)return;
  const [row,col]=button.dataset.period.split("-").map(Number);
  const period=periods[row],day=["Monday","Tuesday","Wednesday","Thursday","Friday"][col];
  $("#period-detail").innerHTML=`<p class="eyebrow">CLASS PERIOD</p><h2>${esc(period.course)}</h2><div class="period-detail-row"><strong>Day</strong><div>${esc(day)}</div></div><div class="period-detail-row"><strong>Time</strong><div>${esc(period.time)}</div></div><div class="period-detail-row"><strong>Teacher</strong><div>${esc(period.teacher)}</div></div><div class="period-detail-row"><strong>Room</strong><div>${esc(period.room)}</div></div>`;
  $("#period-dialog").showModal();
});
$("#previous-week").addEventListener("click",()=>{weekOffset--;render()});
$("#next-week").addEventListener("click",()=>{weekOffset++;render()});
$("#schedule-role").addEventListener("change",()=>{render();showToast(`${$("#schedule-role").value} schedule loaded`)});
$("#schedule-export").addEventListener("click",()=>{const csv="Time,Course,Teacher,Room\n"+periods.filter(p=>p.course!=="Break").map(p=>`${p.time},${p.course},${p.teacher},${p.room}`).join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="school-timetable.csv";link.click();URL.revokeObjectURL(url);showToast("Timetable exported")});
$("#period-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#period-dialog").close());
render();
