const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let appointments=[];
try{appointments=JSON.parse(localStorage.getItem("careconnect-appointments")||"[]");if(!Array.isArray(appointments))appointments=[]}catch{appointments=[]}
function showView(view){document.querySelectorAll(".patient-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-patient-view]").forEach(b=>b.classList.toggle("active",b.dataset.patientView===view));$("#patient-title").textContent=view.charAt(0).toUpperCase()+view.slice(1)}
document.querySelectorAll("[data-patient-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.patientView)));
document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.viewLink)));
$("#patient-menu").addEventListener("click",()=>$(".patient-sidebar").classList.toggle("open"));
$("#patient-upcoming").textContent=appointments.length;
const appointmentHtml=appointments.length?appointments.map(a=>`<div class="patient-row"><div><strong>${esc(a.doctorName)}</strong><small>${esc(a.specialty)} · ${esc(a.clinic)}</small></div><div><strong>${esc(a.date)}</strong><small>${esc(a.time)}</small></div></div>`).join(""):'<div class="patient-row"><div><strong>No upcoming appointments</strong><small>Book a visit to add one.</small></div></div>';
$("#patient-upcoming-list").innerHTML=appointmentHtml;
$("#patient-appointment-history").innerHTML=appointmentHtml;
$("#patient-medications").innerHTML=[["Atorvastatin","10 mg · Once daily"],["Vitamin D","1000 IU · Once daily"]].map(r=>`<div class="patient-row"><div><strong>${esc(r[0])}</strong><small>${esc(r[1])}</small></div><strong>Active</strong></div>`).join("");
$("#patient-records").innerHTML=[["Annual wellness exam","Nov 12, 2026"],["Blood test","Oct 20, 2026"],["Vaccination record","Sep 15, 2026"]].map(r=>`<div class="patient-row"><div><strong>${esc(r[0])}</strong><small>${esc(r[1])}</small></div><strong>Available</strong></div>`).join("");
$("#patient-messages").innerHTML=[["Care team","Your annual wellness summary is available."],["Dr. Sarah Miller","Please schedule a follow-up if needed."]].map(r=>`<div class="patient-row"><div><strong>${esc(r[0])}</strong><small>${esc(r[1])}</small></div></div>`).join("");
$("#patient-message-form").addEventListener("submit",event=>{event.preventDefault();const text=$("#patient-message-text").value.trim();if(!text)return;$("#patient-messages").insertAdjacentHTML("afterbegin",`<div class="patient-row"><div><strong>You</strong><small>${esc(text)}</small></div></div>`);$("#patient-message-text").value=""});
