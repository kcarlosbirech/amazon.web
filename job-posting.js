const key="hirepath-job-postings";
const seed=[
  {id:"POST-101",title:"Senior Software Engineer",department:"Technology",location:"Remote",type:"Full-time",salary:"$130,000 - $155,000",description:"Build reliable web platforms.",status:"Published",applicants:24},
  {id:"POST-102",title:"Product Designer",department:"Design",location:"New York",type:"Full-time",salary:"$105,000 - $125,000",description:"Create thoughtful product experiences.",status:"Published",applicants:18},
  {id:"POST-103",title:"Growth Marketing Manager",department:"Marketing",location:"Chicago",type:"Full-time",salary:"$90,000 - $110,000",description:"Lead campaign strategy.",status:"Draft",applicants:0}
];
let postings=[];
try{postings=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(postings))postings=structuredClone(seed)}catch{postings=structuredClone(seed)}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let editId=null;
function showToast(message){const t=$("#posting-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(key,JSON.stringify(postings));render()}
function render(){
  const query=$("#posting-search").value.trim().toLowerCase();
  $("#posting-published").textContent=postings.filter(p=>p.status==="Published").length;
  $("#posting-drafts").textContent=postings.filter(p=>p.status==="Draft").length;
  $("#posting-closed").textContent=postings.filter(p=>p.status==="Closed").length;
  $("#posting-table").innerHTML=postings.filter(p=>`${p.title} ${p.department} ${p.location}`.toLowerCase().includes(query)).map(p=>`<tr><td><strong>${esc(p.title)}</strong><br>${esc(p.type)}</td><td>${esc(p.department)}</td><td>${esc(p.location)}</td><td>${p.applicants}</td><td><span class="posting-status ${p.status.toLowerCase()}">${esc(p.status)}</span></td><td><div class="posting-actions"><button data-edit-post="${p.id}">Edit</button><button data-close-post="${p.id}">${p.status==="Closed"?"Reopen":"Close"}</button></div></td></tr>`).join("")||'<tr><td class="empty-postings" colspan="6">No job posts found.</td></tr>';
}
function openPosting(id=null){
  editId=id;
  const post=id?postings.find(p=>p.id===id):null;
  $("#posting-dialog-title").textContent=post?"Edit job post":"Create job post";
  $("#posting-form").reset();
  if(post)Object.keys(post).forEach(key=>{if($("#posting-form").elements[key])$("#posting-form").elements[key].value=post[key]});
  $("#posting-dialog").showModal();
}
$("#create-posting").addEventListener("click",()=>openPosting());
$("#posting-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#posting-dialog").close());
$("#posting-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));if(editId){const index=postings.findIndex(p=>p.id===editId);postings[index]={...postings[index],...values}}else{postings.unshift({...values,id:`POST-${Date.now()}`,applicants:0})}$("#posting-dialog").close();save();showToast("Job post saved")});
$("#posting-search").addEventListener("input",render);
document.addEventListener("click",event=>{
  const edit=event.target.closest("[data-edit-post]");
  const close=event.target.closest("[data-close-post]");
  if(edit)openPosting(edit.dataset.editPost);
  if(close){const post=postings.find(p=>p.id===close.dataset.closePost);if(post){post.status=post.status==="Closed"?"Published":"Closed";save();showToast("Job post updated")}}
});
render();
