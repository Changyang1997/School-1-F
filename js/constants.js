// Constants and Types for NamTheun2 School Management System

// Default Grades
const DEFAULT_GRADES = [
    "ອະນຸບານ 1", "ອະນຸບານ 2", "ອະນຸບານ 3",
    "ປະຖົມ 1", "ປະຖົມ 2", "ປະຖົມ 3", "ປະຖົມ 4", "ປະຖົມ 5",
    "ມັດທະຍົມ 1", "ມັດທະຍົມ 2", "ມັດທະຍົມ 3", "ມັດທະຍົມ 4", "ມັດທະຍົມ 5", "ມັດທະຍົມ 6", "ມັດທະຍົມ 7"
];

// Default Subjects
const SUBJECTS = [
    "ພາສາລາວ", "ຄະນິດສາດ", "ວິທະຍາສາດ", "ສັງຄົມສຶກສາ",
    "ສຶກສາພົນລະເມືອງ", "ສິລະປະ", "ພື້ນຖານວິຊາຊີບ", "ພາສາອັງກິດ",
    "ປະຫວັດສາດ", "ພູມສາດ", "ຄອມພິວເຕີ", "ດົນຕີ/ນາດຕະສິນ"
];

// Default Months
const MONTHS = [
    "ກັນຍາ", "ຕຸລາ", "ພະຈິກ", "ທັນວາ", "ມັງກອນ", "ກຸມພາ",
    "ມີນາ", "ເມສາ", "ພຶດສະພາ", "ມິຖຸນາ", "ກໍລະກົດ", "ສິງຫາ"
];

// Days of the Week
const DAYS = ["ຈັນ", "ອັງຄານ", "ພຸດ", "ພະຫັດ", "ສຸກ"];

// Default Period Config
const DEFAULT_PERIOD_CONFIG = [
    { id: 1, name: "ຊົ່ວໂມງທີ 1", startTime: "08:30", endTime: "09:30" },
    { id: 2, name: "ຊົ່ວໂມງທີ 2", startTime: "09:30", endTime: "10:30" },
    { id: 3, name: "ຊົ່ວໂມງທີ 3", startTime: "10:30", endTime: "11:30" },
    { id: 4, name: "ຊົ່ວໂມງທີ 4", startTime: "11:30", endTime: "12:30" },
];

// Initial Teachers (Fallback)
const INITIAL_TEACHERS = [
    { id: 't1', firstName: 'สมชาย', lastName: 'ใจดี', position: 'ครูชำนาญการ', phone: '081-111-1111', subjectSpecialty: 'คณิตศาสตร์' },
    { id: 't2', firstName: 'สมหญิง', lastName: 'รักเรียน', position: 'ครูผู้ช่วย', phone: '082-222-2222', subjectSpecialty: 'ภาษาอังกฤษ' },
    { id: 't3', firstName: 'วิชัย', lastName: 'เก่งกาจ', position: 'หัวหน้าหมวด', phone: '083-333-3333', subjectSpecialty: 'วิทยาศาสตร์' },
];

// Valid Login Credentials
const VALID_CREDENTIALS = [
    { user: 'admin', pass: '123' },
    { user: 'teacher', pass: 't123' },
    { user: 'admin1', pass: '1231' },
    { user: 'admin2', pass: '1232' },
    { user: 'admin3', pass: '1233' }
];

// Navigation Items
const NAV_ITEMS = [
    { id: 'dashboard', labelKey: 'dashboard', icon: 'layout-dashboard' },
    { id: 'teachers', labelKey: 'teachers', icon: 'users' },
    { id: 'students', labelKey: 'students', icon: 'graduation-cap' },
    { id: 'attendance', labelKey: 'attendance', icon: 'clipboard-list' },
    { id: 'grades', labelKey: 'grades', icon: 'table-2' },
    { id: 'schedules', labelKey: 'schedules', icon: 'calendar-days' },
    { id: 'levels', labelKey: 'levels', icon: 'layers' },
];

// Avatar Colors
const AVATAR_COLORS = [
    'bg-gradient-to-br from-blue-400 to-blue-600',
    'bg-gradient-to-br from-emerald-400 to-emerald-600',
    'bg-gradient-to-br from-purple-400 to-purple-600',
    'bg-gradient-to-br from-amber-400 to-amber-600',
    'bg-gradient-to-br from-rose-400 to-rose-600',
    'bg-gradient-to-br from-cyan-400 to-cyan-600',
];

// Get avatar color based on name
function getAvatarColor(name) {
    if (!name) return AVATAR_COLORS[0];
    const index = name.length % AVATAR_COLORS.length;
    return AVATAR_COLORS[index];
}

// Initial Subjects for Grades
const INITIAL_SUBJECTS = ["ພາສາລາວ", "ຄະນິດສາດ", "ວິທະຍາສາດ", "ສັງຄົມສຶກສາ", "ພາສາອັງກິດ"];
