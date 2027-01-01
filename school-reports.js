const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#reports-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function distribution(container,data){
  const max=Math.max(...data.map(x=>x.value),1);
  $(container).innerHTML=data.map(d=>`<div class="distribution-row"><div><strong>${esc(d.label)}</strong><small>${d.value}%</small></div><div class="distribution-bar"><span style="width:${d.value/max*100}%"></span></div></div>`).join("");
}
function render(){
  const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const values=[1120,1145,1170,1195,1210,1224,1232,1240,1248,1256,1270,1284];
  const max=Math.max(...values);
  $("#enrollment-chart").innerHTML=months.map((m,i)=>`<i style="height:${values[i]/max*100}%"><span>${m}</span></i>`).join("");
  distribution("#attendance-breakdown",[{label:"Grade 9",value:96},{label:"Grade 10",value:95},{label:"Grade 11",value:94},{label:"Grade 12",value:97}]);
  distribution("#performance-breakdown",[{label:"Mathematics",value:89},{label:"English",value:91},{label:"Science",value:86},{label:"History",value:88}]);
  $("#fee-breakdown").innerHTML=`<div class="distribution-row"><div><strong>Collected</strong><small>$684K</small></div><div class="distribution-bar"><span style="width:74%"></span></div></div><div class="distribution-row"><div><strong>Outstanding</strong><small>$236K</small></div><div class="distribution-bar"><span style="width:26%;background:#98a2b3"></span></div></div>`;
}
$("#report-period").addEventListener("change",()=>showToast(`Report updated for ${$("#report-period").selectedOptions[0].text}`));
$("#export-report").addEventListener("click",()=>{
  const csv="Metric,Value\nStudents,1284\nAttendance,95.4%\nAverage grade,87.6%\nFees collected,$684K";
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="northfield-school-report.csv";link.click();URL.revokeObjectURL(url);showToast("Report exported");
});
render();
