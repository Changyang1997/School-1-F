// Export Actions Component
// NamTheun2 School Management System

const ExportActions = {
    // Render export dropdown button
    render(onExportCSV, onExportPDF) {
        const id = 'export-' + Date.now();

        return `
            <div class="relative" id="${id}">
                <button class="export-toggle flex items-center px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 transition-colors text-sm font-medium">
                    <i data-lucide="download" class="w-4 h-4 mr-2"></i>
                    Export
                    <i data-lucide="chevron-down" class="w-4 h-4 ml-2"></i>
                </button>
                <div class="export-menu hidden absolute right-0 top-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-20 min-w-[140px] overflow-hidden">
                    <button class="export-csv w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center text-slate-700 dark:text-slate-200">
                        <i data-lucide="file-text" class="w-4 h-4 mr-2 text-emerald-500"></i>
                        CSV
                    </button>
                    <button class="export-pdf w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center text-slate-700 dark:text-slate-200 border-t border-slate-100 dark:border-slate-700">
                        <i data-lucide="file" class="w-4 h-4 mr-2 text-rose-500"></i>
                        PDF
                    </button>
                </div>
            </div>
        `;
    },

    // Bind export events
    bind(container, onExportCSV, onExportPDF) {
        const toggleBtn = container.querySelector('.export-toggle');
        const menu = container.querySelector('.export-menu');
        const csvBtn = container.querySelector('.export-csv');
        const pdfBtn = container.querySelector('.export-pdf');

        if (toggleBtn && menu) {
            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                menu.classList.toggle('hidden');
            });

            // Close on outside click
            document.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        }

        if (csvBtn && onExportCSV) {
            csvBtn.addEventListener('click', () => {
                menu.classList.add('hidden');
                onExportCSV();
            });
        }

        if (pdfBtn && onExportPDF) {
            pdfBtn.addEventListener('click', () => {
                menu.classList.add('hidden');
                onExportPDF();
            });
        }
    }
};
