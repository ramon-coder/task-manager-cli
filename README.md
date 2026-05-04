# Task Manager CLI

A simple command-line task manager application built with Node.js and Commander.js.

## Features

- ✅ Add tasks with optional priority, category, and due date
- 📋 List all pending and completed tasks
- ✅ Mark tasks as complete
- ❌ Remove tasks by ID
- 🔍 Filter tasks by category or priority
- 🔎 Search tasks by text or category

## Installation

```bash
npm install
```

## Usage

### Add a task

```bash
node index.js add "Buy groceries" -p high -c shopping -d 2024-12-31
```

Options:
- `-p, --priority <level>` - Priority level (high, medium, low). Default: medium
- `-c, --category <name>` - Category name. Default: general
- `-d, --due <date>` - Due date in YYYY-MM-DD format

### List all tasks

```bash
node index.js list
```

### Complete a task

```bash
node index.js complete 1
```

### Remove a task

```bash
node index.js remove 1
```

### Filter by category

```bash
node index.js filter-category shopping
```

### Filter by priority

```bash
node index.js filter-priority high
```

### Search tasks

```bash
node index.js search "groceries"
```

## Data Storage

Tasks are stored in `tasks.json` in the project directory with the following structure:

```json
{
  "nextId": 2,
  "tasks": [
    {
      "id": 1,
      "text": "Buy groceries",
      "completed": false,
      "priority": "high",
      "category": "shopping",
      "dueDate": "2024-12-31T00:00:00.000Z",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

## Display Symbols

- `[ ]` - Incomplete task
- `[x]` - Completed task
- `!!` - High priority
- `*` - Low priority (default shows no symbol)

## License

ISC