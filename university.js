const courses=[
  {id:"CS-201",name:"Data Structures",instructor:"Dr. Sophia Miller",schedule:"Mon/Wed 10:00-11:15",location:"Tech 204",credits:3,seats:18},
  {id:"MATH-240",name:"Linear Algebra",instructor:"Prof. James Wilson",schedule:"Tue/Thu 09:00-10:15",location:"Science 112",credits:3,seats:12},
  {id:"ENG-210",name:"Professional Writing",instructor:"Dr. Maya Patel",schedule:"Tue/Thu 13:00-14:15",location:"Arts 301",credits:3,seats:9},
  {id:"BIO-150",name:"General Biology",instructor:"Dr. Noah Kim",schedule:"Mon/Wed 14:00-15:15",location:"Science 201",credits:4,seats:21},
  {id:"ECON-101",name:"Principles of Economics",instructor:"Prof. Olivia Brown",schedule:"Fri 10:00-12:30",location:"Business 105",credits:3,seats:15},
  {id:"HIST-220",name:"Modern World History",instructor:"Dr. Ethan Davis",schedule:"Mon/Wed 12:30-13:45",location:"Humanities 208",credits:3,seats:7}
];
const records=[
  {term:"Fall 2026",course:"Introduction to Programming",credits:3,grade:"A",points:12},
  {term:"Fall 2026",course:"College Mathematics",credits:4,grade:"A-",points:14.8},
  {term:"Fall 2026",course:"Academic Writing",credits:3,grade:"B+",points:9.9},
  {term:"Spring 2026",course:"Introduction to Psychology",credits:3,grade:"A",points:12},
  {term:"Spring 2026",course:"Ethics and Society",credits:3,grade:"B",points:9}
];
const degreeRequirements=[
  {name:"University core",detail:"English, mathematics, sciences, and humanities",required:30,completed:24,status:"In progress"},
  {name:"Computer Science core",detail:"Programming, data structures, and systems",required:42,completed:36,status:"In progress"},
  {name:"Major electives",detail:"Advanced computer science electives",required:18,completed:9,status:"In progress"},
  {name:"Capstone experience",detail:"Senior project or approved equivalent",required:6,completed:0,status:"Not started"},
  {name:"General electives",detail:"Any approved university courses",required:24,completed:18,status:"In progress"}
];
const performanceCourses=[
  {id:"CS-201",name:"Data Structures",grade:"A",gradePercent:94,attendance:96,due:1},
  {id:"MATH-240",name:"Linear Algebra",grade:"B+",gradePercent:88,attendance:92,due:1},
  {id:"ENG-210",name:"Professional Writing",grade:"A-",gradePercent:91,attendance:95,due:1}
];
const resources=[
  {id:"RES-1",title:"Digital Library",category:"Digital",description:"Search journals, ebooks, databases, and licensed academic publications."},
  {id:"RES-2",title:"Research Databases",category:"Research",description:"Access discipline-specific databases and scholarly research tools."},
  {id:"RES-3",title:"Study Rooms",category:"Study",description:"Find available group study rooms and quiet study locations."},
  {id:"RES-4",title:"Writing Center",category:"Support",description:"Get feedback and support for essays, reports, and academic writing."},
  {id:"RES-5",title:"Citation Guide",category:"Research",description:"Review APA, MLA, Chicago, and other citation formats."},
  {id:"RES-6",title:"Tutoring Services",category:"Support",description:"Book individual or group tutoring for supported subjects."}
];
const campusServices=[
  {id:"CSVC-1",name:"Campus dining",category:"Dining",description:"View meal plans, dining hall hours, menus, and dietary information."},
  {id:"CSVC-2",name:"Campus shuttle",category:"Transport",description:"Review shuttle routes, operating hours, and service alerts."},
  {id:"CSVC-3",name:"Student health",category:"Health",description:"Schedule appointments and find health and wellness information."},
  {id:"CSVC-4",name:"IT support",category:"Support",description:"Get help with student accounts, campus Wi-Fi, and university software."},
  {id:"CSVC-5",name:"Counseling services",category:"Health",description:"Access confidential counseling and well-being support."},
  {id:"CSVC-6",name:"Accessibility services",category:"Support",description:"Request accommodations and access campus accessibility resources."}
];
const faculty=[
  {id:"FAC-1",name:"Dr. Sophia Miller",department:"Computer Science",office:"Tech 204",officeHours:"Mon/Wed 10:00-11:30"},
  {id:"FAC-2",name:"Prof. James Wilson",department:"Mathematics",office:"Science 112",officeHours:"Tue/Thu 11:00-12:30"},
  {id:"FAC-3",name:"Dr. Maya Patel",department:"English",office:"Arts 301",officeHours:"Tue/Thu 14:00-15:30"},
  {id:"FAC-4",name:"Dr. Noah Kim",department:"Biology",office:"Science 201",officeHours:"Mon/Wed 15:00-16:30"}
];
let campusCategory="all";
let resourceCategory="all",resourceQuery="";
let savedResources=[];
try{savedResources=JSON.parse(localStorage.getItem("northbridge-saved-resources")||"[]");if(!Array.isArray(savedResources))savedResources=[]}catch{savedResources=[]}
const key="northbridge-registration";
let registered=[];
try{registered=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(registered))registered=[]}catch{registered=[]}
const financeKey="northbridge-finance";
let finance=[];
try{finance=JSON.parse(localStorage.getItem(financeKey)||"[]");if(!Array.isArray(finance))finance=[]}catch{finance=[]}
if(!finance.length){
  finance=[
    {date:"2027-01-05",description:"Spring tuition",type:"Charge",amount:4850,status:"Due"},
    {date:"2027-01-05",description:"Student service fee",type:"Charge",amount:320,status:"Due"},
    {date:"2027-01-08",description:"Financial aid credit",type:"Credit",amount:2200,status:"Applied"}
  ];
  localStorage.setItem(financeKey,JSON.stringify(finance));
}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#student-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showView(view){document.querySelectorAll(".student-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-student-view]").forEach(b=>b.classList.toggle("active",b.dataset.studentView===view));$("#student-view-title").textContent=view==="registration"?"Course registration":view.charAt(0).toUpperCase()+view.slice(1);$(".student-sidebar").classList.remove("open")}
function renderCourses(){
  const query=$("#course-search").value.trim().toLowerCase();
  const selected=registered.map(c=>c.id);
  $("#course-table").innerHTML=courses.filter(c=>`${c.id} ${c.name} ${c.instructor}`.toLowerCase().includes(query)).map(c=>`<tr><td><strong>${esc(c.id)}</strong><br>${esc(c.name)}</td><td>${esc(c.instructor)}</td><td>${esc(c.schedule)}</td><td>${c.credits}</td><td>${selected.includes(c.id)?Math.max(0,c.seats-1):c.seats}</td><td><button class="course-action ${selected.includes(c.id)?"registered":""}" data-course="${c.id}">${selected.includes(c.id)?"Registered":"Register"}</button></td></tr>`).join("");
  const credits=registered.reduce((n,c)=>n+c.credits,0);
  $("#registration-count").textContent=`${credits} credits selected`;
}
function renderSchedule(){
  const selected=registered.length?registered:courses.slice(0,2);
  $("#schedule-table").innerHTML=selected.map(c=>`<tr><td><strong>${esc(c.id)}</strong><br>${esc(c.name)}</td><td>${esc(c.instructor)}</td><td>${esc(c.schedule)}</td><td>${esc(c.location)}</td><td>${c.credits}</td><td><button data-drop="${c.id}">Drop</button></td></tr>`).join("");
  $("#dashboard-schedule").innerHTML=selected.slice(0,3).map(c=>`<div class="schedule-row"><div><strong>${esc(c.id)} · ${esc(c.name)}</strong><small>${esc(c.instructor)}</small></div><div>${esc(c.schedule)}</div><strong>${esc(c.location)}</strong></div>`).join("");
  $("#dashboard-credits").textContent=registered.reduce((n,c)=>n+c.credits,0);
}
function renderRecords(){
  $("#records-table").innerHTML=records.map(r=>`<tr><td>${esc(r.term)}</td><td>${esc(r.course)}</td><td>${r.credits}</td><td><strong>${esc(r.grade)}</strong></td><td>${r.points.toFixed(1)}</td></tr>`).join("");
  const totalPoints=records.reduce((n,r)=>n+r.points,0),totalCredits=records.reduce((n,r)=>n+r.credits,0);
  $("#dashboard-gpa").textContent=(totalPoints/totalCredits).toFixed(2);
  $("#dashboard-courses").textContent=records.length;
  $("#transcript-table").innerHTML=records.map(r=>`<tr><td>${esc(r.term)}</td><td>${esc(r.course)}</td><td>${r.credits}</td><td>${esc(r.grade)}</td></tr>`).join("");
  $("#transcript-summary").innerHTML=`<div class="transcript-summary"><article><span>Total credits</span><strong>${totalCredits}</strong></article><article><span>Cumulative GPA</span><strong>${(totalPoints/totalCredits).toFixed(2)}</strong></article><article><span>Academic standing</span><strong>Good</strong></article></div>`;
}
function renderFinance(){
  const charges=finance.filter(f=>f.type==="Charge").reduce((n,f)=>n+Number(f.amount),0);
  const credits=finance.filter(f=>f.type==="Credit").reduce((n,f)=>n+Number(f.amount),0);
  const payments=finance.filter(f=>f.type==="Payment").reduce((n,f)=>n+Number(f.amount),0);
  const balance=charges-credits-payments;
  $("#finance-charges").textContent=`$${charges.toFixed(2)}`;
  $("#finance-payments").textContent=`$${(credits+payments).toFixed(2)}`;
  $("#finance-balance").textContent=`$${balance.toFixed(2)}`;
  $("#finance-table").innerHTML=finance.map(f=>`<tr><td>${esc(f.date)}</td><td>${esc(f.description)}</td><td>${esc(f.type)}</td><td>${f.type==="Charge"?"":"−"}$${Number(f.amount).toFixed(2)}</td><td>${esc(f.status)}</td></tr>`).join("");
}
function renderDegree(){
  const required=degreeRequirements.reduce((n,r)=>n+r.required,0);
  const completed=degreeRequirements.reduce((n,r)=>n+r.completed,0);
  const inProgress=registered.reduce((n,c)=>n+c.credits,0);
  const remaining=Math.max(0,required-completed-inProgress);
  const percent=Math.round((completed+inProgress)/required*100);
  $("#degree-completed").textContent=completed;
  $("#degree-in-progress").textContent=inProgress;
  $("#degree-remaining").textContent=remaining;
  $("#degree-ready").textContent=remaining===0?"Yes":"No";
  $("#degree-progress-value").textContent=`${percent}%`;
  $("#degree-progress-bar").style.width=`${Math.min(100,percent)}%`;
  $("#degree-requirements").innerHTML=degreeRequirements.map(r=>`<div class="requirement-row"><div><strong>${esc(r.name)}</strong><small>${esc(r.detail)}</small></div><div>${r.completed} / ${r.required} credits</div><span class="requirement-status ${r.completed>=r.required?"complete":""}">${esc(r.status)}</span></div>`).join("");
}
function renderPerformance(){
  $("#performance-courses").innerHTML=performanceCourses.map(c=>`
    <article class="performance-course">
      <div class="performance-course-heading"><div><strong>${esc(c.id)} · ${esc(c.name)}</strong><span>Current grade: ${esc(c.grade)}</span></div><strong>${c.due} assignment${c.due===1?"":"s"} due</strong></div>
      <div class="performance-bars">
        <div class="performance-bar"><label><span>Grade</span><span>${c.gradePercent}%</span></label><div><span style="width:${c.gradePercent}%"></span></div></div>
        <div class="performance-bar"><label><span>Attendance</span><span>${c.attendance}%</span></label><div><span style="width:${c.attendance}%"></span></div></div>
      </div>
    </article>
  `).join("");
}
function renderResources(){
  const filtered=resources.filter(r=>(resourceCategory==="all"||r.category===resourceCategory)&&`${r.title} ${r.category} ${r.description}`.toLowerCase().includes(resourceQuery));
  $("#resource-grid").innerHTML=filtered.map(r=>`<article class="resource-card"><h2>${esc(r.title)}</h2><p>${esc(r.description)}</p><div class="resource-card-footer"><span>${esc(r.category)}</span><button class="${savedResources.includes(r.id)?"saved":""}" data-save-resource="${r.id}" type="button" aria-label="${savedResources.includes(r.id)?"Remove saved resource":"Save resource"}">${savedResources.includes(r.id)?"★":"☆"}</button></div></article>`).join("");
  $("#resource-empty").hidden=filtered.length>0;
}
function renderCampusServices(){
  const filtered=campusServices.filter(s=>campusCategory==="all"||s.category===campusCategory);
  $("#campus-service-grid").innerHTML=filtered.map(s=>`<article class="campus-service-card"><h2>${esc(s.name)}</h2><p>${esc(s.description)}</p><div><span>${esc(s.category)}</span><button data-request-service="${s.id}">Request</button></div></article>`).join("");
}
function renderFaculty(){
  const query=$("#faculty-search").value.trim().toLowerCase();
  $("#faculty-grid").innerHTML=faculty.filter(f=>`${f.name} ${f.department} ${f.office}`.toLowerCase().includes(query)).map(f=>`<article class="faculty-card"><strong>${esc(f.name)}</strong><span>${esc(f.department)} · ${esc(f.office)}</span><span>Office hours: ${esc(f.officeHours)}</span></article>`).join("");
}
function render(){renderCourses();renderSchedule();renderRecords();renderFinance();renderDegree();renderPerformance();renderResources();renderCampusServices();renderFaculty()}
document.querySelectorAll("[data-student-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.studentView)));
document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.viewLink)));
$("#go-registration").addEventListener("click",()=>showView("registration"));
$("#course-search").addEventListener("input",renderCourses);
document.addEventListener("click",event=>{
  const register=event.target.closest("[data-course]");
  const drop=event.target.closest("[data-drop]");
  if(register){
    const id=register.dataset.course;
    if(registered.some(c=>c.id===id)){registered=registered.filter(c=>c.id!==id)}else{const course=courses.find(c=>c.id===id);if(course)registered.push(course)}
    localStorage.setItem(key,JSON.stringify(registered));render();showToast("Registration updated");
  }
  if(drop){registered=registered.filter(c=>c.id!==drop.dataset.drop);localStorage.setItem(key,JSON.stringify(registered));render();showToast("Course dropped")}
});
$("#student-menu").addEventListener("click",()=>$(".student-sidebar").classList.toggle("open"));
$("#view-registration-summary").addEventListener("click",()=>{
  $("#registration-summary").innerHTML=(registered.length?registered.map(c=>`<div class="registration-summary-row"><strong>${esc(c.id)} · ${esc(c.name)}</strong><span>${c.credits} credits</span></div>`).join(""):'<p>No courses selected.</p>')+`<div class="registration-summary-row registration-total"><strong>Total credits</strong><strong>${registered.reduce((n,c)=>n+c.credits,0)}</strong></div>`;
  $("#registration-dialog").showModal();
});
function downloadText(filename,text){const url=URL.createObjectURL(new Blob([text],{type:"text/plain"}));const link=document.createElement("a");link.href=url;link.download=filename;link.click();URL.revokeObjectURL(url)}
$("#download-schedule").addEventListener("click",()=>downloadText("student-schedule.txt",registered.map(c=>`${c.id} ${c.name} | ${c.schedule} | ${c.location}`).join("\n")));
$("#download-transcript").addEventListener("click",()=>downloadText("academic-transcript.txt",records.map(r=>`${r.term} | ${r.course} | ${r.credits} credits | ${r.grade}`).join("\n")));
$("#student-signout").addEventListener("click",()=>showToast("Demo student session ended."));
$("#make-payment").addEventListener("click",()=>$("#payment-dialog").showModal());
$("#payment-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#payment-dialog").close());
$("#payment-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  const amount=Number($("#payment-amount").value);
  if(amount<=0)return;
  finance.push({date:new Date().toISOString().slice(0,10),description:"Demo payment",type:"Payment",amount,status:"Posted",method:$("#payment-method").value,reference:$("#payment-reference").value});
  localStorage.setItem(financeKey,JSON.stringify(finance));
  $("#payment-dialog").close();event.target.reset();renderFinance();showToast("Demo payment posted");
});
$("#graduation-request").addEventListener("click",()=>showToast("Graduation review request submitted for demo processing."));
$("#faculty-search").addEventListener("input",renderFaculty);
$("#book-advising").addEventListener("click",()=>$("#advising-dialog").showModal());
$("#contact-advisor").addEventListener("click",()=>showToast("Advisor contact request sent."));
$("#advising-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#advising-dialog").close());
$("#advising-form").addEventListener("submit",event=>{event.preventEventDefault();$("#advising-dialog").close();event.target.reset();showToast("Advising appointment requested.")});
$("#resource-search-form").addEventListener("submit",event=>{event.preventDefault();resourceQuery=$("#resource-search").value.trim().toLowerCase();renderResources()});
document.querySelectorAll("[data-resource-category]").forEach(b=>b.addEventListener("click",()=>{resourceCategory=b.dataset.resourceCategory;document.querySelectorAll("[data-resource-category]").forEach(x=>x.classList.toggle("active",x===b));renderResources()}));
document.querySelectorAll("[data-campus-category]").forEach(b=>b.addEventListener("click",()=>{campusCategory=b.dataset.campusCategory;document.querySelectorAll("[data-campus-category]").forEach(x=>x.classList.toggle("active",x===b));renderCampusServices()}));
document.addEventListener("click",event=>{
  const save=event.target.closest("[data-save-resource]");
  if(!save)return;
  savedResources=savedResources.includes(save.dataset.saveResource)?savedResources.filter(id=>id!==save.dataset.saveResource):[...savedResources,save.dataset.saveResource];
  localStorage.setItem("northbridge-saved-resources",JSON.stringify(savedResources));
  renderResources();
});
document.addEventListener("click",event=>{
  const request=event.target.closest("[data-request-service]");
  if(request){showToast("Campus service request submitted for demo processing.");}
});
render();
