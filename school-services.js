const key="northfield-service-requests";
const seed=[
  {id:"REQ-101",title:"Projector not working",category:"IT support",priority:"High",location:"Room 201",description:"Projector does not display from the classroom computer.",status:"Open",createdAt:"2027-01-08T09:15:00"},
  {id:"REQ-102",title:"Hallway light replacement",category:"Maintenance",priority:"Normal",location:"West hallway",description:"Replace a flickering hallway light.",status:"In progress",createdAt:"2027-01-07T14:30:00"},
  {id:"REQ-103",title:"Student center table repair",category:"Facilities",priority:"Normal",location:"Student center",description:"Repair a loose table leg.",status:"Completed",createdAt:"2027-01-06T11:00:00"}
];
let requests=[];try{requests=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(requests))requests=structuredClone(seed)}catch{requests=structuredClone(seed)}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#service-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(key,JSON.stringify(requests));render()}
function render(){
  const filter=$("#request-status-filter").value;
  const visible=requests.filter(r=>!filter||r.status===filter);
  $("#open-request-count").textContent=requests.filter(r=>r.status==="Open").length;
  $("#progress-request-count").textContent=requests.filter(r=>r.status==="In progress").length;
  $("#completed-request-count").textContent=requests.filter(r=>r.status==="Completed").length;
  $("#service-request-list").innerHTML=visible.length?visible.map(r=>`<article class="service-request"><div><strong>${esc(r.title)}</strong><span>${esc(r.category)} · ${esc(r.location)}</span></div><div><strong>${esc(r.priority)}</strong><span>Submitted ${new Date(r.createdAt).toLocaleDateString()}</span></div><div><span class="request-status ${r.status==="In progress"?"progress":r.status==="Completed"?"completed":""}">${esc(r.status)}</span></div><div class="request-actions"><button data-progress="${r.id}">Update</button><button data-complete="${r.id}" ${r.status==="Completed"?"disabled":""}>Complete</button></div></article>`).join(""):'<p class="empty-requests">No service requests found.</p>';
}
$("#new-service-request").addEventListener("click",()=>$("#service-request-dialog").showModal());
$("#service-request-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#service-request-dialog").close());
$("#service-request-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));requests.unshift({...values,id:`REQ-${Date.now()}`,status:"Open",createdAt:new Date().toISOString()});save();$("#service-request-dialog").close();event.target.reset();showToast("Service request submitted")});
$("#request-status-filter").addEventListener("change",render);
document.addEventListener("click",event=>{
  const progress=event.target.closest("[data-progress]");
  const complete=event.target.closest("[data-complete]");
  if(progress){const r=requests.find(x=>x.id===progress.dataset.progress);if(r){r.status=r.status==="Open"?"In progress":"Open";save();showToast("Request status updated")}}
  if(complete){const r=requests.find(x=>x.id===complete.dataset.complete);if(r){r.status="Completed";save();showToast("Request completed")}}
});
render();
