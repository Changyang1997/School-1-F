// Router for SPA Navigation
// NamTheun2 School Management System

const Router = {
    currentPage: 'dashboard',
    pageRenderers: {},

    // Register page renderer
    register(pageId, renderFn) {
        this.pageRenderers[pageId] = renderFn;
    },

    // Navigate to a page
    navigate(pageId) {
        if (!this.pageRenderers[pageId]) {
            console.warn(`Page "${pageId}" not found`);
            pageId = 'dashboard';
        }

        this.currentPage = pageId;
        AppState.set('activePage', pageId);

        // Update URL hash
        window.location.hash = pageId;

        // Render page
        this.render();
    },

    // Render current page
    render() {
        const container = document.getElementById('page-content');
        if (!container) return;

        const renderer = this.pageRenderers[this.currentPage];
        if (renderer) {
            container.innerHTML = '';
            renderer(container);
            refreshIcons();
        }
    },

    // Initialize router
    init() {
        // Handle hash change
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.slice(1) || 'dashboard';
            if (hash !== this.currentPage) {
                this.navigate(hash);
            }
        });

        // Handle initial hash
        const initialHash = window.location.hash.slice(1) || 'dashboard';
        this.currentPage = initialHash;
        AppState.set('activePage', initialHash);
    },

    // Get current page
    getCurrent() {
        return this.currentPage;
    }
};
