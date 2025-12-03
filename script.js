const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from local storage
window.onload = () => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(t => createTaskElement(t.text, t.completed));
};

addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text === "") return;

    createTaskElement(text, false);
    saveTasks();
    taskInput.value = "";
});

// Create a task element
function createTaskElement(text, completed) {
    const li = document.createElement("li");
    li.textContent = text;

    if (completed) li.classList.add("completed");

    // Toggle complete
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasks();
    });

    // Delete button
    const del = document.createElement("button");
    del.textContent = "X";
    del.className = "delete-btn";

    del.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(del);
    taskList.appendChild(li);
}

// Save tasks to storage
function saveTasks() {
    const all = [];
    document.querySelectorAll("li").forEach(li => {
        all.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(all));
}
