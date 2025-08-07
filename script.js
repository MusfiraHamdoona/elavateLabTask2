let activity=document.getElementById("activity");
let div=document.getElementById("list");
let button=document.getElementById("btn");
button.addEventListener("click",()=>{
    if(activity.value!=""){
        const taskContainer = document.createElement("div");
        taskContainer.classList.add("task");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        const text = document.createElement("p");
        text.textContent = activity.value;
        const del = document.createElement("button");
        del.textContent = "Delete";
        del.classList.add("delBtn");
        del.addEventListener("click", () => {
        taskContainer.remove();
        });
         checkbox.addEventListener("click", () => {
            text.classList.toggle("completed");
           
        });
        taskContainer.appendChild(checkbox);
        taskContainer.appendChild(text);
        taskContainer.appendChild(del);
        div.appendChild(taskContainer);
        activity.value = "";
    }
    else{
        alert("Enter activity")
    }
});


