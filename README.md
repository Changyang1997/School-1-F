<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1Nc-qA6Rc2kPIuuAhcp66yMDJ68dlDhVT

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`



Task: Convert React TypeScript to Vanilla HTML/CSS/JS
Overview
แปลงระบบ NamTheun2 School จาก React TypeScript เป็น HTML, CSS และ JavaScript ล้วน

Requirements ✅
 ฟีเจอร์ครบถ้วนทุกหน้า
 คง Google Sheets Integration
 Single Page Application (SPA)
 UI Design เหมือนเดิม
Phase 1: Project Setup ✅
 สร้างโครงสร้างโฟลเดอร์ใหม่
 สร้างไฟล์ 
index.html
 หลัก
 สร้างไฟล์ 
styles.css
 รวม Tailwind utilities
 สร้างไฟล์ 
app.js
 หลัก
Phase 2: Core Infrastructure ✅
 สร้าง 
js/api.js
 - Google Sheets API service
 สร้าง 
js/translations.js
 - ระบบ i18n (Lo/En)
 สร้าง 
js/state.js
 - State management
 สร้าง 
js/router.js
 - SPA navigation
 สร้าง 
js/utils.js
 - Utility functions
Phase 3: Components ✅
 สร้าง 
js/components/layout.js
 - Layout & Sidebar
 สร้าง 
js/components/modal.js
 - Modal system
 สร้าง 
js/components/export.js
 - Export CSV/PDF
Phase 4: Pages ✅
 สร้าง 
js/pages/dashboard.js
 สร้าง 
js/pages/teachers.js
 สร้าง 
js/pages/students.js
 สร้าง 
js/pages/attendance.js
 สร้าง 
js/pages/grades.js
 สร้าง 
js/pages/schedules.js
 สร้าง 
js/pages/levels.js
 สร้าง 
js/pages/login.js
Phase 5: Services ✅
 สร้าง 
js/services/geminiService.js
 - AI integration
 สร้าง 
js/services/exportService.js
 - Export functions
Phase 6: Testing & Verification
 ทดสอบ navigation ทุกหน้า
 ทดสอบ CRUD operations
 ทดสอบ Google Sheets sync
 ทดสอบ Theme switching (Light/Dark/System)
 ทดสอบ Language switching (Lo/En)
 ทดสอบ Export CSV/PDF
 ทดสอบ Admin login
