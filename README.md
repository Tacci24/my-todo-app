# To-Do List Application

A modern, responsive to-do list application built with **Next.js** and Tailwind CSS featuring dark mode support, timestamps, and local storage persistence.

## Features

-  **Add, Complete, and Delete Tasks** - Full CRUD functionality for task management
-  **Timestamps** - Automatic date and time tracking for each task creation
-  **Dark Mode** - Toggle between light and dark themes with system preference detection
-  **Local Storage** - Tasks and theme preferences persist across sessions
-  **Responsive Design** - Works seamlessly on desktop and mobile devices
-  **Smooth Animations** - Polished UI with hover effects and transitions
-  **Task Counter** - Track remaining tasks at a glance

## Technologies Used

- **Next.js** - React framework with "use client" directive for client-side interactivity
- **React** - UI component library with hooks (useState, useEffect)
- **Tailwind CSS** - Utility-first styling framework
- **Lucide React** - Beautiful icon library (Trash2, Plus, Check, Moon, Sun)
- **Local Storage API** - Client-side data persistence

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000] in your browser

## Usage

- **Add a task**: Type in the input field and click "Add" or press Enter
- **Complete a task**: Click the checkbox next to the task
- **Delete a task**: Click the trash icon
- **Toggle theme**: Click the sun/moon icon in the top right
- **View timestamps**: Each task displays its creation date and time below the task text

## Component Structure

```
TodoApp (Client Component)
├── State Management
│   ├── tasks (array of task objects with timestamps)
│   ├── input (current input value)
│   ├── darkMode (theme state)
│   └── mounted (hydration check)
├── Theme Toggle
├── Task Input
├── Task List
│   └── Task Items (with date/time display)
└── Task Counter
```

## Data Structure

Each task is an object with the following properties:

```javascript
{
  id: number,           // Unique timestamp-based ID
  text: string,         // Task description
  completed: boolean,   // Completion status
  createdAt: string     // ISO 8601 timestamp (e.g., "2025-11-04T14:30:00.000Z")
}
```

## Date/Time Format

Timestamps are displayed in a user-friendly format:

- **Date**: Short month, day, year (e.g., "Nov 4, 2025")
- **Time**: 12-hour format with AM/PM (e.g., "2:30 PM")
- **Combined**: "Nov 4, 2025 at 2:30 PM"

## Key Functions

- `addTask()` - Creates new task with current timestamp
- `toggleTask(id)` - Marks task as complete/incomplete
- `deleteTask(id)` - Removes task from list
- `formatDateTime(isoString)` - Converts ISO timestamp to readable format
- `toggleTheme()` - Switches between light and dark mode

## Browser Support

Works in all modern browsers that support:

- ES6+ JavaScript
- Local Storage API
- CSS Custom Properties
- Intl.DateTimeFormat (for date/time formatting)

## Notes

- Timestamps are stored in UTC and converted to local time for display
- Old tasks created before the timestamp feature won't have dates (backward compatible)
- Theme preference respects system dark mode settings by default
