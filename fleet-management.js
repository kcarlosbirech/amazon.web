const key="fleetops-data";
const seed={
  vehicles:[
    {id:"VEH-101",name:"Ford Transit",plate:"FM-101",type:"Van",odometer:84210,status:"Active"},
    {id:"VEH-102",name:"Toyota Camry",plate:"FM-102",type:"Sedan",odometer:52180,status:"Active"},
    {id:"VEH-103",name:"Nissan X-Trail",plate:"FM-103",type:"SUV",odometer:67450,status:"Maintenance"}
  ],
  drivers:[
    {id:"DRV-001",name:"Michael Johnson",license:"DL-548210",licenseExpiry:"2027-03-15",phone:"555-0101",vehicleId:"VEH-101",status:"Active"},
    {id:"DRV-002",name:"Sarah Williams",license:"DL-782014",licenseExpiry:"2027-01-20",phone:"555-0102",vehicleId:"VEH-102",status:"Active"}
  ],
  maintenance:[
    {id:"MNT-1",vehicleId:"VEH-103",service:"Brake inspection",date:"2027-01-08",odometer:67450,cost:420,status:"In progress"},
    {id:"MNT-2",vehicleId:"VEH-101",service:"Oil and filter change",date:"2027-01-05",odometer:84210,cost:185,status:"Completed"}
  ],
  fuel:[
    {id:"FUEL-1",vehicleId:"VEH-101",date:"2027-01-08",liters:52,cost:78,odometer:84210},
    {id:"FUEL-2",vehicleId:"VEH-102",date:"2027-01-06",liters:44,cost:66,odometer:52180}
  ],
  reminders:[
    {id:"REM-1",vehicleId:"VEH-101",service:"Oil change",dueDate:"2027-01-15",odometer:85000,status:"Due"},
    {id:"REM-2",vehicleId:"VEH-102",service:"Tire rotation",dueDate:"2027-01-22",odometer:53000,status:"Upcoming"}
  ]
};
let data;
try{data=JSON.parse(localStorage.getItem(key)||"null")||structuredClone(seed)}catch{data=structuredClone(seed)}
if(!data.assignments)data.assignments=[];
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const money=v=>`$${Number(v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}`;
function save(){localStorage.setItem(key,JSON.stringify(data));render()}
function showToast(message){const t=$("#fleet-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showView(view){document.querySelectorAll(".fleet-view").forEach(el=>el.hidden=el.id!==`${view}-view`);document.querySelectorAll("[data-fleet-view]").forEach(b=>b.classList.toggle("active",b.dataset.fleetView===view));$("#fleet-title").textContent=view.charAt(0).toUpperCase()+view.slice(1);$(".fleet-sidebar").classList.remove("open")}
function vehicleName(id){return data.vehicles.find(v=>v.id===id)?.name||"Unknown vehicle"}
function renderOverview(){
  $("#fleet-vehicle-count").textContent=data.vehicles.length;
  $("#fleet-driver-count").textContent=data.drivers.filter(d=>d.status==="Active").length;
  $("#fleet-maintenance-count").textContent=data.maintenance.filter(m=>m.status==="In progress").length;
  $("#fleet-fuel-cost").textContent=money(data.fuel.reduce((n,f)=>n+Number(f.cost),0));
  $("#overview-reminders").innerHTML=data.reminders.slice(0,4).map(r=>`<div class="fleet-row"><div><strong>${esc(r.service)}</strong><small>${esc(vehicleName(r.vehicleId))} · Due ${esc(r.dueDate)}</small></div><span class="status-badge ${r.status==="Due"?"due":""}">${esc(r.status)}</span></div>`).join("");
  $("#overview-maintenance").innerHTML=data.maintenance.slice(0,4).map(m=>`<div class="fleet-row"><div><strong>${esc(m.service)}</strong><small>${esc(vehicleName(m.vehicleId))} · ${esc(m.date)}</small></div><strong>${money(m.cost)}</strong></div>`).join("");
}
function renderVehicles(){
  const query=$("#vehicle-search").value.trim().toLowerCase();
  const availability=$("#availability-filter").value;
  const assignedVehicleIds=new Set(data.assignments?.map(a=>a.vehicleId)||[]);
  $("#vehicle-table").innerHTML=data.vehicles.filter(v=>{
    const matchesText=`${v.name} ${v.plate} ${v.type}`.toLowerCase().includes(query);
    const status=v.status==="Maintenance"?"Maintenance":assignedVehicleIds.has(v.id)?"Assigned":"Available";
    return matchesText&&(!availability||status===availability);
  }).map(v=>{
    const assigned=data.assignments?.find(a=>a.vehicleId===v.id);
    const status=v.status==="Maintenance"?"Maintenance":assigned?"Assigned":"Available";
    return `<tr><td><strong>${esc(v.name)}</strong></td><td>${esc(v.plate)}</td><td>${esc(v.type)}</td><td>${Number(v.odometer).toLocaleString()} km</td><td><span class="status-badge ${status==="Maintenance"?"due":status==="Assigned"?"":""}">${esc(status)}</span></td><td>${esc(assigned?data.drivers.find(d=>d.id===assigned.driverId)?.name||"Unassigned":"—")}</td><td><div class="table-actions"><button data-edit-vehicle="${v.id}">Edit</button><button data-assign-vehicle="${v.id}">Assign</button></div></td></tr>`;
  }).join("")||'<tr><td colspan="7">No vehicles found.</td></tr>';
}
function renderDrivers(){
  const query=$("#driver-search").value.trim().toLowerCase();
  $("#driver-table").innerHTML=data.drivers.filter(d=>`${d.name} ${d.license} ${d.phone}`.toLowerCase().includes(query)).map(d=>{
    const expiry=d.licenseExpiry?new Date(`${d.licenseExpiry}T12:00:00`):null;
    const days=expiry?Math.ceil((expiry-new Date())/86400000):null;
    const alert=days!==null&&days<=30;
    return `<tr><td><strong>${esc(d.name)}</strong></td><td>${esc(d.license)}</td><td>${esc(d.licenseExpiry||"Not set")} ${alert?'<span class="status-badge due">Expiring</span>':""}</td><td>${esc(d.phone)}</td><td>${esc(vehicleName(d.vehicleId))}</td><td><span class="status-badge">${esc(d.status)}</span></td><td><div class="table-actions"><button data-edit-driver="${d.id}">Edit</button></div></td></tr>`;
  }).join("")||'<tr><td colspan="7">No drivers found.</td></tr>';
}
function renderMaintenance(){
  $("#maintenance-table").innerHTML=data.maintenance.map(m=>`<tr><td>${esc(vehicleName(m.vehicleId))}</td><td><strong>${esc(m.service)}</strong></td><td>${esc(m.date)}</td><td>${Number(m.odometer).toLocaleString()} km</td><td>${money(m.cost)}</td><td><span class="status-badge ${m.status==="In progress"?"due":""}">${esc(m.status)}</span></td></tr>`).join("")||'<tr><td colspan="6">No maintenance records.</td></tr>';
}
function renderFuel(){
  $("#fuel-total").textContent=money(data.fuel.reduce((n,f)=>n+Number(f.cost),0));
  $("#fuel-entry-count").textContent=data.fuel.length;
  $("#fuel-table").innerHTML=data.fuel.map(f=>`<tr><td>${esc(vehicleName(f.vehicleId))}</td><td>${esc(f.date)}</td><td>${f.liters} L</td><td>${money(f.cost)}</td><td>${Number(f.odometer).toLocaleString()} km</td></tr>`).join("")||'<tr><td colspan="5">No fuel records.</td></tr>';
}
function renderReminders(){
  $("#reminder-list").innerHTML=data.reminders.map(r=>`<div class="reminder-row"><div><strong>${esc(r.service)}</strong><small>${esc(vehicleName(r.vehicleId))} · Due ${esc(r.dueDate)} · ${Number(r.odometer).toLocaleString()} km</small></div><span class="status-badge ${r.status==="Due"?"due":""}">${esc(r.status)}</span></div>`).join("")||'<p style="padding:20px">No service reminders.</p>';
}
function render(){renderOverview();renderVehicles();renderDrivers();renderMaintenance();renderFuel();renderReminders()}
function field(name,label,value="",type="text"){return `<label class="form-field">${label}<input name="${name}" type="${type}" value="${esc(value)}" required></label>`}
function select(name,label,options,value=""){return `<label class="form-field">${label}<select name="${name}" required>${options.map(o=>`<option value="${o.value}" ${o.value===value?"selected":""}>${esc(o.label)}</option>`).join("")}</select></label>`}
function openDialog(type,id=null){
  const collection=type==="vehicle"?"vehicles":type==="driver"?"drivers":type==="maintenance"?"maintenance":type==="fuel"?"fuel":"reminders";
  const item=id?data[collection].find(x=>x.id===id):null;
  $("#fleet-dialog-title").textContent=`${item?"Edit":"Add"} ${type}`;
  let html="";
  if(type==="vehicle")html=field("name","Vehicle name",item?.name||"")+field("plate","License plate",item?.plate||"")+select("type","Vehicle type",[["Sedan","Sedan"],["SUV","SUV"],["Van","Van"],["Truck","Truck"]].map(x=>({value:x[0],label:x[1]})),item?.type||"Sedan")+field("odometer","Odometer",item?.odometer||"","number")+select("status","Status",[["Active","Active"],["Maintenance","Maintenance"],["Inactive","Inactive"]].map(x=>({value:x[0],label:x[1]})),item?.status||"Active");
  if(type==="driver")html=field("name","Driver name",item?.name||"")+field("license","License number",item?.license||"")+field("licenseExpiry","License expiry",item?.licenseExpiry||"","date")+field("phone","Phone",item?.phone||"","tel")+select("vehicleId","Assigned vehicle",data.vehicles.map(v=>({value:v.id,label:v.name})),item?.vehicleId||data.vehicles[0]?.id)+select("status","Status",[["Active","Active"],["Inactive","Inactive"]].map(x=>({value:x[0],label:x[1]})),item?.status||"Active");
  if(type==="maintenance")html=select("vehicleId","Vehicle",data.vehicles.map(v=>({value:v.id,label:v.name})),item?.vehicleId||data.vehicles[0]?.id)+field("service","Service",item?.service||"")+field("date","Date",item?.date||"","date")+field("odometer","Odometer",item?.odometer||"","number")+field("cost","Cost",item?.cost||"","number")+select("status","Status",[["In progress","In progress"],["Completed","Completed"]].map(x=>({value:x[0],label:x[1]})),item?.status||"In progress");
  if(type==="fuel")html=select("vehicleId","Vehicle",data.vehicles.map(v=>({value:v.id,label:v.name})),item?.vehicleId||data.vehicles[0]?.id)+field("date","Date",item?.date||"","date")+field("liters","Liters",item?.liters||"","number")+field("cost","Cost",item?.cost||"","number")+field("odometer","Odometer",item?.odometer||"","number");
  if(type==="reminder")html=select("vehicleId","Vehicle",data.vehicles.map(v=>({value:v.id,label:v.name})),item?.vehicleId||data.vehicles[0]?.id)+field("service","Service",item?.service||"")+field("dueDate","Due date",item?.dueDate||"","date")+field("odometer","Due odometer",item?.odometer||"","number")+select("status","Status",[["Upcoming","Upcoming"],["Due","Due"],["Overdue","Overdue"]].map(x=>({value:x[0],label:x[1]})),item?.status||"Upcoming");
  $("#fleet-form").innerHTML=html+`<input type="hidden" name="type" value="${type}"><input type="hidden" name="id" value="${id||""}"><button class="form-submit" type="submit">Save ${type}</button>`;
  $("#fleet-dialog").showModal();
}
document.querySelectorAll("[data-fleet-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.fleetView)));
$("#fleet-menu").addEventListener("click",()=>$(".fleet-sidebar").classList.toggle("open"));
["vehicle","driver","maintenance","fuel","reminder"].forEach(type=>document.querySelectorAll(`[id^="add-${type}"]`).forEach(b=>b.addEventListener("click",()=>openDialog(type))));
$("#vehicle-search").addEventListener("input",renderVehicles);
$("#driver-search").addEventListener("input",renderDrivers);
$("#availability-filter").addEventListener("change",renderVehicles);
$("#fleet-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#fleet-dialog").close());
$("#fleet-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));const type=values.type,id=values.id;delete values.type;delete values.id;["odometer","cost","liters"].forEach(k=>{if(values[k]!==undefined)values[k]=Number(values[k])});const collection=type==="vehicle"?"vehicles":type==="driver"?"drivers":type==="maintenance"?"maintenance":type==="fuel"?"fuel":"reminders";if(!id)values.id=`${type.slice(0,3).toUpperCase()}-${Date.now()}`;const index=data[collection].findIndex(x=>x.id===id);if(index>=0)data[collection][index]=values;else data[collection].push(values);$("#fleet-dialog").close();save();showToast(`${type.charAt(0).toUpperCase()+type.slice(1)} saved`)});
document.addEventListener("click",event=>{const vehicle=event.target.closest("[data-edit-vehicle]");const driver=event.target.closest("[data-edit-driver]");if(vehicle)openDialog("vehicle",vehicle.dataset.editVehicle);if(driver)openDialog("driver",driver.dataset.editDriver)});
document.addEventListener("click",event=>{
  const assignment=event.target.closest("[data-assign-vehicle]");
  if(!assignment)return;
  $("#assignment-vehicle").innerHTML=data.vehicles.map(v=>`<option value="${v.id}" ${v.id===assignment.dataset.assignVehicle?"selected":""}>${esc(v.name)} · ${esc(v.plate)}</option>`).join("");
  $("#assignment-driver").innerHTML=data.drivers.filter(d=>d.status==="Active").map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join("");
  $("#assignment-date").value=new Date().toISOString().slice(0,10);
  $("#assignment-dialog").showModal();
});
$("#assignment-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#assignment-dialog").close());
$("#assignment-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  const vehicleId=$("#assignment-vehicle").value;
  const driverId=$("#assignment-driver").value;
  const existing=data.assignments.find(a=>a.vehicleId===vehicleId);
  if(existing){existing.driverId=driverId;existing.date=$("#assignment-date").value;existing.notes=$("#assignment-notes").value.trim()}else{data.assignments.push({id:`ASN-${Date.now()}`,vehicleId,driverId,date:$("#assignment-date").value,notes:$("#assignment-notes").value.trim()})}
  save();
  $("#assignment-dialog").close();
  event.target.reset();
  showToast("Vehicle assigned");
});
$("#export-fleet").addEventListener("click",()=>{const rows=[["Vehicle","Plate","Type","Odometer","Status"],...data.vehicles.map(v=>[v.name,v.plate,v.type,v.odometer,v.status])];const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const link=document.createElement("a");link.href=url;link.download="fleet-vehicles.csv";link.click();URL.revokeObjectURL(url);showToast("Fleet exported")});
render();
