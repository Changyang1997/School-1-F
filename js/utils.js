// Utility Functions for NamTheun2 School Management System

// Generate unique ID
function generateId() {
    return Date.now().toString();
}

// Format date to Lao locale
function formatDateLao(dateStr) {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('lo-LA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Get today's date in YYYY-MM-DD format
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

// Get date N months ago
function getMonthsAgo(months) {
    const date = new Date();
    date.setMonth(date.getMonth() - months);
    return date;
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show toast notification
function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Create icon element using Lucide
function createIcon(name, size = 20) {
    return `<i data-lucide="${name}" class="w-${size / 4} h-${size / 4}"></i>`;
}

// Refresh Lucide icons after DOM update
function refreshIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Theme management
const ThemeManager = {
    current: localStorage.getItem('theme') || 'system',

    init() {
        this.apply();

        // Listen for system theme changes
        if (this.current === 'system') {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
                if (this.current === 'system') {
                    this.apply();
                }
            });
        }
    },

    apply() {
        const root = document.documentElement;
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        if (this.current === 'dark') {
            root.classList.add('dark');
        } else if (this.current === 'light') {
            root.classList.remove('dark');
        } else {
            // System mode
            if (mediaQuery.matches) {
                root.classList.add('dark');
            } else {
                root.classList.remove('dark');
            }
        }
    },

    cycle() {
        const modes = ['light', 'dark', 'system'];
        const currentIndex = modes.indexOf(this.current);
        const nextIndex = (currentIndex + 1) % modes.length;
        this.current = modes[nextIndex];
        localStorage.setItem('theme', this.current);
        this.apply();
        return this.current;
    },

    getIcon() {
        switch (this.current) {
            case 'light': return 'sun';
            case 'dark': return 'moon';
            default: return 'monitor';
        }
    }
};

// Group array by key
function groupBy(array, keyFn) {
    return array.reduce((result, item) => {
        const key = keyFn(item);
        if (!result[key]) result[key] = [];
        result[key].push(item);
        return result;
    }, {});
}

// Sort array by multiple keys
function sortBy(array, ...keys) {
    return [...array].sort((a, b) => {
        for (const key of keys) {
            const aVal = a[key];
            const bVal = b[key];
            if (aVal < bVal) return -1;
            if (aVal > bVal) return 1;
        }
        return 0;
    });
}

// Filter and search helper
function searchFilter(items, searchTerm, ...fields) {
    if (!searchTerm) return items;
    const term = searchTerm.toLowerCase();
    return items.filter(item =>
        fields.some(field => {
            const value = item[field];
            return value && value.toString().toLowerCase().includes(term);
        })
    );
}

// Clamp number between min and max
function clamp(num, min, max) {
    return Math.min(Math.max(num, min), max);
}

// Calculate average
function average(numbers) {
    if (!numbers || numbers.length === 0) return 0;
    return numbers.reduce((a, b) => a + b, 0) / numbers.length;
}

// Format number with locale
function formatNumber(num, decimals = 2) {
    return Number(num).toFixed(decimals);
}
