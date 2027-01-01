const rentalsKey="drivewell-rentals";
const fleetKey="drivewell-fleet";
const seedFleet=[
  {id:"VEH-101",name:"Nissan Sentra",type:"Economy",price:48,seats:5,plate:"NYC-101",status:"Available"},
  {id:"VEH-102",name:"Toyota RAV4",type:"SUV",price:72,seats:5,plate:"NYC-102",status:"Rented"},
  {id:"VEH-103",name:"BMW 5 Series",type:"Luxury",price:119,seats:5,plate:"NYC-103",status:"Available"},
  {id:"VEH-104",name:"Ford Transit",type:"Van",price:94,seats:12,plate:"NYC-104",status:"Maintenance"}
];
let rentals=[],fleet=[];
try{rentals=JSON.parse(localStorage.getItem(rentalsKey)||"[]");if(!Array.isArray(rentals))rentals=[]}catch{rentals=[]}
try{fleet=JSON.parse(localStorage.getItem(fleetKey)||"[]");if(!Array.isArray(fleet))fleet=structuredClone(seedFleet)}catch{fleet=structuredClone(seedFleet)}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}`;
function showToast(message){const t=$("#fleet-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(fleetKey,JSON.stringify(fleet));render()}
function showView(view){document.querySelectorAll(".fleet-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-fleet-view]").forEach(b=>b.classList.toggle("active",b.dataset.fleetView===view));$("#fleet-view-title").textContent=view.charAt(0).toUpperCase()+view.slice(1);$(".fleet-sidebar").classList.remove("open")}
function renderOverview(){
  $("#fleet-active").textContent=rentals.filter(r=>r.status==="Confirmed").length;
  $("#fleet-total").textContent=fleet.length;
  $("#fleet-available").textContent=fleet.filter(v=>v.status==="Available").length;
  $("#fleet-revenue").textContent=money(rentals.reduce((n,r)=>n+Number(r.total),0));
  $("#recent-rentals").innerHTML=rentals.length?rentals.slice(0,5).map(r=>`<div class="rental-row"><span>✓</span><div><strong>${esc(r.renter)} · ${esc(r.vehicleName)}</strong><small>${esc(r.location)} · ${r.pickup} to ${r.returnDate}</small></div><strong>${money(r.total)}</strong></div>`).join(""):'<p style="padding:20px">No rentals yet.</p>';
}
function renderRentals(){
  $("#fleet-rentals-table").innerHTML=rentals.length?rentals.map(r=>`<tr><td><strong>${esc(r.id)}</strong></td><td>${esc(r.renter)}<br>${esc(r.email)}</td><td>${esc(r.vehicleName)}</td><td>${r.pickup}<br>${r.returnDate}</td><td>${money(r.total)}</td><td>${money(r.deposit||0)}</td><td><span class="status-badge">${esc(r.paymentStatus||"Pending")}</span></td><td><span class="status-badge">${esc(r.status)}</span></td><td><button data-return="${r.id}">Mark returned</button></td></tr>`).join(""):'<tr><td colspan="9">No rentals yet.</td></tr>';
}
function renderFleet(){
  $("#fleet-grid").innerHTML=fleet.map(v=>`<article class="fleet-card"><h2>${esc(v.name)}</h2><p>${esc(v.type)} · ${v.seats} seats · ${esc(v.plate)}</p><strong>${money(v.price)} / day</strong><span class="status-badge">${esc(v.status)}</span><br><button data-fleet-status="${v.id}">Change status</button></article>`).join("");
}
function renderCustomers(){
  const customers=[...new Map(rentals.map(r=>[r.email,{name:r.renter,email:r.email,rentals:0,total:0}])).values()];
  rentals.forEach(r=>{const c=customers.find(x=>x.email===r.email);if(c){c.rentals++;c.total+=Number(r.total)}});
  $("#customer-table").innerHTML=customers.length?customers.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.email)}</td><td>${c.rentals}</td><td>${money(c.total)}</td></tr>`).join(""):'<tr><td colspan="4">No customers yet.</td></tr>';
}
function render(){renderOverview();renderRentals();renderFleet();renderCustomers()}
document.querySelectorAll("[data-fleet-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.fleetView)));
$("#fleet-menu").addEventListener("click",()=>$(".fleet-sidebar").classList.toggle("open"));
$("#add-vehicle").addEventListener("click",()=>$("#fleet-dialog").showModal());
$("#add-vehicle-secondary").addEventListener("click",()=>$("#fleet-dialog").showModal());
$("#fleet-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#fleet-dialog").close());
$("#fleet-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));values.price=Number(values.price);values.seats=Number(values.seats);values.id=`VEH-${Date.now()}`;values.status="Available";fleet.push(values);$("#fleet-dialog").close();event.target.reset();save();showToast("Vehicle added")});
document.addEventListener("click",event=>{
  const returned=event.target.closest("[data-return]");
  const status=event.target.closest("[data-fleet-status]");
  if(returned){const r=rentals.find(x=>x.id===returned.dataset.return);if(r){r.status="Returned";localStorage.setItem(rentalsKey,JSON.stringify(rentals));render();showToast("Rental marked returned")}}
  if(status){const v=fleet.find(x=>x.id===status.dataset.fleetStatus);if(v){v.status=v.status==="Available"?"Rented":v.status==="Rented"?"Maintenance":"Available";save();showToast("Vehicle status updated")}}
});
render();
