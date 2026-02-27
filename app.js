let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
let modalOverlay=document.getElementById("modalOverlay");
let openModalBtn=document.getElementById("openModalBtn");
let heroAddBtn=document.getElementById("heroAddBtn");
let closeModalBtn=document.getElementById("closeModalBtn");
let cancelBtn=document.getElementById("cancelBtn");
let taskForm=document.getElementById("taskForm");
let editIndexEl=document.getElementById("editIndex");
let taskNameEl=document.getElementById("taskName");
let priorityEl=document.getElementById("priority");
let descEl=document.getElementById("description");
let urgentEl=document.getElementById("urgent");
let tbody=document.getElementById("taskTbody");
let searchInput=document.getElementById("searchInput");
let priorityFilter=document.getElementById("priorityFilter");
let urgentOnly=document.getElementById("urgentOnly");
function openModal(){modalOverlay.hidden=false;}
function closeModal(){modalOverlay.hidden=true;taskForm.reset();editIndexEl.value="";priorityEl.value="Med";}
function saveTasks(){localStorage.setItem("tasks",JSON.stringify(tasks));}
function renderTable(){
  tbody.innerHTML="";
  for(let i=0;i<tasks.length;i++){
    let t=tasks[i];
    let q=searchInput.value.toLowerCase();
    if(q&&!(t.name.toLowerCase().includes(q)||(t.description||"").toLowerCase().includes(q)))continue;
    if(priorityFilter.value!=="all"&&t.priority!==priorityFilter.value)continue;
    if(urgentOnly.checked&&!t.urgent)continue;
    let tr=document.createElement("tr");
    tr.innerHTML=`<td>${t.name}</td><td>${t.priority}</td><td>${t.urgent?"YES":"NO"}</td><td>${t.description||""}</td><td><button class="edit-btn" onclick="editTask(${i})">Edit</button> <button class="delete-btn" onclick="deleteTask(${i})">Delete</button></td>`;
    tbody.appendChild(tr);
  }
}
function deleteTask(index){tasks=tasks.filter((_,i)=>i!==index);saveTasks();renderTable();}
function editTask(index){
  let t=tasks[index];
  taskNameEl.value=t.name||"";
  priorityEl.value=t.priority||"Med";
  descEl.value=t.description||"";
  urgentEl.checked=!!t.urgent;
  editIndexEl.value=index;
  openModal();
}
function validateForm(){
  let name=taskNameEl.value.trim();
  let desc=descEl.value.trim();
  if(name.length===0){alert("Task name is required");taskNameEl.focus();return false;}
  if(name.length<3){alert("Task name must be at least 3 characters");taskNameEl.focus();return false;}
  if(name.length>50){alert("Task name must be 50 characters or less");taskNameEl.focus();return false;}
  if(desc.length>200){alert("Description must be 200 characters or less");descEl.focus();return false;}
  let idxRaw=editIndexEl.value;
  let idx=idxRaw===""?null:Number(idxRaw);
  for(let i=0;i<tasks.length;i++){
    if(idx!==null&&i===idx)continue;
    if(tasks[i].name.trim().toLowerCase()===name.toLowerCase()){
      alert("Task name already exists. Use a different name.");
      taskNameEl.focus();
      return false;
    }
  }
  return true;
}
taskForm.addEventListener("submit",function(e){
  e.preventDefault();
  if(!validateForm())return;
  let newTask={name:taskNameEl.value.trim(),priority:priorityEl.value,description:descEl.value.trim(),urgent:urgentEl.checked};
  if(editIndexEl.value===""){tasks.push(newTask);}else{tasks[Number(editIndexEl.value)]=newTask;}
  saveTasks();
  renderTable();
  closeModal();
});
openModalBtn.onclick=openModal;
heroAddBtn.onclick=openModal;
closeModalBtn.onclick=closeModal;
cancelBtn.onclick=closeModal;
modalOverlay.addEventListener("click",function(e){if(e.target===modalOverlay)closeModal();});
searchInput.addEventListener("input",renderTable);
priorityFilter.addEventListener("change",renderTable);
urgentOnly.addEventListener("change",renderTable);
async function loadWeather(){
  let url="https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current_weather=true";
  let data=await (await fetch(url)).json();
  document.getElementById("tempValue").innerText=data.current_weather.temperature+"°C";
}
loadWeather();
let seconds=0;
function updateSession(){
  seconds++;
  let m=Math.floor(seconds/60);
  let s=seconds%60;
  document.getElementById("sessionTime").innerText=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
}
function updateClock(){
  let now=new Date();
  let hh=String(now.getHours()).padStart(2,"0");
  let mm=String(now.getMinutes()).padStart(2,"0");
  let ss=String(now.getSeconds()).padStart(2,"0");
  document.getElementById("liveClock").innerText=hh+":"+mm+":"+ss;
}
setInterval(updateSession,1000);
setInterval(updateClock,1000);
updateClock();
renderTable();
