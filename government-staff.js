const storageKey="national-service-applications";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let applications=[];
try{applications=JSON.parse(localStorage.getItem(storageKey)||"[]");if(!Array.isArray(applications))applications=[]}catch{applications=[]}
let activeView="queue";
let selectedReference=null;
function showToast(message){const t=$("#staff-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(storageKey,JSON.stringify(applications));render()}
function statusClass(status){return status==="Approved"?"approved":status==="Declined"?"declined":status==="Under review"||status==="Additional information"?"review":""}
function filteredApplications(){
  const query=$("#staff-search").value.trim().toLowerCase();
  const status=$("#staff-status-filter").value;
  return applications.filter(a=>{
    const matchesText=`${a.reference} ${a.name} ${a.serviceName}`.toLowerCase().includes(query);
    const matchesStatus=!status||a.status===status;
    const matchesView=activeView==="queue"?a.status==="Submitted":activeView==="assigned"?a.status==="Under review":activeView==="completed"?["Approved","Declined"].includes(a.status):true;
    return matchesText&&matchesStatus&&matchesView;
  });
}
function renderMetrics(){
  $("#metric-submitted").textContent=applications.filter(a=>a.status==="Submitted").length;
  $("#metric-review").textContent=applications.filter(a=>a.status==="Under review").length;
  $("#metric-completed").textContent=applications.filter(a=>["Approved","Declined"].includes(a.status)).length;
  $("#metric-information").textContent=applications.filter(a=>a.status==="Additional information").length;
}
function renderQueue(){
  const rows=filteredApplications();
  $("#staff-queue-table").innerHTML=rows.length?rows.map(a=>`<tr><td><strong>${esc(a.reference)}</strong></td><td>${esc(a.name)}</td><td>${esc(a.serviceName)}</td><td>${new Date(a.submittedAt).toLocaleDateString()}</td><td><span class="status-badge ${statusClass(a.status)}">${esc(a.status)}</span></td><td><button class="review-action" data-review="${a.reference}">Review</button></td></tr>`).join(""):'<tr><td class="empty-row" colspan="6">No applications match this view.</td></tr>';
}
function render(){renderMetrics();renderQueue()}
function openReview(reference){
  const application=applications.find(a=>a.reference===reference);
  if(!application)return;
  selectedReference=reference;
  $("#staff-review-content").innerHTML=`<p class="eyebrow">APPLICATION REVIEW</p><h2>${esc(application.serviceName)}</h2><dl class="review-details"><div><dt>Reference</dt><dd>${esc(application.reference)}</dd></div><div><dt>Applicant</dt><dd>${esc(application.name)}</dd></div><div><dt>Email</dt><dd>${esc(application.email)}</dd></div><div><dt>Submitted</dt><dd>${new Date(application.submittedAt).toLocaleString()}</dd></div><div><dt>Current status</dt><dd>${esc(application.status)}</dd></div></dl><label>Reviewer notes<textarea id="staff-review-notes" class="review-notes" placeholder="Record a review note"></textarea></label><div class="review-buttons"><button class="approve" data-decision="Approved">Approve</button><button class="return" data-decision="Additional information">Return for information</button><button data-decision="Declined">Decline</button></div>`;
  $("#staff-review-dialog").showModal();
}
function recordDecision(decision){
  const application=applications.find(a=>a.reference===selectedReference);
  if(!application)return;
  const note=$("#staff-review-notes").value.trim();
  application.status=decision;
  application.statusHistory=application.statusHistory||[];
  application.statusHistory.push({status:decision,timestamp:new Date().toISOString(),message:note||`Application status changed to ${decision}.`});
  save();
  $("#staff-review-dialog").close();
  showToast(`Application ${decision.toLowerCase()}`);
}
document.querySelectorAll("[data-staff-view]").forEach(button=>button.addEventListener("click",()=>{
  activeView=button.dataset.staffView;
  document.querySelectorAll("[data-staff-view]").forEach(b=>b.classList.toggle("active",b===button));
  $("#staff-view-title").textContent=button.textContent.trim();
  $("#queue-heading").textContent=activeView==="reports"?"Application reports":"Applications";
  $("#queue-description").textContent=activeView==="queue"?"Submitted applications awaiting review.":activeView==="assigned"?"Applications currently under review.":activeView==="completed"?"Approved and declined applications.":"Review activity summary.";
  render();
}));
$("#staff-search").addEventListener("input",renderQueue);
$("#staff-status-filter").addEventListener("change",renderQueue);
document.addEventListener("click",event=>{
  const review=event.target.closest("[data-review]");
  const decision=event.target.closest("[data-decision]");
  if(review)openReview(review.dataset.review);
  if(decision)recordDecision(decision.dataset.decision);
});
$("#staff-review-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#staff-review-dialog").close());
$("#staff-menu").addEventListener("click",()=>$(".staff-sidebar").classList.toggle("open"));
$("#staff-export").addEventListener("click",()=>{
  const rows=[["Reference","Applicant","Service","Submitted","Status"],...applications.map(a=>[a.reference,a.name,a.serviceName,a.submittedAt,a.status])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="staff-review-queue.csv";link.click();URL.revokeObjectURL(url);showToast("Review queue exported");
});
render();
