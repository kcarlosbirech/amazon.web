const storageKey="evently-organizer-events";
const defaultEvents=[
  {id:"ORG-101",title:"Midnight City Live",date:"2027-02-14",time:"20:00",venue:"Madison Square Garden",city:"New York",category:"Music",price:89,capacity:1200,sold:858,revenue:76362,status:"Published"},
  {id:"ORG-102",title:"Future Tech Summit",date:"2027-02-20",time:"09:00",venue:"Moscone Center",city:"San Francisco",category:"Technology",price:149,capacity:800,sold:704,revenue:104896,status:"Published"},
  {id:"ORG-103",title:"Modern Art After Dark",date:"2027-03-05",time:"19:00",venue:"Tate Modern",city:"London",category:"Arts",price:35,capacity:300,sold:252,revenue:8820,status:"Draft"},
  {id:"ORG-104",title:"City Marathon Weekend",date:"2027-03-21",time:"07:30",venue:"Grant Park",city:"Chicago",category:"Sports",price:65,capacity:2500,sold:1889,revenue:122785,status:"Published"}
];
let organizerEvents;
try{organizerEvents=JSON.parse(localStorage.getItem(storageKey)||"null")||structuredClone(defaultEvents)}catch{organizerEvents=structuredClone(defaultEvents)}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const formatDate=v=>new Date(`${v}T12:00:00`).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
let activeView="overview";
function save(){localStorage.setItem(storageKey,JSON.stringify(organizerEvents));render()}
function showToast(message){const t=$("#organizer-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showView(view){
  activeView=view;
  document.querySelectorAll(".organizer-view").forEach(el=>el.hidden=el.id!==`${view}-view`);
  document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  $("#organizer-view-title").textContent=view.charAt(0).toUpperCase()+view.slice(1);
  $(".organizer-sidebar").classList.remove("open");
}
function renderOverview(){
  const revenue=organizerEvents.reduce((n,e)=>n+Number(e.revenue),0);
  const sold=organizerEvents.reduce((n,e)=>n+Number(e.sold),0);
  $("#gross-revenue").textContent=money(revenue);
  $("#tickets-sold").textContent=sold.toLocaleString();
  $("#orders-count").textContent=(sold/2.4).toFixed(0);
  $("#attendance-rate").textContent="91%";
  const bars=[42,58,51,73,68,86,79,94];
  $("#sales-chart").innerHTML=bars.map((height,i)=>`<i style="height:${height}%"><span>${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"][i]}</span></i>`).join("");
  const sorted=[...organizerEvents].sort((a,b)=>b.revenue-a.revenue);
  $("#event-performance").innerHTML=sorted.slice(0,4).map(e=>`<div class="performance-row"><div><strong>${esc(e.title)}</strong><span>${e.sold} tickets · ${formatDate(e.date)}</span></div><strong>${money(e.revenue)}</strong></div>`).join("");
  $("#upcoming-events").innerHTML=organizerEvents.filter(e=>e.status==="Published").sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4).map(e=>`<div class="performance-row"><div><strong>${esc(e.title)}</strong><span>${formatDate(e.date)} · ${esc(e.venue)}, ${esc(e.city)}</span></div><strong>${e.sold}/${e.capacity}</strong></div>`).join("");
}
function renderEvents(){
  const query=$("#event-search").value.trim().toLowerCase();
  $("#organizer-events-table").innerHTML=organizerEvents.filter(e=>`${e.title} ${e.venue} ${e.city}`.toLowerCase().includes(query)).map(e=>`<tr><td><strong>${esc(e.title)}</strong><small>${esc(e.category)}</small></td><td>${formatDate(e.date)}<br>${esc(e.time)}</td><td>${esc(e.venue)}<br>${esc(e.city)}</td><td>${e.sold}/${e.capacity}</td><td>${money(e.revenue)}</td><td><span class="status-badge ${e.status.toLowerCase()}">${esc(e.status)}</span></td><td><div class="table-actions"><button data-edit="${e.id}">Edit</button><button class="danger" data-delete="${e.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="7">No events found.</td></tr>';
}
function renderOrders(){
  const orders=[
    {id:"ORD-2041",customer:"Alex Morgan",event:"Midnight City Live",date:"2027-01-28",tickets:2,total:178,status:"Completed"},
    {id:"ORD-2040",customer:"Jordan Lee",event:"Future Tech Summit",date:"2027-01-27",tickets:1,total:149,status:"Completed"},
    {id:"ORD-2039",customer:"Taylor Reed",event:"Modern Art After Dark",date:"2027-01-25",tickets:4,total:140,status:"Pending"},
    {id:"ORD-2038",customer:"Sam Patel",event:"City Marathon Weekend",date:"2027-01-22",tickets:2,total:130,status:"Refunded"}
  ];
  $("#organizer-orders-table").innerHTML=orders.map(o=>`<tr><td><strong>${o.id}</strong></td><td>${esc(o.customer)}</td><td>${esc(o.event)}</td><td>${o.date}</td><td>${o.tickets}</td><td>${money(o.total)}</td><td><span class="status-badge ${o.status==="Pending"?"draft":o.status==="Refunded"?"cancelled":""}">${o.status}</span></td></tr>`).join("");
}
function renderAttendees(){
  const attendees=[
    {name:"Alex Morgan",email:"alex@example.com",event:"Midnight City Live",tickets:2,checked:false},
    {name:"Jordan Lee",email:"jordan@example.com",event:"Future Tech Summit",tickets:1,checked:false},
    {name:"Taylor Reed",email:"taylor@example.com",event:"Modern Art After Dark",tickets:4,checked:false},
    {name:"Sam Patel",email:"sam@example.com",event:"City Marathon Weekend",tickets:2,checked:true}
  ];
  $("#attendees-table").innerHTML=attendees.map(a=>`<tr><td>${esc(a.name)}</td><td>${esc(a.email)}</td><td>${esc(a.event)}</td><td>${a.tickets}</td><td><span class="status-badge ${a.checked?"":"draft"}">${a.checked?"Checked in":"Not checked in"}</span></td></tr>`).join("");
}
function renderPayouts(){
  const revenue=organizerEvents.reduce((n,e)=>n+Number(e.revenue),0);
  $("#available-payout").textContent=money(revenue*.82);
  $("#pending-payout").textContent=money(revenue*.12);
  $("#payout-deductions").textContent=money(revenue*.06);
  $("#payout-table").innerHTML=[["PAY-1004","Jan 15-31",revenue*.82,"Available"],["PAY-1003","Jan 1-14",revenue*.74,"Paid"],["PAY-1002","Dec 15-31",18420,"Paid"]].map(p=>`<tr><td>${p[0]}</td><td>${p[1]}</td><td>${money(p[2])}</td><td><span class="status-badge ${p[3]==="Available"?"draft":""}">${p[3]}</span></td></tr>`).join("");
}
function render(){renderOverview();renderEvents();renderOrders();renderAttendees();renderPayouts()}
function openEventDialog(id=null){
  const event=id?organizerEvents.find(e=>e.id===id):null;
  $("#organizer-dialog-title").textContent=event?"Edit event":"Create event";
  const form=$("#organizer-event-form");
  form.reset();
  if(event)Object.keys(event).forEach(key=>{if(form.elements[key])form.elements[key].value=event[key]});
  form.dataset.editId=id||"";
  $("#organizer-event-dialog").showModal();
}
function deleteEvent(id){
  if(!confirm("Delete this event?"))return;
  organizerEvents=organizerEvents.filter(e=>e.id!==id);
  save();showToast("Event deleted");
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.viewLink)));
$("#create-event").addEventListener("click",()=>openEventDialog());
$("#create-event-secondary").addEventListener("click",()=>openEventDialog());
$("#organizer-event-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#organizer-event-dialog").close());
$("#organizer-event-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  const values=Object.fromEntries(new FormData(event.target));
  values.price=Number(values.price);values.capacity=Number(values.capacity);
  const id=event.target.dataset.editId;
  if(id){const index=organizerEvents.findIndex(e=>e.id===id);organizerEvents[index]={...organizerEvents[index],...values}}else{organizerEvents.push({...values,id:`ORG-${Date.now()}`,sold:0,revenue:0})}
  $("#organizer-event-dialog").close();save();showToast("Event saved");
});
document.addEventListener("click",event=>{
  const edit=event.target.closest("[data-edit]");
  const del=event.target.closest("[data-delete]");
  if(edit)openEventDialog(edit.dataset.edit);
  if(del)deleteEvent(del.dataset.delete);
});
$("#event-search").addEventListener("input",renderEvents);
$("#organizer-period").addEventListener("change",()=>showToast(`Dashboard updated for ${$("#organizer-period").value}`));
$("#view-public").addEventListener("click",()=>window.location.href="events.html");
$("#organizer-menu").addEventListener("click",()=>$(".organizer-sidebar").classList.toggle("open"));
$("#export-attendees").addEventListener("click",()=>{
  const rows=[["Name","Email","Event","Tickets","Check-in"],["Alex Morgan","alex@example.com","Midnight City Live","2","No"],["Jordan Lee","jordan@example.com","Future Tech Summit","1","No"],["Taylor Reed","taylor@example.com","Modern Art After Dark","4","No"],["Sam Patel","sam@example.com","City Marathon Weekend","2","Yes"]];
  const url=URL.createObjectURL(new Blob([rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n")],{type:"text/csv"}));
  const link=document.createElement("a");link.href=url;link.download="event-attendees.csv";link.click();URL.revokeObjectURL(url);showToast("Attendee report exported");
});
render();
