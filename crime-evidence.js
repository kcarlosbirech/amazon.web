const evidenceKey="safe-report-evidence";
const casesKey="safe-report-cases";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let evidence=[];
let cases=[];
try{evidence=JSON.parse(localStorage.getItem(evidenceKey)||"[]");if(!Array.isArray(evidence))evidence=[]}catch{evidence=[]}
try{cases=JSON.parse(localStorage.getItem(casesKey)||"[]");if(!Array.isArray(cases))cases=[]}catch{cases=[]}
function showToast(message){const t=$("#evidence-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(evidenceKey,JSON.stringify(evidence));render()}
function renderSummary(){
  $("#evidence-total").textContent=evidence.length;
  $("#evidence-review").textContent=evidence.filter(e=>e.status==="Awaiting review").length;
  $("#evidence-custody").textContent=evidence.filter(e=>e.status==="In custody").length;
  $("#evidence-released").textContent=evidence.filter(e=>e.status==="Released").length;
}
function renderEvidence(){
  const query=$("#evidence-search").value.trim().toLowerCase();
  const rows=evidence.filter(e=>`${e.id} ${e.caseReference} ${e.description} ${e.type}`.toLowerCase().includes(query));
  $("#evidence-table").innerHTML=rows.length?rows.map(e=>`<tr><td><strong>${esc(e.id)}</strong></td><td>${esc(e.caseReference)}</td><td>${esc(e.description)}</td><td>${esc(e.type)}</td><td><span class="evidence-status ${e.status==="In custody"?"custody":e.status==="Released"?"released":""}">${esc(e.status)}</span></td><td>${new Date(e.uploadedAt).toLocaleDateString()}</td><td><button class="custody-button" data-evidence="${e.id}">Custody</button></td></tr>`).join(""):'<tr><td class="empty-row" colspan="7">No evidence matches this search.</td></tr>';
}
function render(){renderSummary();renderEvidence()}
function populateCases(){
  $("#evidence-case").innerHTML=cases.length?cases.map(c=>`<option value="${c.reference}">${esc(c.reference)} · ${esc(c.incidentType)}</option>`).join(""):'<option value="">No cases available</option>';
}
$("#upload-evidence").addEventListener("click",()=>{$("#evidence-form").reset();populateCases();$("#evidence-dialog").showModal()});
document.querySelectorAll(".dialog-close").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
$("#evidence-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  const file=$("#evidence-file").files[0];
  if(!file)return;
  const allowed=["application/pdf","image/jpeg","image/png","video/mp4","audio/mpeg"];
  if(!allowed.includes(file.type)||file.size>5*1024*1024){showToast("Choose a supported file no larger than 5 MB.");return}
  const item={id:`EV-${Date.now().toString().slice(-8)}`,caseReference:$("#evidence-case").value,description:$("#evidence-description").value.trim(),type:$("#evidence-type").value,fileName:file.name,status:"Awaiting review",uploadedAt:new Date().toISOString(),custody:[{action:"Registered",actor:"Evidence officer",timestamp:new Date().toISOString(),notes:"Demo evidence registered."}]};
  evidence.unshift(item);save();$("#evidence-dialog").close();showToast("Evidence registered");
});
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-evidence]");
  if(!button)return;
  const item=evidence.find(e=>e.id===button.dataset.evidence);
  if(!item)return;
  $("#custody-content").innerHTML=`<p class="eyebrow">CHAIN OF CUSTODY</p><h2>${esc(item.id)}</h2><p>${esc(item.description)} · ${esc(item.caseReference)}</p><div>${item.custody.map(c=>`<div class="custody-record"><strong>${esc(c.action)}</strong><span>${esc(c.actor)}</span><small>${new Date(c.timestamp).toLocaleString()} · ${esc(c.notes)}</small></div>`).join("")}</div><form id="custody-form" class="evidence-custody-form"><label>Custody action<select id="custody-action"><option>Transferred</option><option>Reviewed</option><option>Released</option><option>Stored</option></select></label><label>Notes<input id="custody-notes" required></label><button type="submit">Add custody record</button></form>`;
  $("#custody-form").addEventListener("submit",event=>{
    event.preventEventDefault();
    const action=$("#custody-action").value;
    item.custody.push({action,actor:"Evidence officer",timestamp:new Date().toISOString(),notes:$("#custody-notes").value.trim()});
    item.status=action==="Released"?"Released":action==="Stored"?"In custody":"Awaiting review";
    save();$("#custody-dialog").close();showToast("Custody record added");
  });
  $("#custody-dialog").showModal();
});
$("#evidence-search").addEventListener("input",renderEvidence);
render();
