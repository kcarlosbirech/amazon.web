const key="northfield-announcements";
const seed=[
  {id:"ANN-1",title:"Spring term opens Monday",audience:"All",priority:"Important",message:"Classes resume Monday. Please review the updated timetable and arrive on time.",publishedAt:"2027-01-08T09:00:00"},
  {id:"ANN-2",title:"Parent-teacher conferences",audience:"Student",priority:"Normal",message:"Conference booking will open this week for families and guardians.",publishedAt:"2027-01-07T14:30:00"},
  {id:"ANN-3",title:"Staff development day",audience:"Teacher",priority:"Normal",message:"Teachers are invited to the professional development program on Friday.",publishedAt:"2027-01-06T11:15:00"}
];
let announcements=[];
try{announcements=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(announcements))announcements=structuredClone(seed)}catch{announcements=structuredClone(seed)}
let filter="all";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#announcement-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function render(){
  const visible=announcements.filter(a=>filter==="all"||a.audience==="All"||a.audience===filter);
  $("#announcement-list").innerHTML=visible.length?visible.map(a=>`<article class="announcement-card ${a.priority.toLowerCase()}"><header><div><h2>${esc(a.title)}</h2><div class="announcement-meta"><span>${esc(a.audience)}</span><span>${new Date(a.publishedAt).toLocaleString()}</span></div></div><span class="announcement-priority ${a.priority.toLowerCase()}">${esc(a.priority)}</span></header><p>${esc(a.message)}</p></article>`).join(""):'<p style="padding:50px;text-align:center;color:var(--muted)">No announcements for this audience.</p>';
}
document.querySelectorAll("[data-announcement-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.announcementFilter;document.querySelectorAll("[data-announcement-filter]").forEach(x=>x.classList.toggle("active",x===b));render()}));
$("#create-announcement").addEventListener("click",()=>$("#announcement-dialog").showModal());
$("#announcement-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#announcement-dialog").close());
$("#announcement-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));announcements.unshift({...values,id:`ANN-${Date.now()}`,publishedAt:new Date().toISOString()});localStorage.setItem(key,JSON.stringify(announcements));$("#announcement-dialog").close();event.target.reset();render();showToast("Announcement published")});
render();
