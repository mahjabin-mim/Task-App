const taskInput = document.getElementById("taskInput"); // in addTask function
const addBtn = document.getElementById("addBtn"); // in addTask function
const taskContainer = document.getElementById("taskContainer"); // in displayTasks function 
const taskCount = document.getElementById("taskCount"); // in displayTasks function

// adding task to the list
addBtn.addEventListener("click", addTask);
let tasks = [];
let idCounter = 0;

function addTask() {
    let text = taskInput.value.trim(); // remove whitespace from both sides of the string
    
    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    let task = {
        id: ++idCounter,
        text: text,
        createdAt: Date.now(),
        expiresAt: Date.now() + (30 * 60 * 1000) // 30 minutes
        // expiresAt: Date.now() + (10 * 1000) // 10 seconds
    };

    tasks.push(task);
    console.log(tasks);
    taskInput.value = "";
    saveTasks();
    displayTasks()
}

// saving tasks to local storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks)); // convert array to string for storage
}

// showing the tasks in the list
function displayTasks() {
    taskCount.textContent = tasks.length;

    taskContainer.innerHTML = ""; // for clearing the div

    tasks.forEach(task => {

        const card = document.createElement("div");
        card.classList.add("task-card"); // css

        const textDiv = document.createElement("div");
        textDiv.classList.add("task-text"); // css
        textDiv.textContent = task.text;

        const timeDiv = document.createElement("div");
        timeDiv.classList.add("task-time"); // css

        const remainingDiv = document.createElement("div");
        remainingDiv.classList.add("task-remaining"); // css

        // Calculate remaining time
        const now = Date.now();
        const remaining = task.expiresAt - now;
        if (remaining <= 0) {
            autoDeleteTask(task.id);
            return;
        } else {
            const minutes = Math.floor(remaining / 60000);
            const seconds = Math.floor((remaining % 60000) / 1000);
            remainingDiv.textContent = `Time left: ${minutes}m ${seconds}s`;
        }

        const createAtDiv = document.createElement("div");
        createAtDiv.classList.add("task-created"); // css
        createAtDiv.textContent = "Added: " + new Date(task.createdAt).toLocaleString();

        // const expiresAtDiv = document.createElement("div");
        // expiresAtDiv.textContent = "Expires: " + new Date(task.expiresAt).toLocaleString();
        
        const buttonDiv = document.createElement("div");
        buttonDiv.classList.add("task-buttons"); // css

        const editBtn = document.createElement("button");
        editBtn.classList.add("edit-btn"); // css
        editBtn.textContent = "Edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn"); // css
        deleteBtn.textContent = "Delete";

        timeDiv.appendChild(remainingDiv);
        timeDiv.appendChild(createAtDiv);
        // timeDiv.appendChild(expiresAtDiv);

        buttonDiv.appendChild(editBtn);
        buttonDiv.appendChild(deleteBtn);

        card.appendChild(textDiv);
        card.appendChild(timeDiv);
        card.appendChild(buttonDiv);

        taskContainer.appendChild(card);
        // for visualization (DOM structure):
        // taskContainer
        //  ---------------card
        //     ----------------textDiv
        //     ----------------timeDiv
        //         ----------------remainingDiv
        //         ----------------createAtDiv
        //         ----------------expiresAtDiv
        //     ----------------buttonDiv
        //         ----------------editBtn
        //         ----------------deleteBtn

        // edit event
        editBtn.addEventListener("click", () => {
            console.log(task.id);
            editTask(task.id);
        });
        
        // delete event
        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });
    });
}
setInterval(displayTasks, 1000); // Update the task list every second

// edit task
function editTask(id) {
    const task = tasks.find(t => t.id === id); // returns the first element that matches the condition
    if (task) {
        const newText = prompt("Edit task:", task.text);
        if (newText !== null) {
            task.text = newText.trim();
            saveTasks();
            displayTasks();
        }
    }
}

// delete task
function deleteTask(id) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) {
        return;
    }
    tasks = tasks.filter(t => t.id !== id); // this is creating a new array without the deleted task
    alert("Task deleted successfully.");
    saveTasks();
    displayTasks();
}

// auto delete task when remaining time < 0
function autoDeleteTask(id) {
    tasks = tasks.filter(t => t.id !== id); // this is creating a new array without the deleted task
    saveTasks();
    displayTasks(); 
}

// load tasks from local storage
function loadTasks() {
    const saved = localStorage.getItem("tasks"); // getting the string from storage
    console.log(saved);
    if (saved) {
        tasks = JSON.parse(saved); // convert string back to array
        // when we reload the page idCounter becomes 0
        idCounter = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) : 0; // Math.max(...[1, 2, 3]) == 3(max)
        displayTasks();
    }
}
loadTasks();

// function autoDeleteExpiredTasks() {
//     const now = Date.now();
//     tasks = tasks.filter(task => task.expiresAt > now); // this is creating a new array without the expired tasks
//     displayTasks();
// }
// setInterval(autoDeleteExpiredTasks, 1000);


