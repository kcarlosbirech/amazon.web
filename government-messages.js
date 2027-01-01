const storageKey="national-service-messages";
const applicationsKey="national-service-applications";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let conversations=[];
let applications=[];
try{conversations=JSON.parse(localStorage.getItem(storageKey)||"[]");if(!Array.isArray(conversations))conversations=[]}catch{conversations=[]}
try{applications=JSON.parse(localStorage.getItem(applicationsKey)||"[]");if(!Array.isArray(applications))applications=[]}catch{applications=[]}
let activeConversation=null;
function showToast(message){const t=$("#messages-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(storageKey,JSON.stringify(conversations));renderConversations()}
function renderConversations(){
  const query=$("#conversation-search").value.trim().toLowerCase();
  const visible=conversations.filter(c=>`${c.subject} ${c.reference} ${c.applicationName}`.toLowerCase().includes(query));
  $("#conversation-items").innerHTML=visible.length?visible.map(c=>`<button class="conversation-item ${c.id===activeConversation?"active":""}" data-conversation="${c.id}" type="button"><strong>${esc(c.subject)}</strong><small>${esc(c.reference)}</small><p>${esc(c.messages[c.messages.length-1]?.body||"No messages")}</p></button>`).join(""):'<p class="empty-thread">No conversations found.</p>';
}
function openConversation(id){
  activeConversation=id;
  const conversation=conversations.find(c=>c.id===id);
  if(!conversation)return;
  $("#conversation-title").textContent=conversation.subject;
  $("#conversation-subtitle").textContent=`${conversation.applicationName} · ${conversation.reference}`;
  $("#conversation-status").textContent=conversation.messages.some(m=>m.sender==="staff"&&!m.read)?"New staff reply":"Active";
  $("#message-thread").innerHTML=conversation.messages.map(m=>`<article class="message-bubble ${m.sender==="staff"?"staff":""}"><strong>${m.sender==="staff"?"National Services staff":"You"}</strong><p>${esc(m.body)}</p>${m.attachment?`<small>Attachment: ${esc(m.attachment)}</small>`:""}<small>${new Date(m.timestamp).toLocaleString()}</small></article>`).join("");
  conversation.messages.forEach(m=>{if(m.sender==="staff")m.read=true});
  save();
  $("#reply-form").hidden=false;
  $("#message-thread").scrollTop=$("#message-thread").scrollHeight;
}
function populateReferences(){
  $("#message-reference").innerHTML=applications.length?applications.map(a=>`<option value="${a.reference}">${esc(a.reference)} · ${esc(a.serviceName)}</option>`).join(""):'<option value="">No applications available</option>';
}
document.querySelector("#new-message").addEventListener("click",()=>{$("#message-dialog").showModal();populateReferences()});
$("#message-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#message-dialog").close());
$("#new-message-form").addEventListener("submit",event=>{
  event.preventEventDefault();
  const reference=$("#message-reference").value;
  const application=applications.find(a=>a.reference===reference);
  if(!application)return;
  const conversation={id:`MSG-${Date.now()}`,reference,applicationName:application.serviceName,subject:$("#message-subject").value.trim(),messages:[{sender:"citizen",body:$("#message-body").value.trim(),timestamp:new Date().toISOString(),read:true}]};
  conversations.unshift(conversation);
  save();
  $("#message-dialog").close();
  event.target.reset();
  openConversation(conversation.id);
  showToast("Message sent");
});
$("#conversation-search").addEventListener("input",renderConversations);
$("#conversation-items").addEventListener("click",event=>{const item=event.target.closest("[data-conversation]");if(item)openConversation(item.dataset.conversation)});
$("#reply-form").addEventListener("submit",event=>{
  event.preventDefault();
  const conversation=conversations.find(c=>c.id===activeConversation);
  if(!conversation)return;
  const file=$("#reply-attachment").files[0];
  conversation.messages.push({sender:"citizen",body:$("#reply-message").value.trim(),attachment:file?.name||"",timestamp:new Date().toISOString(),read:true});
  save();
  $("#reply-message").value="";
  $("#reply-attachment").value="";
  openConversation(conversation.id);
  showToast("Reply sent");
});
renderConversations();
