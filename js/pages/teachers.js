// Teachers Page (View-Only Mode)
// NamTheun2 School Management System

const TeachersPage = {
    searchTerm: '',

    render(container) {
        const teachers = AppState.get('teachers') || [];
        const filteredTeachers = searchFilter(teachers, this.searchTerm, 'firstName', 'lastName', 'subjectSpecialty');

        container.innerHTML = `
            <div class="space-y-8 pb-10">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h2 class="text-3xl font-bold text-slate-800 dark:text-white">${t('teachers_title')}</h2>
                        <p class="text-slate-500 mt-1">${t('teachers_desc_view')}</p>
                    </div>
                    <div class="flex flex-wrap gap-3 items-center">
                        <div id="export-container">${ExportActions.render()}</div>
                        <div class="hidden md:flex items-center px-4 py-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 h-10">
                            <i data-lucide="users" class="w-4 h-4 text-blue-500 mr-2"></i>
                            <span class="font-semibold">${teachers.length}</span>
                            <span class="ml-1 text-slate-400 text-sm">${t('person')}</span>
                        </div>
                    </div>
                </div>
                <div class="relative max-w-2xl">
                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400"><i data-lucide="search" class="w-5 h-5"></i></div>
                    <input type="text" id="search-input" placeholder="${t('search_teacher')}" class="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none" value="${this.searchTerm}">
                </div>
                ${filteredTeachers.length > 0 ? `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">${filteredTeachers.map(t => this.renderCard(t)).join('')}</div>` : `<div class="text-center py-20 text-slate-400">${t('no_teachers')}</div>`}
            </div>
        `;
        refreshIcons();
        this.bindEvents(filteredTeachers);
    },

    renderCard(teacher) {
        return `<div class="group relative bg-white dark:bg-dark-surface rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:shadow-xl transition-all">
            <div class="flex items-start space-x-4 mb-6">
                <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-lg ${getAvatarColor(teacher.firstName)}">${teacher.firstName[0]}</div>
                <div><h3 class="text-lg font-bold text-slate-800 dark:text-white">${escapeHtml(teacher.firstName)} ${escapeHtml(teacher.lastName)}</h3><div class="text-slate-500 text-sm mt-1">${escapeHtml(teacher.position)}</div></div>
            </div>
            <div class="space-y-3">
                <div class="flex items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"><i data-lucide="book-open" class="w-4 h-4 mr-3 text-blue-500"></i><span class="text-sm">${t('subject')}: ${escapeHtml(teacher.subjectSpecialty)}</span></div>
                <div class="flex items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"><i data-lucide="phone" class="w-4 h-4 mr-3 text-emerald-500"></i><span class="text-sm font-mono">${t('phone')}: ${escapeHtml(teacher.phone)}</span></div>
            </div>
        </div>`;
    },

    bindEvents(filteredTeachers) {
        document.getElementById('search-input')?.addEventListener('input', debounce((e) => { this.searchTerm = e.target.value; Router.render(); }, 300));
        const exportContainer = document.getElementById('export-container');
        if (exportContainer) ExportActions.bind(exportContainer, () => this.exportCSV(filteredTeachers), () => this.exportPDF(filteredTeachers));
    },

    exportCSV(teachers) { ExportService.exportToCSV('Teachers_List', ['ID', 'First Name', 'Last Name', 'Position', 'Phone', 'Subject'], teachers.map(t => [t.id, t.firstName, t.lastName, t.position, t.phone, t.subjectSpecialty])); },
    exportPDF(teachers) { ExportService.exportToPDF('Teachers_List', 'Teachers Directory', ['First Name', 'Last Name', 'Position', 'Phone', 'Subject'], teachers.map(t => [t.firstName, t.lastName, t.position, t.phone, t.subjectSpecialty])); }
};
Router.register('teachers', (container) => TeachersPage.render(container));
