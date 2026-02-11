// Attendance Page (View-Only Mode)
const AttendancePage = {
    render(container) {
        const students = AppState.get('students') || []; const attendance = AppState.get('attendance') || [];
        const sorted = [...attendance].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        container.innerHTML = `<div class="space-y-6"><div class="flex justify-between items-center"><h2 class="text-2xl font-bold">${t('attendance_title')}</h2><div class="flex gap-2"><div id="export-container">${ExportActions.render()}</div></div></div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${sorted.map(r => { const s = students.find(x => x.id === r.studentId); return `<div class="group bg-surface dark:bg-dark-surface p-5 rounded-2xl shadow-sm border flex justify-between items-start hover:shadow-md"><div><div class="flex items-center text-sm text-slate-500 mb-2"><i data-lucide="calendar" class="w-3 h-3 mr-1"></i>${formatDateLao(r.date)}</div><h4 class="font-bold text-lg">${s ? escapeHtml(s.firstName + ' ' + s.lastName) : 'Unknown'}</h4><div class="inline-block px-2 py-1 bg-slate-100 dark:bg-slate-800 text-xs rounded-md mb-2">${s ? s.grade + ' ຫ້ອງ ' + s.classRoom : ''}</div><p class="text-rose-600 text-sm">${t('reason')}: ${escapeHtml(r.reason)}</p></div></div>`; }).join('')}${sorted.length === 0 ? `<div class="col-span-full py-12 text-center text-slate-400">${t('no_attendance')}</div>` : ''}</div></div>`;
        refreshIcons(); this.bindEvents(sorted, students);
    },
    bindEvents(sorted, students) {
        const exp = document.getElementById('export-container'); if (exp) ExportActions.bind(exp, () => this.exportCSV(sorted, students), () => this.exportPDF(sorted, students));
    },
    exportCSV(att, students) { ExportService.exportToCSV('Attendance_Report', ['Date', 'Student Name', 'Grade', 'Class', 'Reason'], att.map(r => { const s = students.find(x => x.id === r.studentId); return [r.date, s ? s.firstName + ' ' + s.lastName : 'Unknown', s?.grade || '', s?.classRoom || '', r.reason]; })); },
    exportPDF(att, students) { ExportService.exportToPDF('Attendance_Report', 'Attendance Records', ['Date', 'Student', 'Grade', 'Class', 'Reason'], att.map(r => { const s = students.find(x => x.id === r.studentId); return [r.date, s ? s.firstName + ' ' + s.lastName : 'Unknown', s?.grade || '', s?.classRoom || '', r.reason]; })); }
};
Router.register('attendance', c => AttendancePage.render(c));
