const jobs=[
  {id:"JOB-101",title:"Senior Software Engineer",company:"Atlas Ventures",location:"Remote",category:"Technology",type:"Full-time",salary:145000,posted:"2027-01-28",description:"Build reliable web platforms and collaborate with product and design teams on high-impact customer experiences."},
  {id:"JOB-102",title:"Product Designer",company:"Orbit Products",location:"New York",category:"Design",type:"Full-time",salary:118000,posted:"2027-01-27",description:"Create thoughtful product experiences through research, prototyping, and close cross-functional collaboration."},
  {id:"JOB-103",title:"Growth Marketing Manager",company:"Brightworks",location:"Chicago",category:"Marketing",type:"Full-time",salary:102000,posted:"2027-01-26",description:"Lead campaign strategy, experimentation, and growth programs across customer acquisition channels."},
  {id:"JOB-104",title:"Financial Analyst",company:"Northline",location:"Boston",category:"Finance",type:"Full-time",salary:96000,posted:"2027-01-24",description:"Analyze financial performance, build forecasts, and support strategic planning and reporting."},
  {id:"JOB-105",title:"Operations Coordinator",company:"Brightworks",location:"Austin",category:"Operations",type:"Full-time",salary:68000,posted:"2027-01-23",description:"Coordinate daily operations, improve workflows, and support internal teams and vendors."},
  {id:"JOB-106",title:"Frontend Developer",company:"Atlas Ventures",location:"Remote",category:"Technology",type:"Contract",salary:110000,posted:"2027-01-22",description:"Develop accessible, responsive interfaces using modern JavaScript frameworks and design systems."},
  {id:"JOB-107",title:"Brand Designer",company:"Orbit Products",location:"Los Angeles",category:"Design",type:"Full-time",salary:92000,posted:"2027-01-20",description:"Shape visual identity, campaigns, and brand systems across digital and physical experiences."},
  {id:"JOB-108",title:"People Operations Specialist",company:"Northline",location:"Remote",category:"Operations",type:"Full-time",salary:78000,posted:"2027-01-18",description:"Support employee lifecycle programs, onboarding, policy, and people operations initiatives."}
];
let savedJobs=[],applications=[];
try{savedJobs=JSON.parse(localStorage.getItem("hirepath-saved")||"[]");if(!Array.isArray(savedJobs))savedJobs=[]}catch{savedJobs=[]}
try{applications=JSON.parse(localStorage.getItem("hirepath-applications")||"[]");if(!Array.isArray(applications))applications=[]}catch{applications=[]}
let activeFilter="all",query="",location="",sort="featured";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toLocaleString()} / year`;
function showToast(message){const t=$("#jobs-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderJobs(){
  let list=jobs.filter(j=>(activeFilter==="all"||j.category===activeFilter)&&(!query||`${j.title} ${j.company} ${j.category} ${j.description}`.toLowerCase().includes(query))&&(!location||j.location.toLowerCase().includes(location)));
  if(sort==="newest")list.sort((a,b)=>b.posted.localeCompare(a.posted));
  if(sort==="salary-high")list.sort((a,b)=>b.salary-a.salary);
  if(sort==="salary-low")list.sort((a,b)=>a.salary-b.salary);
  $("#job-grid").innerHTML=list.map(j=>`<article class="job-card"><div class="job-card-header"><div class="company-mark">${esc(j.company.split(" ").map(w=>w[0]).join("").slice(0,2))}</div><button class="save-job ${savedJobs.includes(j.id)?"saved":""}" data-save-job="${j.id}" type="button" aria-label="${savedJobs.includes(j.id)?"Remove saved job":"Save job"}">${savedJobs.includes(j.id)?"★":"☆"}</button></div><h3>${esc(j.title)}</h3><div class="job-company">${esc(j.company)} · ${esc(j.location)}</div><div class="job-meta"><span>${esc(j.category)}</span><span>${esc(j.type)}</span><span>${money(j.salary)}</span></div><div class="job-card-footer"><strong>Posted ${new Date(`${j.posted}T12:00:00`).toLocaleDateString(undefined,{month:"short",day:"numeric"})}</strong><button data-job="${j.id}">View role</button></div></article>`).join("");
  $("#job-empty").hidden=list.length>0;
  $("#saved-count").textContent=savedJobs.length;
  $("#jobs-heading").textContent=query||location||activeFilter!=="all"?"Matching roles":"Recommended roles";
}
function openJob(id){
  const job=jobs.find(j=>j.id===id);
  $("#job-dialog-content").innerHTML=`<div class="job-details"><p class="eyebrow">${esc(job.category)}</p><h2>${esc(job.title)}</h2><p>${esc(job.company)} · ${esc(job.location)} · ${esc(job.type)}</p><p>${esc(job.description)}</p><p><strong>Salary:</strong> ${money(job.salary)}</p><form id="application-form" class="application-form"><label>Full name<input id="application-name" required autocomplete="name"></label><label>Email address<input id="application-email" type="email" required autocomplete="email"></label><label>Phone number<input id="application-phone" type="tel" required autocomplete="tel"></label><label>Portfolio or LinkedIn<input id="application-link" type="url" placeholder="https://"></label><label class="full">Why are you interested?<textarea id="application-message" required></textarea></label><p class="full">Demo only. Do not upload or enter real sensitive information.</p><button class="full" type="submit">Submit application</button></form></div>`;
  $("#application-form").addEventListener("submit",event=>submitApplication(event,job));
  $("#job-dialog").showModal();
}
function submitApplication(event,job){
  event.preventEventDefault();
  const application={id:`APP-${Date.now().toString().slice(-8)}`,jobId:job.id,jobTitle:job.title,company:job.company,name:$("#application-name").value.trim(),email:$("#application-email").value.trim(),status:"Submitted",submittedAt:new Date().toISOString()};
  applications.unshift(application);localStorage.setItem("hirepath-applications",JSON.stringify(applications));
  $("#job-dialog").close();renderApplications();showToast("Application submitted");
}
function renderApplications(){
  $("#applications-list").innerHTML=applications.length?applications.map(a=>`<article class="application-item"><h3>${esc(a.jobTitle)}</h3><p>${esc(a.company)} · ${esc(a.id)}</p><p>Submitted ${new Date(a.submittedAt).toLocaleDateString()}</p><strong>${esc(a.status)}</strong></article>`).join(""):'<p class="empty-applications">No applications yet.</p>';
}
function openDrawer(mode){
  $("#applications-drawer-title").textContent=mode==="saved"?"Saved jobs":"My applications";
  if(mode==="saved"){
    $("#applications-list").innerHTML=savedJobs.length?savedJobs.map(id=>{const j=jobs.find(x=>x.id===id);return j?`<article class="application-item"><h3>${esc(j.title)}</h3><p>${esc(j.company)} · ${esc(j.location)}</p><strong>${money(j.salary)}</strong></article>`:""}).join(""):'<p class="empty-applications">No saved jobs yet.</p>';
  }else renderApplications();
  $("#applications-drawer").classList.add("open");$("#applications-drawer").setAttribute("aria-hidden","false");$("#jobs-overlay").classList.add("show");
}
function closeDrawer(){ $("#applications-drawer").classList.remove("open");$("#applications-drawer").setAttribute("aria-hidden","true");$("#jobs-overlay").classList.remove("show") }
$("#job-search-form").addEventListener("submit",event=>{event.preventDefault();query=$("#job-query").value.trim().toLowerCase();location=$("#job-location").value.trim().toLowerCase();renderJobs();document.querySelector("#jobs").scrollIntoView({behavior:"smooth"})});
$("#job-sort").addEventListener("change",event=>{sort=event.target.value;renderJobs()});
document.querySelectorAll("[data-job-filter]").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.jobFilter;document.querySelectorAll("[data-job-filter]").forEach(x=>x.classList.toggle("active",x===b));renderJobs()}));
document.addEventListener("click",event=>{
  const job=event.target.closest("[data-job]");
  const save=event.target.closest("[data-save-job]");
  if(job)openJob(job.dataset.job);
  if(save){const id=save.dataset.saveJob;savedJobs=savedJobs.includes(id)?savedJobs.filter(x=>x!==id):[...savedJobs,id];localStorage.setItem("hirepath-saved",JSON.stringify(savedJobs));renderJobs()}
});
$("#saved-jobs-button").addEventListener("click",()=>openDrawer("saved"));
$("#applications-button").addEventListener("click",()=>openDrawer("applications"));
$("#close-applications").addEventListener("click",closeDrawer);
$("#jobs-overlay").addEventListener("click",closeDrawer);
$("#job-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#job-dialog").close());
$("#candidate-signin").addEventListener("click",()=>showToast("Demo candidate sign-in is available."));
renderJobs();renderApplications();
