
// GRIT - Daily Performance Tracker

const tasks = [
    "Wake up early",
    "Exercise / Gym",
    "Study for 2 hours",
    "Practice English",
    "Read 10 pages",
    "Avoid unnecessary scrolling"
];

// 365 daily motivation lines
const motivations = [
    "Your future depends on what you do today.",
    "Discipline is stronger than motivation.",
    "Small steps create big changes.",
    "Don't stop until you are proud.",
    "Work hard in silence. Let success speak.",
    "Every day is a new opportunity.",
    "Consistency is the key to success.",
    "Become better than yesterday.",
    "Your only limit is your mindset.",
    "Dream big. Start small. Act now.",
    "Great things take time. Keep going.",
    "One day or day one. You decide."
];

// Choose a different line for each calendar day
const today = new Date();
const dayNumber = Math.floor(
    (Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) -
    Date.UTC(today.getFullYear(), 0, 1)) / 86400000
);

document.getElementById("motivation").textContent =
    motivations[dayNumber % motivations.length];

// Load today's saved task completion
const dateKey = today.toLocaleDateString("en-CA");
let completed = JSON.parse(
    localStorage.getItem("grit-" + dateKey) || "[]"
);

// Display tasks
const taskList = document.getElementById("task-list");

tasks.forEach((task, index) => {
    const label = document.createElement("label");
    label.style.display = "block";
    label.style.margin = "15px 0";
    label.style.cursor = "pointer";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed.includes(index);
    checkbox.style.marginRight = "12px";

    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            completed.push(index);
        } else {
            completed = completed.filter(item => item !== index);
        }

        localStorage.setItem(
            "grit-" + dateKey,
            JSON.stringify(completed)
        );

        updatePerformance();
    });

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(task));
    taskList.appendChild(label);
});

// Calculate performance
function updatePerformance() {
    const percentage = Math.round(
        (completed.length / tasks.length) * 100
    );

    document.getElementById("performance").textContent =
        percentage + "%";
}

updatePerformance();

// Register GRIT Service Worker

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {
                console.log("GRIT Service Worker registered!");
            })
            .catch((error) => {
                console.error("Service Worker error:", error);
            });
    });
}

