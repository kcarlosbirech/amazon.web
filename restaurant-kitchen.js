const key="bistrohub-orders";
let orders=[];
try{orders=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(orders))orders=[]}catch{orders=[]}
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#kitchen-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(key,JSON.stringify(orders));render()}
function card(order){
  const next=order.status==="New"?"Preparing":order.status==="Preparing"?"Ready":"Completed";
  return `<article class="kitchen-order"><h3>${esc(order.id)}</h3><p>${esc(order.table)} · ${new Date(order.createdAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</p><ul>${order.items.map(i=>`<li>${i.quantity}× ${esc(i.name)}</li>`).join("")}</ul><div class="kitchen-order-actions">${order.status==="Completed"?"":`<button class="primary" data-advance="${order.id}">${next==="Ready"?"Mark ready":next==="Preparing"?"Start preparation":"Complete"}</button>`}</div></article>`;
}
function render(){
  const groups={New:orders.filter(o=>o.status==="New"),Preparing:orders.filter(o=>o.status==="Preparing"),Ready:orders.filter(o=>o.status==="Ready")};
  $("#new-count").textContent=groups.New.length;
  $("#preparing-count").textContent=groups.Preparing.length;
  $("#ready-count").textContent=groups.Ready.length;
  $("#new-orders").innerHTML=groups.New.map(card).join("")||'<p class="empty-kitchen">No new orders.</p>';
  $("#preparing-orders").innerHTML=groups.Preparing.map(card).join("")||'<p class="empty-kitchen">No orders preparing.</p>';
  $("#ready-orders").innerHTML=groups.Ready.map(card).join("")||'<p class="empty-kitchen">No orders ready.</p>';
}
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-advance]");
  if(!button)return;
  const order=orders.find(o=>o.id===button.dataset.advance);
  if(!order)return;
  order.status=order.status==="New"?"Preparing":order.status==="Preparing"?"Ready":"Completed";
  save();showToast(`Order ${order.id} updated`);
});
$("#refresh-orders").addEventListener("click",()=>{render();showToast("Kitchen orders refreshed")});
setInterval(()=>{$("#kitchen-clock").textContent=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})},1000);
render();
