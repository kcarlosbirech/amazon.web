const reportsKey="safe-report-reports";
const casesKey="safe-report-cases";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let reports=[],cases=[];
try{reports=JSON.parse(localStorage.getItem(reportsKey)||"[]");if(!Array.isArray(reports))reports=[]}catch{reports=[]}
try{cases=JSON.parse(localStorage.getItem(casesKey)||"[]");if(!Array.isArray(cases))cases=[]}catch{cases=[]}
let activeView="queue";
let selectedReference=null;
function showToast(message){const t=$("#case-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function ensureCases(){
  reports.forEach(report=>{
    if(!cases.some(c=>c.reference===report.reference)){
      cases.push({...report,priority:report.incidentType==="Harassment"?"High":"Medium",assignedTo:"Unassigned",notes:[]});
    }
  });
  localStorage.setItem(casesKey,JSON.stringify(cases));
}
function save(){localStorage.setItem(casesKey,JSON.stringify(cases));render()}
function statusClass(status){return status==="Closed"?"closed":status==="Under investigation"||status==="Pending review"?"active":""}
function filteredCases(){
  const query=$("#case-search").value.trim().toLowerCase();
  const status=$("#case-status-filter").value;
  return cases.filter(c=>{
    const text=`${c.reference} ${c.incidentType} ${c.location} ${c.assignedTo}`.toLowerCase().includes(query);
    const statusMatch=!status||c.status===status;
    const viewMatch=activeView==="queue"?c.status==="Received":activeView==="assigned"?c.assignedTo==="Investigations Officer":activeView==="active"?["Assigned","Under investigation","Pending review"].includes(c.status):activeView==="closed"?c.status==="Closed":true;
    return text&&statusMatch&&viewMatch;
  });
}
function renderMetrics(){
  $("#metric-new").textContent=cases.filter(c=>c.status==="Received").length;
  $("#metric-active").textContent=cases.filter(c=>["Assigned","Under investigation","Pending review"].includes(c.status)).length;
  $("#metric-high").textContent=cases.filter(c=>c.priority==="High"&&!["Closed"].includes(c.status)).length;
  $("#metric-closed").textContent=cases.filter(c=>c.status==="Closed").length;
}
function renderCases(){
  $("#case-table").innerHTML=filteredCases().map(c=>`<tr><td><strong>${esc(c.reference)}</strong></td><td>${esc(c.incidentType)}</td><td>${esc(c.location)}</td><td><span class="priority-${c.priority.toLowerCase()}">${esc(c.priority)}</span></td><td><span class="case-status ${statusClass(c.status)}">${esc(c.status)}</span></td><td>${esc(c.assignedTo)}</td><td><button class="case-action" data-case="${c.reference}">Open</button></td></tr>`).join("")||'<tr><td class="empty-row" colspan="7">No cases match this view.</td></tr>';
}
function render(){renderMetrics();renderCases()}
function openCase(reference){
  const c=cases.find(x=>x.reference===reference);
  if(!c)return;
  selectedReference=reference;
  $("#case-detail-content").innerHTML=`<p class="eyebrow">CASE DETAILS</p><h2>${esc(c.reference)}</h2><dl class="case-detail-grid"><div><dt>Incident</dt><dd>${esc(c.incidentType)}</dd></div><div><dt>Location</dt><dd>${esc(c.location)}</dd></div><div><dt>Reported</dt><dd>${new Date(c.submittedAt).toLocaleString()}</dd></div><div><dt>Reporter role</dt><dd>${esc(c.reporterRole)}</dd></div><div class="full"><dt>Description</dt><dd>${esc(c.description)}</dd></div></dl><div class="case-detail-actions"><label>Priority<select id="case-priority"><option ${c.priority==="Low"?"selected":""}>Low</option><option ${c.priority==="Medium"?"selected":""}>Medium</option><option ${c.priority==="High"?"selected":""}>High</option></select></label><label>Status<select id="case-status"><option ${c.status==="Received"?"selected":""}>Received</option><option ${c.status==="Assigned"?"selected":""}>Assigned</option><option ${c.status==="Under investigation"?"selected":""}>Under investigation</option><option ${c.status==="Pending review"?"selected":""}>Pending review</option><option ${c.status==="Closed"?"selected":""}>Closed</option></select></label><label>Assigned officer<input id="case-assignee" value="${esc(c.assignedTo)}"></label><label>Case note<textarea id="case-note" placeholder="Add investigation note"></textarea></label><button id="save-case">Save case</button></div><div class="case-notes"><h3>Case notes</h3>${c.notes.length?c.notes.map(n=>`<div class="case-note"><strong>${esc(n.author)}</strong><p>${esc(n.text)}</p><small>${new Date(n.timestamp).toLocaleString()}</small></div>`).join(""):"<p>No case notes yet.</p>"}</div>`;
  $("#save-case").addEventListener("click",saveCase);
  $("#case-detail-dialog").showModal();
}
function saveCase(){
  const c=cases.find(x=>x.reference===selectedReference);
  if(!c)return;
  c.priority=$("#case-priority").value;c.status=$("#case-status").value;c.assignedTo=$("#case-assignee").value.trim()||"Unassigned";
  const note=$("#case-note").value.trim();
  if(note)c.notes.push({author:"Investigations Officer",text:note,timestamp:new Date().toISOString()});
  save();$("#case-detail-dialog").close();showToast("Case updated");
}
document.querySelectorAll("[data-case-view]").forEach(b=>b.addEventListener("click",()=>{
  activeView=b.dataset.caseView;
  document.querySelectorAll("[data-case-view]").forEach(x=>x.classList.toggle("active",x===b));
  $("#case-view-title").textContent=b.textContent.trim();
  $("#case-list-title").textContent=b.textContent.trim();
  render();
}));
$("#case-search").addEventListener("input",renderCases);
$("#case-status-filter").addEventListener("change",renderCases);
document.addEventListener("click",e=>{const button=e.target.closest("[data-case]");if(button)openCase(button.dataset.case)});
$("#case-detail-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#case-detail-dialog").close());
$("#case-menu").addEventListener("click",()=>$(".case-sidebar").classList.toggle("open"));
$("#case-export").addEventListener("click",()=>{
  const rows=[["Reference","Incident","Location","Priority","Status","Assigned"],...cases.map(c=>[c.reference,c.incidentType,c.location,c.priority,c.status,c.assignedTo])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="safe-report-cases.csv";link.click();URL.revokeObjectURL(url);showToast("Case queue exported");
});
ensureCases();render();
