const profileKey="hirepath-candidate-profile";
const skillsKey="hirepath-candidate-skills";
const experienceKey="hirepath-candidate-experience";
const educationKey="hirepath-candidate-education";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
let profile={name:"Alex Morgan",headline:"Software Engineer",email:"alex@example.com",location:"New York, NY",phone:"+1 555 0100",summary:"Software engineer focused on accessible web products and scalable frontend systems."};
let skills=["JavaScript","React","Accessibility","Node.js"];
let experience=[{id:"EXP-1",title:"Frontend Engineer",organization:"Atlas Ventures",period:"2024-Present",description:"Build accessible web experiences and shared design system components."}];
let education=[{id:"EDU-1",title:"B.S. Computer Science",organization:"Northbridge University",period:"2020-2024",description:"Graduated with honors."}];
try{profile={...profile,...JSON.parse(localStorage.getItem(profileKey)||"{}")}}catch{}
try{skills=JSON.parse(localStorage.getItem(skillsKey)||"[]");if(!Array.isArray(skills))skills=[]}catch{}
try{experience=JSON.parse(localStorage.getItem(experienceKey)||"[]");if(!Array.isArray(experience))experience=[]}catch{}
try{education=JSON.parse(localStorage.getItem(educationKey)||"[]");if(!Array.isArray(education))education=[]}catch{}
function showToast(message){const t=$("#candidate-toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function initials(name){return name.split(" ").map(p=>p[0]).slice(0,2).join("").toUpperCase()}
function renderProfile(){
  $("#profile-name").textContent=profile.name;
  $("#profile-headline").textContent=profile.headline;
  $("#profile-email").textContent=profile.email;
  $("#profile-location").textContent=profile.location;
  $("#profile-avatar").textContent=initials(profile.name);
  Object.keys(profile).forEach(key=>{if($("#profile-form").elements[key])$("#profile-form").elements[key].value=profile[key]});
  const filled=[profile.name,profile.headline,profile.email,profile.location,profile.phone,profile.summary].filter(Boolean).length;
  const percent=Math.round((filled/6)*100);
  $("#completion-value").textContent=`${percent}%`;
  $("#completion-bar").style.width=`${percent}%`;
}
function renderSkills(){
  $("#skill-tags").innerHTML=skills.map(s=>`<span class="skill-tag">${esc(s)} <button data-remove-skill="${esc(s)}" type="button" aria-label="Remove ${esc(s)}">×</button></span>`).join("");
}
function renderItems(){
  $("#experience-list").innerHTML=experience.length?experience.map(e=>`<article class="profile-item"><strong>${esc(e.title)}</strong><span>${esc(e.organization)} · ${esc(e.period)}</span><p>${esc(e.description)}</p></article>`).join(""):'<p style="padding:20px">No experience added.</p>';
  $("#education-list").innerHTML=education.length?education.map(e=>`<article class="profile-item"><strong>${esc(e.title)}</strong><span>${esc(e.organization)} · ${esc(e.period)}</span><p>${esc(e.description)}</p></article>`).join(""):'<p style="padding:20px">No education added.</p>';
}
function openItem(type){
  $("#profile-item-title").textContent=`Add ${type}`;
  $("#profile-item-form").innerHTML=`<label>Title<input name="title" required></label><label>Organization<input name="organization" required></label><label>Period<input name="period" required></label><label>Description<textarea name="description"></textarea></label><input type="hidden" name="type" value="${type}"><button type="submit">Save ${type}</button>`;
  $("#profile-item-dialog").showModal();
}
$("#profile-form").addEventListener("submit",event=>{event.preventDefault();profile=Object.fromEntries(new FormData(event.target));localStorage.setItem(profileKey,JSON.stringify(profile));renderProfile();showToast("Profile saved")});
$("#skills-form").addEventListener("submit",event=>{event.preventDefault();const skill=$("#skill-input").value.trim();if(!skill)return;skills.push(skill);localStorage.setItem(skillsKey,JSON.stringify(skills));$("#skill-input").value="";renderSkills();showToast("Skill added")});
document.addEventListener("click",event=>{const remove=event.target.closest("[data-remove-skill]");if(remove){skills=skills.filter(s=>s!==remove.dataset.removeSkill);localStorage.setItem(skillsKey,JSON.stringify(skills));renderSkills()}});
$("#add-experience").addEventListener("click",()=>openItem("experience"));
$("#add-education").addEventListener("click",()=>openItem("education"));
$("#profile-item-dialog").querySelector(".dialog-close").addEventListener("click",()=>$("#profile-item-dialog").close());
$("#profile-item-form").addEventListener("submit",event=>{event.preventEventDefault();const values=Object.fromEntries(new FormData(event.target));const type=values.type;delete values.type;values.id=`${type.slice(0,3).toUpperCase()}-${Date.now()}`;if(type==="experience"){experience.push(values);localStorage.setItem(experienceKey,JSON.stringify(experience))}else{education.push(values);localStorage.setItem(educationKey,JSON.stringify(education))}$("#profile-item-dialog").close();renderItems();showToast(`${type.charAt(0).toUpperCase()+type.slice(1)} added`)});
$("#edit-profile").addEventListener("click",()=>$("#profile-form").scrollIntoView({behavior:"smooth"}));
$("#export-resume").addEventListener("click",()=>{const text=`${profile.name}\n${profile.headline}\n${profile.email} · ${profile.location}\n\nSUMMARY\n${profile.summary}\n\nSKILLS\n${skills.join(", ")}\n\nEXPERIENCE\n${experience.map(e=>`${e.title} | ${e.organization} | ${e.period}\n${e.description}`).join("\n\n")}\n\nEDUCATION\n${education.map(e=>`${e.title} | ${e.organization} | ${e.period}`).join("\n")}`;const url=URL.createObjectURL(new Blob([text],{type:"text/plain"}));const link=document.createElement("a");link.href=url;link.download="candidate-resume.txt";link.click();URL.revokeObjectURL(url);showToast("Resume downloaded")});
renderProfile();renderSkills();renderItems();
