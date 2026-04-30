const { program } = require('commander');
const fs = require('fs');
const path = require('path');

const TASKS_FILE = path.join(__dirname, 'tasks.json');

// Load tasks from file or initialize empty structure
function loadTasks() {
  if (!fs.existsSync(TASKS_FILE)) {
    return { nextId: 1, tasks: [] };
  }
  const data = fs.readFileSync(TASKS_FILE, 'utf8');
  return JSON.parse(data);
}

// Save tasks to file
function saveTasks(obj) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(obj, null, 2));
}

// Add a new task
function addTask(text) {
  const obj = loadTasks();
  const newTask = {
    id: obj.nextId++,
    text,
    completed: false
  };
  obj.tasks.push(newTask);
  saveTasks(obj);
  console.log(`Task added: "${text}"`);
}

// List all tasks
function listTasks() {
  const obj = loadTasks();
  if (obj.tasks.length === 0) {
    console.log('No tasks found.');
    return;
  }
  console.log('Tasks:');
  obj.tasks.forEach(task => {
    const status = task.completed ? '[x]' : '[ ]';
    console.log(`${status} ${task.id}. ${task.text}`);
  });
}

// Remove a task by ID
function removeTask(id) {
  const obj = loadTasks();
  const initialLength = obj.tasks.length;
  obj.tasks = obj.tasks.filter(task => task.id !== id);
  if (obj.tasks.length === initialLength) {
    console.log(`Task with ID ${id} not found.`);
  } else {
    saveTasks(obj);
    console.log(`Task ${id} removed.`);
  }
}

// Mark a task as complete
function completeTask(id) {
  const obj = loadTasks();
  const task = obj.tasks.find(t => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  task.completed = true;
  saveTasks(obj);
  console.log(`Task ${id} marked as complete.`);
}

// Commander setup
program
  .name('task-manager-cli')
  .description('A simple command-line task manager')
  .version('1.0.0');

program
  .command('add <task>')
  .description('Add a new task')
  .action(addTask);

program
  .command('list')
  .description('List all tasks')
  .action(listTasks);

program
  .command('remove <id>')
  .description('Remove a task by ID')
  .action(id => removeTask(parseInt(id)));

program
  .command('complete <id>')
  .description('Mark a task as complete by ID')
  .action(id => completeTask(parseInt(id)));

program.parse();