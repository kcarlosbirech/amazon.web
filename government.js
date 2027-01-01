const services=[
  {id:"birth",icon:"♧",name:"Birth certificate",category:"Identity",description:"Apply for or request a certified copy of a birth certificate.",requirements:"Government-issued identification and supporting documents.",fee:"$20",processing:"5-10 business days",eligibility:"Applicants or authorized representatives"},
  {id:"passport",icon:"▤",name:"Passport application",category:"Travel",description:"Apply for a first-time or renewed passport.",requirements:"Proof of identity, photographs, and citizenship documents.",fee:"$130",processing:"10-15 business days",eligibility:"Citizens meeting identity requirements"},
  {id:"business",icon:"▦",name:"Business registration",category:"Business",description:"Register a new business or update existing registration details.",requirements:"Business name, owner information, and address.",fee:"$75",processing:"3-5 business days",eligibility:"New and existing business owners"},
  {id:"benefits",icon:"◇",name:"Social benefits",category:"Support",description:"Start or update an application for social support benefits.",requirements:"Identity, residence, income, and household information.",fee:"Free",processing:"10-20 business days",eligibility:"Residents meeting program criteria"},
  {id:"permit",icon:"⌂",name:"Building permit",category:"Planning",description:"Submit plans and apply for a building or renovation permit.",requirements:"Property address, plans, contractor, and permit information.",fee:"Varies",processing:"15-30 business days",eligibility:"Property owners and authorized contractors"},
  {id:"license",icon:"▣",name:"Professional license",category:"Licensing",description:"Apply for or renew a professional occupational license.",requirements:"Qualifications, identification, and professional details.",fee:"Varies",processing:"7-14 business days",eligibility:"Qualified professionals"}
];
let applications=[];
let savedServiceIds=[];
try{applications=JSON.parse(localStorage.getItem("national-service-applications")||"[]");if(!Array.isArray(applications))applications=[]}catch{applications=[]}
try{savedServiceIds=JSON.parse(localStorage.getItem("national-service-saved")||"[]");if(!Array.isArray(savedServiceIds))savedServiceIds=[]}catch{savedServiceIds=[]}
let applicationDrafts=[];
try{applicationDrafts=JSON.parse(localStorage.getItem("national-service-drafts")||"[]");if(!Array.isArray(applicationDrafts))applicationDrafts=[]}catch{applicationDrafts=[]}
let governmentNotifications=[];
try{governmentNotifications=JSON.parse(localStorage.getItem("national-service-notifications")||"[]");if(!Array.isArray(governmentNotifications))governmentNotifications=[]}catch{governmentNotifications=[]}
let trackingAlertReferences=[];
try{trackingAlertReferences=JSON.parse(localStorage.getItem("national-service-tracking-alerts")||"[]");if(!Array.isArray(trackingAlertReferences))trackingAlertReferences=[]}catch{trackingAlertReferences=[]}
let selectedService=null;
let activeCategory="all";
let savedOnly=false;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#government-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderServices(query=""){
  const filtered=services.filter(s=>{
    const matchesCategory=activeCategory==="all"||s.category===activeCategory;
    const matchesQuery=`${s.name} ${s.category} ${s.description}`.toLowerCase().includes(query);
    const matchesSaved=!savedOnly||savedServiceIds.includes(s.id);
    return matchesCategory&&matchesQuery&&matchesSaved;
  });
  $("#service-grid").innerHTML=filtered.map(s=>{
    const saved=savedServiceIds.includes(s.id);
    return `<article class="service-card"><div class="service-icon" aria-hidden="true">${s.icon}</div><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p><dl class="service-facts"><div><dt>Fee</dt><dd>${esc(s.fee)}</dd></div><div><dt>Processing</dt><dd>${esc(s.processing)}</dd></div></dl><div class="service-card-actions"><button data-service="${s.id}">View and apply</button><button class="save-service ${saved?"saved":""}" data-save="${s.id}" type="button" aria-label="${saved?"Remove saved service":"Save service"}">${saved?"★":"☆"}</button></div></article>`;
  }).join("");
  $("#no-services").hidden=filtered.length>0;
  $("#catalog-count").textContent=`${filtered.length} service${filtered.length===1?"":"s"} available`;
  $("#saved-count").textContent=savedServiceIds.length;
}
function openApplication(id){
  selectedService=services.find(s=>s.id===id);
  $("#application-content").innerHTML=`<p class="eyebrow">SERVICE DETAILS</p><h2>${esc(selectedService.name)}</h2><p>${esc(selectedService.description)}</p><dl class="application-facts"><div><dt>Application fee</dt><dd>${esc(selectedService.fee)}</dd></div><div><dt>Processing time</dt><dd>${esc(selectedService.processing)}</dd></div><div><dt>Eligibility</dt><dd>${esc(selectedService.eligibility)}</dd></div></dl><h3>Before you apply</h3><ul class="requirements-list"><li>${esc(selectedService.requirements)}</li><li>Confirm all names and dates match your supporting documents.</li><li>Have a valid email address for application updates.</li></ul><h3>Application steps</h3><ol class="application-steps"><li>Review eligibility and requirements.</li><li>Complete the application form.</li><li>Submit and save your reference number.</li></ol><form id="application-form" class="application-form"><label>Full name<input name="name" autocomplete="name" required></label><label>Email address<input name="email" type="email" autocomplete="email" required></label><label>Phone number<input name="phone" type="tel" autocomplete="tel" required></label><label>Application type<select name="applicationType"><option>New application</option><option>Renewal</option><option>Replacement</option></select></label><label class="full">Supporting document<input name="document" type="file" accept=".pdf,.jpg,.jpeg,.png" required></label><p class="full document-help">Demo only: PDF, JPG, or PNG. Maximum 5 MB.</p><div id="document-checklist" class="document-checklist full"><h3>Document checklist</h3><div class="document-checklist-item"><div><strong>Supporting identification</strong><small class="document-name">No document selected</small></div><span class="document-status">Required</span></div></div><label class="full">Additional information<textarea name="details" placeholder="Provide only demo information"></textarea></label><p class="full"><strong>Demo notice:</strong> No real information is submitted.</p><div class="form-actions full"><button id="save-draft" type="button">Save draft</button><button type="submit">Submit demo application</button></div></form>`;
  const draft=applicationDrafts.find(d=>d.serviceId===selectedService.id);
  if(draft){
    Object.keys(draft.values||{}).forEach(key=>{
      if($("#application-form").elements[key])$("#application-form").elements[key].value=draft.values[key];
    });
  }
  $("#application-form").addEventListener("submit",submitApplication);
  $("#application-form").addEventListener("input",updateApplicationSummary);
  $("#save-draft").addEventListener("click",saveApplicationDraft);
  $("#application-form").elements.document.addEventListener("change",event=>{validateDocument(event);updateDocumentChecklist()});
  $("#application-dialog").showModal();
  updateApplicationSummary();
  updateDocumentChecklist();
}
function updateDocumentChecklist(){
  const checklist=$("#document-checklist");
  const file=$("#application-form")?.elements.document.files[0];
  if(!checklist)return;
  const status=checklist.querySelector(".document-status");
  status.textContent=file?"Ready":"Required";
  status.classList.toggle("complete",Boolean(file));
  const name=checklist.querySelector(".document-name");
  name.textContent=file?file.name:"No document selected";
  updateCompletionIndicator();
}
function updateApplicationSummary(){
  const form=$("#application-form");
  if(!form)return;
  const name=form.elements.name.value.trim();
  const email=form.elements.email.value.trim();
  const type=form.elements.applicationType.value;
  const existing=form.querySelector(".application-summary");
  if(existing)existing.remove();
  if(!name&&!email)return;
  const summary=document.createElement("section");
  summary.className="application-summary";
  summary.innerHTML=`<h3>Review summary</h3><dl><div><dt>Applicant</dt><dd>${esc(name||"Not entered")}</dd></div><div><dt>Email</dt><dd>${esc(email||"Not entered")}</dd></div><div><dt>Application type</dt><dd>${esc(type)}</dd></div><div><dt>Service</dt><dd>${esc(selectedService.name)}</dd></div></dl>`;
  form.insertBefore(summary,form.querySelector(".form-actions"));
  updateCompletionIndicator();
}
function updateCompletionIndicator(){
  const form=$("#application-form");
  if(!form)return;
  let indicator=form.querySelector(".completion-indicator");
  if(!indicator){
    indicator=document.createElement("p");
    indicator.className="completion-indicator";
    form.insertBefore(indicator,form.querySelector(".form-actions"));
  }
  const requiredFields=["name","email","phone","document"];
  const complete=requiredFields.filter(name=>{
    if(name==="document")return form.elements[name].files.length>0;
    return form.elements[name].value.trim().length>0;
  }).length;
  indicator.textContent=`Form completion: ${complete} of ${requiredFields.length} required items ready`;
  indicator.setAttribute("aria-live","polite");
}
function validateDocument(event){
  const file=event.target.files[0];
  if(!file)return;
  const allowed=["application/pdf","image/jpeg","image/png"];
  if(!allowed.includes(file.type)||file.size>5*1024*1024){
    event.target.value="";
    showToast("Choose a PDF, JPG, or PNG no larger than 5 MB.");
  }
  function saveApplicationDraft(){
    const form=$("#application-form");
    const values=Object.fromEntries(new FormData(form));
    delete values.document;
    const draft={serviceId:selectedService.id,serviceName:selectedService.name,values,savedAt:new Date().toISOString()};
    applicationDrafts=applicationDrafts.filter(d=>d.serviceId!==selectedService.id);
    applicationDrafts.unshift(draft);
    localStorage.setItem("national-service-drafts",JSON.stringify(applicationDrafts));
    showToast("Application draft saved");
    renderDrafts();
  }
}
function submitApplication(event){
  event.preventEventDefault();
  if(!validateApplicationForm())return;
  const values=Object.fromEntries(new FormData(event.target));
  const reference=`NS-2027-${String(Date.now()).slice(-6)}`;
  const submittedAt=new Date().toISOString();
  const application={reference,serviceId:selectedService.id,serviceName:selectedService.name,status:"Submitted",submittedAt,email:values.email,name:values.name,statusHistory:[{status:"Submitted",timestamp:submittedAt,message:"Application received."}]};
  applications.unshift(application);
  governmentNotifications.unshift({id:`NOT-${Date.now()}`,title:"Application submitted",message:`${application.serviceName} was submitted successfully.`,createdAt:application.submittedAt,read:false});
  localStorage.setItem("national-service-applications",JSON.stringify(applications));
  localStorage.setItem("national-service-notifications",JSON.stringify(governmentNotifications));
  applicationDrafts=applicationDrafts.filter(d=>d.serviceId!==selectedService.id);
  localStorage.setItem("national-service-drafts",JSON.stringify(applicationDrafts));
  renderDrafts();
  showToast(`Application submitted: ${reference}`);
  renderApplicationHistory();
  renderNotifications();
  renderCitizenSummary();
  showApplicationConfirmation(application);
}
function showApplicationConfirmation(application){
  $("#application-content").innerHTML=`<div class="application-confirmation"><div class="confirmation-icon">✓</div><p class="eyebrow">APPLICATION RECEIVED</p><h2>Thank you, ${esc(application.name)}</h2><p>Your demo application for ${esc(application.serviceName)} has been submitted.</p><p><strong>Reference:</strong> ${esc(application.reference)}</p><p>Save this reference to track progress.</p><button id="confirmation-close" type="button">Close</button></div>`;
  $("#confirmation-close").addEventListener("click",()=>$("#application-dialog").close());
  $("#application-dialog").showModal();
}
function validateApplicationForm(){
  const form=$("#application-form");
  form.querySelectorAll(".field-error").forEach(el=>el.remove());
  form.querySelectorAll(".invalid-field").forEach(el=>el.classList.remove("invalid-field"));
  let valid=true;
  const rules=[
    {name:"name",test:v=>v.trim().length>=2,message:"Enter your full name."},
    {name:"email",test:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),message:"Enter a valid email address."},
    {name:"phone",test:v=>v.replace(/\D/g,"").length>=7,message:"Enter a valid phone number."},
    {name:"document",test:()=>form.elements.document.files.length>0,message:"Attach a supporting document."}
  ];
  rules.forEach(rule=>{
    const field=form.elements[rule.name];
    const value=field.value||"";
    if(!rule.test(value)){
      field.classList.add("invalid-field");
      field.setAttribute("aria-invalid","true");
      const error=document.createElement("span");
      error.className="field-error";
      error.textContent=rule.message;
      field.parentElement.appendChild(error);
      valid=false;
    }else{
      field.removeAttribute("aria-invalid");
    }
  });
  if(!valid)form.querySelector(".invalid-field").focus();
  return valid;
}
function renderNotifications(){
  $("#notification-list").innerHTML=governmentNotifications.length?governmentNotifications.map(n=>`
    <article class="notification-item ${n.read?"":"unread"}">
      <div><strong>${esc(n.title)}</strong><small>${esc(n.message)} · ${new Date(n.createdAt).toLocaleString()}</small></div>
    </article>
  `).join(""):'<p>No notifications yet.</p>';
}
function renderDrafts(){
  $("#draft-list").innerHTML=applicationDrafts.length?applicationDrafts.map(d=>`
    <article class="draft-card">
      <div><h3>${esc(d.serviceName)}</h3><p>Saved ${new Date(d.savedAt).toLocaleString()}</p></div>
      <div class="draft-actions"><button class="resume-draft" type="button" data-draft="${d.serviceId}">Resume</button><button type="button" data-delete-draft="${d.serviceId}">Delete</button></div>
    </article>
  `).join(""):'<p>No application drafts saved.</p>';
}
function renderCitizenSummary(){
  const signedIn=sessionStorage.getItem("national-service-demo-signed-in")==="true";
  $("#citizen-summary").hidden=!signedIn;
  if(!signedIn)return;
  $("#summary-applications").textContent=applications.length;
  $("#summary-drafts").textContent=applicationDrafts.length;
  $("#summary-saved").textContent=savedServiceIds.length;
  $("#summary-unread").textContent=governmentNotifications.filter(n=>!n.read).length;
}
function renderApplicationHistory(){
  $("#application-history-list").innerHTML=applications.length?applications.map(a=>`
    <article class="history-card">
      <h3>${esc(a.serviceName)}</h3>
      <p><strong>${esc(a.reference)}</strong> · Submitted ${new Date(a.submittedAt).toLocaleDateString()}</p>
      <ol class="history-timeline">
        <li class="complete">Submitted</li>
        <li class="${a.status==="Under review"||a.status==="Approved"?"complete":""}">Under review</li>
        <li class="${a.status==="Approved"?"complete":""}">Decision</li>
      </ol>
    </article>
  `).join(""):'<p>No applications submitted in this browser yet.</p>';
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
  $("#tracking-refresh").hidden=false;
  $("#tracking-alerts").hidden=false;
  const alertsEnabled=trackingAlertReferences.includes(application.reference);
  $("#tracking-alert-toggle").textContent=alertsEnabled?"Disable alerts":"Enable alerts";
  $("#tracking-alert-toggle").setAttribute("aria-pressed",String(alertsEnabled));
  $("#last-checked").textContent=`Last checked ${new Date().toLocaleString()}`;
  const stages=["Submitted","Under review","Additional information","Decision"];
  const current=application.status==="Approved"||application.status==="Declined"?3:application.status==="Additional information"?2:application.status==="Under review"?1:0;
  const estimatedDate=new Date(application.submittedAt);
  estimatedDate.setDate(estimatedDate.getDate()+15);
  const nextAction=application.status==="Additional information"?"Review the requested information and respond through your account.":application.status==="Approved"?"Your application is approved. Download or save the decision notice.":application.status==="Declined"?"Review the decision reason and appeal information if available.":"Keep your reference number and check back for updates.";
  const history=(application.statusHistory||[{status:"Submitted",timestamp:application.submittedAt,message:"Application received."}]).slice().reverse();
  result.innerHTML=`<h3>${esc(application.serviceName)}</h3><p><strong>Reference:</strong> ${esc(application.reference)}</p><p><strong>Status:</strong> ${esc(application.status)}</p><p>Submitted ${new Date(application.submittedAt).toLocaleString()}</p><p><strong>Estimated decision:</strong> ${estimatedDate.toLocaleDateString()}</p><div class="tracking-next-action"><strong>Next action</strong><p>${esc(nextAction)}</p></div><ol class="tracking-timeline">${stages.map((stage,index)=>`<li class="${index<current?"complete":index===current?"current":""}">${esc(stage)}</li>`).join("")}</ol><h4>Status history</h4><div class="status-history">${history.map(item=>`<div><strong>${esc(item.status)}</strong><span>${esc(item.message)}</span><small>${new Date(item.timestamp).toLocaleString()}</small></div>`).join("")}</div>`;
}
$("#refresh-tracking").addEventListener("click",()=>{
  const event=new Event("submit",{bubbles:true,cancelable:true});
  $("#tracking-form").dispatchEvent(event);
});
$("#tracking-alert-toggle").addEventListener("click",()=>{
  const reference=$("#tracking-reference").value.trim().toUpperCase();
  trackingAlertReferences=trackingAlertReferences.includes(reference)?trackingAlertReferences.filter(r=>r!==reference):[...trackingAlertReferences,reference];
  localStorage.setItem("national-service-tracking-alerts",JSON.stringify(trackingAlertReferences));
  const enabled=trackingAlertReferences.includes(reference);
  $("#tracking-alert-toggle").textContent=enabled?"Disable alerts":"Enable alerts";
  $("#tracking-alert-toggle").setAttribute("aria-pressed",String(enabled));
  showToast(enabled?"Application alerts enabled":"Application alerts disabled");
});
$("#service-search-form").addEventListener("submit",event=>{event.preventEventDefault();renderServices($("#service-search").value.trim().toLowerCase());document.querySelector("#services").scrollIntoView({behavior:"smooth"})});
$("#view-all-services").addEventListener("click",()=>{renderServices();$("#service-search").value=""});
$("#show-saved-services").addEventListener("click",()=>{savedOnly=true;activeCategory="all";document.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("active",b.dataset.category==="all"));$("#show-saved-services").hidden=true;$("#show-all-services").hidden=false;renderServices()});
$("#show-all-services").addEventListener("click",()=>{savedOnly=false;$("#show-saved-services").hidden=false;$("#show-all-services").hidden=true;renderServices()});
$("#service-grid").addEventListener("click",event=>{
  const saveButton=event.target.closest("[data-save]");
  if(!saveButton)return;
  const id=saveButton.dataset.save;
  savedServiceIds=savedServiceIds.includes(id)?savedServiceIds.filter(x=>x!==id):[...savedServiceIds,id];
  localStorage.setItem("national-service-saved",JSON.stringify(savedServiceIds));
  renderServices($("#service-search").value.trim().toLowerCase());
});
document.querySelectorAll("[data-category]").forEach(button=>{
  button.addEventListener("click",()=>{
    activeCategory=button.dataset.category;
    document.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("active",b===button));
    renderServices($("#service-search").value.trim().toLowerCase());
  });
});
$("#service-grid").addEventListener("click",event=>{const button=event.target.closest("[data-service]");if(button)openApplication(button.dataset.service)});
$("#tracking-form").addEventListener("submit",trackApplication);
$("#government-signin").addEventListener("click",()=>$("#signin-dialog").showModal());
document.querySelectorAll(".dialog-close").forEach(button=>button.addEventListener("click",()=>button.closest("dialog").close()));
$("#signin-form").addEventListener("submit",event=>{event.preventEventDefault();sessionStorage.setItem("national-service-demo-signed-in","true");$("#signin-dialog").close();renderCitizenSummary();showToast("Demo sign-in complete")});
document.querySelectorAll("[data-help]").forEach(button=>button.addEventListener("click",()=>showToast(`${button.dataset.help.charAt(0).toUpperCase()+button.dataset.help.slice(1)} information is available in the public help centre.`)));
renderServices();
renderApplicationHistory();
renderNotifications();
renderCitizenSummary();
renderDrafts();
$("#draft-list").addEventListener("click",event=>{
  const resume=event.target.closest("[data-draft]");
  const remove=event.target.closest("[data-delete-draft]");
  if(resume)openApplication(resume.dataset.draft);
  if(remove){
    applicationDrafts=applicationDrafts.filter(d=>d.serviceId!==remove.dataset.deleteDraft);
    localStorage.setItem("national-service-drafts",JSON.stringify(applicationDrafts));
    renderDrafts();
    renderCitizenSummary();
  }
});
$("#mark-notifications-read").addEventListener("click",()=>{
  governmentNotifications=governmentNotifications.map(n=>({...n,read:true}));
  localStorage.setItem("national-service-notifications",JSON.stringify(governmentNotifications));
  renderNotifications();
  renderCitizenSummary();
  showToast("Notifications marked as read");
});
