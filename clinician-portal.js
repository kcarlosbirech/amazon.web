const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const patients=[{id:"PT-1042",name:"Alex Morgan",age:34,reason:"Routine cardiac follow-up",status:"Waiting"},{id:"PT-1043",name:"Emma Johnson",age:16,reason:"Blood pressure review",status:"Checked in"},{id:"PT-1044",name:"Noah Williams",age:41,reason:"Consultation",status:"Scheduled"}];
function showToast(message){const t=$("#clinician-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showView(view){document.querySelectorAll(".clinician-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-clinician-view]").forEach(b=>b.classList.toggle("active",b.dataset.clinicianView===view));$("#clinician-title").textContent=view.charAt(0).toUpperCase()+view.slice(1)}
function renderPatients(query=""){
  $("#clinician-patient-list").innerHTML=patients.filter(p=>`${p.name} ${p.id} ${p.reason}`.toLowerCase().includes(query)).map(p=>`<div class="patient-row"><div><strong>${esc(p.name)}</strong><small>${esc(p.id)} · ${p.age} years · ${esc(p.reason)}</small></div><div><strong>${esc(p.status)}</strong><button data-note="${esc(p.name)}">Open note</button></div></div>`).join("");
}
document.querySelectorAll("[data-clinician-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.clinicianView)));
$("#clinician-menu").addEventListener("click",()=>$(".clinician-sidebar").classList.toggle("open"));
const schedule=[["9:00 AM","Alex Morgan","Routine cardiac follow-up"],["10:30 AM","Emma Johnson","Blood pressure review"],["1:00 PM","Noah Williams","Consultation"]];
const scheduleHtml=schedule.map(r=>`<div class="appointment-row"><div><strong>${esc(r[1])}</strong><small>${esc(r[2])}</small></div><strong>${esc(r[0])}</strong></div>`).join("");
$("#clinician-today").innerHTML=scheduleHtml;
$("#clinician-schedule").innerHTML=scheduleHtml;
renderPatients();
$("#patient-search").addEventListener("input",event=>renderPatients(event.target.value.trim().toLowerCase()));
$("#clinician-message-list").innerHTML=[["Care team","Patient follow-up reminders are ready."],["Alex Morgan","Thank you for the visit summary."]].map(r=>`<div class="message-row"><div><strong>${esc(r[0])}</strong><p>${esc(r[1])}</p></div></div>`).join("");
$("#clinician-message-form").addEventListener("submit",event=>{event.preventEventDefault();const text=$("#clinician-message-text").value.trim();if(!text)return;$("#clinician-message-list").insertAdjacentHTML("afterbegin",`<div class="message-row"><div><strong>Dr. Sarah Miller</strong><p>${esc(text)}</p></div></div>`);$("#clinician-message-text").value=""});
document.addEventListener("click",event=>{const note=event.target.closest("[data-note]");if(note){$("#clinical-note-patient").value=note.dataset.note;$("#clinical-note-dialog").showModal()}});
$("#clinical-note-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#clinical-note-dialog").close());
$("#clinical-note-form").addEventListener("submit",event=>{event.preventEventDefault();$("#clinical-note-dialog").close();event.target.reset();showToast("Clinical note saved")});
