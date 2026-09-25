# TaskFlow - Personal Task Manager

TaskFlow is a responsive single-page task manager built with React and Vite. It lets users add, organize, edit, complete, filter, and delete tasks while saving task data in the browser with `localStorage`, so tasks remain available after a refresh.

## Features

- Add new tasks with validation so empty tasks cannot be submitted.
- Organize tasks into **Personal**, **Work**, **Urgent**, and **Study** categories.
- Mark tasks as complete or change them back to active.
- Edit both a task name and its category.
- Delete individual tasks.
- Filter tasks by **All**, **Active**, and **Completed** status.
- View live **Remaining**, **Completed**, and **Total** task counters.
- Persist tasks in browser `localStorage`.
- Show helpful empty states when there are no tasks in the selected view.
- Responsive interface for desktop, tablet, and mobile widths.

## Technologies / Libraries

- React
- JavaScript (ES6+)
- CSS3
- Vite
- Browser `localStorage`
- Git / GitHub for version control

No backend, database, external API, authentication, router, or third-party UI library is required for this project.

## Project Structure

```text
TaskFlow/
├── public/                  # Optional public assets (currently not required)
├── screenshots/             # Add real app screenshots before final submission
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskFilter.jsx
│   │   ├── TaskItem.jsx
│   │   ├── TaskList.jsx
│   │   └── TaskStats.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Installation and Setup

### 1. Prerequisites

Install a current LTS version of Node.js. Node.js includes npm.

Check that both are available:

```bash
node -v
npm -v
```

### 2. Install dependencies

Open a terminal inside the TaskFlow project folder and run:

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Vite will print a local address, usually similar to:

```text
http://localhost:5173/
```

Open that address in a browser.

### 4. Create a production build

```bash
npm run build
```

The optimized build is generated in the `dist` folder.

## Usage

1. Type a task in the task input.
2. Choose a category.
3. Click **Add Task**.
4. Click the checkbox beside a task to mark it complete or active.
5. Use **Edit** to update the task title or category.
6. Use **Delete** to remove a task.
7. Use **All**, **Active**, and **Completed** to filter the visible list.
8. Refresh the page to verify that saved tasks remain available.

## React Concepts Demonstrated

- **Functional components:** the interface is split into reusable React components.
- **Props:** data and callback functions are passed from parent components to child components.
- **`useState`:** stores tasks, the active filter, form values, editing state, and validation messages.
- **`useEffect`:** synchronizes the task array to `localStorage` whenever tasks change.
- **Event handling:** form submission, button clicks, checkbox actions, and input changes are handled with React events.
- **Controlled inputs:** form input/select values are controlled by React state.
- **`.map()`:** renders task items, category options, filters, and statistic cards from arrays.
- **Unique keys:** rendered list items use stable task IDs or unique text values as React keys.
- **`.filter()`:** filters tasks by status, deletes tasks, and calculates completed tasks.
- **Conditional rendering:** displays editing mode, validation messages, completed styles, and empty states only when needed.
- **`localStorage`:** keeps task data after a browser refresh.

## Screenshots

The assignment requires **2-3 screenshots of the real running application**. Do not use mock screenshots.

Before final submission, place your real images in the `screenshots` folder and update this section, for example:

```md
![TaskFlow desktop view](screenshots/taskflow-desktop.png)
![TaskFlow completed filter](screenshots/taskflow-completed.png)
![TaskFlow mobile view](screenshots/taskflow-mobile.png)
```

Recommended screenshots:

- Desktop view with several tasks in different categories.
- Completed filter showing completed tasks.
- Mobile-width view showing the responsive layout.

## Known Limitations

- Task data is stored only in the current browser/device through `localStorage`.
- There is no user account or cloud synchronization.
- There are no due dates, drag-and-drop reordering, or dark mode because those are outside the required core scope.

## Author / Student

- **Name:** Add your full name here
- **Course:** React JS Course Project
- **Project:** TaskFlow - Personal Task Manager

## Submission Notes

Before submission, verify that:

- `npm install` completes successfully.
- `npm run dev` starts the application without errors.
- `npm run build` succeeds.
- All required task features work.
- The repository is public.
- The repository contains at least 8-10 meaningful incremental commits.
- This README includes 2-3 real screenshots.
