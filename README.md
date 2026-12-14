# Todo List

A small browser-based task manager inspired by [The Odin Project](https://www.theodinproject.com/). Organize tasks into projects, see everything at once or filter tasks due today, and keep track of their priority and status.

## Features

- Create projects and choose their colors.
- Add, edit, complete, and delete tasks with a due date, priority, status, and project.
- View all tasks, today's tasks, or tasks in a project.
- Save projects, tasks, and colors in the browser's local storage.
- Reset projects and tasks to start over.

Data stays in the browser on the current device; clearing site storage removes it. There is no account or cloud sync.

## Stack

- JavaScript (ES modules), HTML, and CSS
- Webpack and HTML Webpack Plugin for bundling
- Browser localStorage for persistence
- date-fns is listed as a dependency

## Getting started

Install Node.js and npm, then run:

```sh
npm install
npm run build
```

Open `dist/index.html` in a browser. Run `npm run build` again after changing source files. The project does not currently include an automated test suite.

Built by Amanuel Tesfatsion & inspired by The Odin Project.
