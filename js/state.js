// State Management for NamTheun2 School Management System
// Simple publish-subscribe pattern for reactivity

const AppState = {
    // Application data
    data: {
        // Auth
        isAdmin: false,
        showLogin: false,
        isLoading: true,

        // Year Management
        years: [],
        currentYear: new Date().getFullYear().toString(),

        // Core Data
        teachers: [],
        students: [],
        attendance: [],
        scores: [],
        schedule: [],
        grades: [],
        gradeSubjects: {},
        months: [],
        announcements: [],
        periodConfig: [],

        // UI State
        activePage: 'dashboard',
        theme: 'system', // 'light', 'dark', 'system'
    },

    // Listeners for state changes
    listeners: [],

    // Full database cache
    fullDbData: null,

    // Get state value
    get(key) {
        return this.data[key];
    },

    // Set state value and notify listeners
    set(key, value) {
        this.data[key] = value;
        this.notify(key);
    },

    // Set multiple values at once
    setMultiple(updates) {
        Object.keys(updates).forEach(key => {
            this.data[key] = updates[key];
        });
        this.notify('multiple');
    },

    // Subscribe to state changes
    subscribe(fn) {
        this.listeners.push(fn);
        return () => {
            this.listeners = this.listeners.filter(l => l !== fn);
        };
    },

    // Notify all listeners
    notify(changedKey) {
        this.listeners.forEach(fn => fn(this.data, changedKey));
    },

    // Helper to generate key for year-specific storage
    getYearKey(key, year) {
        return `${key}_${year}`;
    },

    // Save data to API and update local cache
    saveToApi(key, value) {
        // Update local memory cache for instant switching
        if (!this.fullDbData) this.fullDbData = {};
        this.fullDbData[key] = value;

        // Send to Google Sheets via API
        api.saveData(key, value);
    },

    // Data setters with API sync
    setTeachers(data) {
        this.set('teachers', data);
        this.saveToApi('school_teachers', data);
    },

    setGrades(data) {
        this.set('grades', data);
        this.saveToApi('school_grades', data);
    },

    setGradeSubjects(data) {
        this.set('gradeSubjects', data);
        this.saveToApi('school_grade_subjects', data);
    },

    setMonths(data) {
        this.set('months', data);
        this.saveToApi('school_months_list', data);
    },

    setYears(data) {
        this.set('years', data);
        this.saveToApi('school_years_list', data);
    },

    setPeriodConfig(data) {
        this.set('periodConfig', data);
        this.saveToApi('school_period_config', data);
    },

    setStudents(data) {
        this.set('students', data);
        const currentYear = this.get('currentYear');
        if (currentYear) {
            this.saveToApi(this.getYearKey('school_students', currentYear), data);
        }
    },

    setAttendance(data) {
        this.set('attendance', data);
        const currentYear = this.get('currentYear');
        if (currentYear) {
            this.saveToApi(this.getYearKey('school_attendance', currentYear), data);
        }
    },

    setScores(data) {
        this.set('scores', data);
        const currentYear = this.get('currentYear');
        if (currentYear) {
            this.saveToApi(this.getYearKey('school_scores', currentYear), data);
        }
    },

    setSchedule(data) {
        this.set('schedule', data);
        const currentYear = this.get('currentYear');
        if (currentYear) {
            this.saveToApi(this.getYearKey('school_schedule', currentYear), data);
        }
    },

    setAnnouncements(data) {
        this.set('announcements', data);
        const currentYear = this.get('currentYear');
        if (currentYear) {
            this.saveToApi(this.getYearKey('school_announcements', currentYear), data);
        }
    },

    // Load data for a specific year from cache
    loadYearData(year) {
        const data = this.fullDbData;
        if (data && year) {
            this.setMultiple({
                students: data[this.getYearKey('school_students', year)] || [],
                attendance: data[this.getYearKey('school_attendance', year)] || [],
                scores: data[this.getYearKey('school_scores', year)] || [],
                schedule: data[this.getYearKey('school_schedule', year)] || [],
                announcements: data[this.getYearKey('school_announcements', year)] || [],
            });
        }
    },

    // Initialize data from API
    async init() {
        this.set('isLoading', true);

        const data = await api.fetchData();

        if (data) {
            // Store full database
            this.fullDbData = data;

            // Shared data
            const teachers = data['school_teachers'] || INITIAL_TEACHERS;
            const grades = data['school_grades'] || [];
            const gradeSubjects = data['school_grade_subjects'] || {};

            // Period Config
            let periodConfig = data['school_period_config'];
            if (!periodConfig || periodConfig.length === 0) {
                periodConfig = DEFAULT_PERIOD_CONFIG;
            }

            // Months
            let months = data['school_months_list'];
            if (!months || months.length === 0) {
                months = MONTHS;
            }

            // Years
            const storedYears = data['school_years_list'] || [new Date().getFullYear().toString()];
            let currentYear = this.get('currentYear');

            if (storedYears.length > 0 && !storedYears.includes(currentYear)) {
                currentYear = storedYears[0];
            }

            // Year specific data
            const students = data[this.getYearKey('school_students', currentYear)] || [];
            const attendance = data[this.getYearKey('school_attendance', currentYear)] || [];
            const scores = data[this.getYearKey('school_scores', currentYear)] || [];
            const schedule = data[this.getYearKey('school_schedule', currentYear)] || [];
            const announcements = data[this.getYearKey('school_announcements', currentYear)] || [];

            this.setMultiple({
                teachers,
                grades,
                gradeSubjects,
                periodConfig,
                months,
                years: storedYears,
                currentYear,
                students,
                attendance,
                scores,
                schedule,
                announcements,
                isLoading: false,
            });
        } else {
            // Fallback for offline or first run
            this.setMultiple({
                teachers: INITIAL_TEACHERS,
                months: MONTHS,
                periodConfig: DEFAULT_PERIOD_CONFIG,
                isLoading: false,
            });
        }
    }
};
