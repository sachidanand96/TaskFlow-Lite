// app.js
import { loadTasks, saveTasks, loadTheme, saveTheme } from './modules/storage.js';
import { renderTaskList, updateTaskStats } from './modules/render.js';
import { validateTaskInput } from './modules/validation.js';

// DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const validationMsg = document.getElementById('validation-msg');
const taskList = document.getElementById('task-list');
const filtersContainer = document.getElementById('filters');
const taskCount = document.getElementById('task-count');
const clearCompletedBtn = document.getElementById('clear-completed');
const themeToggleBtn = document.getElementById('theme-toggle');
const iconSun = document.getElementById('icon-sun');
const iconMoon = document.getElementById('icon-moon');
const htmlRoot = document.documentElement;

// State
let tasks = loadTasks();
let currentFilter = 'all';

const createTask = (text) => ({
    id: Date.now(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
});

const render = () => {
    renderTaskList(taskList, tasks, currentFilter);
    updateTaskStats(taskCount, tasks);
};

// Initialize app
const init = () => {
    // Theme setup
    const theme = loadTheme();
    setTheme(theme);
    
    // Check filter from URL hash if available
    const hash = window.location.hash.replace('#/', '');
    if (['all', 'active', 'completed'].includes(hash)) {
        currentFilter = hash;
        updateFilterUI(currentFilter);
    }
    
    render();
};

const setTheme = (theme) => {
    htmlRoot.setAttribute('data-theme', theme);
    saveTheme(theme);
    if (theme === 'dark') {
        iconSun.classList.remove('hidden');
        iconMoon.classList.add('hidden');
    } else {
        iconSun.classList.add('hidden');
        iconMoon.classList.remove('hidden');
    }
};

const updateFilterUI = (filterStr) => {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const isActive = btn.dataset.filter === filterStr;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive.toString());
    });
};

const showValidationHelper = (msg) => {
    validationMsg.textContent = msg;
    validationMsg.classList.add('show');
    setTimeout(() => {
        validationMsg.classList.remove('show');
    }, 3000);
};

// Event Listeners
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlRoot.getAttribute('data-theme');
    setTheme(currentTheme === 'light' ? 'dark' : 'light');
});

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = taskInput.value;
    const validation = validateTaskInput(val);

    if (validation.isValid) {
        tasks.push(createTask(val));
        saveTasks(tasks);
        render();
        taskInput.value = '';
        validationMsg.classList.remove('show');
    } else {
        showValidationHelper(validation.message);
    }
});

filtersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        currentFilter = e.target.dataset.filter;
        updateFilterUI(currentFilter);
        render();
    }
});

clearCompletedBtn.addEventListener('click', () => {
    const completedTasks = tasks.filter(t => t.completed);
    if (completedTasks.length > 0) {
        if (confirm('Are you sure you want to clear all completed tasks?')) {
            tasks = tasks.filter(t => !t.completed);
            saveTasks(tasks);
            render();
        }
    } else {
        showValidationHelper('No completed tasks to clear.');
    }
});

// Event Delegation for task list
taskList.addEventListener('click', (e) => {
    const taskElement = e.target.closest('.task');
    if (!taskElement) return;

    const taskId = Number(taskElement.dataset.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex === -1) return;

    // Delete
    if (e.target.closest('.delete-btn')) {
        tasks.splice(taskIndex, 1);
        saveTasks(tasks);
        render();
        return;
    }

    // Toggle Complete (via checkbox)
    if (e.target.classList.contains('task-checkbox-input')) {
        tasks[taskIndex].completed = e.target.checked;
        saveTasks(tasks);
        render();
        return;
    }

    // Edit (via edit button)
    if (e.target.closest('.edit-btn')) {
        const currentText = tasks[taskIndex].text;
        const newText = prompt('Edit your task:', currentText);
        
        if (newText !== null) {
            const validation = validateTaskInput(newText);
            if (validation.isValid) {
                tasks[taskIndex].text = newText.trim();
                saveTasks(tasks);
                render();
            } else {
                alert(validation.message);
            }
        }
        return;
    }
});

// Bootstrap
init();

