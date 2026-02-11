// Layout Component - Sidebar and Navigation
// NamTheun2 School Management System

const Layout = {
    // Initialize layout
    init() {
        this.bindEvents();
        this.render();
    },

    // Bind event listeners
    bindEvents() {
        // Mobile menu toggle
        document.getElementById('open-sidebar-btn')?.addEventListener('click', () => this.openSidebar());
        document.getElementById('close-sidebar-btn')?.addEventListener('click', () => this.closeSidebar());
        document.getElementById('mobile-overlay')?.addEventListener('click', () => this.closeSidebar());

        // Year selector
        document.getElementById('year-selector')?.addEventListener('change', (e) => {
            AppState.set('currentYear', e.target.value);
            AppState.loadYearData(e.target.value);
            Router.render();
        });

        // Year settings button
        document.getElementById('year-settings-btn')?.addEventListener('click', () => this.showYearModal());

        // Theme toggle
        document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
            ThemeManager.cycle();
            this.updateThemeIcon();
        });

        // Language toggle
        document.getElementById('lang-toggle-btn')?.addEventListener('click', () => {
            toggleLanguage();
            this.render();
            Router.render();
        });
    },

    // Open sidebar (mobile)
    openSidebar() {
        document.getElementById('sidebar')?.classList.remove('-translate-x-full');
        document.getElementById('mobile-overlay')?.classList.remove('hidden');
    },

    // Close sidebar (mobile)
    closeSidebar() {
        document.getElementById('sidebar')?.classList.add('-translate-x-full');
        document.getElementById('mobile-overlay')?.classList.add('hidden');
    },

    // Render layout
    render() {
        this.renderNavigation();
        this.renderYearSelector();
        this.renderModeBadge();
        this.renderAuthButton();
        this.updateThemeIcon();
        this.updateLanguageLabel();
        this.updateSchoolName();
        refreshIcons();
    },

    // Update school name text
    updateSchoolName() {
        const schoolName = t('school_name');
        const schoolSub = t('school_sub');

        document.getElementById('sidebar-school-name').textContent = schoolName;
        document.getElementById('sidebar-school-sub').textContent = schoolSub;
        document.getElementById('mobile-school-name').textContent = schoolName;
        document.getElementById('mobile-school-sub').textContent = schoolSub;
    },

    // Render navigation menu
    renderNavigation() {
        const navMenu = document.getElementById('nav-menu');
        if (!navMenu) return;

        const activePage = AppState.get('activePage');

        navMenu.innerHTML = NAV_ITEMS.map(item => {
            const isActive = activePage === item.id;
            return `
                <button 
                    data-page="${item.id}"
                    class="nav-item flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200
                        ${isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400'
                }"
                >
                    <span class="mr-3"><i data-lucide="${item.icon}" class="w-5 h-5"></i></span>
                    <span class="font-medium">${t(item.labelKey)}</span>
                </button>
            `;
        }).join('');

        // Bind navigation clicks
        navMenu.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', () => {
                Router.navigate(btn.dataset.page);
                this.closeSidebar();
                this.renderNavigation();
                refreshIcons();
            });
        });
    },

    // Render year selector dropdown
    renderYearSelector() {
        const yearSelector = document.getElementById('year-selector');
        const yearSettingsBtn = document.getElementById('year-settings-btn');
        if (!yearSelector) return;

        const years = AppState.get('years') || [];
        const currentYear = AppState.get('currentYear');

        yearSelector.innerHTML = years.map(y =>
            `<option value="${y}" ${y === currentYear ? 'selected' : ''}>${t('academic_year')} ${y}</option>`
        ).join('');

        // Always hide year settings button (admin-only feature removed)
        if (yearSettingsBtn) {
            yearSettingsBtn.classList.add('hidden');
        }
    },

    // Render view mode badge (always view-only mode)
    renderModeBadge() {
        const container = document.getElementById('mode-badge');
        if (!container) return;

        container.innerHTML = `
            <div class="flex items-center justify-center p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg text-sm font-medium">
                ${t('view_mode')}
            </div>
        `;
    },

    // Render auth button (removed - no admin features)
    renderAuthButton() {
        const container = document.getElementById('auth-btn-container');
        if (!container) return;
        // Auth features removed - view-only mode
        container.innerHTML = '';
    },

    // Update theme icon
    updateThemeIcon() {
        const iconEl = document.getElementById('theme-icon');
        if (iconEl) {
            iconEl.setAttribute('data-lucide', ThemeManager.getIcon());
            refreshIcons();
        }
    },

    // Update language label
    updateLanguageLabel() {
        const labelEl = document.getElementById('lang-label');
        if (labelEl) {
            labelEl.textContent = getLanguage() === 'lo' ? 'LA' : 'EN';
        }
    },

    // Show login page
    showLoginPage() {
        document.getElementById('app').classList.add('hidden');
        document.getElementById('login-page').classList.remove('hidden');
        LoginPage.render(document.getElementById('login-page'));
    },

    // Hide login page
    hideLoginPage() {
        document.getElementById('login-page').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        AppState.set('showLogin', false);
    },

    // Show year management modal
    showYearModal() {
        const years = AppState.get('years') || [];
        const currentYear = AppState.get('currentYear');

        const content = `
            <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <h3 class="text-lg font-bold">${t('manage_years')}</h3>
                <button id="close-year-modal" class="text-slate-400 hover:text-slate-600">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            
            <div class="p-6">
                <form id="add-year-form" class="flex gap-2 mb-6">
                    <input 
                        type="text" 
                        id="new-year-input"
                        placeholder="ເຊັ່ນ: 2024-2025"
                        class="flex-1 p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-600 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                    <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                        ${t('save')}
                    </button>
                </form>
                
                <div id="years-list" class="space-y-2">
                    <h4 class="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">ລາຍຊື່ສົກຮຽນ (${years.length})</h4>
                    ${years.map((y, index) => `
                        <div id="year-item-${index}" class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl group hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <span id="year-text-${index}" class="font-medium ${currentYear === y ? 'text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}">
                                ${t('academic_year')} ${y} ${currentYear === y ? '(ປັດຈຸບັນ)' : ''}
                            </span>
                            <div class="flex gap-1">
                                <button data-action="edit" data-index="${index}" data-year="${y}" class="p-1.5 text-slate-400 hover:text-blue-500 rounded" title="ແກ້ໄຂ">
                                    <i data-lucide="pencil" class="w-4 h-4"></i>
                                </button>
                                <button data-action="delete" data-index="${index}" class="p-1.5 text-slate-400 hover:text-rose-500 rounded" title="ລຶບ">
                                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                    ${years.length === 0 ? '<p class="text-center text-slate-400 text-sm py-4">ບໍ່ມີຂໍ້ມູນສົກຮຽນ</p>' : ''}
                </div>
            </div>
        `;

        Modal.show(content, { maxWidth: 'max-w-md' });

        // Close button
        document.getElementById('close-year-modal')?.addEventListener('click', () => Modal.close());

        // Add year form
        document.getElementById('add-year-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('new-year-input');
            const value = input.value.trim();

            if (value && !years.includes(value)) {
                const updatedYears = [...years, value].sort().reverse();
                AppState.setYears(updatedYears);
                AppState.set('currentYear', value);
                this.renderYearSelector();
                Modal.close();
                this.showYearModal();
            } else if (years.includes(value)) {
                alert('ສົກຮຽນນີ້ມີຢູ່ແລ້ວ');
            }
        });

        // Edit buttons
        document.querySelectorAll('[data-action="edit"]').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                const oldYear = btn.dataset.year;
                this.showEditYearModal(index, oldYear, years, currentYear);
            });
        });

        // Delete buttons
        document.querySelectorAll('[data-action="delete"]').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                const yearToDelete = years[index];

                if (confirm(`ຕ້ອງການລຶບສົກຮຽນ "${yearToDelete}"?`)) {
                    const updatedYears = years.filter((_, i) => i !== index);
                    AppState.setYears(updatedYears);

                    if (currentYear === yearToDelete && updatedYears.length > 0) {
                        AppState.set('currentYear', updatedYears[0]);
                        AppState.loadYearData(updatedYears[0]);
                    } else if (updatedYears.length === 0) {
                        const defaultYear = new Date().getFullYear().toString();
                        AppState.setYears([defaultYear]);
                        AppState.set('currentYear', defaultYear);
                    }

                    this.renderYearSelector();
                    Modal.close();
                    this.showYearModal();
                }
            });
        });

        refreshIcons();
    },

    // Show edit year modal
    showEditYearModal(index, oldYear, years, currentYear) {
        const content = `
            <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <h3 class="text-lg font-bold">ແກ້ໄຂສົກຮຽນ</h3>
                <button id="close-edit-year-modal" class="text-slate-400 hover:text-slate-600">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            
            <div class="p-6">
                <form id="edit-year-form" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">ສົກຮຽນເກົ່າ</label>
                        <div class="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400">
                            ${oldYear}
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">ສົກຮຽນໃໝ່</label>
                        <input 
                            type="text" 
                            id="edit-year-input"
                            value="${oldYear}"
                            placeholder="ເຊັ່ນ: 2024-2025"
                            class="w-full p-3 rounded-lg border dark:bg-slate-800 dark:border-slate-600 outline-none focus:ring-2 focus:ring-blue-500"
                        >
                    </div>
                    <div class="flex gap-2 pt-2">
                        <button type="button" id="cancel-edit-year" class="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 font-medium">
                            ຍົກເລີກ
                        </button>
                        <button type="submit" class="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                            ບັນທຶກການແກ້ໄຂ
                        </button>
                    </div>
                </form>
            </div>
        `;

        Modal.show(content, { maxWidth: 'max-w-sm' });

        // Focus on input
        setTimeout(() => {
            const input = document.getElementById('edit-year-input');
            if (input) {
                input.focus();
                input.select();
            }
        }, 100);

        // Close button
        document.getElementById('close-edit-year-modal')?.addEventListener('click', () => {
            Modal.close();
            this.showYearModal();
        });

        // Cancel button
        document.getElementById('cancel-edit-year')?.addEventListener('click', () => {
            Modal.close();
            this.showYearModal();
        });

        // Edit year form
        document.getElementById('edit-year-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('edit-year-input');
            const newYear = input.value.trim();

            if (!newYear) {
                alert('ກະລຸນາປ້ອນສົກຮຽນ');
                return;
            }

            if (newYear !== oldYear && years.includes(newYear)) {
                alert('ສົກຮຽນນີ້ມີຢູ່ແລ້ວ');
                return;
            }

            // Update the year
            const updatedYears = [...years];
            updatedYears[index] = newYear;
            updatedYears.sort().reverse();

            AppState.setYears(updatedYears);

            // If edited year was current year, update current year
            if (currentYear === oldYear) {
                AppState.set('currentYear', newYear);
            }

            this.renderYearSelector();
            Modal.close();
            this.showYearModal();
        });

        refreshIcons();
    }
};
