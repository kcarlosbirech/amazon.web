const key="bistrohub-orders";
let orders=[];
try{orders=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(orders))orders=[]}catch{orders=[]}
let selectedOrder=null;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toFixed(2)}`;
function showToast(message){const t=$("#billing-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(key,JSON.stringify(orders));render()}
function render(){
  const open=orders.filter(o=>o.status!=="Paid");
  const paid=orders.filter(o=>o.status==="Paid");
  $("#open-bill-count").textContent=open.length;
  $("#paid-total").textContent=money(paid.reduce((n,o)=>n+Number(o.total),0));
  $("#average-bill").textContent=money(paid.length?paid.reduce((n,o)=>n+Number(o.total),0)/paid.length:0);
  $("#billing-orders").innerHTML=orders.length?orders.map(o=>`<div class="bill-row"><div><strong>${esc(o.id)}</strong><small>${esc(o.table)} · ${new Date(o.createdAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</small></div><strong>${money(o.total)}</strong><button data-bill="${o.id}">${o.status==="Paid"?"View receipt":"Collect payment"}</button></div>`).join(""):'<p style="padding:50px;text-align:center;color:var(--muted)">No orders available.</p>';
}
function preview(order){
  selectedOrder=order;
  $("#receipt-preview").innerHTML=`<div class="receipt-title"><h2>BistroHub</h2><p>${esc(order.id)} · ${esc(order.table)}</p><p>${new Date(order.createdAt).toLocaleString()}</p></div><div class="receipt-items">${order.items.map(i=>`<div class="receipt-line"><span>${i.quantity}× ${esc(i.name)}</span><strong>${money(i.price*i.quantity)}</strong></div>`).join("")}</div><div class="receipt-line"><span>Subtotal</span><strong>${money(order.subtotal)}</strong></div><div class="receipt-line"><span>Tax</span><strong>${money(order.tax)}</strong></div><div class="receipt-total"><span>Total</span><strong>${money(order.total)}</strong></div><p class="receipt-footer">${order.status==="Paid"?`Paid by ${esc(order.paymentMethod)} · Thank you for dining with us.`:"Payment pending"}</p>`;
}
document.addEventListener("click",event=>{
  const bill=event.target.closest("[data-bill]");
  if(!bill)return;
  const order=orders.find(o=>o.id===bill.dataset.bill);
  if(!order)return;
  preview(order);
  if(order.status==="Paid")return;
  $("#payment-amount").value=order.total.toFixed(2);
  $("#payment-dialog").showModal();
});
$("#payment-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#payment-dialog").close());
$("#payment-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  if(!selectedOrder)return;
  selectedOrder.status="Paid";
  selectedOrder.paymentMethod=$("#payment-method").value;
  selectedOrder.paidAt=new Date().toISOString();
  save();
  preview(selectedOrder);
  $("#payment-dialog").close();
  showToast("Payment completed");
});
render();
