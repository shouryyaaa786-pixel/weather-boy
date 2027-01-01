let todoform=document.querySelector("#todoForm");
let todoinput=todoform.querySelector("#todoInput");
let todoList=document.querySelector("#todoList");

todoform.addEventListener("submit",(e)=>{
    e.preventDefault();
    let task=todoinput.value.trim();
    if(task==="") return;
    let li=document.createElement("li");
    li.textContent=task;
    todoList.appendChild(li);
    todoinput.value="";
});