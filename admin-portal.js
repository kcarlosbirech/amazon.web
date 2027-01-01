const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const students=[
  {name:"Emma Johnson",id:"STU-001",grade:"Grade 10",guardian:"Michael Johnson",status:"Active"},
  {name:"Noah Williams",id:"STU-002",grade:"Grade 10",guardian:"Sarah Williams",status:"Active"},
  {name:"Olivia Brown",id:"STU-003",grade:"Grade 11",guardian:"David Brown",status:"Active"},
  {name:"Liam Davis",id:"STU-004",grade:"Grade 9",guardian:"Rachel Davis",status:"Active"}
];
const staff=[{name:"Sarah Miller",role:"Teacher",department:"Mathematics",status:"Active"},{name:"James Wilson",role:"Teacher",department:"English",status:"Active"},{name:"Noah Kim",role:"Teacher",department:"Science",status:"Active"},{name:"Maria Lopez",role:"Counselor",department:"Student Support",status:"Active"}];
const classes=[{name:"Grade 10-A Mathematics",teacher:"Sarah Miller",students:28,room:"Room 201"},{name:"Grade 10-B Mathematics",teacher:"Sarah Miller",students:26,room:"Room 202"},{name:"Grade 11-A Algebra",teacher:"James Wilson",students:30,room:"Room 201"}];
function showToast(message){const t=$("#admin-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showView(view){document.querySelectorAll(".admin-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-admin-view]").forEach(b=>b.classList.toggle("active",b.dataset.adminView===view));$("#admin-title").textContent=view.charAt(0).toUpperCase()+view.slice(1)}
function renderStudents(query=""){
  $("#admin-students").innerHTML=students.filter(s=>`${s.name} ${s.id} ${s.grade} ${s.guardian}`.toLowerCase().includes(query)).map(s=>`<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.id)}</td><td>${esc(s.grade)}</td><td>${esc(s.guardian)}</td><td>${esc(s.status)}</td></tr>`).join("");
}
document.querySelectorAll("[data-admin-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.adminView)));
$("#admin-menu").addEventListener("click",()=>$(".admin-sidebar").classList.toggle("open"));
$("#admin-recent").innerHTML=[["New student enrolled","Emma Johnson · 10 minutes ago"],["Attendance submitted","Grade 10-A · 1 hour ago"],["Fee payment recorded","Liam Davis · 2 hours ago"]].map(r=>`<div class="admin-row"><div><strong>${esc(r[0])}</strong><small>${esc(r[1])}</small></div></div>`).join("");
renderStudents();
$("#student-search").addEventListener("input",event=>renderStudents(event.target.value.trim().toLowerCase()));
$("#admin-staff").innerHTML=staff.map(s=>`<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.role)}</td><td>${esc(s.department)}</td><td>${esc(s.status)}</td></tr>`).join("");
$("#admin-classes").innerHTML=classes.map(c=>`<article class="admin-card"><h2>${esc(c.name)}</h2><p>${esc(c.teacher)} · ${esc(c.room)}</p><strong>${c.students} students</strong></article>`).join("");
$("#admin-attendance").innerHTML=[["Grade 10-A","96%","Present"],["Grade 10-B","94%","Present"],["Grade 11-A","97%","Present"]].map(r=>`<div class="admin-attendance-row"><div><strong>${esc(r[0])}</strong><small>${esc(r[2])}</small></div><strong>${esc(r[1])}</strong></div>`).join("");
$("#admin-fees").innerHTML=[["Tuition","$684,000","Collected"],["Transport","$92,000","Pending"],["Activities","$144,000","Partial"]].map(r=>`<div class="admin-fee-row"><div><strong>${esc(r[0])}</strong><small>${esc(r[2])}</small></div><strong>${esc(r[1])}</strong></div>`).join("");
$("#add-student").addEventListener("click",()=>$("#admin-student-dialog").showModal());
$("#admin-student-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#admin-student-dialog").close());
$("#admin-student-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));students.unshift({name:values.name,id:`STU-${String(students.length+1).padStart(3,"0")}`,grade:values.grade,guardian:values.guardian,status:"Active"});renderStudents();$("#admin-student-dialog").close();event.target.reset();showToast("Student added")});
document.querySelectorAll("[data-report]").forEach(button=>button.addEventListener("click",()=>{
  const name=button.dataset.report;
  const csv=`Report,Value\n${name},Demo report data`;
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download=`school-${name}-report.csv`;link.click();URL.revokeObjectURL(url);showToast("Report exported");
}));
