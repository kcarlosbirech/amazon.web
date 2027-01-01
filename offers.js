const key="hirepath-offers";
let offers=[];
try{offers=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(offers))offers=[]}catch{offers=[]}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toLocaleString()}`;
function showToast(message){const t=$("#offers-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(key,JSON.stringify(offers));render()}
function render(){
  const filter=$("#offer-filter").value;
  const visible=offers.filter(o=>!filter||o.status===filter);
  $("#offer-sent").textContent=offers.filter(o=>o.status==="Sent").length;
  $("#offer-accepted").textContent=offers.filter(o=>o.status==="Accepted").length;
  $("#offer-pending").textContent=offers.filter(o=>o.status==="Sent").length;
  const tasks=offers.flatMap(o=>o.tasks||[]);
  $("#offer-onboarding").textContent=`${tasks.length?Math.round(tasks.filter(t=>t.done).length/tasks.length*100):0}%`;
  $("#offer-list").innerHTML=visible.length?visible.map(o=>`<article class="offer-card"><div><strong>${esc(o.candidate)}</strong><span>${esc(o.role)}</span></div><div><strong>${money(o.salary)}</strong><span>Starts ${new Date(`${o.startDate}T12:00:00`).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}</span></div><div><span class="offer-status ${o.status.toLowerCase()}">${esc(o.status)}</span><span>${(o.tasks||[]).filter(t=>t.done).length}/${(o.tasks||[]).length} onboarding tasks</span></div><div class="offer-actions"><button data-onboarding="${o.id}">Onboarding</button><button data-accept="${o.id}" ${o.status==="Accepted"?"disabled":""}>Accept</button></div></article>`).join(""):'<p class="empty-offers">No offers found.</p>';
}
$("#create-offer").addEventListener("click",()=>$("#offer-dialog").showModal());
$("#offer-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#offer-dialog").close());
$("#offer-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  offers.unshift({id:`OFF-${Date.now().toString().slice(-8)}`,candidate:$("#offer-candidate").value.trim(),role:$("#offer-role").value.trim(),startDate:$("#offer-start").value,salary:Number($("#offer-salary").value),status:$("#offer-status").value,tasks:[{name:"Complete personal details",done:false},{name:"Sign employment documents",done:false},{name:"Submit tax forms",done:false},{name:"Complete benefits enrollment",done:false}]});
  $("#offer-dialog").close();event.target.reset();save();showToast("Offer saved");
});
$("#offer-filter").addEventListener("change",render);
document.addEventListener("click",event=>{
  const accept=event.target.closest("[data-accept]");
  const onboarding=event.target.closest("[data-onboarding]");
  if(accept){const offer=offers.find(o=>o.id===accept.dataset.accept);if(offer){offer.status="Accepted";save();showToast("Offer accepted")}}
  if(onboarding){
    const offer=offers.find(o=>o.id===onboarding.dataset.onboarding);
    if(!offer)return;
    const done=offer.tasks.filter(t=>t.done).length;
    $("#onboarding-content").innerHTML=`<p class="eyebrow">ONBOARDING</p><h2>${esc(offer.candidate)}</h2><p>${esc(offer.role)} · Starts ${esc(offer.startDate)}</p><div class="onboarding-progress"><span style="width:${offer.tasks.length?done/offer.tasks.length*100:0}%"></span></div>${offer.tasks.map((t,i)=>`<label class="onboarding-task"><input type="checkbox" data-task="${i}" ${t.done?"checked":""}>${esc(t.name)}</label>`).join("")}`;
    $("#onboarding-content").querySelectorAll("[data-task]").forEach(input=>input.addEventListener("change",()=>{offer.tasks[Number(input.dataset.task)].done=input.checked;save();showToast("Onboarding updated")}));
    $("#onboarding-dialog").showModal();
  }
});
$("#onboarding-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#onboarding-dialog").close());
render();
