const menu=[
  {id:"ITEM-1",name:"Tomato Basil Soup",category:"Starter",description:"Slow-roasted tomatoes, fresh basil, and cream.",price:8.5,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85"},
  {id:"ITEM-2",name:"Crispy Calamari",category:"Starter",description:"Lightly fried calamari with lemon and herb aioli.",price:13,image:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=85"},
  {id:"ITEM-3",name:"Herb Roasted Chicken",category:"Main",description:"Roasted chicken with seasonal vegetables and jus.",price:24,image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85"},
  {id:"ITEM-4",name:"Grilled Salmon",category:"Main",description:"Pan-seared salmon with greens and citrus butter.",price:28,image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=85"},
  {id:"ITEM-5",name:"Margherita Pizza",category:"Pizza",description:"Fresh mozzarella, tomato, basil, and olive oil.",price:18,image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=85"},
  {id:"ITEM-6",name:"Truffle Mushroom Pizza",category:"Pizza",description:"Roasted mushrooms, truffle cream, and herbs.",price:22,image:"https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=700&q=85"},
  {id:"ITEM-7",name:"Fresh Lemonade",category:"Beverage",description:"Fresh lemon juice, sparkling water, and mint.",price:6,image:"https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=700&q=85"},
  {id:"ITEM-8",name:"Chocolate Lava Cake",category:"Dessert",description:"Warm chocolate cake with vanilla ice cream.",price:11,image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85"}
];
let cart=[],orders=[];
try{cart=JSON.parse(localStorage.getItem("bistrohub-cart")||"[]");if(!Array.isArray(cart))cart=[]}catch{cart=[]}
try{orders=JSON.parse(localStorage.getItem("bistrohub-orders")||"[]");if(!Array.isArray(orders))orders=[]}catch{orders=[]}
let category="",query="";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toFixed(2)}`;
function showToast(message){const t=$("#restaurant-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderMenu(){
  const filtered=menu.filter(i=>(!category||i.category===category)&&(!query||`${i.name} ${i.category} ${i.description}`.toLowerCase().includes(query)));
  $("#menu-grid").innerHTML=filtered.map(i=>`<article class="menu-card"><div class="menu-image" style="background-image:url('${i.image}')"></div><div class="menu-card-body"><div class="menu-category">${esc(i.category)}</div><h3>${esc(i.name)}</h3><p>${esc(i.description)}</p><div class="menu-card-footer"><strong>${money(i.price)}</strong><button data-add-item="${i.id}" type="button">Add</button></div></div></article>`).join("");
}
function renderCart(){
  localStorage.setItem("bistrohub-cart",JSON.stringify(cart));
  $("#cart-count").textContent=cart.reduce((n,i)=>n+i.quantity,0);
  const subtotal=cart.reduce((n,i)=>n+i.price*i.quantity,0);
  $("#order-subtotal").textContent=money(subtotal);
  $("#order-tax").textContent=money(subtotal*.08);
  $("#order-total").textContent=money(subtotal*1.08);
  $("#order-items").innerHTML=cart.length?cart.map(i=>`<div class="order-item"><div><strong>${esc(i.name)}</strong><small>${money(i.price)} each</small></div><strong>${i.quantity}</strong><button data-remove-item="${i.id}" type="button">−</button></div>`).join(""):'<p class="empty-order">Your order is empty.</p>';
}
function openOrder(){renderCart();$("#order-drawer").classList.add("open");$("#order-drawer").setAttribute("aria-hidden","false");$("#restaurant-overlay").classList.add("show")}
function closeOrder(){ $("#order-drawer").classList.remove("open");$("#order-drawer").setAttribute("aria-hidden","true");$("#restaurant-overlay").classList.remove("show") }
$("#menu-search").addEventListener("input",event=>{query=event.target.value.trim().toLowerCase();renderMenu()});
$("#menu-category").addEventListener("change",event=>{category=event.target.value;renderMenu()});
document.addEventListener("click",event=>{
  const add=event.target.closest("[data-add-item]");
  const remove=event.target.closest("[data-remove-item]");
  if(add){const item=menu.find(i=>i.id===add.dataset.addItem);const existing=cart.find(i=>i.id===item.id);if(existing)existing.quantity++;else cart.push({...item,quantity:1});renderCart();showToast(`${item.name} added`)}
  if(remove){const item=cart.find(i=>i.id===remove.dataset.removeItem);if(item){item.quantity--;cart=cart.filter(i=>i.quantity>0)}renderCart()}
});
$("#cart-button").addEventListener("click",openOrder);
$("#close-order").addEventListener("click",closeOrder);
$("#restaurant-overlay").addEventListener("click",closeOrder);
$("#place-order").addEventListener("click",()=>{
  if(!cart.length){showToast("Your order is empty.");return}
  const subtotal=cart.reduce((n,i)=>n+i.price*i.quantity,0);
  const order={id:`ORD-${Date.now().toString().slice(-8)}`,table:$("#table-select").value,items:cart.map(i=>({...i})),subtotal,tax:subtotal*.08,total:subtotal*1.08,status:"New",createdAt:new Date().toISOString()};
  orders.unshift(order);localStorage.setItem("bistrohub-orders",JSON.stringify(orders));cart=[];renderCart();closeOrder();showToast(`Order ${order.id} sent to kitchen`);
});
renderMenu();renderCart();
