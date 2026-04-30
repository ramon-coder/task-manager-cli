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
function addTask(text, priority, category, dueDate) {
  const obj = loadTasks();
  const newTask = {
    id: obj.nextId++,
    text,
    completed: false,
    priority: priority || 'medium',
    category: category || 'general',
    dueDate: dueDate || null,
    createdAt: new Date().toISOString()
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
    const prioritySymbol = task.priority === 'high' ? '!!' : task.priority === 'low' ? '*' : '';
    const dueDateInfo = task.dueDate ? ` (Due: ${new Date(task.dueDate).toLocaleDateString()})` : '';
    console.log(`${status} ${prioritySymbol}${task.id}. ${task.text} [${task.category}]${dueDateInfo}`);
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

// Filter tasks by category
function filterByCategory(category) {
  const obj = loadTasks();
  const filtered = obj.tasks.filter(task => task.category === category);
  if (filtered.length === 0) {
    console.log(`No tasks found in category: ${category}`);
    return;
  }
  console.log(`Tasks in category '${category}':`);
  filtered.forEach(task => {
    const status = task.completed ? '[x]' : '[ ]';
    const prioritySymbol = task.priority === 'high' ? '!!' : task.priority === 'low' ? '*' : '';
    const dueDateInfo = task.dueDate ? ` (Due: ${new Date(task.dueDate).toLocaleDateString()})` : '';
    console.log(`${status} ${prioritySymbol}${task.id}. ${task.text}${dueDateInfo}`);
  });
}

// Filter tasks by priority
function filterByPriority(priority) {
  const obj = loadTasks();
  const filtered = obj.tasks.filter(task => task.priority === priority);
  if (filtered.length === 0) {
    console.log(`No tasks found with priority: ${priority}`);
    return;
  }
  console.log(`Tasks with priority '${priority}':`);
  filtered.forEach(task => {
    const status = task.completed ? '[x]' : '[ ]';
    const dueDateInfo = task.dueDate ? ` (Due: ${new Date(task.dueDate).toLocaleDateString()})` : '';
    console.log(`${status} ${task.id}. ${task.text} [${task.category}]${dueDateInfo}`);
  });
}

// Search tasks by text
function searchTasks(query) {
  const obj = loadTasks();
  const filtered = obj.tasks.filter(task => 
    task.text.toLowerCase().includes(query.toLowerCase()) ||
    task.category.toLowerCase().includes(query.toLowerCase())
  );
  if (filtered.length === 0) {
    console.log(`No tasks found matching: ${query}`);
    return;
  }
  console.log(`Search results for '${query}':`);
  filtered.forEach(task => {
    const status = task.completed ? '[x]' : '[ ]';
    const prioritySymbol = task.priority === 'high' ? '!!' : task.priority === 'low' ? '*' : '';
    const dueDateInfo = task.dueDate ? ` (Due: ${new Date(task.dueDate).toLocaleDateString()})` : '';
    console.log(`${status} ${prioritySymbol}${task.id}. ${task.text} [${task.category}]${dueDateInfo}`);
  });
}

// Commander setup
program
  .name('task-manager-cli')
  .description('A simple command-line task manager')
  .version('1.0.0');

program
  .command('add <task>')
  .description('Add a new task')
  .option('-p, --priority <level>', 'Priority level (high, medium, low)', 'medium')
  .option('-c, --category <name>', 'Category name', 'general')
  .option('-d, --due <date>', 'Due date (YYYY-MM-DD)')
  .action((task, options) => addTask(task, options.priority, options.category, options.due));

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

program
  .command('filter-category <category>')
  .description('Filter tasks by category')
  .action(filterByCategory);

program
  .command('filter-priority <priority>')
  .description('Filter tasks by priority')
  .action(filterByPriority);

program
  .command('search <query>')
  .description('Search tasks by text')
  .action(searchTasks);

program.parse();