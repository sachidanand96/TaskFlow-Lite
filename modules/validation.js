// validation.js
export const validateTaskInput = (inputStr) => {
    const trimmed = inputStr.trim();
    if (trimmed.length === 0) {
        return { isValid: false, message: 'Task cannot be empty.' };
    }
    if (trimmed.length > 150) {
        return { isValid: false, message: 'Task must be under 150 characters.' };
    }
    return { isValid: true, message: '' };
};

export const escapeHTML = (str) => {
    return str.replace(/[&<>"']/g, tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[tag]));
};
