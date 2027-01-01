const key="fleetops-data";
let data;
try{data=JSON.parse(localStorage.getItem(key)||"null")||{drivers:[]}}catch{data={drivers:[]}}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#license-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function daysUntil(value){return value?Math.ceil((new Date(`${value}T12:00:00`)-new Date())/86400000):null}
function render(){
  const rows=data.drivers.map(d=>({...d,days:daysUntil(d.licenseExpiry)}));
  $("#expiring-count").textContent=rows.filter(d=>d.days!==null&&d.days<=30).length;
  $("#warning-count").textContent=rows.filter(d=>d.days!==null&&d.days>30&&d.days<=90).length;
  $("#valid-count").textContent=rows.filter(d=>d.days===null||d.days>90).length;
  $("#license-list").innerHTML=rows.length?rows.map(d=>{
    const status=d.days===null?"Not set":d.days<=30?"Expiring soon":d.days<=90?"Renewal reminder":"Valid";
    const cls=d.days!==null&&d.days<=30?"expiring":d.days!==null&&d.days<=90?"warning":"";
    return `<div class="license-row"><div><strong>${esc(d.name)}</strong><small>${esc(d.license)} · ${esc(d.licenseExpiry||"No expiry date")}</small></div><div><strong>${d.days===null?"No date":`${d.days} days`}</strong><small>Until license expiry</small></div><span class="license-status ${cls}">${status}</span></div>`;
  }).join(""):'<p style="padding:50px;text-align:center;color:var(--muted)">No driver records.</p>';
}
$("#export-license-reminders").addEventListener("click",()=>{
  const rows=[["Driver","License","Expiry","Days remaining"],...data.drivers.map(d=>[d.name,d.license,d.licenseExpiry||"",daysUntil(d.licenseExpiry)])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="driver-license-reminders.csv";link.click();URL.revokeObjectURL(url);showToast("License reminders exported");
});
render();
