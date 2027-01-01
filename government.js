const services=[
  {id:"birth",icon:"♧",name:"Birth certificate",category:"Identity",description:"Apply for or request a certified copy of a birth certificate.",requirements:"Government-issued identification and supporting documents.",fee:"$20"},
  {id:"passport",icon:"▤",name:"Passport application",category:"Travel",description:"Apply for a first-time or renewed passport.",requirements:"Proof of identity, photographs, and citizenship documents.",fee:"$130"},
  {id:"business",icon:"▦",name:"Business registration",category:"Business",description:"Register a new business or update existing registration details.",requirements:"Business name, owner information, and address.",fee:"$75"},
  {id:"benefits",icon:"◇",name:"Social benefits",category:"Support",description:"Start or update an application for social support benefits.",requirements:"Identity, residence, income, and household information.",fee:"Free"},
  {id:"permit",icon:"⌂",name:"Building permit",category:"Planning",description:"Submit plans and apply for a building or renovation permit.",requirements:"Property address, plans, contractor, and permit information.",fee:"Varies"},
  {id:"license",icon:"▣",name:"Professional license",category:"Licensing",description:"Apply for or renew a professional occupational license.",requirements:"Qualifications, identification, and professional details.",fee:"Varies"}
];
let applications=[];
try{applications=JSON.parse(localStorage.getItem("national-service-applications")||"[]");if(!Array.isArray(applications))applications=[]}catch{applications=[]}
let selectedService=null;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#government-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderServices(query=""){
  const filtered=services.filter(s=>`${s.name} ${s.category} ${s.description}`.toLowerCase().includes(query));
  $("#service-grid").innerHTML=filtered.map(s=>`<article class="service-card"><div class="service-icon" aria-hidden="true">${s.icon}</div><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p><button data-service="${s.id}">Start application</button></article>`).join("");
  $("#no-services").hidden=filtered.length>0;
}
function openApplication(id){
  selectedService=services.find(s=>s.id===id);
  $("#application-content").innerHTML=`<p class="eyebrow">NEW APPLICATION</p><h2>${esc(selectedService.name)}</h2><p>${esc(selectedService.description)}</p><p><strong>Application fee:</strong> ${esc(selectedService.fee)}</p><p><strong>Typical requirements:</strong> ${esc(selectedService.requirements)}</p><form id="application-form" class="application-form"><label>Full name<input name="name" autocomplete="name" required></label><label>Email address<input name="email" type="email" autocomplete="email" required></label><label>Phone number<input name="phone" type="tel" autocomplete="tel" required></label><label>Application type<select name="applicationType"><option>New application</option><option>Renewal</option><option>Replacement</option></select></label><label class="full">Additional information<textarea name="details" placeholder="Provide only demo information"></textarea></label><p class="full"><strong>Demo notice:</strong> No real information is submitted.</p><button class="full" type="submit">Submit demo application</button></form>`;
  $("#application-form").addEventListener("submit",submitApplication);
  $("#application-dialog").showModal();
}
function submitApplication(event){
  event.preventEventDefault();
  const values=Object.fromEntries(new FormData(event.target));
  const reference=`NS-2027-${String(Date.now()).slice(-6)}`;
  const application={reference,serviceId:selectedService.id,serviceName:selectedService.name,status:"Submitted",submittedAt:new Date().toISOString(),email:values.email,name:values.name};
  applications.unshift(application);
  localStorage.setItem("national-service-applications",JSON.stringify(applications));
  $("#application-dialog").close();
  showToast(`Application submitted: ${reference}`);
}
function trackApplication(event){
  event.preventEventDefault();
  const reference=$("#tracking-reference").value.trim().toUpperCase();
  const email=$("#tracking-email").value.trim().toLowerCase();
  const application=applications.find(a=>a.reference===reference&&a.email.toLowerCase()==email);
  const result=$("#tracking-result");
  result.hidden=false;
  if(!application){
    result.innerHTML="<h3>Application not found</h3><p>Check the reference and email address. Demo applications are stored in this browser only.</p>";
    result.style.borderLeftColor="#c42b1c";
    return;
  }
  result.style.borderLeftColor="#087a55";
  result.innerHTML=`<h3>${esc(application.serviceName)}</h3><p><strong>Reference:</strong> ${esc(application.reference)}</p><p><strong>Status:</strong> ${esc(application.status)}</p><p>Submitted ${new Date(application.submittedAt).toLocaleString()}</p><div class="tracking-status"><span></span><span></span><span></span></div>`;
}
$("#service-search-form").addEventListener("submit",event=>{event.preventEventDefault();renderServices($("#service-search").value.trim().toLowerCase());document.querySelector("#services").scrollIntoView({behavior:"smooth"})});
$("#view-all-services").addEventListener("click",()=>{renderServices();$("#service-search").value=""});
$("#service-grid").addEventListener("click",event=>{const button=event.target.closest("[data-service]");if(button)openApplication(button.dataset.service)});
$("#tracking-form").addEventListener("submit",trackApplication);
$("#government-signin").addEventListener("click",()=>$("#signin-dialog").showModal());
document.querySelectorAll(".dialog-close").forEach(button=>button.addEventListener("click",()=>button.closest("dialog").close()));
$("#signin-form").addEventListener("submit",event=>{event.preventEventDefault();$("#signin-dialog").close();showToast("Demo sign-in complete")});
document.querySelectorAll("[data-help]").forEach(button=>button.addEventListener("click",()=>showToast(`${button.dataset.help.charAt(0).toUpperCase()+button.dataset.help.slice(1)} information is available in the public help centre.`)));
renderServices();
