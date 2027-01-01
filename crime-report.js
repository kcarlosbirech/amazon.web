const storageKey="safe-report-reports";
let reports=[];
try{reports=JSON.parse(localStorage.getItem(storageKey)||"[]");if(!Array.isArray(reports))reports=[]}catch{reports=[]}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#report-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function setFieldError(field,message){
  field.classList.toggle("invalid",Boolean(message));
  field.setAttribute("aria-invalid",String(Boolean(message)));
  const error=field.parentElement.querySelector(".field-error");
  if(error){error.hidden=!message;error.textContent=message||""}
}
function validateReport(){
  let valid=true;
  const rules=[
    ["incident-type",$("#incident-type").value,"Select an incident type."],
    ["incident-date",$("#incident-date").value,"Enter the incident date."],
    ["incident-time",$("#incident-time").value,"Enter the incident time."],
    ["incident-location",$("#incident-location").value.trim(),"Enter a general incident location."],
    ["incident-description",$("#incident-description").value.trim().length>=20,"Describe what happened using at least 20 characters."],
    ["reporter-role",$("#reporter-role").value,"Select your role."]
  ];
  rules.forEach(([id,value,message])=>{const field=$(`#${id}`);const invalid=!value;setFieldError(field,invalid?message:"");if(invalid)valid=false});
  const anonymous=$("#anonymous-report").checked;
  if(!anonymous){
    const name=$("#reporter-name"),email=$("#reporter-email");
    if(!name.value.trim()){setFieldError(name,"Enter your name.");valid=false}else setFieldError(name,"");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){setFieldError(email,"Enter a valid email address.");valid=false}else setFieldError(email,"");
  }
  function clearSensitiveField(field){
    field.value="";
    field.dispatchEvent(new Event("input",{bubbles:true}));
  }
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){
      const form=$("#crime-report-form");
      if(form&&form.querySelector("#incident-description").value.length>0){
        showToast("Privacy reminder: avoid entering real sensitive information.");
      }
    }
  });
  if(!valid)$("#crime-report-form").querySelector(".invalid").focus();
  return valid;
}
function submitReport(event){
  event.preventEventDefault();
  if(!validateReport())return;
  const anonymous=$("#anonymous-report").checked;
  const report={
    reference:`CR-2027-${String(Date.now()).slice(-6)}`,
    incidentType:$("#incident-type").value,
    incidentDate:$("#incident-date").value,
    incidentTime:$("#incident-time").value,
    location:$("#incident-location").value.trim(),
    description:$("#incident-description").value.trim(),
    reporterRole:$("#reporter-role").value,
    evidence:$("#evidence-available").value,
    contactPermission:$("#contact-permission").value,
    anonymous,
    reporterName:anonymous?"Anonymous":$("#reporter-name").value.trim(),
    email:anonymous?"":$("#reporter-email").value.trim(),
    phone:anonymous?"":$("#reporter-phone").value.trim(),
    notes:$("#additional-notes").value.trim(),
    status:"Received",
    submittedAt:new Date().toISOString(),
    statusHistory:[{status:"Received",timestamp:new Date().toISOString(),message:"Report received for review."}]
  };
  reports.unshift(report);
  localStorage.setItem(storageKey,JSON.stringify(reports));
  $("#report-confirmation-content").innerHTML=`<div class="confirmation"><div class="confirmation-icon">✓</div><h2>Report submitted</h2><p>Your demo report has been stored in this browser.</p><p><strong>Reference:</strong> ${esc(report.reference)}</p><p>Save this reference to track the demo report.</p></div>`;
  $("#report-confirmation").showModal();
  event.target.reset();
  toggleContactFields();
}
function toggleContactFields(){ $("#contact-fields").hidden=$("#anonymous-report").checked; }
function trackReport(event){
  event.preventEventDefault();
  const reference=$("#report-reference").value.trim().toUpperCase();
  const email=$("#report-tracking-email").value.trim().toLowerCase();
  const report=reports.find(r=>r.reference===reference&&(!r.email||r.email.toLowerCase()==email));
  const result=$("#report-tracking-result");
  result.hidden=false;
  if(!report){result.innerHTML="<h3>Report not found</h3><p>Check the reference and registered email address.</p>";result.style.borderLeftColor="#b42318";return}
  result.style.borderLeftColor="#087a55";
  result.innerHTML=`<h3>${esc(report.incidentType)}</h3><p><strong>Reference:</strong> ${esc(report.reference)}</p><p><strong>Status:</strong> ${esc(report.status)}</p><p>Submitted ${new Date(report.submittedAt).toLocaleString()}</p><p>Only authorized investigators may view report details.</p>`;
}
$("#crime-report-form").addEventListener("submit",submitReport);
$("#anonymous-report").addEventListener("change",toggleContactFields);
$("#report-tracking-form").addEventListener("submit",trackReport);
$("#report-confirmation").querySelector(".dialog-close").addEventListener("click",()=>$("#report-confirmation").close());
toggleContactFields();
