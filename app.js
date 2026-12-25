const $ = s => document.querySelector(s);
const messagesEl = $("#messages");
let messages = JSON.parse(localStorage.getItem("lia_messages") || "[]");

function addBubble(role, content) {
  const div = document.createElement("div");
  div.className = `bubble ${role}`;
  div.textContent = content;
  messagesEl.appendChild(div);
  div.scrollIntoView({behavior:"smooth",block:"end"});
}
function saveMessages(){ localStorage.setItem("lia_messages", JSON.stringify(messages.slice(-30))); }
messages.forEach(m => addBubble(m.role, m.content));

document.querySelectorAll(".tab").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".tab,.panel").forEach(el => el.classList.remove("active"));
  btn.classList.add("active"); $("#"+btn.dataset.tab).classList.add("active");
}));

async function checkStatus(){
  try{
    const r=await fetch("/api/status"); const d=await r.json();
    $("#status").textContent=d.onlineAIConfigured ? "IA en ligne prête" : "Mode notes locales";
  }catch{ $("#status").textContent="Hors ligne"; }
}
checkStatus();

$("#chatForm").addEventListener("submit", async e => {
  e.preventDefault();
  const text=$("#prompt").value.trim(); if(!text) return;
  $("#prompt").value="";
  messages.push({role:"user",content:text}); addBubble("user",text); saveMessages();
  const waiting=document.createElement("div"); waiting.className="bubble assistant"; waiting.textContent="LIA analyse…"; messagesEl.appendChild(waiting);
  $("#send").disabled=true;
  try{
    const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages})});
    const data=await r.json(); waiting.remove();
    if(!r.ok) throw new Error(data.error || "Erreur inconnue");
    messages.push({role:"assistant",content:data.answer}); addBubble("assistant",data.answer); saveMessages();
  }catch(err){
    waiting.remove(); addBubble("assistant",`Connexion impossible : ${err.message}`);
  }finally{$("#send").disabled=false;}
});

function renderNotes(){
  const notes=JSON.parse(localStorage.getItem("lia_notes")||"[]");
  $("#noteList").replaceChildren();
  notes.slice().reverse().forEach((n,idx)=>{
    const card=document.createElement("article");card.className="note";
    const title=document.createElement("h3");title.textContent=n.title;
    const date=document.createElement("small");date.textContent=n.date;
    const body=document.createElement("p");body.textContent=n.body;
    const del=document.createElement("button");del.textContent="Supprimer";del.style.marginTop="10px";
    del.addEventListener("click",()=>{const current=JSON.parse(localStorage.getItem("lia_notes")||"[]");current.splice(current.length-1-idx,1);localStorage.setItem("lia_notes",JSON.stringify(current));renderNotes();});
    card.append(title,date,body,del);$("#noteList").append(card);
  });
}
$("#saveNote").addEventListener("click",()=>{
  const title=$("#noteTitle").value.trim(),body=$("#noteBody").value.trim();
  if(!title||!body)return alert("Ajoute un titre et le contenu de ta note.");
  const notes=JSON.parse(localStorage.getItem("lia_notes")||"[]");
  notes.push({title,body,date:new Date().toLocaleString("fr-FR")});
  localStorage.setItem("lia_notes",JSON.stringify(notes));$("#noteTitle").value="";$("#noteBody").value="";renderNotes();
});
renderNotes();

if("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(()=>{});
