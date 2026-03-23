// storage.js
const STORAGE_KEY = 'taskflow_tasks';

export const saveTasks = (tasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const loadTasks = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('Error loading tasks from localStorage', e);
        return [];
    }
};

export const saveTheme = (theme) => {
    localStorage.setItem('taskflow_theme', theme);
};

export const loadTheme = () => {
    return localStorage.getItem('taskflow_theme') || 'light';
};
