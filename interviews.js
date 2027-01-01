const key="hirepath-interviews";
let interviews=[];
try{interviews=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(interviews))interviews=[]}catch{interviews=[]}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#interview-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(key,JSON.stringify(interviews));render()}
function render(){
  const filter=$("#interview-filter").value;
  const visible=interviews.filter(i=>!filter||i.status===filter);
  $("#interview-upcoming").textContent=interviews.filter(i=>i.status==="Scheduled").length;
  $("#interview-completed").textContent=interviews.filter(i=>i.status==="Completed").length;
  $("#interview-cancelled").textContent=interviews.filter(i=>i.status==="Cancelled").length;
  $("#interview-list").innerHTML=visible.length?visible.map(i=>`<article class="interview-card"><div><strong>${esc(i.candidate)}</strong><span>${esc(i.role)}</span></div><div><strong>${esc(i.type)}</strong><span>${esc(i.format)}</span></div><div><strong>${new Date(`${i.date}T12:00:00`).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}</strong><span>${esc(i.time)}</span></div><div class="interview-actions"><span class="interview-status ${i.status.toLowerCase()}">${esc(i.status)}</span><button data-complete="${i.id}" ${i.status!=="Scheduled"?"disabled":""}>Complete</button><button class="cancel" data-cancel="${i.id}" ${i.status!=="Scheduled"?"disabled":""}>Cancel</button><button data-calendar="${i.id}">Calendar</button></div></article>`).join(""):'<p class="empty-interviews">No interviews scheduled.</p>';
}
$("#schedule-interview").addEventListener("click",()=>$("#interview-dialog").showModal());
$("#interview-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#interview-dialog").close());
$("#interview-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  interviews.unshift({id:`INT-${Date.now().toString().slice(-8)}`,candidate:$("#interview-candidate").value.trim(),role:$("#interview-role").value.trim(),type:$("#interview-type").value,date:$("#interview-date").value,time:$("#interview-time").value,format:$("#interview-format").value,notes:$("#interview-notes").value.trim(),status:"Scheduled"});
  $("#interview-dialog").close();event.target.reset();save();showToast("Interview scheduled");
});
$("#interview-filter").addEventListener("change",render);
document.addEventListener("click",event=>{
  const complete=event.target.closest("[data-complete]");
  const cancel=event.target.closest("[data-cancel]");
  const calendar=event.target.closest("[data-calendar]");
  if(complete){const i=interviews.find(x=>x.id===complete.dataset.complete);if(i){i.status="Completed";save();showToast("Interview completed")}}
  if(cancel){const i=interviews.find(x=>x.id===cancel.dataset.cancel);if(i){i.status="Cancelled";save();showToast("Interview cancelled")}}
  if(calendar){
    const i=interviews.find(x=>x.id===calendar.dataset.calendar);
    if(i){const date=i.date.replace(/-/g,"");const text=`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${date}T090000\nSUMMARY:${i.type} - ${i.candidate}\nDESCRIPTION:${i.role} - ${i.format}\nEND:VEVENT\nEND:VCALENDAR`;const url=URL.createObjectURL(new Blob([text],{type:"text/calendar"}));const link=document.createElement("a");link.href=url;link.download=`interview-${i.id}.ics`;link.click();URL.revokeObjectURL(url)}
  }
});
render();
