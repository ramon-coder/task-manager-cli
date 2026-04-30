# Task Manager CLI

A simple command-line task manager application built with Node.js and Commander.js.

## Features

- Add new tasks
- List all tasks
- Remove tasks by ID
- Mark tasks as complete
- Set priority levels (high, medium, low)
- Assign categories to tasks
- Set due dates for tasks
- Filter tasks by category
- Filter tasks by priority
- Search tasks by text

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/task-manager-cli.git
   ```
2. Navigate to the project directory:
   ```bash
   cd task-manager-cli
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Make sure you are in the project directory and have installed the dependencies.

### Add a task
```bash
node index.js add "Your task description"
```

### Add a task with priority and category
```bash
node index.js add "Finish project" -p high -c work
```

### Add a task with due date
```bash
node index.js add "Call dentist" -d 2026-05-15
```

### List tasks
```bash
node index.js list
```

### Remove a task
```bash
node index.js remove <task-id>
```

### Mark a task as complete
```bash
node index.js complete <task-id>
```

### Filter tasks by category
```bash
node index.js filter-category work
```

### Filter tasks by priority
```bash
node index.js filter-priority high
```

### Search tasks
```bash
node index.js search project
```

## Example

```bash
$ node index.js add "Buy groceries"
Task added: "Buy groceries"

$ node index.js add "Finish project report" -p high -c work
Task added: "Finish project report"

$ node index.js add "Call mom" -p low -c personal -d 2026-05-05
Task added: "Call mom"

$ node index.js list
Tasks:
[ ] !!1. Buy groceries [general]
[ ] !!2. Finish project report [work]
[ ] *3. Call mom [personal] (Due: 5/5/2026)

$ node index.js filter-category work
Tasks in category 'work':
[ ] !!2. Finish project report

$ node index.js filter-priority high
Tasks with priority 'high':
[ ] !!2. Finish project report [work]

$ node index.js search mom
Search results for 'mom':
[ ] *3. Call mom [personal] (Due: 5/5/2026)

$ node index.js complete 2
Task 2 marked as complete.

$ node index.js list
Tasks:
[ ] !!1. Buy groceries [general]
[x] !!2. Finish project report [work]
[ ] *3. Call mom [personal] (Due: 5/5/2026)

$ node index.js remove 3
Task 3 removed.

$ node index.js list
Tasks:
[ ] !!1. Buy groceries [general]
[x] !!2. Finish project report [work]
```

## Note about dates

When using the due date option, please use the format YYYY-MM-DD (like 2026-12-31 for December 31, 2026).

## License

This project is licensed under the ISC License.