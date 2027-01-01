const applicationsKey="hirepath-applications";
const recruiterKey="hirepath-recruiter-applications";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let applicants=[];
try{
  const source=JSON.parse(localStorage.getItem(applicationsKey)||"[]");
  applicants=JSON.parse(localStorage.getItem(recruiterKey)||"null")||source.map(a=>({...a,status:a.status==="Submitted"?"Submitted":"In review",notes:""}));
  if(!Array.isArray(applicants))applicants=[];
}catch{applicants=[]}
let activeView="pipeline";
let selectedId=null;
function showToast(message){const t=$("#recruiter-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(recruiterKey,JSON.stringify(applicants));render()}
function filtered(){
  const query=$("#applicant-search").value.trim().toLowerCase();
  const status=$("#applicant-status-filter").value;
  return applicants.filter(a=>{
    const text=`${a.name} ${a.jobTitle} ${a.company} ${a.email}`.toLowerCase().includes(query);
    const statusMatch=!status||a.status===status;
    const viewMatch=activeView==="pipeline"?!["Rejected","Offer"].includes(a.status):activeView==="all"?true:activeView==="interviews"?a.status==="Interviewing":a.status==="Offer";
    return text&&statusMatch&&viewMatch;
  });
}
function renderMetrics(){
  $("#metric-new").textContent=applicants.filter(a=>a.status==="Submitted").length;
  $("#metric-review").textContent=applicants.filter(a=>a.status==="In review").length;
  $("#metric-interview").textContent=applicants.filter(a=>a.status==="Interviewing").length;
  $("#metric-offers").textContent=applicants.filter(a=>a.status==="Offer").length;
}
function renderTable(){
  $("#applicant-table").innerHTML=filtered().length?filtered().map(a=>`<tr><td><strong>${esc(a.name)}</strong><br>${esc(a.email)}</td><td>${esc(a.jobTitle)}</td><td>${esc(a.company)}</td><td>${new Date(a.submittedAt).toLocaleDateString()}</td><td><span class="applicant-status ${a.status.toLowerCase().replace(" ","-")}">${esc(a.status)}</span></td><td><button class="review-applicant" data-applicant="${a.id}">Review</button></td></tr>`).join(""):'<tr><td class="empty-applicants" colspan="6">No applicants match this view.</td></tr>';
}
function render(){renderMetrics();renderTable()}
function openApplicant(id){
  const applicant=applicants.find(a=>a.id===id);
  if(!applicant)return;
  selectedId=id;
  $("#applicant-detail").innerHTML=`<p class="eyebrow">CANDIDATE REVIEW</p><h2>${esc(applicant.name)}</h2><dl class="applicant-detail-grid"><div><dt>Role</dt><dd>${esc(applicant.jobTitle)}</dd></div><div><dt>Company</dt><dd>${esc(applicant.company)}</dd></div><div><dt>Email</dt><dd>${esc(applicant.email)}</dd></div><div><dt>Status</dt><dd>${esc(applicant.status)}</dd></div></dl><label>Recruiter notes<textarea id="applicant-note" class="applicant-note">${esc(applicant.notes||"")}</textarea></label><div class="applicant-actions"><button class="advance" data-status="In review">Move to review</button><button data-status="Interviewing">Move to interview</button><button data-status="Offer">Make offer</button><button class="reject" data-status="Rejected">Reject</button></div>`;
  $("#applicant-dialog").showModal();
}
document.querySelectorAll("[data-recruiter-view]").forEach(b=>b.addEventListener("click",()=>{activeView=b.dataset.recruiterView;document.querySelectorAll("[data-recruiter-view]").forEach(x=>x.classList.toggle("active",x===b));$("#recruiter-view-title").textContent=b.textContent.trim();render()}));
$("#applicant-search").addEventListener("input",renderTable);
$("#applicant-status-filter").addEventListener("change",renderTable);
document.addEventListener("click",event=>{
  const applicant=event.target.closest("[data-applicant]");
  const status=event.target.closest("[data-status]");
  if(applicant)openApplicant(applicant.dataset.applicant);
  if(status){const candidate=applicants.find(a=>a.id===selectedId);if(candidate){candidate.status=status.dataset.status;candidate.notes=$("#applicant-note").value.trim();save();$("#applicant-dialog").close();showToast("Candidate status updated")}}
});
$("#applicant-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#applicant-dialog").close());
$("#recruiter-menu").addEventListener("click",()=>$(".recruiter-sidebar").classList.toggle("open"));
$("#export-applicants").addEventListener("click",()=>{
  const rows=[["Candidate","Email","Role","Company","Applied","Status"],...applicants.map(a=>[a.name,a.email,a.jobTitle,a.company,a.submittedAt,a.status])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="hirepath-applicants.csv";link.click();URL.revokeObjectURL(url);showToast("Applicants exported");
});
render();
