const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const clearCompleted = document.getElementById("clearCompleted");

const editModal = document.getElementById("editModal");
const editInput = document.getElementById("editInput");
const editDate = document.getElementById("editDate");
const editTime = document.getElementById("editTime");

const saveEdit = document.getElementById("saveEdit");
const cancelEdit = document.getElementById("cancelEdit");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

renderTasks();

/* ---------------- ADD TASK ---------------- */

addTaskBtn.addEventListener("click", () => {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        title,
        date: taskDate.value,
        time: taskTime.value,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
});

/* ---------------- RENDER ---------------- */

function renderTasks() {

    taskList.innerHTML = "";

    const keyword = searchTask.value.toLowerCase();

    tasks.forEach((task, index) => {

        if (!task.title.toLowerCase().includes(keyword)) return;

        const li = document.createElement("li");

        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `

        <div class="task-left">

            <input type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleComplete(${index})">

            <div class="task-content">

                <h3>${task.title}</h3>

                <p>

                    <i class="fa-solid fa-calendar-days"></i>

                    ${task.date || "No Date"}

                    &nbsp;&nbsp;

                    <i class="fa-solid fa-clock"></i>

                    ${task.time || "No Time"}

                </p>

            </div>

        </div>

        <div class="actions">

            <button class="edit"
                onclick="openEdit(${index})">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button class="delete"
                onclick="deleteTask(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateDashboard();

}

/* ---------------- DASHBOARD ---------------- */

function updateDashboard() {

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(t => t.completed).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

}

/* ---------------- SAVE ---------------- */

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    renderTasks();

}

/* ---------------- DELETE ---------------- */

function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index,1);

        saveTasks();

    }

}

/* ---------------- COMPLETE ---------------- */

function toggleComplete(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

}

/* ---------------- SEARCH ---------------- */

searchTask.addEventListener("keyup", renderTasks);

/* ---------------- CLEAR COMPLETED ---------------- */

clearCompleted.addEventListener("click",()=>{

    tasks = tasks.filter(task=>!task.completed);

    saveTasks();

});

/* ---------------- EDIT ---------------- */

function openEdit(index){

    editIndex = index;

    editInput.value = tasks[index].title;

    editDate.value = tasks[index].date;

    editTime.value = tasks[index].time;

    editModal.style.display = "flex";

}

saveEdit.addEventListener("click",()=>{

    if(editInput.value.trim()===""){

        alert("Task cannot be empty.");

        return;

    }

    tasks[editIndex].title = editInput.value;

    tasks[editIndex].date = editDate.value;

    tasks[editIndex].time = editTime.value;

    editModal.style.display="none";

    saveTasks();

});

cancelEdit.addEventListener("click",()=>{

    editModal.style.display="none";

});

window.onclick = function(e){

    if(e.target==editModal){

        editModal.style.display="none";

    }

};

/* ---------------- ENTER KEY ---------------- */

taskInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addTaskBtn.click();

    }

});