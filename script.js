// 1. SS2 TIMETABLES (7:30 AM - 2:30 PM, 30-MIN PERIODS)
const timetables = {
  Science: {
    Monday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Geography",
      "8:30 - 9:00: Geography",
      "9:00 - 9:30: Economics",
      "9:30 - 10:00: Economics",
      "10:00 - 10:30: Technical Drawing / Commerce",
      "10:30 - 11:00: Technical Drawing / Commerce",
      "11:00 - 11:30: Clothing & Textiles / Home Management / Food & Nutrition",
      "11:30 - 12:00: Accounting / Visual Arts",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Mathematics",
      "1:00 - 1:30: Mathematics",
      "1:30 - 2:00: English Language",
      "2:00 - 2:30: English Language"
    ],
    Tuesday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Physics",
      "8:30 - 9:00: Physics ",
      "9:00 - 9:30: Accounting",
      "9:30 - 10:00: Visual Arts",
      "10:00 - 10:30: Economics",
      "10:30 - 11:00: Economics",
      "11:00 - 11:30: Chemistry",
      "11:30 - 12:00: Chemistry",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Technical Drawing / Commerce",
      "1:00 - 1:30: Technical Drawing / Commerce",
      "1:30 - 2:00: Civic Education",
      "2:00 - 2:30: Civic Education"
    ],
    Wednesday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Data Processing",
      "8:30 - 9:00: Data Processing",
      "9:00 - 9:30: Further Mathematics",
      "9:30 - 10:00: Further Mathematics",
      "10:00 - 10:30: Chemistry",
      "10:30 - 11:00: Chemistry",
      "11:00 - 11:30: Mathematics",
      "11:30 - 12:00: Mathematics",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Physics",
      "1:00 - 1:30: Physics",
      "1:30 - 2:00: Clothing & Textiles / Home Management / Food & Nutrition",
      "2:00 - 2:30: Clothing & Textiles / Home Management / Food & Nutrition"
    ],
    Thursday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Geography",
      "8:30 - 9:00: Geography",
      "9:00 - 9:30: French Language",
      "9:30 - 10:00: French Language",
      "10:00 - 10:30: English Language",
      "10:30 - 11:00: English Language",
      "11:00 - 11:30: Biology",
      "11:30 - 12:00: Biology ",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Agricultural Science",
      "1:00 - 1:30: Agricultural Science",
      "1:30 - 2:00: Further Mathematics",
      "2:00 - 2:30: Further Mathematics"
    ],
    Friday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Data Processing",
      "8:30 - 9:00: Data Processing",
      "9:00 - 9:30: Biology",
      "9:30 - 10:00: Biology",
      "10:00 - 10:30: French Language",
      "10:30 - 11:00: French Language",
      "11:00 - 11:30: History",
      "11:30 - 12:00: History",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Civic Education",
      "1:00 - 1:30: Civic Education",
      "1:30 - 2:00: Agricultural Science",
      "2:00 - 2:30: Agricultural Science"
    ]
  },
  Art: {
    Monday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: English Language",
      "8:30 - 9:00: English Language",
      "9:00 - 9:30: Mathematics",
      "9:30 - 10:00: Literature-in-English",
      "10:00 - 10:30: Short Break",
      "10:30 - 11:00: Government",
      "11:00 - 11:30: Government",
      "11:30 - 12:00: CRS / IRS",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Economics",
      "1:00 - 1:30: Civic Education",
      "1:30 - 2:00: History",
      "2:00 - 2:30: Commerce / Geography"
    ],
    Tuesday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Literature-in-English",
      "8:30 - 9:00: Literature-in-English",
      "9:00 - 9:30: Mathematics",
      "9:30 - 10:00: English Language",
      "10:00 - 10:30: Short Break",
      "10:30 - 11:00: CRS / IRS",
      "11:00 - 11:30: History",
      "11:30 - 12:00: Government",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Entrepreneurship / Trade",
      "1:00 - 1:30: Entrepreneurship / Trade",
      "1:30 - 2:00: Economics",
      "2:00 - 2:30: Study / Prep"
    ],
    Wednesday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Government",
      "8:30 - 9:00: English Language",
      "9:00 - 9:30: Economics",
      "9:30 - 10:00: Mathematics",
      "10:00 - 10:30: Short Break",
      "10:30 - 11:00: Literature-in-English",
      "11:00 - 11:30: CRS / IRS",
      "11:30 - 12:00: History",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Commerce / Geography",
      "1:00 - 1:30: Civic Education",
      "1:30 - 2:00: Nigerian Language",
      "2:00 - 2:30: Club / Society"
    ],
    Thursday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: Mathematics",
      "8:30 - 9:00: English Language",
      "9:00 - 9:30: Government",
      "9:30 - 10:00: Literature-in-English",
      "10:00 - 10:30: Short Break",
      "10:30 - 11:00: Economics",
      "11:00 - 11:30: Economics",
      "11:30 - 12:00: CRS / IRS",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: History",
      "1:00 - 1:30: Entrepreneurship / Trade",
      "1:30 - 2:00: Civic Education",
      "2:00 - 2:30: Study / Prep"
    ],
    Friday: [
      "7:30 - 8:00: Morning Assembly",
      "8:00 - 8:30: English Language",
      "8:30 - 9:00: Literature-in-English",
      "9:00 - 9:30: Mathematics",
      "9:30 - 10:00: Government",
      "10:00 - 10:30: Short Break",
      "10:30 - 11:00: CRS / IRS",
      "11:00 - 11:30: History",
      "11:30 - 12:00: Civic Education",
      "12:00 - 12:30: Lunch Break",
      "12:30 - 1:00: Commerce / Geography",
      "1:00 - 1:30: Sports / Physical Ed.",
      "1:30 - 2:00: Sports / Physical Ed.",
      "2:00 - 2:30: Closing Assembly"
    ]
  }
};
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const todayName = days[new Date().getDay()];

let currentDept = localStorage.getItem("ss2_dept") || "Science";
let currentDay = timetables[currentDept][todayName] ? todayName : "Monday";

function setDepartment(dept) {
  currentDept = dept;
  localStorage.setItem("ss2_dept", dept);

  document.getElementById("btn-Science").classList.toggle("active", dept === "Science");
  document.getElementById("btn-Art").classList.toggle("active", dept === "Art");

  showDay(currentDay);
}

function showDay(day) {
  currentDay = day;
  const list = document.getElementById("timetable-list");
  list.innerHTML = "";

  const schedule = timetables[currentDept][day] || [];
  schedule.forEach(slot => {
    const li = document.createElement("li");
    li.textContent = slot;
    list.appendChild(li);
  });

  document.querySelectorAll("#day-tabs button").forEach(btn => {
    btn.classList.toggle("active", btn.textContent === day.slice(0, 3));
  });
}

setDepartment(currentDept);

let chosenMinutes = 25;
let secondsLeft = chosenMinutes * 60;
let timerInterval = null;

function updateTimerDisplay() {
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  document.getElementById("timer-display").textContent = `${mins}:${secs}`;
}

function setCustomTime() {
  const inputMins = parseInt(document.getElementById("custom-minutes").value, 10);
  if (!inputMins || inputMins < 1) return;
  pauseTimer();
  chosenMinutes = inputMins;
  secondsLeft = chosenMinutes * 60;
  updateTimerDisplay();
}

function quickPreset(mins) {
  document.getElementById("custom-minutes").value = mins;
  setCustomTime();
}

function startTimer() {
  if (timerInterval) return;

  const topic = document.getElementById("focus-topic").value.trim();
  document.getElementById("focus-label").textContent = topic
    ? `Focusing on: ${topic}`
    : "Focusing now...";

  timerInterval = setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      document.getElementById("focus-label").textContent = "Session complete!";
      notifyUser("Focus Session Complete!", "Great work! Take a short break.");
      alert(`Time's up! Great work on ${topic || "your session"}.`);
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  secondsLeft = chosenMinutes * 60;
  document.getElementById("focus-label").textContent = "Ready to focus";
  updateTimerDisplay();
}

// 3. ASSIGNMENTS, DEADLINES & PROGRESS BAR
let tasks = JSON.parse(localStorage.getItem("ss2_tasks")) || [];

function getDeadlineInfo(dueDateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = dueDateStr.split("-").map(Number);
  const due = new Date(year, month - 1, day);
  due.setHours(0, 0, 0, 0);

  const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { colorClass: "red", label: `Overdue (${Math.abs(diffDays)}d ago)` };
  } else if (diffDays === 0) {
    return { colorClass: "red", label: "Due Today (0 days left)" };
  } else if (diffDays <= 2) {
    return { colorClass: "red", label: `${diffDays} day${diffDays === 1 ? "" : "s"} left` };
  } else if (diffDays <= 5) {
    return { colorClass: "yellow", label: `${diffDays} days left` };
  } else {
    return { colorClass: "green", label: `${diffDays} days left` };
  }
}

function saveAndRender() {
  localStorage.setItem("ss2_tasks", JSON.stringify(tasks));
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-card ${task.done ? "is-done" : ""}`;

    const { colorClass, label } = getDeadlineInfo(task.dueDate);

    li.innerHTML = `
      <div class="task-subject">${task.subject}</div>
      <div class="task-title">${task.text}</div>
      <div class="task-footer">
        <span class="deadline-pill ${colorClass}">${label}</span>
        <div class="task-actions">
          <button class="done-btn ${task.done ? "undo" : ""}" onclick="toggleTask(${index})">
            ${task.done ? "Completed ✓" : "Done"}
          </button>
          <button class="remove-btn" onclick="deleteTask(${index})">Delete</button>
        </div>
      </div>
    `;
    list.appendChild(li);
  });

  // Visual progress calculation
  const completed = tasks.filter(t => t.done).length;
  const percent = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);
  document.getElementById("progress-fill").style.width = percent + "%";
  document.getElementById("progress-text").textContent = `${percent}% (${completed}/${tasks.length})`;
}

document.getElementById("task-form").addEventListener("submit", function (e) {
  e.preventDefault();
  tasks.push({
    subject: document.getElementById("subject-input").value,
    text: document.getElementById("task-input").value,
    dueDate: document.getElementById("date-input").value,
    done: false
  });
  document.getElementById("task-input").value = "";
  saveAndRender();
});

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveAndRender();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

saveAndRender();

// 4. PWA OFFLINE SERVICE WORKER & NOTIFICATIONS
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

function notifyUser(title, body) {
  if (!("Notification" in window)) return;
  if (Notification.permission === "granted") {
    new Notification(title, { body, icon: "favicon.png" });
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then((perm) => {
      if (perm === "granted") new Notification(title, { body, icon: "favicon.png" });
    });
  }
}

// Check for urgent (Red: 0-2 days left) unfinished assignments on launch
const urgentTasks = tasks.filter((t) => !t.done && getDeadlineInfo(t.dueDate).colorClass === "red");
if (urgentTasks.length > 0) {
  notifyUser(
    "SET OF 2K28 — Urgent Homework!",
    `You have ${urgentTasks.length} assignment(s) due soon: ${urgentTasks[0].subject} (${urgentTasks[0].text})`
  );
}
