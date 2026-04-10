function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") return;

   let li = document.createElement("li");

let span = document.createElement("span");
span.innerText = task;

let btn = document.createElement("button");
btn.innerText = "Delete";
btn.onclick = function () {
    li.remove();
};

li.appendChild(span);
li.appendChild(btn);

document.getElementById("taskList").appendChild(li);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
let time = 1500;
let interval = null;

function startTimer() {
    if (interval) return; // prevent multiple timers

    interval = setInterval(() => {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerText =
            `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

        time--;

        if (time < 0) {
            clearInterval(interval);
            interval = null;
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(interval);
    interval = null;
    time = 1500;
    document.getElementById("timer").innerText = "25:00";
}
function saveTasks() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push(li.innerText);
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        let li = document.createElement("li");
        li.innerHTML = task;
        document.getElementById("taskList").appendChild(li);
    });
}

window.onload = loadTasks;
saveTasks();
function updateProgress() {
    let total = document.querySelectorAll("li").length;
    let completed = document.querySelectorAll("li[style*='line-through']").length;

    document.getElementById("progress").innerText =
        `Completed ${completed} of ${total}`;
}
