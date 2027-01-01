const seed = {
  students:[
    {id:"STU-001",name:"Emma Johnson",classId:"CLS-1",guardian:"Michael Johnson",status:"Active"},
    {id:"STU-002",name:"Noah Williams",classId:"CLS-1",guardian:"Sarah Williams",status:"Active"},
    {id:"STU-003",name:"Olivia Brown",classId:"CLS-2",guardian:"David Brown",status:"Active"},
    {id:"STU-004",name:"Liam Davis",classId:"CLS-2",guardian:"Rachel Davis",status:"Active"}
  ],
  teachers:[
    {id:"TCH-001",name:"Sophia Miller",subject:"Mathematics",email:"sophia@school.edu"},
    {id:"TCH-002",name:"James Wilson",subject:"English",email:"james@school.edu"}
  ],
  classes:[
    {id:"CLS-1",name:"Grade 5 - A",room:"Room 201",teacherId:"TCH-001"},
    {id:"CLS-2",name:"Grade 6 - A",room:"Room 202",teacherId:"TCH-002"}
  ],
  attendance:{},
  grades:[
    {id:"GRD-1",studentId:"STU-001",subject:"Mathematics",assessment:"Midterm",score:92},
    {id:"GRD-2",studentId:"STU-003",subject:"English",assessment:"Midterm",score:88}
  ],
  fees:[
    {id:"FEE-1",studentId:"STU-001",term:"Term 1",amount:1200,paid:1200},
    {id:"FEE-2",studentId:"STU-003",term:"Term 1",amount:1200,paid:750}
  ]
};
const key="school-management-data";
let data;
try {
  data=JSON.parse(localStorage.getItem(key)||"null")||structuredClone(seed);
} catch {
  data=structuredClone(seed);
}
let currentView="dashboard";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toLocaleString(undefined,{minimumFractionDigits:0,maximumFractionDigits:2})}`;
const today=new Date().toISOString().slice(0,10);
function save(){
  try {
    localStorage.setItem(key,JSON.stringify(data));
  } catch {
    showToast("Unable to save changes in browser storage");
    return;
  }
  render();
}
function initials(name){return name.split(" ").map(p=>p[0]).slice(0,2).join("").toUpper}
function getClass(id){return data.classes.find(c=>c.id===id)||{name:"Unassigned"}}
function getStudent(id){return data.students.find(s=>s.id===id)||{name:"Unknown"}}
function letter(score){return score>=90?"A":score>=80?"B":score>=70?"C":score>=60?"D":"F"}
function showToast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showView(view){
  currentView=view;
  document.querySelectorAll(".view").forEach(el=>el.hidden=el.id!==`${view}-view`);
  document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
  $("#page-title").textContent=view.charAt(0).toUpperCase()+view.slice(1);
  $(".sidebar").classList.remove("open");
}
function renderOptions(){
  const classOptions=data.classes.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("");
  const previousStudentFilter=$("#student-class-filter").value;
  const previousAttendanceClass=$("#attendance-class").value;
  const previousGradeClass=$("#grade-class-filter").value;
  $("#student-class-filter").innerHTML=`<option value="">All classes</option>${classOptions}`;
  $("#attendance-class").innerHTML=`<option value="">Select a class</option>${classOptions}`;
  $("#grade-class-filter").innerHTML=`<option value="">All classes</option>${classOptions}`;
  $("#student-class-filter").value=previousStudentFilter;
  $("#attendance-class").value=previousAttendanceClass;
  $("#grade-class-filter").value=previousGradeClass;
}
function renderDashboard(){
  $("#stat-students").textContent=data.students.length;
  $("#stat-teachers").textContent=data.teachers.length;
  $("#stat-classes").textContent=data.classes.length;
  $("#stat-fees").textContent=money(data.fees.reduce((n,f)=>n+f.paid,0));
  $("#recent-students").innerHTML=data.students.slice(-4).reverse().map(s=>`<div class="mini-row"><div class="avatar">${initials(s.name)}</div><div><strong>${esc(s.name)}</strong><small>${esc(getClass(s.classId).name)} · ${esc(s.id)}</small></div><span class="badge">${esc(s.status)}</span></div>`).join("")||'<p class="mini-list">No students yet.</p>';
  const records=data.attendance[today]||{};
  const present=Object.values(records).filter(r=>r.status==="Present").length;
  const percent=data.students.length?Math.round(present/data.students.length*100):0;
  $("#attendance-summary").innerHTML=`<div class="attendance-bar"><span style="width:${percent}%"></span></div><p class="attendance-text"><strong>${present} of ${data.students.length}</strong> students marked present (${percent}%).</p>`;
}
function renderStudents(){
  const query=$("#student-search").value.toLowerCase();
  const classId=$("#student-class-filter").value;
  const rows=data.students.filter(s=>(!classId||s.classId===classId)&&(!query||`${s.name} ${s.id} ${s.guardian}`.toLowerCase().includes(query)));
  $("#students-table").innerHTML=rows.map(s=>`<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.id)}</td><td>${esc(getClass(s.classId).name)}</td><td>${esc(s.guardian)}</td><td><span class="badge ${s.status==="Inactive"?"pending":""}">${esc(s.status)}</span></td><td><div class="table-actions"><button data-edit="student" data-id="${s.id}">Edit</button><button class="danger" data-delete="student" data-id="${s.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="6">No students found.</td></tr>';
}
function renderTeachers(){
  $("#teachers-table").innerHTML=data.teachers.map(t=>`<tr><td><strong>${esc(t.name)}</strong></td><td>${esc(t.id)}</td><td>${esc(t.subject)}</td><td>${esc(t.email)}</td><td><div class="table-actions"><button data-edit="teacher" data-id="${t.id}">Edit</button><button class="danger" data-delete="teacher" data-id="${t.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="5">No teachers yet.</td></tr>';
}
function renderClasses(){
  $("#classes-grid").innerHTML=data.classes.map(c=>{
    const count=data.students.filter(s=>s.classId===c.id).length;
    const teacher=data.teachers.find(t=>t.id===c.teacherId);
    return `<article class="class-card"><h2>${esc(c.name)}</h2><p>${esc(c.room)} · ${esc(teacher?.name||"No teacher assigned")}</p><strong>${count} students</strong><div class="table-actions" style="margin-top:18px"><button data-edit="class" data-id="${c.id}">Edit</button><button class="danger" data-delete="class" data-id="${c.id}">Delete</button></div></article>`;
  }).join("")||'<p>No classes yet.</p>';
}
function renderAttendance(){
  const classId=$("#attendance-class").value;
  const records=data.attendance[$("#attendance-date").value]||{};
  $("#attendance-table").innerHTML=data.students.filter(s=>!classId||s.classId===classId).map(s=>{
    const status=records[s.id]?.status||"Present";
    const note=records[s.id]?.note||"";
    return `<tr><td><strong>${esc(s.name)}</strong><small>${esc(s.id)}</small></td><td><select class="attendance-select" data-student="${s.id}"><option ${status==="Present"?"selected":""}>Present</option><option ${status==="Absent"?"selected":""}>Absent</option><option ${status==="Late"?"selected":""}>Late</option><option ${status==="Excused"?"selected":""}>Excused</option></select></td><td><input class="attendance-note" data-note="${s.id}" value="${esc(note)}" placeholder="Optional note"></td></tr>`;
  }).join("")||'<tr><td colspan="3">Select a class or add students.</td></tr>';
}
function renderGrades(){
  const classId=$("#grade-class-filter").value;
  $("#grades-table").innerHTML=data.grades.filter(g=>!classId||getStudent(g.studentId).classId===classId).map(g=>`<tr><td>${esc(getStudent(g.studentId).name)}</td><td>${esc(g.subject)}</td><td>${esc(g.assessment)}</td><td>${g.score}%</td><td><span class="badge">${letter(g.score)}</span></td><td><button data-delete="grade" data-id="${g.id}" class="danger">Delete</button></td></tr>`).join("")||'<tr><td colspan="6">No grades recorded.</td></tr>';
}
function renderFees(){
  const due=data.fees.reduce((n,f)=>n+Number(f.amount),0);
  const paid=data.fees.reduce((n,f)=>n+Number(f.paid),0);
  $("#fee-due").textContent=money(due);$("#fee-paid").textContent=money(paid);$("#fee-outstanding").textContent=money(due-paid);
  $("#fees-table").innerHTML=data.fees.map(f=>`<tr><td>${esc(getStudent(f.studentId).name)}</td><td>${esc(f.term)}</td><td>${money(f.amount)}</td><td>${money(f.paid)}</td><td><span class="badge ${f.paid<f.amount?"pending":""}">${f.paid<f.amount?"Partial":"Paid"}</span></td><td><div class="table-actions"><button data-edit="fee" data-id="${f.id}">Edit</button><button class="danger" data-delete="fee" data-id="${f.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="6">No fee records.</td></tr>';
}
function render(){
  renderOptions();renderDashboard();renderStudents();renderTeachers();renderClasses();renderAttendance();renderGrades();renderFees();
}
function field(name,label,value="",type="text",required=true){return `<label class="form-field">${label}<input name="${name}" type="${type}" value="${esc(value)}" ${required?"required":""}></label>`}
function selectField(name,label,options,value=""){return `<label class="form-field">${label}<select name="${name}" required>${options.map(o=>`<option value="${o.value}" ${o.value===value?"selected":""}>${esc(o.label)}</option>`).join("")}</select></label>`}
function openDialog(type,id=null){
  const item=id?data[type==="class"?"classes":`${type}s`].find(x=>x.id===id):null;
  const form=$("#record-form");
  $("#dialog-title").textContent=`${item?"Edit":"Add"} ${type.charAt(0).toUpperCase()+type.slice(1)}`;
  const common=type==="student"?`${field("name","Full name",item?.name||"")}${field("guardian","Guardian name",item?.guardian||"")}${selectField("classId","Class",data.classes.map(c=>({value:c.id,label:c.name})),item?.classId||data.classes[0]?.id)}${selectField("status","Status",[["Active","Active"],["Inactive","Inactive"]].map(x=>({value:x[0],label:x[1]})),item?.status||"Active")}`:
    type==="teacher"?`${field("name","Full name",item?.name||"")}${field("subject","Subject",item?.subject||"")}${field("email","Email",item?.email||"","email")}`:
    type==="class"?`${field("name","Class name",item?.name||"")}${field("room","Room",item?.room||"")}${selectField("teacherId","Teacher",data.teachers.map(t=>({value:t.id,label:t.name})),item?.teacherId||data.teachers[0]?.id)}`:
    type==="grade"?`${selectField("studentId","Student",data.students.map(s=>({value:s.id,label:s.name})),item?.studentId||data.students[0]?.id)}${field("subject","Subject",item?.subject||"")}${field("assessment","Assessment",item?.assessment||"")}${field("score","Score (0-100)",item?.score||"","number")}`:
    `${selectField("studentId","Student",data.students.map(s=>({value:s.id,label:s.name})),item?.studentId||data.students[0]?.id)}${field("term","Term",item?.term||"")}${field("amount","Amount",item?.amount||"","number")}${field("paid","Paid",item?.paid||"","number")}`;
  form.innerHTML=common+`<input type="hidden" name="recordType" value="${type}"><input type="hidden" name="recordId" value="${id||""}"><button class="form-submit" type="submit">Save ${type}</button>`;
  $("#record-dialog").showModal();
}
function deleteRecord(type,id){
  if(!confirm("Delete this record?"))return;
  const collection=type==="class"?"classes":`${type}s`;
  data[collection]=data[collection].filter(x=>x.id!==id);
  if(type==="student"){
    data.grades=data.grades.filter(g=>g.studentId!==id);
    data.fees=data.fees.filter(f=>f.studentId!==id);
    Object.values(data.attendance).forEach(records=>delete records[id]);
  } else if(type==="teacher"){
    data.classes.forEach(c=>{if(c.teacherId===id)c.teacherId=""});
  } else if(type==="class"){
    data.students.forEach(s=>{if(s.classId===id)s.classId=""});
  }
  save();showToast("Record deleted");
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.viewLink)));
document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>openDialog(b.dataset.add)));
document.addEventListener("click",e=>{
  const edit=e.target.closest("[data-edit]");
  const del=e.target.closest("[data-delete]");
  if(edit)openDialog(edit.dataset.edit,edit.dataset.id);
  if(del)deleteRecord(del.dataset.delete,del.dataset.id);
});
$("#record-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#record-dialog").close());
$("#record-form").addEventListener("submit",e=>{
  e.preventEventDefault();
  const values=Object.fromEntries(new FormData(e.target));
  const type=values.recordType,id=values.recordId;
  delete values.recordType;delete values.recordId;
  const collection=type==="class"?"classes":`${type}s`;
  if(type==="grade"||type==="fee"){values.amount=Number(values.amount||0);values.paid=Number(values.paid||0);values.score=Number(values.score||0)}
  if(type==="student"||type==="teacher"||type==="class")values.id=id||`${type.slice(0,3).toUpperCase()}-${Date.now()}`;
  if(type==="grade"||type==="fee")values.id=id||`${type.toUpperCase()}-${Date.now()}`;
  const index=data[collection].findIndex(x=>x.id===id);
  if(index>=0)data[collection][index]=values;else data[collection].push(values);
  $("#record-dialog").close();save();showToast("Record saved");
});
$("#student-search").addEventListener("input",renderStudents);
$("#student-class-filter").addEventListener("change",renderStudents);
$("#attendance-class").addEventListener("change",renderAttendance);
$("#grade-class-filter").addEventListener("change",renderGrades);
$("#attendance-date").value=today;$("#attendance-date").addEventListener("change",renderAttendance);
$("#save-attendance").addEventListener("click",()=>{
  const date=$("#attendance-date").value;
  data.attendance[date]=data.attendance[date]||{};
  document.querySelectorAll(".attendance-select").forEach(s=>data.attendance[date][s.dataset.student]={status:s.value,note:$(`[data-note="${s.dataset.student}"]`).value});
  save();showToast("Attendance saved");
});
$("#reset-data").addEventListener("click",()=>{if(confirm("Reset all school data to demo records?")){data=structuredClone(seed);save();showToast("Demo data reset")}});
$("#export-data").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  link.href=url;
  link.download=`school-data-${today}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Data exported");
});
$("#import-data").addEventListener("click",()=>$("#import-file").click());
$("#import-file").addEventListener("change",async event=>{
  const file=event.target.files[0];
  if(!file)return;
  try{
    const imported=JSON.parse(await file.text());
    if(!Array.isArray(imported.students)||!Array.isArray(imported.teachers)||!Array.isArray(imported.classes)||!imported.attendance||!Array.isArray(imported.grades)||!Array.isArray(imported.fees))throw new Error("Invalid format");
    data=imported;
    save();
    showToast("Data imported");
  }catch{
    showToast("Invalid school data file");
  }
  event.target.value="";
});
$("#menu-toggle").addEventListener("click",()=>$(".sidebar").classList.toggle("open"));
$("#today-label").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"});
$("#school-year").textContent="Academic Year 2026-27";
render();
