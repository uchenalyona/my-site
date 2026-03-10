
// Навігація
function showSection(section){

document.querySelectorAll(".section").forEach(s=>{
s.classList.remove("active")
})

document.getElementById(section).classList.add("active")
}


// Годинник
function updateClock(){

let now = new Date()

let time = now.toLocaleTimeString()

document.getElementById("clock").innerText = time

}

setInterval(updateClock,1000)


// Темна / світла тема
document.getElementById("themeToggle").onclick=function(){

document.body.classList.toggle("light")

}


// Todo список
let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function renderTasks(){

let list = document.getElementById("taskList")

list.innerHTML=""

tasks.forEach((task,index)=>{

let li = document.createElement("li")

li.innerHTML = `
${task}
<button onclick="deleteTask(${index})">❌</button>
`

list.appendChild(li)

})

localStorage.setItem("tasks",JSON.stringify(tasks))

}

function addTask(){

let input = document.getElementById("taskInput")

if(input.value==="") return

tasks.push(input.value)

input.value=""

renderTasks()

}

function deleteTask(index){

tasks.splice(index,1)

renderTasks()

}

renderTasks()


// Пошук
document.getElementById("search").addEventListener("input",function(){

let text = this.value.toLowerCase()

document.querySelectorAll("nav li").forEach(item=>{

if(item.innerText.toLowerCase().includes(text)){

item.style.display="block"

}else{

item.style.display="none"

}

})

})