# Task Manager CLI

A simple command-line task manager application built with Node.js and Commander.js.

## Features

- Add new tasks
- List all tasks
- Remove tasks by ID
- Mark tasks as complete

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

## Example

```bash
$ node index.js add "Buy groceries"
Task added: "Buy groceries"

$ node index.js add "Finish project report"
Task added: "Finish project report"

$ node index.js list
Tasks:
[ ] 1. Buy groceries
[ ] 2. Finish project report

$ node index.js complete 1
Task 1 marked as complete.

$ node index.js list
Tasks:
[x] 1. Buy groceries
[ ] 2. Finish project report

$ node index.js remove 2
Task 2 removed.

$ node index.js list
Tasks:
[x] 1. Buy groceries
```

## License

This project is licensed under the ISC License.