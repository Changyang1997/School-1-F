// Students Page (View-Only Mode)
const StudentsPage = {
    searchTerm: '', gradeFilter: 'All',
    render(container) {
        const students = AppState.get('students') || []; const grades = AppState.get('grades') || [];
        const filtered = students.filter(s => { const matchSearch = s.firstName.includes(this.searchTerm) || s.lastName.includes(this.searchTerm) || s.studentId.includes(this.searchTerm); const matchGrade = this.gradeFilter === 'All' || s.grade === this.gradeFilter; return matchSearch && matchGrade; });
        const RULES_URL = "https://docs.google.com/document/d/1J42QG8CMgTMeHLijhITANWbaQQ-ok8TmIiuItxISr8s/edit";
        container.innerHTML = `<div class="space-y-6"><div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"><h2 class="text-2xl font-bold">${t('students_title')}</h2><div class="flex flex-wrap gap-2"><div id="export-container">${ExportActions.render()}</div></div></div>
            <div class="flex flex-col sm:flex-row gap-4"><div class="relative flex-1"><i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5"></i><input type="text" id="search-input" placeholder="${t('search_student_placeholder')}" class="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white dark:bg-dark-surface outline-none" value="${this.searchTerm}"></div>
            <div class="relative min-w-[200px]"><i data-lucide="filter" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4"></i><select id="grade-filter" class="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white dark:bg-dark-surface outline-none appearance-none"><option value="All">${t('filter_grade')}</option>${grades.map(g => `<option value="${g}" ${this.gradeFilter === g ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
            <a href="${RULES_URL}" target="_blank" class="flex items-center px-4 py-2.5 bg-white dark:bg-dark-surface border rounded-xl text-slate-700 dark:text-slate-200 hover:border-blue-400"><i data-lucide="book" class="w-4 h-4 mr-2"></i>${t('rules')}</a></div>
            <div class="bg-surface dark:bg-dark-surface rounded-2xl shadow-sm border overflow-hidden"><table class="w-full text-left"><thead class="bg-slate-50 dark:bg-slate-800 text-slate-500 text-sm"><tr><th class="px-6 py-4">${t('student_id')}</th><th class="px-6 py-4">${t('first_name')}-${t('last_name')}</th><th class="px-6 py-4">${t('grade_level')}</th><th class="px-6 py-4">${t('classroom')}</th></tr></thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">${filtered.map(s => `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50"><td class="px-6 py-4 font-mono">${escapeHtml(s.studentId)}</td><td class="px-6 py-4 font-medium">${escapeHtml(s.firstName)} ${escapeHtml(s.lastName)}</td><td class="px-6 py-4"><span class="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 rounded text-xs">${escapeHtml(s.grade)}</span></td><td class="px-6 py-4">${escapeHtml(s.classRoom)}</td></tr>`).join('')}${filtered.length === 0 ? `<tr><td colspan="4" class="px-6 py-12 text-center text-slate-400">${t('no_students')}</td></tr>` : ''}</tbody></table></div></div>`;
        refreshIcons(); this.bindEvents(filtered);
    },
    bindEvents(filtered) {
        document.getElementById('search-input')?.addEventListener('input', debounce(e => { this.searchTerm = e.target.value; Router.render(); }, 300));
        document.getElementById('grade-filter')?.addEventListener('change', e => { this.gradeFilter = e.target.value; Router.render(); });
        const exp = document.getElementById('export-container'); if (exp) ExportActions.bind(exp, () => this.exportCSV(filtered), () => this.exportPDF(filtered));
    },
    exportCSV(s) { ExportService.exportToCSV('Students_List', ['Student ID', 'First Name', 'Last Name', 'Grade', 'Class'], s.map(x => [x.studentId, x.firstName, x.lastName, x.grade, x.classRoom])); },
    exportPDF(s) { ExportService.exportToPDF('Students_List', 'Student Roster', ['ID', 'First Name', 'Last Name', 'Grade', 'Room'], s.map(x => [x.studentId, x.firstName, x.lastName, x.grade, x.classRoom])); }
};
Router.register('students', c => StudentsPage.render(c));
