# TaskFlow Lite

TaskFlow Lite is a client-side, vanilla JavaScript task management application designed for productivity, featuring dynamic UI manipulation and local data persistence.

## Features
- **CRUD Operations:** Create, Read, Update, and Delete tasks efficiently.
- **Data Persistence:** Tasks and visual theme preferences are saved to your browser's `localStorage`.
- **Filtering:** Quickly filter between All, Active, and Completed tasks.
- **Premium UI:**
  - Modern Glassmorphism aesthetic.
  - Fully responsive design.
  - Smooth micro-interactions and transitions.
  - Built-in Dark/Light mode thematic toggle.

## Architecture Decisions
- **Vanilla JavaScript:** Zero framework overhead for pure, browser-native performance.
- **Module Pattern:** Separation of concerns using ES6 Modules (`render.js`, `storage.js`, `validation.js`, `app.js`).
- **Event Delegation:** Optimized event handling by attaching listeners to parent containers rather than individual dynamic elements.
- **XSS Prevention:** Input sanitization to prevent potential Cross-site Scripting when rendering DOM elements from memory.

## LocalStorage Schema
```json
// Task Item Object Structure
{
  "id": 1700000000000,
  "text": "Task details",
  "completed": false,
  "createdAt": "2023-11-20T12:00:00.000Z"
}
```
* `taskflow_tasks`: A JSON array storing all task objects.
* `taskflow_theme`: A simple string storing `'light'` or `'dark'`.

## Running the Application
Since this project uses ES6 Modules (the `type="module"` attribute in script tags), it must be served over `http://` or `https://` protocols due to browser CORS policies. 

### Local Development
You can run it locally using any basic static server:
1. Try using `npx serve .` inside the project root window.
2. Visit `http://localhost:3000` (or whatever port is specified by your dev server).
