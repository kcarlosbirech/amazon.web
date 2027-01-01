const vehicles=[
  {id:"VEH-101",name:"Nissan Sentra",type:"Economy",seats:5,bags:2,transmission:"Automatic",fuel:"Gas",price:48,rating:4.7,image:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=85"},
  {id:"VEH-102",name:"Toyota RAV4",type:"SUV",seats:5,bags:4,transmission:"Automatic",fuel:"Gas",price:72,rating:4.8,image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=85"},
  {id:"VEH-103",name:"BMW 5 Series",type:"Luxury",seats:5,bags:3,transmission:"Automatic",fuel:"Gas",price:119,rating:4.9,image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=85"},
  {id:"VEH-104",name:"Ford Transit",type:"Van",seats:12,bags:8,transmission:"Automatic",fuel:"Gas",price:94,rating:4.6,image:"https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=800&q=85"},
  {id:"VEH-105",name:"Tesla Model 3",type:"Electric",seats:5,bags:3,transmission:"Automatic",fuel:"Electric",price:88,rating:4.8,image:"https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=85"},
  {id:"VEH-106",name:"Honda Civic",type:"Economy",seats:5,bags:2,transmission:"Automatic",fuel:"Hybrid",price:54,rating:4.7,image:"https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=85"},
  {id:"VEH-107",name:"Jeep Grand Cherokee",type:"SUV",seats:5,bags:4,transmission:"Automatic",fuel:"Gas",price:79,rating:4.5,image:"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=85"},
  {id:"VEH-108",name:"Mercedes E-Class",type:"Luxury",seats:5,bags:3,transmission:"Automatic",fuel:"Gas",price:135,rating:4.9,image:"https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=85"}
];
let rentals=[];
try{rentals=JSON.parse(localStorage.getItem("drivewell-rentals")||"[]");if(!Array.isArray(rentals))rentals=[]}catch{rentals=[]}
let filters={location:"",type:"",sort:"featured",pickup:"",return:""};
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toFixed(2)}`;
function showToast(message){const t=$("#rental-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderVehicles(){
  let list=vehicles.filter(v=>(!filters.type||v.type===filters.type));
  if(filters.sort==="price-low")list.sort((a,b)=>a.price-b.price);
  if(filters.sort==="price-high")list.sort((a,b)=>b.price-a.price);
  if(filters.sort==="rating")list.sort((a,b)=>b.rating-a.rating);
  $("#rental-grid").innerHTML=list.map(v=>`<article class="vehicle-card"><div class="vehicle-image" style="background-image:url('${v.image}')"><span class="vehicle-rating">★ ${v.rating}</span></div><div class="vehicle-body"><div class="vehicle-type">${esc(v.type)}</div><h3>${esc(v.name)}</h3><div class="vehicle-features"><span>${v.seats} seats</span><span>${v.bags} bags</span><span>${esc(v.transmission)}</span></div><div class="vehicle-card-footer"><div><strong>${money(v.price)}</strong><small>/ day</small></div><button data-vehicle="${v.id}">Reserve</button></div></div></article>`).join("");
  $("#rental-empty").hidden=list.length>0;
  $("#fleet-heading").textContent=filters.type?`${filters.type} vehicles`:"Popular rentals";
}
function openVehicle(id){
  const vehicle=vehicles.find(v=>v.id===id);
  const pickup=filters.pickup||new Date().toISOString().slice(0,10);
  const returnDate=filters.return||new Date(Date.now()+86400000*3).toISOString().slice(0,10);
  const days=Math.max(1,Math.round((new Date(returnDate)-new Date(pickup))/86400000));
  const rentalTotal=vehicle.price*days;
  const deposit=vehicle.type==="Luxury"?250:150;
  $("#rental-dialog-content").innerHTML=`<p class="eyebrow">RESERVE VEHICLE</p><h2>${esc(vehicle.name)}</h2><div class="booking-summary"><h3>${esc(vehicle.type)} · ${esc(vehicle.transmission)}</h3><p>${vehicle.seats} seats · ${vehicle.bags} bags · ${esc(vehicle.fuel)}</p><p>${esc(filters.location||"New York")} · ${pickup} to ${returnDate}</p></div><form id="rental-booking-form" class="booking-form"><label>Full name<input id="renter-name" required autocomplete="name"></label><label>Email address<input id="renter-email" type="email" required autocomplete="email"></label><label>Driver's license<input id="driver-license" required></label><label>Age<select id="driver-age">${[18,19,20,21,22,23,24,25,26,27,28,29,30,35,40,45,50,55,60,65,70].map(age=>`<option>${age}</option>`).join("")}</select></label><div class="payment-summary full"><div><span>Rental (${days} day${days===1?"":"s"})</span><strong>${money(rentalTotal)}</strong></div><div><span>Refundable deposit</span><strong>${money(deposit)}</strong></div><div><strong>Due today</strong><strong>${money(rentalTotal+deposit)}</strong></div></div><label>Card number<input id="payment-card" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required></label><label>Expiry<input id="payment-expiry" placeholder="MM / YY" autocomplete="cc-exp" required></label><p class="payment-demo full">Demo payment only. Do not enter real card information.</p><button class="full" type="submit">Confirm reservation and payment</button></form>`;
  $("#rental-booking-form").addEventListener("submit",event=>submitRental(event,vehicle,pickup,returnDate));
  $("#rental-dialog").showModal();
}
function submitRental(event,vehicle,pickup,returnDate){
  event.preventEventDefault();
  const days=Math.max(1,Math.round((new Date(returnDate)-new Date(pickup))/86400000));
  const conflict=rentals.some(r=>r.vehicleId===vehicle.id&&pickup<=r.returnDate&&returnDate>=r.pickup);
  if(conflict){showToast("This vehicle is unavailable for the selected dates.");return}
  const card=$("#payment-card").value.replace(/\s/g,"");
  if(!/^\d{12,19}$/.test(card)){showToast("Enter a valid demo card number.");return}
  const deposit=vehicle.type==="Luxury"?250:150;
  const rental={id:`REN-${Date.now().toString().slice(-8)}`,vehicleId:vehicle.id,vehicleName:vehicle.name,location:filters.location||"New York",pickup,returnDate,days,total:vehicle.price*days,deposit,paymentStatus:"Paid",renter:$("#renter-name").value.trim(),email:$("#renter-email").value.trim(),status:"Confirmed",createdAt:new Date().toISOString()};
  rentals.unshift(rental);localStorage.setItem("drivewell-rentals",JSON.stringify(rentals));
  $("#rental-dialog").close();renderRentals();showToast("Vehicle reservation confirmed");
}
function renderRentals(){
  $("#rental-list").innerHTML=rentals.length?rentals.map(r=>`<article class="rental-item"><h3>${esc(r.vehicleName)}</h3>  <p>${esc(r.location)} · ${r.pickup} to ${r.returnDate}</p><p>${r.days} day${r.days===1?"":"s"} · ${esc(r.renter)}</p>  <strong>${esc(r.id)} · ${money(r.total)} + ${money(r.deposit||0)} deposit</strong>
  <p>Payment: ${esc(r.paymentStatus||"Pending")}</p></article>`).join(""):'<p class="empty-rental">No rentals yet.</p>';
}
function openRentalDrawer(){renderRentals();$("#rental-drawer").classList.add("open");$("#rental-drawer").setAttribute("aria-hidden","false");$("#rental-overlay").classList.add("show")}
function closeRentalDrawer(){ $("#rental-drawer").classList.remove("open");$("#rental-drawer").setAttribute("aria-hidden","true");$("#rental-overlay").classList.remove("show") }
$("#rental-search").addEventListener("submit",event=>{
  event.preventEventDefault();
  filters.location=$("#pickup-location").value;
  filters.type=$("#vehicle-type-filter").value;
  filters.pickup=$("#pickup-date").value;
  filters.return=$("#return-date").value;
  if(filters.pickup&&filters.return&&filters.return<filters.pickup){showToast("Return date must be after pick-up date.");return}
  renderVehicles();document.querySelector("#fleet").scrollIntoView({behavior:"smooth"});
});
$("#rental-sort").addEventListener("change",event=>{filters.sort=event.target.value;renderVehicles()});
$("#rental-grid").addEventListener("click",event=>{const button=event.target.closest("[data-vehicle]");if(button)openVehicle(button.dataset.vehicle)});
$("#rental-history").addEventListener("click",openRentalDrawer);
$("#close-rental-drawer").addEventListener("click",closeRentalDrawer);
$("#rental-overlay").addEventListener("click",closeRentalDrawer);
$("#rental-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#rental-dialog").close());
$("#rental-signin").addEventListener("click",()=>showToast("Demo sign-in is available from the rental management portal."));
renderVehicles();renderRentals();
