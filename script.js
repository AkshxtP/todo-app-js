const errorMsg = document.getElementById("errorMsg");
const counter = document.getElementById("counter");

const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
  tasks = [];
  saveTasks();
  renderTasks();
});


const taskInput = document.getElementById("taskInput");


const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

function saveTasks() {
  localStorage.setItem("akshat_todo_tasks", JSON.stringify(tasks));

}

function loadTasks() {
  const stored = localStorage.getItem("akshat_todo_tasks");

  tasks = stored ? JSON.parse(stored) : [];
}

function renderTasks() {
    const doneCount = tasks.filter(t => t.done).length;
counter.innerText = `Total: ${tasks.length} | Done: ${doneCount}`;

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");

    const text = document.createElement("p");
    text.innerText = task.text;

    const time = document.createElement("small");
time.innerText = "Added: " + task.createdAt;
time.style.color = "#94a3b8";
time.style.display = "block";
time.style.marginTop = "4px";

li.appendChild(time);


    const actions = document.createElement("div");
    actions.className = "task-actions";

    const doneBtn = document.createElement("button");
    doneBtn.className = "small-btn";
    doneBtn.innerText = task.done ? "Undo" : "Done";
    doneBtn.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "small-btn";
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    actions.appendChild(doneBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(text);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
}

function addTask() {
  const value = taskInput.value.trim();

  if (value === "") {
    errorMsg.innerText = "Task empty nahi ho sakta.";
    return;
  }

  errorMsg.innerText = "";

  tasks.push({ text: value, done: false, createdAt: new Date().toLocaleString() });
  taskInput.value = "";

  saveTasks();
  renderTasks();
}



addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

loadTasks();
renderTasks();
