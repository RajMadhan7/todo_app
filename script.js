const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const searchInput = document.getElementById("searchInput");
const darkModeBtn = document.getElementById("darkModeBtn");

// Load Tasks
window.onload = () => {
    loadTasks();
};

// Add Task
addBtn.addEventListener("click", () => {

    const taskText = taskInput.value.trim();
    const date = dueDate.value;

    if(taskText === ""){
        alert("Enter task");
        return;
    }

    addTask(taskText, date);

    updateStorage();

    taskInput.value = "";
    dueDate.value = "";
});

// Add Task Function
function addTask(taskText, date, completed = false){

    const li = document.createElement("li");

    if(completed){
        li.classList.add("completed");
    }

    li.innerHTML = `
        <div class="task-top">
            <span>${taskText}</span>
        </div>

        <div class="task-date">
            Due Date: ${date || "No Date"}
        </div>

        <div class="actions">
            <button class="complete-btn">✓</button>
            <button class="delete-btn">X</button>
        </div>
    `;

    // Complete Button
    li.querySelector(".complete-btn").addEventListener("click", () => {

        li.classList.toggle("completed");

        updateStorage();
    });

    // Delete Button
    li.querySelector(".delete-btn").addEventListener("click", () => {

        li.remove();

        updateStorage();
    });

    taskList.appendChild(li);

    updateCounter();
}

// Update Counter
function updateCounter(){

    const totalTasks = document.querySelectorAll("li").length;

    taskCounter.innerText = totalTasks;
}

// Local Storage Update
function updateStorage(){

    const tasks = [];

    document.querySelectorAll("li").forEach(li => {

        tasks.push({
            text: li.querySelector("span").innerText,
            date: li.querySelector(".task-date").innerText.replace("Due Date: ", ""),
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    updateCounter();
}

// Load Tasks
function loadTasks(){

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {

        addTask(task.text, task.date, task.completed);
    });
}

// Search Tasks
searchInput.addEventListener("keyup", () => {

    const searchText = searchInput.value.toLowerCase();

    document.querySelectorAll("li").forEach(li => {

        const task = li.querySelector("span").innerText.toLowerCase();

        if(task.includes(searchText)){
            li.style.display = "block";
        }else{
            li.style.display = "none";
        }
    });
});

// Dark Mode
darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");
});