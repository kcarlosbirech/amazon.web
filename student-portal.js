const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const classes=[{name:"Mathematics",teacher:"Sarah Miller",room:"Room 201",time:"8:30 AM"},{name:"English",teacher:"James Wilson",room:"Room 105",time:"10:00 AM"},{name:"Science",teacher:"Noah Kim",room:"Lab 2",time:"11:30 AM"}];
const assignments=[{title:"Quadratic equations",course:"Mathematics",due:"Jan 16",status:"Due"} ,{title:"Essay draft",course:"English",due:"Jan 18",status:"In progress"} ,{title:"Lab report",course:"Science",due:"Jan 20",status:"Submitted"}];
function showView(view){document.querySelectorAll(".portal-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#portal-title").textContent=view.charAt(0).toUpperCase()+view.slice(1)}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("#portal-menu").addEventListener("click",()=>$(".portal-sidebar").classList.toggle("open"));
$("#student-schedule").innerHTML=classes.map(c=>`<div class="schedule-row"><div><strong>${esc(c.name)}</strong><small>${esc(c.teacher)}</small></div><strong>${esc(c.time)}</strong><span>${esc(c.room)}</span></div>`).join("");
$("#student-classes").innerHTML=classes.map(c=>`<article class="portal-card"><h2>${esc(c.name)}</h2><p>${esc(c.teacher)} · ${esc(c.room)}</p><strong>${esc(c.time)}</strong></article>`).join("");
$("#student-assignment-list").innerHTML=assignments.map(a=>`<div class="assignment-row"><div><strong>${esc(a.title)}</strong><p>${esc(a.course)} · Due ${esc(a.due)}</p></div><strong>${esc(a.status)}</strong></div>`).join("");
$("#student-grades").innerHTML=[["Mathematics","Algebra quiz","A","94"],["English","Essay","B+","88"],["Science","Lab report","A-","91"]].map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("");
$("#student-attendance").innerHTML=[["Mathematics","Present"],["English","Present"],["Science","Present"],["History","Absent"]].map(r=>`<div class="attendance-row"><strong>${esc(r[0])}</strong><span>${esc(r[1])}</span></div>`).join("");
