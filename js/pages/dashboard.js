// Dashboard Page (View-Only Mode)
// NamTheun2 School Management System

const DashboardPage = {
    expandedIds: new Set(),

    render(container) {
        const teachers = AppState.get('teachers') || [];
        const students = AppState.get('students') || [];
        const attendance = AppState.get('attendance') || [];
        const scores = AppState.get('scores') || [];
        const announcements = AppState.get('announcements') || [];

        const today = getTodayDate();
        const threeMonthsAgo = getMonthsAgo(3);

        const absentToday = attendance.filter(a => a.date === today).length;
        const uniqueGrades = [...new Set(students.map(s => s.grade))].length;

        // Filter announcements (last 3 months)
        const activeAnnouncements = announcements.filter(ann => new Date(ann.date) >= threeMonthsAgo);

        // Filter new teachers (last 3 months)
        const threeMonthsAgoTimestamp = threeMonthsAgo.getTime();
        const latestTeachers = teachers.filter(t => {
            const idTime = parseInt(t.id);
            return !isNaN(idTime) && idTime > 1577836800000 && idTime >= threeMonthsAgoTimestamp;
        }).sort((a, b) => parseInt(b.id) - parseInt(a.id)).slice(0, 5);

        // Recent attendance
        const recentAttendance = attendance
            .filter(a => new Date(a.date) >= threeMonthsAgo)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 30);

        const statsCards = `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                ${this.renderStatCard(t('total_students'), students.length, 'users', 'bg-blue-500')}
                ${this.renderStatCard(t('total_teachers'), teachers.length, 'user-check', 'bg-emerald-500')}
                ${this.renderStatCard(t('total_levels'), uniqueGrades, 'school', 'bg-amber-500')}
                ${this.renderStatCard(t('absent_today'), absentToday, 'alert-circle', 'bg-rose-500')}
            </div>
        `;

        container.innerHTML = `
            <div class="space-y-6 animate-fade-in">
                <!-- Header -->
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div>
                        <h1 class="text-3xl font-bold text-slate-800 dark:text-white">${t('school_overview')}</h1>
                        <p class="text-slate-500 dark:text-slate-400 mt-1">${t('overview_desc')}</p>
                    </div>
                </div>

                <!-- Stats -->
                ${statsCards}

                <!-- Announcements -->
                <div class="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div class="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                        <h3 class="text-lg font-bold text-slate-800 dark:text-white flex items-center">
                            <i data-lucide="bell" class="w-5 h-5 mr-2 text-orange-500"></i>
                            ${t('announcements')}
                        </h3>
                    </div>
                    <div id="announcements-list" class="divide-y divide-slate-100 dark:divide-slate-800 max-h-[600px] overflow-y-auto">
                        ${this.renderAnnouncements(activeAnnouncements)}
                    </div>
                </div>



                <!-- Two Column Grid -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Recent Absence -->
                    <div class="bg-surface dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col h-full">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="text-lg font-bold text-slate-800 dark:text-white">${t('recent_absence')}</h3>
                            <span class="text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">30 Latest</span>
                        </div>
                        <div class="overflow-x-auto max-h-[500px] custom-scrollbar">
                            <table class="w-full text-sm text-left relative border-collapse">
                                <thead class="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 sticky top-0 z-10 shadow-sm">
                                    <tr>
                                        <th class="px-4 py-3 rounded-l-lg whitespace-nowrap bg-slate-50 dark:bg-slate-800">ວັນທີ</th>
                                        <th class="px-4 py-3 whitespace-nowrap bg-slate-50 dark:bg-slate-800">ນັກຮຽນ</th>
                                        <th class="px-4 py-3 rounded-r-lg whitespace-nowrap bg-slate-50 dark:bg-slate-800">ເຫດຜົນ</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                    ${recentAttendance.map(record => {
            const student = students.find(s => s.id === record.studentId);
            return `
                                            <tr>
                                                <td class="px-4 py-3 text-slate-600 dark:text-slate-300 font-mono whitespace-nowrap">${record.date}</td>
                                                <td class="px-4 py-3 font-medium text-slate-800 dark:text-white">
                                                    ${student ? `${student.firstName} ${student.lastName}` : 'Unknown'}
                                                </td>
                                                <td class="px-4 py-3 text-slate-500 dark:text-slate-400">
                                                    <span class="px-2 py-1 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-300 rounded-md text-xs whitespace-nowrap">
                                                        ${escapeHtml(record.reason)}
                                                    </span>
                                                </td>
                                            </tr>
                                        `;
        }).join('')}
                                    ${recentAttendance.length === 0 ? `
                                        <tr>
                                            <td colspan="3" class="px-4 py-8 text-center text-slate-400">ບໍ່ມີຂໍ້ມູນການຂາດຮຽນໃນຊ່ວງ 3 ເດືອນທີ່ຜ່ານມາ</td>
                                        </tr>
                                    ` : ''}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <!-- New Teachers -->
                    <div class="bg-surface dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col h-full">
                        <h3 class="text-lg font-bold mb-4 text-slate-800 dark:text-white">${t('new_teachers')} (3 Months)</h3>
                        <div class="space-y-4 overflow-y-auto max-h-[500px] custom-scrollbar pr-1">
                            ${latestTeachers.map(teacher => `
                                <div class="flex items-center space-x-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                                    <div class="w-12 h-12 rounded-xl ${getAvatarColor(teacher.firstName)} flex items-center justify-center text-white font-bold text-lg shadow-md overflow-hidden shrink-0">
                                        ${teacher.firstName[0]}
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-slate-800 dark:text-white">${escapeHtml(teacher.firstName)} ${escapeHtml(teacher.lastName)}</h4>
                                        <div class="flex items-center text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                            <span class="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded mr-2">${escapeHtml(teacher.position)}</span>
                                            <span>${escapeHtml(teacher.subjectSpecialty)}</span>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                            ${latestTeachers.length === 0 ? `
                                <div class="text-center py-8 text-slate-400">ບໍ່ມີຄູໃໝ່ໃນຊ່ວງ 3 ເດືອນທີ່ຜ່ານມາ</div>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;

        refreshIcons();
        this.bindEvents();
    },

    renderStatCard(title, value, icon, color) {
        return `
            <div class="bg-surface dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center space-x-4 hover:shadow-md transition-shadow">
                <div class="p-4 rounded-xl ${color} text-white">
                    <i data-lucide="${icon}" class="w-6 h-6"></i>
                </div>
                <div>
                    <p class="text-sm font-medium text-slate-500 dark:text-slate-400">${title}</p>
                    <h3 class="text-2xl font-bold mt-1 text-slate-900 dark:text-slate-100">${value}</h3>
                </div>
            </div>
        `;
    },

    renderAnnouncements(announcements) {
        if (announcements.length === 0) {
            return `<div class="p-8 text-center text-slate-400">ຍັງບໍ່ມີປະກາດໃໝ່ໃນຊ່ວງ 3 ເດືອນທີ່ຜ່ານມາ</div>`;
        }

        return announcements.map(ann => {
            const isExpanded = this.expandedIds.has(ann.id);
            const isUrgent = ann.type === 'Urgent';

            return `
                <div class="announcement-item p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-all cursor-pointer border-l-4 ${isUrgent
                    ? 'bg-red-50/30 dark:bg-red-900/10 border-red-500'
                    : 'border-transparent hover:border-slate-200'
                }" data-id="${ann.id}">
                    <div class="flex justify-between items-start">
                        <div class="flex items-start gap-3 flex-1 overflow-hidden">
                            <div class="mt-0.5 p-2 rounded-full shrink-0 ${isUrgent ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}">
                                <i data-lucide="${isUrgent ? 'alert-circle' : 'bell'}" class="w-4 h-4"></i>
                            </div>
                            <div class="flex-1 min-w-0">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <h4 class="font-bold text-slate-800 dark:text-white text-base truncate">${escapeHtml(ann.title)}</h4>
                                    ${isUrgent ? `<span class="px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold rounded-full uppercase tracking-wider shrink-0">ດ່ວນ</span>` : ''}
                                </div>
                                <div class="flex items-center text-xs text-slate-400 mt-1">
                                    <i data-lucide="calendar" class="w-3 h-3 mr-1"></i>
                                    ${formatDateLao(ann.date)}
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center gap-2 pl-4 shrink-0">
                            <div class="text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}">
                                <i data-lucide="chevron-down" class="w-5 h-5"></i>
                            </div>
                        </div>
                    </div>
                    <div class="grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'}">
                        <div class="overflow-hidden pl-[3.25rem]">
                            <p class="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed font-looped">
                                ${escapeHtml(ann.content)}
                            </p>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },

    bindEvents() {
        // Toggle expand announcement
        document.querySelectorAll('.announcement-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const id = item.dataset.id;
                if (this.expandedIds.has(id)) {
                    this.expandedIds.delete(id);
                } else {
                    this.expandedIds.add(id);
                }
                Router.render();
            });
        });
    }
};

// Register with router
Router.register('dashboard', (container) => DashboardPage.render(container));
