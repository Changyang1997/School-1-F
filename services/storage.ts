import { Teacher, Student, AttendanceRecord, ScoreRecord, ScheduleItem, DEFAULT_GRADES } from '../types';
import { INITIAL_TEACHERS, INITIAL_STUDENTS, INITIAL_ATTENDANCE, INITIAL_SCORES, INITIAL_SCHEDULE } from '../constants';

const KEYS = {
  TEACHERS: 'school_teachers',
  STUDENTS: 'school_students',
  ATTENDANCE: 'school_attendance',
  SCORES: 'school_scores',
  SCHEDULE: 'school_schedule',
  GRADES: 'school_grades',
  GRADE_SUBJECTS: 'school_grade_subjects', // New key for subjects per grade
  YEARS: 'school_years_list',
};

// Generic storage helper
const get = <T>(key: string, initial: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(stored);
};

const set = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Changed year to string to support "1/2567" etc.
const getYearKey = (key: string, year: string) => `${key}_${year}`;

export const storage = {
  // Global Data (Shared across years)
  getTeachers: () => get<Teacher[]>(KEYS.TEACHERS, INITIAL_TEACHERS),
  setTeachers: (data: Teacher[]) => set(KEYS.TEACHERS, data),

  getGrades: () => get<string[]>(KEYS.GRADES, DEFAULT_GRADES),
  setGrades: (data: string[]) => set(KEYS.GRADES, data),

  // Mapping of Grade Name -> Array of Subject Names
  getGradeSubjects: () => get<Record<string, string[]>>(KEYS.GRADE_SUBJECTS, {}),
  setGradeSubjects: (data: Record<string, string[]>) => set(KEYS.GRADE_SUBJECTS, data),

  // Year List Management
  getYears: () => get<string[]>(KEYS.YEARS, [new Date().getFullYear().toString()]),
  setYears: (data: string[]) => set(KEYS.YEARS, data),

  // Year Specific Data
  getStudents: (year: string) => get<Student[]>(
    getYearKey(KEYS.STUDENTS, year), 
    year === new Date().getFullYear().toString() ? INITIAL_STUDENTS : []
  ),
  setStudents: (data: Student[], year: string) => set(getYearKey(KEYS.STUDENTS, year), data),

  getAttendance: (year: string) => get<AttendanceRecord[]>(
    getYearKey(KEYS.ATTENDANCE, year), 
    year === new Date().getFullYear().toString() ? INITIAL_ATTENDANCE : []
  ),
  setAttendance: (data: AttendanceRecord[], year: string) => set(getYearKey(KEYS.ATTENDANCE, year), data),

  getScores: (year: string) => get<ScoreRecord[]>(
    getYearKey(KEYS.SCORES, year), 
    year === new Date().getFullYear().toString() ? INITIAL_SCORES : []
  ),
  setScores: (data: ScoreRecord[], year: string) => set(getYearKey(KEYS.SCORES, year), data),

  getSchedule: (year: string) => get<ScheduleItem[]>(
    getYearKey(KEYS.SCHEDULE, year), 
    year === new Date().getFullYear().toString() ? INITIAL_SCHEDULE : []
  ),
  setSchedule: (data: ScheduleItem[], year: string) => set(getYearKey(KEYS.SCHEDULE, year), data),
};