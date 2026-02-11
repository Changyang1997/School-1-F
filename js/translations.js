// Translations for NamTheun2 School Management System
// Supports Lao (lo) and English (en)

const translations = {
    lo: {
        // Layout & Nav
        dashboard: "ພາບລວມ",
        teachers: "ຄູອາຈານ",
        students: "ນັກຮຽນ",
        attendance: "ບັນທຶກການຂາດຮຽນ",
        grades: "ຜົນການຮຽນ",
        schedules: "ຕາຕະລາງຮຽນ/ສອນ",
        levels: "ຊັ້ນຮຽນ",
        school_name: "NamTheun2 School",
        school_sub: "ໂຮງຮຽນ ນ້ຳເທີນ 2",
        admin_mode: "ໂຫມດຜູ້ບໍລິຫານ (Admin)",
        view_mode: "ໂຫມດເບິ່ງ (View Only)",
        academic_year: "ສົກຮຽນ",
        manage_years: "ຈັດການສົກຮຽນ",
        logout: "ອອກຈາກລະບົບ",
        login: "ເຂົ້າສູ່ລະບົບ (Admin)",
        light_mode: "ໂຫມດສະຫວ່າງ",
        dark_mode: "ໂຫມດມືດ",
        auto_mode: "ອັດຕະໂນມັດ",
        language_la: "ພາສາລາວ",
        language_en: "English",

        // Dashboard
        school_overview: "ພາບລວມໂຮງຮຽນ",
        overview_desc: "ຂໍ້ມູນສະຫຼຸບສະຖານະປັດຈຸບັນຂອງໂຮງຮຽນ",
        ask_ai: "ຂໍຄຳແນະນຳຈາກ AI",
        analyzing: "ກຳລັງວິເຄາະຂໍ້ມູນ...",
        total_students: "ນັກຮຽນທັງໝົດ",
        total_teachers: "ຄູອາຈານ",
        total_levels: "ຊັ້ນຮຽນ",
        absent_today: "ຂາດຮຽນມື້ນີ້",
        announcements: "ປະກາດ ແລະ ແຈ້ງການ",
        create_announcement: "ສ້າງປະກາດ",
        recent_absence: "ບັນທຶກການຂາດຮຽນ 3 ເດືອນຫຼ້າສຸດ",
        new_teachers: "ຄູໃໝ່ຫຼ້າສຸດ",
        ai_report_title: "ບົດລາຍງານການວິເຄາະ ແລະ ຂໍ້ສະເໜີແນະ",
        
        // Teachers
        teachers_title: "ບຸກຄະລາກອນຄູ",
        teachers_desc_admin: "ຈັດການຂໍ້ມູນຄູອາຈານ ແລະ ວິຊາທີ່ສອນ",
        teachers_desc_view: "ລາຍຊື່ຄູອາຈານທັງໝົດ",
        add_teacher: "ເພີ່ມຄູໃໝ່",
        search_teacher: "ຄົ້ນຫາຊື່, ນາມສະກຸນ, ຫຼື ວິຊາ...",
        no_teachers: "ບໍ່ພົບຂໍ້ມູນຄູ",
        edit: "ແກ້ໄຂ",
        delete: "ລຶບ",
        subject: "ວິຊາ",
        phone: "ເບີໂທ",
        person: "ຄົນ",
        
        // Students
        students_title: "ຂໍ້ມູນນັກຮຽນ",
        add_student: "ເພີ່ມນັກຮຽນ",
        search_student_placeholder: "ຄົ້ນຫາຊື່, ລະຫັດນັກຮຽນ...",
        filter_grade: "ທຸກຊັ້ນຮຽນ",
        rules: "ກົດລະບຽບ",
        student_id: "ລະຫັດນັກຮຽນ",
        first_name: "ຊື່",
        last_name: "ນາມສະກຸນ",
        grade_level: "ລະດັບຊັ້ນ",
        classroom: "ຫ້ອງ",
        manage: "ຈັດການ",
        no_students: "ບໍ່ພົບຂໍ້ມູນນັກຮຽນ",
        confirm_delete_student: "ຢືນຢັນການລຶບຂໍ້ມູນນັກຮຽນ? ຂໍ້ມູນຄະແນນ ແລະ ການມາຮຽນຈະຫາຍໄປດ້ວຍ",

        // Attendance
        attendance_title: "ບັນທຶກການຂາດຮຽນ",
        report_absence: "ແຈ້ງຂາດຮຽນ",
        date: "ວັນທີ",
        reason: "ເຫດຜົນ",
        select_student: "ເລືອກນັກຮຽນ",
        select_grade_filter: "ຊັ້ນຮຽນ (ກັ່ນຕອງລາຍຊື່)",
        no_attendance: "ຍັງບໍ່ມີຂໍ້ມູນການຂາດຮຽນ",
        confirm_delete_attendance: "ຢືນຢັນລຶບບັນທຶກ?",

        // Grades
        grades_title: "ລະບົບບັນທຶກຄະແນນ",
        month_period: "ເດືອນ / ຮອບການປະເມີນ",
        settings_score: "ຕັ້ງຄ່າ (ວິຊາ/ເດືອນ)",
        score_settings_title: "ຕັ້ງຄ່າລະບົບຄະແນນ",
        subjects_tab: "ລາຍວິຊາ (Subjects)",
        months_tab: "ເດືອນ/ຮອບ (Months)",
        add_btn: "ເພີ່ມ",
        total: "ລວມ",
        average: "ສະເລ່ຍ",
        rank: "ອັນດັບ",
        no_grades_data: "ບໍ່ພົບຂໍ້ມູນນັກຮຽນໃນລະດັບຊັ້ນນີ້",
        saving: "ກຳລັງບັນທຶກ...",
        saved: "ບັນທຶກແລ້ວ",
        
        // Schedules
        schedules_title: "ຕາຕະລາງຮຽນລວມ (Master Schedule)",
        schedules_desc: "ຈັດການຕາຕະລາງຮຽນ ແລະ ຕາຕະລາງສອນທັງໝົດໃນໜ້າດຽວ",
        period_settings: "ຕັ້ງຄ່າຊົ່ວໂມງຮຽນ",
        view_by_class: "ເບິ່ງຕາມຫ້ອງຮຽນ",
        view_by_teacher: "ເບິ່ງຕາມຄູສອນ",
        add_schedule: "ເພີ່ມຕາຕະລາງຮຽນ",
        edit_schedule: "ແກ້ໄຂຕາຕະລາງຮຽນ",
        day: "ວັນ",
        time: "ເວລາ",
        select_subject: "ເລືອກວິຊາ",
        select_teacher: "ເລືອກຄູ",
        confirm_delete_schedule: "ລຶບຕາຕະລາງຮຽນນີ້?",

        // Levels
        levels_title: "ຈັດການລະດັບຊັ້ນຮຽນ",
        levels_desc_admin: "ເພີ່ມ ລຶບ ຫຼື ແກ້ໄຂລາຍຊື່ຊັ້ນຮຽນໃນໂຮງຮຽນ",
        levels_desc_view: "ລາຍຊື່ຊັ້ນຮຽນທັງໝົດ",
        add_level: "ເພີ່ມຊັ້ນຮຽນ",
        level_name: "ຊື່ຊັ້ນຮຽນ",
        all_levels: "ລາຍຊື່ຊັ້ນຮຽນທັງໝົດ",
        level_warning: "ການແກ້ໄຂຊື່ຊັ້ນຮຽນໃນລາຍການດ້ານຂວາ ຈະທຳການອັບເດດຂໍ້ມູນນັກຮຽນ ແລະ ຕາຕະລາງສອນທີ່ກ່ຽວຂ້ອງໂດຍອັດຕະໂນມັດ",
        admin_only: "ກະລຸນາເຂົ້າສູ່ລະບົບ Admin ເພື່ອເພີ່ມຊັ້ນຮຽນ",

        // Login
        login_title: "ເຂົ້າສູ່ລະບົບຈັດການ",
        login_subtitle: "ສຳລັບເຈົ້າໜ້າທີ່ (Backend)",
        username: "ຊື່ຜູ້ໃຊ້ງານ (Username)",
        password: "ລະຫັດຜ່ານ (Password)",
        login_btn: "ເຂົ້າສູ່ລະບົບ",
        back_home: "ກັບໄປໜ້າຫຼັກ (ສຳລັບເບິ່ງຢ່າງດຽວ)",
        login_error: "ຊື່ຜູ້ໃຊ້ ຫຼື ລະຫັດຜ່ານ ບໍ່ຖືກຕ້ອງ",

        // Generic
        save: "ບັນທຶກ",
        cancel: "ຍົກເລີກ",
        confirm_delete: "ຢືນຢັນການລຶບ?",
        loading: "ກຳລັງໂຫຼດ...",
    },
    en: {
        // Layout & Nav
        dashboard: "Dashboard",
        teachers: "Teachers",
        students: "Students",
        attendance: "Attendance",
        grades: "Grades",
        schedules: "Schedules",
        levels: "Levels",
        school_name: "NamTheun2 School",
        school_sub: "School Management System",
        admin_mode: "Admin Mode",
        view_mode: "View Only",
        academic_year: "Year",
        manage_years: "Manage Years",
        logout: "Logout",
        login: "Login (Admin)",
        light_mode: "Light Mode",
        dark_mode: "Dark Mode",
        auto_mode: "Auto",
        language_la: "Lao",
        language_en: "English",

        // Dashboard
        school_overview: "School Overview",
        overview_desc: "Summary of current school status",
        ask_ai: "Ask AI Insights",
        analyzing: "Analyzing data...",
        total_students: "Total Students",
        total_teachers: "Teachers",
        total_levels: "Levels",
        absent_today: "Absent Today",
        announcements: "Announcements",
        create_announcement: "Create Post",
        recent_absence: "Recent Attendance (3 Months)",
        new_teachers: "New Teachers",
        ai_report_title: "AI Analysis Report & Recommendations",

        // Teachers
        teachers_title: "Teachers Directory",
        teachers_desc_admin: "Manage teachers and subjects",
        teachers_desc_view: "List of all teachers",
        add_teacher: "Add Teacher",
        search_teacher: "Search name or subject...",
        no_teachers: "No teachers found",
        edit: "Edit",
        delete: "Delete",
        subject: "Subject",
        phone: "Phone",
        person: "persons",

        // Students
        students_title: "Student Information",
        add_student: "Add Student",
        search_student_placeholder: "Search name, ID...",
        filter_grade: "All Grades",
        rules: "Rules",
        student_id: "Student ID",
        first_name: "First Name",
        last_name: "Last Name",
        grade_level: "Grade",
        classroom: "Class",
        manage: "Manage",
        no_students: "No students found",
        confirm_delete_student: "Confirm delete student? Scores and attendance will be removed.",

        // Attendance
        attendance_title: "Attendance Records",
        report_absence: "Report Absence",
        date: "Date",
        reason: "Reason",
        select_student: "Select Student",
        select_grade_filter: "Grade (Filter List)",
        no_attendance: "No attendance records found",
        confirm_delete_attendance: "Confirm delete record?",

        // Grades
        grades_title: "Grading System",
        month_period: "Month / Assessment Period",
        settings_score: "Settings (Subjects/Months)",
        score_settings_title: "Score System Settings",
        subjects_tab: "Subjects",
        months_tab: "Months/Periods",
        add_btn: "Add",
        total: "Total",
        average: "Avg",
        rank: "Rank",
        no_grades_data: "No students found in this grade",
        saving: "Saving...",
        saved: "Saved",

        // Schedules
        schedules_title: "Master Schedule",
        schedules_desc: "Manage all class schedules and teacher schedules in one place",
        period_settings: "Period Settings",
        view_by_class: "View by Class",
        view_by_teacher: "View by Teacher",
        add_schedule: "Add Schedule",
        edit_schedule: "Edit Schedule",
        day: "Day",
        time: "Time",
        select_subject: "Select Subject",
        select_teacher: "Select Teacher",
        confirm_delete_schedule: "Delete this schedule?",

        // Levels
        levels_title: "Manage Grade Levels",
        levels_desc_admin: "Add, delete, or edit grade levels in the school",
        levels_desc_view: "All Grade Levels",
        add_level: "Add Level",
        level_name: "Level Name",
        all_levels: "All Grade Levels",
        level_warning: "Editing the level name on the right will automatically update related student and schedule data.",
        admin_only: "Please login as Admin to add levels",

        // Login
        login_title: "Management Login",
        login_subtitle: "For Staff (Backend)",
        username: "Username",
        password: "Password",
        login_btn: "Login",
        back_home: "Back to Home (View Only)",
        login_error: "Invalid username or password",

        // Generic
        save: "Save",
        cancel: "Cancel",
        confirm_delete: "Confirm delete?",
        loading: "Loading...",
    }
};

// Current language (default: Lao)
let currentLanguage = localStorage.getItem('language') || 'lo';

// Translation function
function t(key) {
    return translations[currentLanguage][key] || key;
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'lo' ? 'en' : 'lo';
    localStorage.setItem('language', currentLanguage);
    return currentLanguage;
}

// Get current language
function getLanguage() {
    return currentLanguage;
}

// Set language
function setLanguage(lang) {
    if (lang === 'lo' || lang === 'en') {
        currentLanguage = lang;
        localStorage.setItem('language', currentLanguage);
    }
}
