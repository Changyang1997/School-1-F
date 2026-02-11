// Modal Component
// NamTheun2 School Management System

const Modal = {
    container: null,
    contentEl: null,
    isOpen: false,

    // Initialize modal
    init() {
        this.container = document.getElementById('modal-container');
        this.contentEl = document.getElementById('modal-content');

        // Close on backdrop click
        this.container.addEventListener('click', (e) => {
            if (e.target === this.container) {
                this.close();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    },

    // Show modal with content
    show(content, options = {}) {
        const { maxWidth = 'max-w-lg', onClose } = options;

        this.contentEl.className = `bg-white dark:bg-dark-surface rounded-2xl shadow-2xl w-full ${maxWidth} overflow-hidden animate-zoom-in`;
        this.contentEl.innerHTML = content;

        this.container.classList.remove('hidden');
        this.container.classList.add('flex');
        this.isOpen = true;

        this._onClose = onClose;

        refreshIcons();
    },

    // Close modal
    close() {
        this.container.classList.add('hidden');
        this.container.classList.remove('flex');
        this.isOpen = false;

        if (this._onClose) {
            this._onClose();
            this._onClose = null;
        }
    },

    // Confirm dialog
    confirm(message, onConfirm, onCancel) {
        const content = `
            <div class="p-6">
                <p class="text-slate-700 dark:text-slate-300 mb-6">${escapeHtml(message)}</p>
                <div class="flex justify-end gap-3">
                    <button id="modal-cancel-btn" class="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        ${t('cancel')}
                    </button>
                    <button id="modal-confirm-btn" class="px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors">
                        ${t('confirm_delete').replace('?', '')}
                    </button>
                </div>
            </div>
        `;

        this.show(content, { maxWidth: 'max-w-sm' });

        document.getElementById('modal-cancel-btn').addEventListener('click', () => {
            this.close();
            if (onCancel) onCancel();
        });

        document.getElementById('modal-confirm-btn').addEventListener('click', () => {
            this.close();
            if (onConfirm) onConfirm();
        });
    },

    // Alert dialog
    alert(message, onOk) {
        const content = `
            <div class="p-6">
                <p class="text-slate-700 dark:text-slate-300 mb-6">${escapeHtml(message)}</p>
                <div class="flex justify-end">
                    <button id="modal-ok-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        OK
                    </button>
                </div>
            </div>
        `;

        this.show(content, { maxWidth: 'max-w-sm' });

        document.getElementById('modal-ok-btn').addEventListener('click', () => {
            this.close();
            if (onOk) onOk();
        });
    }
};
