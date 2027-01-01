const events=[
  {id:"EVT-101",title:"Midnight City Live",category:"Music",date:"2027-02-14",time:"8:00 PM",city:"New York",venue:"Madison Square Garden",price:89,capacity:1200,available:342,image:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",description:"An immersive night of live music featuring a dynamic lineup, incredible production, and unforgettable performances."},
  {id:"EVT-102",title:"Future Tech Summit",category:"Technology",date:"2027-02-20",time:"9:00 AM",city:"San Francisco",venue:"Moscone Center",price:149,capacity:800,available:96,image:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85",description:"A full day of practical insights, emerging technology demonstrations, and conversations with industry leaders."},
  {id:"EVT-103",title:"Modern Art After Dark",category:"Arts",date:"2027-03-05",time:"7:00 PM",city:"London",venue:"Tate Modern",price:35,capacity:300,available:48,image:"https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85",description:"Explore contemporary art through guided tours, performances, artist conversations, and evening installations."},
  {id:"EVT-104",title:"City Marathon Weekend",category:"Sports",date:"2027-03-21",time:"7:30 AM",city:"Chicago",venue:"Grant Park",price:65,capacity:2500,available:611,image:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=85",description:"Run the city with thousands of participants and enjoy a festival atmosphere across the full race weekend."},
  {id:"EVT-105",title:"Taste the World",category:"Food",date:"2027-03-28",time:"12:00 PM",city:"Los Angeles",venue:"Grand Park",price:42,capacity:600,available:134,image:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",description:"Sample dishes from celebrated local and international chefs in a vibrant outdoor food experience."},
  {id:"EVT-106",title:"Indie Nights Vol. 4",category:"Music",date:"2027-04-02",time:"8:30 PM",city:"New York",venue:"Brooklyn Steel",price:55,capacity:500,available:72,image:"https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85",description:"Discover fresh independent artists and new sounds at an intimate night of live performances."},
  {id:"EVT-107",title:"Creative Leadership Lab",category:"Technology",date:"2027-04-10",time:"10:00 AM",city:"London",venue:"The Design Centre",price:95,capacity:180,available:25,image:"https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85",description:"A hands-on workshop for leaders building creative teams, modern workflows, and resilient organizations."},
  {id:"EVT-108",title:"Jazz in the Garden",category:"Music",date:"2027-04-18",time:"6:00 PM",city:"Chicago",venue:"Lincoln Park",price:28,capacity:350,available:89,image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",description:"Enjoy an evening of smooth jazz, seasonal drinks, and a relaxed outdoor atmosphere."}
];
let category="all",query="",location="",sort="featured";
let bookings;
try{
  bookings=JSON.parse(localStorage.getItem("evently-bookings")||"[]");
  if(!Array.isArray(bookings))bookings=[];
}catch{
  bookings=[];
}
let activeEventId=null;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toFixed(2)}`;
const formatDate=v=>new Date(`${v}T12:00:00`).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
function renderEvents(){
  let list=events.filter(e=>(category==="all"||e.category===category)&&(!query||`${e.title} ${e.category} ${e.city} ${e.venue}`.toLowerCase().includes(query))&&(!location||e.city===location));
  if(sort==="date")list.sort((a,b)=>a.date.localeCompare(b.date));
  if(sort==="price-low")list.sort((a,b)=>a.price-b.price);
  if(sort==="price-high")list.sort((a,b)=>b.price-a.price);
  $("#event-grid").innerHTML=list.map(e=>{
    const date=new Date(`${e.date}T12:00:00`);
    return `<article class="event-card"><div class="event-image" style="background-image:url('${e.image}')"><div class="event-date"><strong>${date.getDate()}</strong><span>${date.toLocaleDateString(undefined,{month:"short"})}</span></div></div><div class="event-card-body"><div class="event-category">${esc(e.category)}</div><h3>${esc(e.title)}</h3><div class="event-meta">${esc(e.city)} · ${esc(e.venue)}<br>${formatDate(e.date)} · ${esc(e.time)}</div><div class="event-card-footer"><strong>From ${money(e.price)}</strong><button data-event="${e.id}">View details</button></div></div></article>`;
  }).join("");
  $("#no-events").hidden=list.length>0;
  $("#events-heading").textContent=query||location||category!=="all"?"Matching events":"Handpicked for you";
}
function openEvent(id){
  const e=events.find(x=>x.id===id);
  activeEventId=id;
  $("#event-dialog-content").innerHTML=`<div class="detail-hero" style="background-image:url('${e.image}')"></div><div class="detail-content"><div class="event-category">${esc(e.category)}</div><h2>${esc(e.title)}</h2><p>${formatDate(e.date)} · ${esc(e.time)}<br>${esc(e.venue)}, ${esc(e.city)}</p><p>${esc(e.description)}</p><form id="booking-form" class="booking-form"><label>Ticket type<select id="ticket-type"><option value="General admission">General admission</option><option value="VIP">VIP</option></select></label><label>Quantity<select id="ticket-quantity">${[1,2,3,4,5,6].filter(n=>n<=e.available).map(n=>`<option value="${n}">${n}</option>`).join("")}</select></label><label>Full name<input id="booking-name" autocomplete="name" required></label><label>Email<input id="booking-email" type="email" autocomplete="email" required></label><div class="booking-total full">Total: <strong id="booking-total">${money(e.price)}</strong></div><button class="full" type="submit">Confirm booking</button></form></div>`;
  $("#ticket-type").addEventListener("change",updateTotal);
  $("#ticket-quantity").addEventListener("change",updateTotal);
  $("#booking-form").addEventListener("submit",event=>submitBooking(event,e));
  $("#event-dialog").showModal();
}
function updateTotal(){
  const e=events.find(x=>x.id===activeEventId);
  if(!e)return;
  const type=$("#ticket-type").value;
  const quantity=Number($("#ticket-quantity").value);
  const unitPrice=e.price+(type==="VIP"?75:0);
  $("#booking-total").textContent=money(unitPrice*quantity);
}

function submitBooking(event,e){
  event.preventDefault();
  const quantity=Number($("#ticket-quantity").value);
  const type=$("#ticket-type").value;
  const unitPrice=e.price+(type==="VIP"?75:0);
  const booking={
    id:`TKT-${Date.now().toString().slice(-8)}`,
    eventId:e.id,
    eventTitle:e.title,
    eventDate:e.date,
    eventTime:e.time,
    venue:e.venue,
    city:e.city,
    ticketType:type,
    quantity,
    total:unitPrice*quantity,
    attendee:$("#booking-name").value.trim(),
    email:$("#booking-email").value.trim(),
    bookedAt:new Date().toISOString()
  };
  bookings.unshift(booking);
  localStorage.setItem("evently-bookings",JSON.stringify(bookings));
  $("#event-dialog-content").innerHTML=`<div class="confirmation"><span>✓</span><h2>Demo booking confirmed!</h2><p>Your ${esc(type)} tickets for ${esc(e.title)} are confirmed in demo mode.</p><p><strong>Booking reference:</strong> ${esc(booking.id)}</p><p>${quantity} ticket${quantity===1?"":"s"} · ${money(booking.total)}</p><p>No real payment was collected.</p><button class="primary" id="confirmation-tickets" type="button">View My Tickets</button></div>`;
  $("#confirmation-tickets").addEventListener("click",()=>{
    $("#event-dialog").close();
    openTickets();
  });
}

function openTickets(){
  renderTickets();
  $("#tickets-drawer").classList.add("open");
  $("#tickets-drawer").setAttribute("aria-hidden","false");
  $("#event-overlay").classList.add("show");
}

function closeTickets(){
  $("#tickets-drawer").classList.remove("open");
  $("#tickets-drawer").setAttribute("aria-hidden","true");
  $("#event-overlay").classList.remove("show");
}

function renderTickets(){
  $("#ticket-list").innerHTML=bookings.length?bookings.map(b=>`
    <article class="ticket-item">
      <h3>${esc(b.eventTitle)}</h3>
      <p>${formatDate(b.eventDate)} · ${esc(b.eventTime)}</p>
      <p>${esc(b.venue)}, ${esc(b.city)}</p>
      <p>${esc(b.ticketType)} · Qty ${b.quantity}</p>
      <p>Attendee: ${esc(b.attendee)}</p>
      <img class="ticket-qr" src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(b.id)}" alt="QR code for ticket ${esc(b.id)}">
      <strong class="ticket-reference">${esc(b.id)} · ${money(b.total)}</strong>
    </article>
  `).join(""):'<p class="empty-tickets">No tickets yet. Discover an event and book your first experience.</p>';
}

document.querySelectorAll("[data-category]").forEach(button=>{
  button.addEventListener("click",()=>{
    category=button.dataset.category;
    document.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("active",b===button));
    renderEvents();
  });
});

$("#hero-search").addEventListener("submit",event=>{
  event.preventEventDefault();
  query=$("#hero-query").value.trim().toLowerCase();
  location=$("#hero-location").value;
  renderEvents();
  document.querySelector("#events-heading").scrollIntoView({behavior:"smooth"});
});

$("#sort-events").addEventListener("change",event=>{
  sort=event.target.value;
  renderEvents();
});

$("#event-grid").addEventListener("click",event=>{
  const button=event.target.closest("[data-event]");
  if(button)openEvent(button.dataset.event);
});

$("#close-tickets").addEventListener("click",closeTickets);
$("#event-overlay").addEventListener("click",closeTickets);
$("#header-tickets").addEventListener("click",openTickets);
$("#banner-tickets").addEventListener("click",openTickets);
$("#organizer-button").addEventListener("click",()=>window.location.href="organizer.html");
$("#event-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#event-dialog").close());

document.addEventListener("keydown",event=>{
  if(event.key==="Escape")closeTickets();
});

renderEvents();
renderTickets();
