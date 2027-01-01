const doctors=[
  {id:"DOC-101",name:"Dr. Sarah Miller",specialty:"Cardiology",clinic:"Central Heart Clinic",rating:4.9,experience:"12 years",availability:"Available tomorrow",imageInitials:"SM"},
  {id:"DOC-102",name:"Dr. James Wilson",specialty:"General Medicine",clinic:"Northfield Medical",rating:4.8,experience:"10 years",availability:"Available today",imageInitials:"JW"},
  {id:"DOC-103",name:"Dr. Maya Patel",specialty:"Dermatology",clinic:"ClearSkin Center",rating:4.7,experience:"8 years",availability:"Available Friday",imageInitials:"MP"},
  {id:"DOC-104",name:"Dr. Noah Kim",specialty:"Neurology",clinic:"Central Neurology",rating:4.9,experience:"15 years",availability:"Available Monday",imageInitials:"NK"},
  {id:"DOC-105",name:"Dr. Olivia Brown",specialty:"Pediatrics",clinic:"Family Health Center",rating:4.8,experience:"9 years",availability:"Available tomorrow",imageInitials:"OB"},
  {id:"DOC-106",name:"Dr. Ethan Davis",specialty:"Orthopedics",clinic:"Motion Care Clinic",rating:4.6,experience:"11 years",availability:"Available Wednesday",imageInitials:"ED"}
];
let appointments=[];
try{appointments=JSON.parse(localStorage.getItem("careconnect-appointments")||"[]");if(!Array.isArray(appointments))appointments=[]}catch{appointments=[]}
let specialty="",query="",sort="featured";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#hospital-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderDoctors(){
  let list=doctors.filter(d=>(!specialty||d.specialty===specialty)&&(!query||`${d.name} ${d.specialty} ${d.clinic}`.toLowerCase().includes(query)));
  if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
  if(sort==="available")list.sort((a,b)=>a.availability.localeCompare(b.availability));
  $("#doctor-grid").innerHTML=list.map(d=>`<article class="doctor-card"><div class="doctor-card-header"><div class="doctor-avatar">${esc(d.imageInitials)}</div><div><h3>${esc(d.name)}</h3><p>${esc(d.specialty)} · ${esc(d.experience)}</p></div></div><div class="rating">★ ${d.rating} · ${esc(d.clinic)}</div><div class="availability">${esc(d.availability)}</div><button data-doctor="${d.id}">Book appointment</button></article>`).join("");
  $("#doctor-empty").hidden=list.length>0;
  $("#doctors-heading").textContent=specialty||query?"Matching doctors":"Doctors available this week";
}
function openBooking(id){
  const doctor=doctors.find(d=>d.id===id);
  $("#booking-content").innerHTML=`<p class="eyebrow">BOOK APPOINTMENT</p><h2>${esc(doctor.name)}</h2><div class="booking-summary"><h3>${esc(doctor.specialty)}</h3><p>${esc(doctor.clinic)} · ${esc(doctor.availability)}</p></div><form id="booking-form" class="booking-form"><label>Full name<input id="patient-name" autocomplete="name" required></label><label>Email address<input id="patient-email" type="email" autocomplete="email" required></label><label>Appointment date<input id="appointment-date" type="date" required></label><label>Time<select id="appointment-time"><option>9:00 AM</option><option>10:30 AM</option><option>1:00 PM</option><option>2:30 PM</option><option>4:00 PM</option></select></label><label class="full">Reason for visit<textarea id="appointment-reason" required></textarea></label><p class="full">Demo only. Do not enter real medical information.</p><button class="full" type="submit">Confirm appointment</button></form>`;
  $("#booking-form").addEventListener("submit",event=>{event.preventEventDefault();const appointment={id:`APT-${Date.now().toString().slice(-8)}`,doctorId:doctor.id,doctorName:doctor.name,specialty:doctor.specialty,clinic:doctor.clinic,patient:$("#patient-name").value.trim(),email:$("#patient-email").value.trim(),date:$("#appointment-date").value,time:$("#appointment-time").value,reason:$("#appointment-reason").value.trim(),status:"Confirmed"};appointments.unshift(appointment);localStorage.setItem("careconnect-appointments",JSON.stringify(appointments));$("#booking-dialog").close();renderAppointments();showToast("Appointment confirmed")});
  $("#booking-dialog").showModal();
}
function renderAppointments(){
  $("#appointment-list").innerHTML=appointments.length?appointments.map(a=>`<article class="appointment-item"><h3>${esc(a.doctorName)}</h3><p>${esc(a.specialty)} · ${esc(a.clinic)}</p><p>${esc(a.date)} · ${esc(a.time)}</p><p>Patient: ${esc(a.patient)}</p><strong>${esc(a.status)} · ${esc(a.id)}</strong></article>`).join(""):'<p class="empty-appointments">No appointments yet.</p>';
}
function openAppointments(){renderAppointments();$("#appointment-drawer").classList.add("open");$("#appointment-drawer").setAttribute("aria-hidden","false");$("#hospital-overlay").classList.add("show")}
function closeAppointments(){ $("#appointment-drawer").classList.remove("open");$("#appointment-drawer").setAttribute("aria-hidden","true");$("#hospital-overlay").classList.remove("show") }
$("#doctor-search-form").addEventListener("submit",event=>{event.preventDefault();specialty=$("#doctor-specialty").value;query=$("#doctor-query").value.trim().toLowerCase();renderDoctors();document.querySelector("#specialists").scrollIntoView({behavior:"smooth"})});
$("#doctor-sort").addEventListener("change",event=>{sort=event.target.value;renderDoctors()});
$("#doctor-grid").addEventListener("click",event=>{const button=event.target.closest("[data-doctor]");if(button)openBooking(button.dataset.doctor)});
$("#view-appointments").addEventListener("click",openAppointments);
$("#close-appointments").addEventListener("click",closeAppointments);
$("#hospital-overlay").addEventListener("click",closeAppointments);
$("#booking-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#booking-dialog").close());
$("#hospital-signin").addEventListener("click",()=>showToast("Demo patient sign-in is available."));
renderDoctors();renderAppointments();
