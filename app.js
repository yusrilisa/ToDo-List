let currentFilter = "all";

document.addEventListener("DOMContentLoaded", loadTasks);

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    renderTasks(tasks);
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (!text) return alert("Tugas tidak boleh kosong!");

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const newTask = { text, done: false };
    tasks.push(newTask);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    renderTasks(tasks);
}

function renderTasks(tasks) {
    const ul = document.getElementById("taskList");
    ul.innerHTML = "";

    tasks.forEach((task, index) => {
        if (currentFilter === "done" && !task.done) return;
        if (currentFilter === "not-done" && task.done) return;

        const li = document.createElement("li");
        li.className =
            "flex justify-between items-center bg-white border p-3 rounded-md";

        li.innerHTML = `
            <div class="flex items-center gap-3">
                <input type="checkbox" 
                    class="h-5 w-5 accent-green-600"
                    onchange="toggleDone(${index})"
                    ${task.done ? "checked" : ""}>

                <span class="task-text ${task.done ? "line-through text-gray-500" : ""}">
                    ${task.text}
                </span>
            </div>

            <div class="flex gap-2">
                <button onclick="editTask(${index})"
                    class="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700">
                    EDIT
                </button>

                <button onclick="deleteTask(${index})"
                    class="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700">
                    DELETE
                </button>
            </div>
        `;

        ul.appendChild(li);
    });

    updateFilterButtonUI();
}

function toggleDone(index) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks[index].done = !tasks[index].done;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks(tasks);
}

function editTask(index) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const oldText = tasks[index].text;

    const newText = prompt("Edit tugas:", oldText);
    if (!newText || newText.trim() === "") return;

    tasks[index].text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks(tasks);
}


function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks(tasks);
}


function setFilter(type) {
    currentFilter = type;
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    renderTasks(tasks);
}

function updateFilterButtonUI() {
    document.getElementById("filter-all").className =
        currentFilter === "all"
            ? "py-2 bg-gray-700 text-white"
            : "py-2 bg-gray-600 text-white hover:bg-gray-700";

    document.getElementById("filter-done").className =
        currentFilter === "done"
            ? "py-2 bg-gray-700 text-white"
            : "py-2 bg-gray-600 text-white hover:bg-gray-700";

    document.getElementById("filter-not-done").className =
        currentFilter === "not-done"
            ? "py-2 bg-gray-700 text-white"
            : "py-2 bg-gray-600 text-white hover:bg-gray-700";
}
