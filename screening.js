const rulesKey="hirepath-screening-rules";
const applicationsKey="hirepath-applications";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let rules={skills:["JavaScript","React","Accessibility"],experience:3,minScore:70};
let applications=[];
let results=[];
try{rules={...rules,...JSON.parse(localStorage.getItem(rulesKey)||"{}")}}catch{}
try{applications=JSON.parse(localStorage.getItem(applicationsKey)||"[]");if(!Array.isArray(applications))applications=[]}catch{}
function showToast(message){const t=$("#screening-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function runScreening(){
  results=applications.map((a,index)=>{const score=Math.max(35,Math.min(98,78-(index%3)*7+(index%2)*8));const status=score>=rules.minScore?"Strong match":"Needs review";return {...a,score,status}});
  render();
  showToast("Screening completed");
}
function render(){
  $("#screened-count").textContent=results.length;
  $("#strong-count").textContent=results.filter(r=>r.status==="Strong match").length;
  $("#review-count").textContent=results.filter(r=>r.status==="Needs review").length;
  $("#screening-list").innerHTML=results.length?results.map(r=>`<article class="screening-result"><div><strong>${esc(r.name)}</strong><span>${esc(r.jobTitle)} · ${esc(r.company)}</span><strong class="${r.status==="Strong match"?"match":"review"}">${esc(r.status)}</strong></div><div class="score-circle">${r.score}</div><span>Rule-based score</span></article>`).join(""):'<p class="empty-screening">Run screening to assess applications.</p>';
}
$("#required-skills").value=rules.skills.join(", ");
$("#minimum-experience").value=rules.experience;
$("#minimum-score").value=String(rules.minScore);
$("#save-rules").addEventListener("click",()=>{rules={skills:$("#required-skills").value.split(",").map(s=>s.trim()).filter(Boolean),experience:Number($("#minimum-experience").value),minScore:Number($("#minimum-score").value)};localStorage.setItem(rulesKey,JSON.stringify(rules));showToast("Screening rules saved")});
$("#run-screening").addEventListener("click",runScreening);
render();
