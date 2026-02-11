// Levels Page (View-Only Mode)
const LevelsPage = {
    render(container) {
        const grades = AppState.get('grades') || [];
        container.innerHTML = `<div class="space-y-6"><div class="flex items-center space-x-3 mb-6"><div class="p-3 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-xl"><i data-lucide="layers" class="w-6 h-6"></i></div><div><h2 class="text-2xl font-bold">${t('levels_title')}</h2><p class="text-sm text-slate-500">${t('levels_desc_view')}</p></div></div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-3"><div class="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border overflow-hidden"><div class="p-4 border-b bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center"><span class="font-semibold text-slate-600 dark:text-slate-300">${t('all_levels')} (${grades.length})</span></div>
                    <ul class="divide-y divide-slate-100 dark:divide-slate-800">${grades.map((grade, i) => `<li class="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 group"><div class="flex items-center space-x-3"><div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 text-xs font-bold">${i + 1}</div><span class="text-slate-800 dark:text-white font-medium text-lg">${escapeHtml(grade)}</span></div></li>`).join('')}${grades.length === 0 ? '<li class="p-8 text-center text-slate-400 italic">ຍັງບໍ່ມີຂໍ້ມູນຊັ້ນຮຽນ</li>' : ''}</ul></div></div></div></div>`;
        refreshIcons();
    }
};
Router.register('levels', c => LevelsPage.render(c));
