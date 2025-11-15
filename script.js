let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

document.getElementById("addTask").addEventListener("click", addTask);

function addTask() {
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let dueDate = document.getElementById("dueDate").value;

    if (!title || !dueDate) {
        alert("Title and Due Date are required!");
        return;
    }

    tasks.push({
        title,
        description,
        dueDate,
        completed: false
    });

    saveTasks();
    displayTasks();
    checkReminders();
}

function displayTasks(filter = "all") {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (filter === "complete" && !task.completed) return;
        if (filter === "incomplete" && task.completed) return;

        let li = document.createElement("li");
        li.className = "task";

        li.innerHTML = `
            <div>
                <strong class="${task.completed ? 'completed' : ''}">${task.title}</strong><br>
                <small>${task.description}</small><br>
                <small>Due: ${task.dueDate}</small>
            </div>

            <div>
                <button onclick="toggleComplete(${index})">✔</button>
                <button onclick="editTask(${index})">✎</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function editTask(index) {
    let newTitle = prompt("Edit Title", tasks[index].title);
    let newDesc = prompt("Edit Description", tasks[index].description);

    if (newTitle !== null) tasks[index].title = newTitle;
    if (newDesc !== null) tasks[index].description = newDesc;

    saveTasks();
    displayTasks();
}

function filterTasks(type) {
    displayTasks(type);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🔔 Reminder for tasks with deadlines within 24h
function checkReminders() {
    let now = new Date();
    tasks.forEach(task => {
        let due = new Date(task.dueDate);
        let diff = due - now;

        if (diff > 0 && diff <= 24 * 60 * 60 * 1000) {
            alert("Reminder: Task '" + task.title + "' is due soon!");
        }
    });
}

displayTasks();
checkReminders();
