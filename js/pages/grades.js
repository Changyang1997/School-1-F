// Grades Page (View-Only Mode)
const GradesPage = {
    selectedGrade: '',
    selectedMonth: 'General',

    render(container) {
        const students = AppState.get('students') || [];
        const scores = AppState.get('scores') || [];
        const grades = AppState.get('grades') || [];
        const gradeSubjects = AppState.get('gradeSubjects') || {};
        const months = AppState.get('months') || MONTHS;

        // Set default grade if not selected
        if (grades.length > 0 && !this.selectedGrade) {
            this.selectedGrade = grades[0];
        }

        // Get subjects for the current grade
        let currentSubjects = gradeSubjects[this.selectedGrade] || INITIAL_SUBJECTS;

        // Get students for the selected grade
        const gradeStudents = students.filter(s => s.grade === this.selectedGrade);

        // Build table data with scores
        const tableData = gradeStudents.map(student => {
            const record = scores.find(s => s.studentId === student.id);
            let displayScores = {};

            if (record) {
                if (this.selectedMonth === 'General') {
                    displayScores = record.scores || {};
                } else {
                    displayScores = (record.monthlyScores && record.monthlyScores[this.selectedMonth]) || {};
                }
            }

            // Calculate total and average
            let total = 0, count = 0;
            currentSubjects.forEach(sub => {
                const val = displayScores[sub];
                if (val !== undefined && val !== null && val !== '') {
                    total += Number(val);
                    count++;
                }
            });

            return {
                ...student,
                scores: displayScores,
                totalScore: total,
                averageScore: count > 0 ? total / count : 0,
                rank: 0
            };
        });

        // Calculate rankings
        const sortedByScore = [...tableData].sort((a, b) => b.totalScore - a.totalScore);
        let currentRank = 1;
        const rankMap = new Map();
        sortedByScore.forEach((item, i) => {
            if (i > 0 && item.totalScore < sortedByScore[i - 1].totalScore) {
                currentRank = i + 1;
            }
            rankMap.set(item.id, currentRank);
        });

        // Final sorted data
        const finalData = tableData
            .map(s => ({ ...s, rank: rankMap.get(s.id) || 0 }))
            .sort((a, b) => {
                if (a.classRoom !== b.classRoom) return a.classRoom.localeCompare(b.classRoom);
                return a.studentId.localeCompare(b.studentId);
            });

        // Render HTML
        container.innerHTML = `
            <div class="space-y-6">
                <!-- Header -->
                <div class="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-4 bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border">
                    <div>
                        <h2 class="text-2xl font-bold flex items-center">
                            <i data-lucide="trophy" class="w-6 h-6 mr-3 text-yellow-500"></i>
                            ${t('grades_title')}
                        </h2>
                        <p class="text-sm text-slate-500 mt-1">
                            ${t('month_period')}: <span class="font-bold text-blue-600">${this.selectedMonth}</span>
                        </p>
                    </div>
                    
                    <div class="flex flex-wrap gap-3 items-end">
                        <div id="export-container">${ExportActions.render()}</div>
                        
                        <div class="min-w-[180px]">
                            <label class="text-xs text-slate-400 font-bold ml-1 mb-1 block">${t('month_period')}</label>
                            <select id="month-select" class="w-full px-4 py-2.5 rounded-xl border outline-none font-bold bg-white dark:bg-slate-800">
                                <option value="General">General (ລວມ)</option>
                                ${months.map(m => `<option value="${m}" ${this.selectedMonth === m ? 'selected' : ''}>${m}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div class="min-w-[180px]">
                            <label class="text-xs text-slate-400 font-bold ml-1 mb-1 block">${t('grade_level')}</label>
                            <select id="grade-select" class="w-full px-4 py-2.5 rounded-xl border outline-none font-bold bg-white dark:bg-slate-800">
                                ${grades.map(g => `<option value="${g}" ${this.selectedGrade === g ? 'selected' : ''}>${g}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>
                
                <!-- Score Table -->
                <div class="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border overflow-hidden">
                    <div class="overflow-auto max-h-[calc(100vh-300px)]">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-slate-50 dark:bg-slate-800 border-b">
                                    <th class="px-4 py-4 text-center border-r min-w-[60px] sticky left-0 z-20 bg-slate-50 dark:bg-slate-800">#</th>
                                    <th class="px-4 py-4 border-r min-w-[200px] sticky left-[60px] z-20 bg-slate-50 dark:bg-slate-800 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">${t('first_name')}</th>
                                    ${currentSubjects.map(s => `
                                        <th class="px-2 py-4 min-w-[100px] border-r text-center text-xs font-bold sticky top-0 z-10 bg-slate-50 dark:bg-slate-800">${escapeHtml(s)}</th>
                                    `).join('')}
                                    <th class="px-4 py-4 min-w-[90px] text-center bg-blue-50 dark:bg-blue-900/30 border-l text-blue-600 font-bold sticky top-0 z-10">${t('total')}</th>
                                    <th class="px-4 py-4 min-w-[90px] text-center bg-purple-50 dark:bg-purple-900/30 border-l text-purple-600 font-bold sticky top-0 z-10">${t('average')}</th>
                                    <th class="px-4 py-4 min-w-[90px] text-center bg-yellow-50 dark:bg-yellow-900/30 border-l text-yellow-600 font-bold sticky top-0 z-10">${t('rank')}</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y">
                                ${finalData.map((s, i) => `
                                    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 group">
                                        <td class="px-4 py-3 text-center border-r sticky left-0 z-10 bg-white dark:bg-dark-surface group-hover:bg-slate-50 dark:group-hover:bg-slate-800/40">${i + 1}</td>
                                        <td class="px-4 py-3 border-r sticky left-[60px] z-10 bg-white dark:bg-dark-surface group-hover:bg-slate-50 dark:group-hover:bg-slate-800/40 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                                            <div class="font-bold">${escapeHtml(s.firstName)} ${escapeHtml(s.lastName)}</div>
                                            <div class="text-[10px] text-slate-500">${s.studentId} • ${t('classroom')} ${s.classRoom}</div>
                                        </td>
                                        ${currentSubjects.map(sub => {
            const val = s.scores[sub];
            const isLow = val !== undefined && val < 5;
            return `
                                                <td class="px-2 py-2 text-center border-r">
                                                    <span class="font-mono font-bold ${isLow ? 'text-rose-500' : ''}">
                                                        ${val !== undefined ? val : '-'}
                                                    </span>
                                                </td>
                                            `;
        }).join('')}
                                        <td class="px-4 py-3 text-center bg-blue-50/10 font-bold text-blue-600">${s.totalScore}</td>
                                        <td class="px-4 py-3 text-center bg-purple-50/10 font-bold text-purple-600">${s.averageScore.toFixed(2)}</td>
                                        <td class="px-4 py-3 text-center bg-yellow-50/10 font-bold">
                                            ${s.rank === 1 ? '🏆 1' : s.rank === 2 ? '🥈 2' : s.rank === 3 ? '🥉 3' : s.rank}
                                        </td>
                                    </tr>
                                `).join('')}
                                ${finalData.length === 0 ? `
                                    <tr>
                                        <td colspan="${currentSubjects.length + 5}" class="p-20 text-center text-slate-400">
                                            ${t('no_grades_data')}
                                        </td>
                                    </tr>
                                ` : ''}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        refreshIcons();
        this.bindEvents(currentSubjects, finalData);
    },

    bindEvents(currentSubjects, finalData) {
        // Grade selector
        document.getElementById('grade-select')?.addEventListener('change', e => {
            this.selectedGrade = e.target.value;
            Router.render();
        });

        // Month selector
        document.getElementById('month-select')?.addEventListener('change', e => {
            this.selectedMonth = e.target.value;
            Router.render();
        });

        // Export actions
        const exp = document.getElementById('export-container');
        if (exp) {
            ExportActions.bind(
                exp,
                () => this.exportCSV(currentSubjects, finalData),
                () => this.exportPDF(currentSubjects, finalData)
            );
        }
    },

    exportCSV(subjects, data) {
        const headers = ['Student ID', 'First Name', 'Last Name', 'Classroom', ...subjects, 'Total', 'Average', 'Rank'];
        const rows = data.map(s => [
            s.studentId,
            s.firstName,
            s.lastName,
            s.classRoom,
            ...subjects.map(sub => s.scores[sub] ?? ''),
            s.totalScore,
            s.averageScore.toFixed(2),
            s.rank
        ]);
        ExportService.exportToCSV(`Scores_${this.selectedGrade}_${this.selectedMonth}`, headers, rows);
    },

    exportPDF(subjects, data) {
        const headers = ['Name', 'Room', ...subjects, 'Total', 'Average', 'Rank'];
        const rows = data.map(s => [
            `${s.firstName} ${s.lastName}`,
            s.classRoom,
            ...subjects.map(sub => s.scores[sub] ?? '-'),
            s.totalScore,
            s.averageScore.toFixed(2),
            s.rank
        ]);
        ExportService.exportToPDF(
            `Scores_${this.selectedGrade}_${this.selectedMonth}`,
            `Score Report - ${this.selectedGrade} (${this.selectedMonth})`,
            headers,
            rows
        );
    }
};
Router.register('grades', c => GradesPage.render(c));
