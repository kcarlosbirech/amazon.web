const bookingsKey="evently-bookings";
const checkinsKey="evently-checkins";
let bookings=[];
let checkins=[];
try{bookings=JSON.parse(localStorage.getItem(bookingsKey)||"[]");if(!Array.isArray(bookings))bookings=[]}catch{bookings=[]}
try{checkins=JSON.parse(localStorage.getItem(checkinsKey)||"[]");if(!Array.isArray(checkins))checkins=[]}catch{checkins=[]}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showResult(type,title,message,booking=null){
  const result=$("#validation-result");
  result.hidden=false;
  result.className=`validation-result ${type==="Valid"?"":type==="Duplicate"?"duplicate":"invalid"}`;
  result.innerHTML=`<h2>${esc(title)}</h2><p>${esc(message)}</p>${booking?`<p><strong>${esc(booking.eventTitle)}</strong> · ${esc(booking.attendee)}</p><p>${esc(booking.ticketType)} · Quantity ${booking.quantity}</p>`:""}`;
}
function renderCheckins(){
  $("#checkin-list").innerHTML=checkins.length?checkins.map(c=>`<div class="checkin-entry"><div><strong>${esc(c.attendee)}</strong><small>${esc(c.eventTitle)} · ${esc(c.code)} · ${new Date(c.checkedAt).toLocaleTimeString()}</small></div><span>Checked in</span></div>`).join():'<p>No check-ins recorded yet.</p>';
}
function validateTicket(code){
  const normalized=code.trim().toUpperCase();
  const booking=bookings.find(b=>b.id===normalized);
  if(!booking){
    showResult("Invalid","Ticket not found","The supplied code does not match an existing booking.");
    return;
  }
  if(checkins.some(c=>c.code===normalized)){
    showResult("Duplicate","Ticket already checked in","This ticket has already been validated. Check for duplicate entry.",booking);
    return;
  }
  const checkin={code:normalized,attendee:booking.attendee,eventTitle:booking.eventTitle,checkedAt:new Date().toISOString()};
  checkins.unshift(checkin);
  localStorage.setItem(checkinsKey,JSON.stringify(checkins));
  renderCheckins();
  showResult("Valid","Ticket validated","Admission approved. The guest may enter.",booking);
}
$("#ticket-check-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  validateTicket($("#ticket-code").value);
});
$("#clear-log").addEventListener("click",()=>{
  if(!confirm("Clear the local check-in log?"))return;
  checkins=[];
  localStorage.removeItem(checkinsKey);
  renderCheckins();
  $("#validation-result").hidden=true;
});
renderCheckins();
