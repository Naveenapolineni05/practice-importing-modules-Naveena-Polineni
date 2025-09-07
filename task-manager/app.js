// app.js
const path = require("path");
const { addTask, listTasks } = require("./taskManager");
const { saveTasks, loadTasks } = require("./fileHandler");

// Path to tasks.json
const filePath = path.join(__dirname, "tasks.json");

// Load existing tasks
let tasks = loadTasks(filePath);

// Example: Add tasks
addTask(tasks, "Finish task manager module");
addTask(tasks, "Watch a movie");

// List tasks
listTasks(tasks);

// Save updated tasks
saveTasks(filePath, tasks);

console.log("Tasks saved to file!");
