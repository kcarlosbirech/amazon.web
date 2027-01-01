const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const classes=[{name:"Grade 10-A Mathematics",room:"Room 201",time:"8:30 AM",students:28},{name:"Grade 10-B Mathematics",room:"Room 202",time:"10:00 AM",students:26},{name:"Grade 11-A Algebra",room:"Room 201",time:"11:30 AM",students:30},{name:"Grade 11-B Algebra",room:"Room 202",time:"1:00 PM",students:28}];
let assignments=[{title:"Quadratic equations",className:"Grade 10-A Mathematics",due:"Jan 16"} ,{title:"Linear functions",className:"Grade 10-B Mathematics",due:"Jan 18"}];
function showToast(message){const t=$("#teacher-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showView(view){document.querySelectorAll(".teacher-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-teacher-view]").forEach(b=>b.classList.toggle("active",b.dataset.teacherView===view));$("#teacher-title").textContent=view.charAt(0).toUpperCase()+view.slice(1)}
function renderAssignments(){ $("#teacher-assignment-list").innerHTML=assignments.map(a=>`<div class="assignment-row"><div><strong>${esc(a.title)}</strong><p>${esc(a.className)} · Due ${esc(a.due)}</p></div><strong>Active</strong></div>`).join("")}
document.querySelectorAll("[data-teacher-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.teacherView)));
$("#teacher-menu").addEventListener("click",()=>$(".teacher-sidebar").classList.toggle("open"));
$("#teacher-today-classes").innerHTML=classes.slice(0,3).map(c=>`<div class="class-row"><div><strong>${esc(c.name)}</strong><small>${esc(c.room)} · ${c.students} students</small></div><strong>${esc(c.time)}</strong></div>`).join("");
$("#teacher-class-grid").innerHTML=classes.map(c=>`<article class="teacher-card"><h2>${esc(c.name)}</h2><p>${esc(c.room)} · ${c.students} students</p><strong>${esc(c.time)}</strong></article>`).join("");
$("#teacher-attendance").innerHTML=["Emma Johnson","Noah Williams","Olivia Brown","Liam Davis"].map(name=>`<tr><td><strong>${esc(name)}</strong></td><td><select class="attendance-select"><option>Present</option><option>Absent</option><option>Late</option><option>Excused</option></select></td><td><input class="attendance-note" placeholder="Optional note"></td></tr>`).join("");
$("#save-attendance").addEventListener("click",()=>showToast("Attendance saved"));
$("#teacher-grades").innerHTML=[["Emma Johnson","Quadratic equations","94","A"],["Noah Williams","Quadratic equations","88","B+"],["Olivia Brown","Linear functions","91","A-"]].map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("");
$("#teacher-message-list").innerHTML=[["Parent: Michael Johnson","Thank you for the update."],["Student: Olivia Brown","Could you review the assignment?"]].map(r=>`<div class="message-row"><div><strong>${esc(r[0])}</strong><p>${esc(r[1])}</p></div></div>`).join("");
$("#teacher-message-form").addEventListener("submit",event=>{event.preventEventDefault();const text=$("#teacher-message-text").value.trim();if(!text)return;$("#teacher-message-list").insertAdjacentHTML("afterbegin",`<div class="message-row"><div><strong>Teacher</strong><p>${esc(text)}</p></div></div>`);$("#teacher-message-text").value=""});
$("#create-assignment").addEventListener("click",()=>$("#assignment-dialog").showModal());
$("#assignment-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#assignment-dialog").close());
$("#assignment-form").addEventListener("submit",event=>{event.preventDefault();const values=Object.fromEntries(new FormData(event.target));assignments.unshift({title:values.title,className:values.class,due:values.due});renderAssignments();$("#assignment-dialog").close();event.target.reset();showToast("Assignment created")});
renderAssignments();
