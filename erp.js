const seed={
  transactions:[
    {id:"TX-1001",date:"2027-01-28",description:"Enterprise software sale",account:"Sales Revenue",type:"Income",amount:18500,status:"Completed"},
    {id:"TX-1002",date:"2027-01-27",description:"Office lease payment",account:"Facilities",type:"Expense",amount:4200,status:"Completed"},
    {id:"TX-1003",date:"2027-01-26",description:"Consulting services",account:"Service Revenue",type:"Income",amount:9700,status:"Pending"},
    {id:"TX-1004",date:"2027-01-24",description:"Cloud infrastructure",account:"Technology",type:"Expense",amount:3100,status:"Completed"}
  ],
  employees:[
    {id:"EMP-001",name:"Ava Martinez",department:"Finance",role:"Controller",salary:98000,status:"Active"},
    {id:"EMP-002",name:"Noah Kim",department:"Sales",role:"Sales Director",salary:92000,status:"Active"},
    {id:"EMP-003",name:"Mia Thompson",department:"Operations",role:"Inventory Manager",salary:76000,status:"Active"},
    {id:"EMP-004",name:"Lucas Chen",department:"HR",role:"People Partner",salary:71000,status:"On leave"}
  ],
  orders:[
    {id:"ORD-2041",customer:"Atlas Industries",date:"2027-01-28",items:12,total:28450,status:"Processing"},
    {id:"ORD-2040",customer:"Northstar Labs",date:"2027-01-27",items:8,total:16980,status:"Shipped"},
    {id:"ORD-2039",customer:"Brightline Group",date:"2027-01-25",items:5,total:9400,status:"Delivered"},
    {id:"ORD-2038",customer:"Vertex Partners",date:"2027-01-22",items:3,total:6100,status:"Cancelled"}
  ],
  products:[
    {id:"PRD-001",name:"Enterprise Laptop",sku:"LAP-001",category:"Technology",stock:42,unitCost:780},
    {id:"PRD-002",name:"Wireless Keyboard",sku:"KEY-014",category:"Accessories",stock:8,unitCost:45},
    {id:"PRD-003",name:"Office Monitor",sku:"MON-028",category:"Technology",stock:17,unitCost:210},
    {id:"PRD-004",name:"Ergonomic Chair",sku:"CHR-009",category:"Furniture",stock:3,unitCost:320}
  ]
};
const key="nexus-erp-data";
let data;
try{data=JSON.parse(localStorage.getItem(key)||"null")||structuredClone(seed)}catch{data=structuredClone(seed)}
let activeModule="overview";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toLocaleString(undefined,{minimumFractionDigits:0,maximumFractionDigits:2})}`;
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{showToast("Unable to save ERP data");return}render()}
function showToast(message){const t=$("#erp-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showModule(module){
  activeModule=module;
  document.querySelectorAll(".erp-module").forEach(el=>el.hidden=el.id!==`${module}-module`);
  document.querySelectorAll("[data-module]").forEach(b=>b.classList.toggle("active",b.dataset.module===module));
  $("#module-title").textContent=module.charAt(0).toUpperCase()+module.slice(1);
  $("#erp-sidebar").classList.remove("open");
}
function spark(container,values){
  const max=Math.max(...values);
  $(container).innerHTML=values.map(v=>`<i style="height:${Math.max(8,v/max*100)}%"></i>`).join("");
}
function summaryCard(label,value,note){return `<article class="summary-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`}
function statusBadge(status){const cls=status==="Pending"||status==="Processing"||status==="On leave"?"pending":status==="Overdue"||status==="Cancelled"?"overdue":"";return `<span class="status-badge ${cls}">${esc(status)}</span>`}
function renderOverview(){
  const revenue=data.transactions.filter(t=>t.type==="Income").reduce((n,t)=>n+Number(t.amount),0);
  const expenses=data.transactions.filter(t=>t.type==="Expense").reduce((n,t)=>n+Number(t.amount),0);
  const profit=revenue-expenses;
  const inventory=data.products.reduce((n,p)=>n+p.stock*p.unitCost,0);
  $("#kpi-revenue").textContent=money(revenue);$("#kpi-expenses").textContent=money(expenses);$("#kpi-profit").textContent=money(profit);$("#kpi-inventory").textContent=money(inventory);
  spark("#revenue-spark",[42,58,48,71,63,82,76,91]);spark("#expense-spark",[36,44,39,55,48,61,57,68]);spark("#profit-spark",[28,39,36,58,52,69,74,88]);spark("#inventory-spark",[44,48,52,47,61,66,72,78]);
  const months=["Jan","Feb","Mar","Apr","May","Jun","Jul"];
  const values=[[54,68,61,78,72,88,83],[38,45,42,57,51,64,59],[26,34,31,43,38,51,47]];
  $("#financial-chart").innerHTML=months.map((m,i)=>`<div class="bar-group"><i class="revenue" style="height:${values[0][i]}%"></i><i class="expense" style="height:${values[1][i]}%"></i><i class="profit" style="height:${values[2][i]}%"></i><span>${m}</span></div>`).join("");
  const counts={Finance:data.transactions.length,HR:data.employees.length,Sales:data.orders.length,Inventory:data.products.length};
  const total=Object.values(counts).reduce((a,b)=>a+b,0);
  $("#department-total").textContent=total;
  const colors=["#3564e8","#34d399","#f59e0b","#94a3b8"];
  $("#department-legend").innerHTML=Object.entries(counts).map(([name,count],i)=>`<div><i style="background:${colors[i]}"></i><span>${name}</span><b>${count}</b></div>`).join("");
  $("#recent-transactions").innerHTML=data.transactions.slice(0,4).map(t=>`<div class="activity-row"><div class="activity-icon">${t.type==="Income"?"↗":"↙"}</div><div><strong>${esc(t.description)}</strong><small>${esc(t.account)} · ${t.date}</small></div><strong class="${t.type==="Income"?"stock-ok":"stock-low"}">${t.type==="Income"?"+":"−"}${money(t.amount)}</strong></div>`).join("");
  const alerts=data.products.filter(p=>p.stock<=10);
  $("#inventory-alerts").innerHTML=alerts.map(p=>`<div class="activity-row"><div class="activity-icon">▤</div><div><strong>${esc(p.name)}</strong><small>${esc(p.sku)} · ${esc(p.category)}</small></div><strong class="stock-low">${p.stock} left</strong></div>`).join("")||'<p style="padding:20px">No inventory alerts.</p>';
}
function renderFinance(){
  const income=data.transactions.filter(t=>t.type==="Income").reduce((n,t)=>n+Number(t.amount),0);
  const expense=data.transactions.filter(t=>t.type==="Expense").reduce((n,t)=>n+Number(t.amount),0);
  $("#finance-summary").innerHTML=summaryCard("Total Income",money(income),"All completed entries")+summaryCard("Total Expenses",money(expense),"Operating costs")+summaryCard("Net Cash Flow",money(income-expense),"Income less expenses")+summaryCard("Transactions",data.transactions.length,"General ledger entries");
  const query=$("#finance-search").value.toLowerCase();
  $("#finance-table").innerHTML=data.transactions.filter(t=>`${t.description} ${t.account} ${t.status}`.toLowerCase().includes(query)).map(t=>`<tr><td>${t.date}</td><td><strong>${esc(t.description)}</strong></td><td>${esc(t.account)}</td><td>${esc(t.type)}</td><td><strong>${money(t.amount)}</strong></td><td>${statusBadge(t.status)}</td><td><div class="table-actions"><button data-edit="transaction" data-id="${t.id}">Edit</button><button class="danger" data-delete="transaction" data-id="${t.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="7">No transactions found.</td></tr>';
}
function renderHR(){
  const payroll=data.employees.reduce((n,e)=>n+Number(e.salary),0);
  $("#hr-summary").innerHTML=summaryCard("Employees",data.employees.length,"Active organization")+summaryCard("Departments",new Set(data.employees.map(e=>e.department)).size,"Across the company")+summaryCard("Annual Payroll",money(payroll),"Base salary")+summaryCard("On Leave",data.employees.filter(e=>e.status==="On leave").length,"Current leave");
  const query=$("#hr-search").value.toLowerCase();
  $("#hr-table").innerHTML=data.employees.filter(e=>`${e.name} ${e.department} ${e.role}`.toLowerCase().includes(query)).map(e=>`<tr><td><strong>${esc(e.name)}</strong><small>${e.id}</small></td><td>${esc(e.department)}</td><td>${esc(e.role)}</td><td>${money(e.salary)}</td><td>${statusBadge(e.status)}</td><td><div class="table-actions"><button data-edit="employee" data-id="${e.id}">Edit</button><button class="danger" data-delete="employee" data-id="${e.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="6">No employees found.</td></tr>';
}
function renderSales(){
  const total=data.orders.filter(o=>o.status!=="Cancelled").reduce((n,o)=>n+Number(o.total),0);
  $("#sales-summary").innerHTML=summaryCard("Sales Total",money(total),"Excluding cancelled orders")+summaryCard("Orders",data.orders.length,"All sales orders")+summaryCard("Customers",new Set(data.orders.map(o=>o.customer)).size,"Unique customers")+summaryCard("Average Order",money(total/(data.orders.filter(o=>o.status!=="Cancelled").length||1)),"Per active order");
  const query=$("#sales-search").value.toLowerCase();
  $("#sales-table").innerHTML=data.orders.filter(o=>`${o.id} ${o.customer} ${o.status}`.toLowerCase().includes(query)).map(o=>`<tr><td><strong>${esc(o.id)}</strong></td><td>${esc(o.customer)}</td><td>${o.date}</td><td>${o.items}</td><td><strong>${money(o.total)}</strong></td><td>${statusBadge(o.status)}</td><td><div class="table-actions"><button data-edit="order" data-id="${o.id}">Edit</button><button class="danger" data-delete="order" data-id="${o.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="7">No orders found.</td></tr>';
}
function renderInventory(){
  const value=data.products.reduce((n,p)=>n+p.stock*p.unitCost,0);
  const low=data.products.filter(p=>p.stock<=10).length;
  $("#inventory-summary").innerHTML=summaryCard("Inventory Value",money(value),"Current stock value")+summaryCard("Products",data.products.length,"Catalog items")+summaryCard("Units in Stock",data.products.reduce((n,p)=>n+p.stock,0),"All locations")+summaryCard("Low Stock",low,"10 units or fewer");
  const query=$("#inventory-search").value.toLowerCase();
  $("#inventory-table").innerHTML=data.products.filter(p=>`${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(query)).map(p=>{const low=p.stock<=10;return `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.sku)}</td><td>${esc(p.category)}</td><td>${p.stock}</td><td>${money(p.unitCost)}</td><td><strong>${money(p.stock*p.unitCost)}</strong></td><td><span class="status-badge ${low?"overdue":""}">${low?"Low stock":"In stock"}</span></td><td><div class="table-actions"><button data-edit="product" data-id="${p.id}">Edit</button><button class="danger" data-delete="product" data-id="${p.id}">Delete</button></div></td></tr>`}).join("")||'<tr><td colspan="8">No products found.</td></tr>';
}
function render(){renderOverview();renderFinance();renderHR();renderSales();renderInventory()}
function field(name,label,value="",type="text"){return `<label class="form-field">${label}<input name="${name}" type="${type}" value="${esc(value)}" required></label>`}
function select(name,label,options,value=""){return `<label class="form-field">${label}<select name="${name}" required>${options.map(o=>`<option value="${o}" ${o===value?"selected":""}>${esc(o)}</option>`).join("")}</select></label>`}
function openDialog(type,id=null){
  const collection=type==="transaction"?"transactions":type==="employee"?"employees":type==="order"?"orders":"products";
  const item=id?data[collection].find(x=>x.id===id):null;
  $("#erp-dialog-title").textContent=`${item?"Edit":"Add"} ${type.charAt(0).toUpperCase()+type.slice(1)}`;
  let html="";
  if(type==="transaction")html=field("date","Date",item?.date||new Date().toISOString().slice(0,10),"date")+field("description","Description",item?.description||"")+field("account","Account",item?.account||"")+select("type","Type",["Income","Expense"],item?.type||"Income")+field("amount","Amount",item?.amount||"","number")+select("status","Status",["Completed","Pending"],item?.status||"Completed");
  if(type==="employee")html=field("name","Full name",item?.name||"")+select("department","Department",["Finance","Sales","Operations","HR","Technology"],item?.department||"Finance")+field("role","Role",item?.role||"")+field("salary","Annual salary",item?.salary||"","number")+select("status","Status",["Active","On leave","Inactive"],item?.status||"Active");
  if(type==="order")html=field("customer","Customer",item?.customer||"")+field("date","Date",item?.date||new Date().toISOString().slice(0,10),"date")+field("items","Item count",item?.items||"","number")+field("total","Total",item?.total||"","number")+select("status","Status",["Processing","Shipped","Delivered","Cancelled"],item?.status||"Processing");
  if(type==="product")html=field("name","Product name",item?.name||"")+field("sku","SKU",item?.sku||"")+field("category","Category",item?.category||"")+field("stock","Stock",item?.stock||"","number")+field("unitCost","Unit cost",item?.unitCost||"","number");
  $("#erp-form").innerHTML=html+`<input type="hidden" name="recordType" value="${type}"><input type="hidden" name="recordId" value="${id||""}"><button class="form-submit" type="submit">Save ${type}</button>`;
  $("#erp-dialog").showModal();
}
function deleteRecord(type,id){if(!confirm("Delete this record?"))return;const collection=type==="transaction"?"transactions":type==="employee"?"employees":type==="order"?"orders":"products";data[collection]=data[collection].filter(x=>x.id!==id);save();showToast("Record deleted")}
document.querySelectorAll("[data-module]").forEach(b=>b.addEventListener("click",()=>showModule(b.dataset.module)));
document.querySelectorAll("[data-module-link]").forEach(b=>b.addEventListener("click",()=>showModule(b.dataset.moduleLink)));
document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>openDialog(b.dataset.add)));
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{
  if(b.dataset.action==="reports")showModule("reports");
  else showToast("Settings are stored with this browser demo.");
}));
document.addEventListener("click",e=>{const edit=e.target.closest("[data-edit]");const del=e.target.closest("[data-delete]");if(edit)openDialog(edit.dataset.edit,edit.dataset.id);if(del)deleteRecord(del.dataset.delete,del.dataset.id)});
$("#erp-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#erp-dialog").close());
$("#erp-form").addEventListener("submit",e=>{
  e.preventEventDefault();
  const v=Object.fromEntries(new FormData(e.target));
  const type=v.recordType,id=v.recordId;
  delete v.recordType;delete v.recordId;
  const collection=type==="transaction"?"transactions":type==="employee"?"employees":type==="order"?"orders":"products";
  ["amount","salary","items","total","stock","unitCost"].forEach(k=>{if(v[k]!==undefined)v[k]=Number(v[k])});
  const recordId=id||({transaction:"TX",employee:"EMP",order:"ORD",product:"PRD"}[type]+"-"+Date.now());
  v.id=recordId;
  const i=data[collection].findIndex(x=>x.id===id);
  if(i>=0)data[collection][i]=v;else data[collection].push(v);
  $("#erp-dialog").close();save();showToast("Record saved");
});
["finance","hr","sales","inventory"].forEach(module=>{$(`#${module}-search`).addEventListener("input",()=>({finance:renderFinance,hr:renderHR,sales:renderSales,inventory:renderInventory}[module]()))});
$("#global-search").addEventListener("input",e=>{
  const q=e.target.value.trim().toLowerCase();
  if(!q)return;
  const match=data.employees.some(x=>`${x.name} ${x.department}`.toLowerCase().includes(q))?"hr":
    data.orders.some(x=>`${x.id} ${x.customer}`.toLowerCase().includes(q))?"sales":
    data.products.some(x=>`${x.name} ${x.sku}`.toLowerCase().includes(q))?"inventory":"finance";
  showModule(match);
  $(`#${match}-search`).value=q;
  ({finance:renderFinance,hr:renderHR,sales:renderSales,inventory:renderInventory}[match])();
});
$("#quick-add").addEventListener("click",()=>openDialog("transaction"));
$("#erp-menu").addEventListener("click",()=>$("#erp-sidebar").classList.toggle("open"));
$("#period-filter").addEventListener("change",()=>showToast(`Dashboard updated for ${$("#period-filter").selectedOptions[0].text}`));
$("#notification-button").addEventListener("click",()=>showToast("3 notifications: low stock and pending transactions"));
$("#export-data").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="nexus-erp-data.json";a.click();URL.revokeObjectURL(url);showToast("ERP data exported")});
document.querySelectorAll("[data-report]").forEach(b=>b.addEventListener("click",()=>{const module=b.dataset.report;const rows=data[module==="finance"?"transactions":module==="hr"?"employees":module==="sales"?"orders":"products"];const csv=[Object.keys(rows[0]||{}).join(","),...rows.map(r=>Object.values(r).map(v=>`"${String(v).replace(/"/g,'""')}"`).join(","))].join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const a=document.createElement("a");a.href=url;a.download=`erp-${module}-report.csv`;a.click();URL.revokeObjectURL(url);showToast(`${module} report exported`) }));
render();
