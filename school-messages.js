const key="northfield-school-messages";
const seed=[
  {id:"MSG-1",role:"Student",recipient:"Alex Morgan",subject:"Assignment update",messages:[{sender:"Teacher",body:"The assignment deadline has been moved to Friday.",timestamp:"2027-01-08T09:15:00",outgoing:false}]},
  {id:"MSG-2",role:"Teacher",recipient:"Sarah Miller",subject:"Class attendance",messages:[{sender:"Administrator",body:"Please submit the weekly attendance summary.",timestamp:"2027-01-07T14:30:00",outgoing:false}]},
  {id:"MSG-3",role:"Administrator",recipient:"School Office",subject:"Enrollment review",messages:[{sender:"Administrator",body:"Review enrollment records before the term opens.",timestamp:"2027-01-06T11:00:00",outgoing:false}]}
];
let conversations=[];
try{conversations=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(conversations))conversations=structuredClone(seed)}catch{conversations=structuredClone(seed)}
let activeId=null;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function showToast(message){const t=$("#school-message-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem(key,JSON.stringify(conversations));renderConversations()}
function renderConversations(){
  const role=$("#message-role").value;
  const visible=conversations.filter(c=>c.role===role);
  $("#school-conversations").innerHTML=visible.length?visible.map(c=>`<button class="conversation-item ${c.id===activeId?"active":""}" data-conversation="${c.id}" type="button"><strong>${esc(c.subject)}</strong><small>${esc(c.recipient)} · ${esc(c.role)}</small><p>${esc(c.messages[c.messages.length-1]?.body||"")}</p></button>`).join(""):'<p class="empty-thread">No conversations for this role.</p>';
}
function openConversation(id){
  const conversation=conversations.find(c=>c.id===id);
  if(!conversation)return;
  activeId=id;
  $("#conversation-title").textContent=conversation.subject;
  $("#conversation-subtitle").textContent=`${conversation.recipient} · ${conversation.role}`;
  $("#conversation-role").textContent=conversation.role;
  $("#school-message-thread").innerHTML=conversation.messages.map(m=>`<article class="message-bubble ${m.outgoing?"outgoing":""}"><strong>${esc(m.sender)}</strong><p>${esc(m.body)}</p><small>${new Date(m.timestamp).toLocaleString()}</small></article>`).join("");
  $("#school-reply-form").hidden=false;
  renderConversations();
}
$("#message-role").addEventListener("change",()=>{activeId=null;$("#school-reply-form").hidden=true;$("#conversation-title").textContent="Select a conversation";$("#conversation-subtitle").textContent="Choose a message thread.";$("#school-message-thread").innerHTML='<p class="empty-thread">No conversation selected.</p>';renderConversations()});
$("#school-conversations").addEventListener("click",event=>{const item=event.target.closest("[data-conversation]");if(item)openConversation(item.dataset.conversation)});
$("#new-school-message").addEventListener("click",()=>$("#school-message-dialog").showModal());
$("#school-message-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#school-message-dialog").close());
$("#school-message-form").addEventListener("submit",event=>{event.preventEventDefault();const role=$("#recipient-role").value;const recipient=$("#recipient-name").value.trim();const conversation={id:`MSG-${Date.now()}`,role,recipient,subject:$("#message-subject").value.trim(),messages:[{sender:"You",body:$("#message-body").value.trim(),timestamp:new Date().toISOString(),outgoing:true}]};conversations.unshift(conversation);save();$("#school-message-dialog").close();event.target.reset();openConversation(conversation.id);showToast("Message sent")});
$("#school-reply-form").addEventListener("submit",event=>{event.preventEventDefault();const conversation=conversations.find(c=>c.id===activeId);if(!conversation)return;conversation.messages.push({sender:"You",body:$("#school-reply-text").value.trim(),timestamp:new Date().toISOString(),outgoing:true});$("#school-reply-text").value="";save();openConversation(conversation.id);showToast("Reply sent")});
renderConversations();
