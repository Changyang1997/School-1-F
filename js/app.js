// Main Application Entry Point
// NamTheun2 School Management System

const App = {
    async init() {
        console.log('🏫 NamTheun2 School Management System - Initializing...');

        // Initialize theme
        ThemeManager.init();

        // Initialize router
        Router.init();

        // Initialize modal
        Modal.init();

        // Load data from Google Sheets
        await AppState.init();

        // Hide loading screen, show app
        document.getElementById('loading-screen').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');

        // Initialize layout
        Layout.init();

        // Subscribe to state changes
        AppState.subscribe((data, changedKey) => {
            // Re-render layout on admin/year changes
            if (changedKey === 'isAdmin' || changedKey === 'currentYear' || changedKey === 'activePage') {
                Layout.render();
            }
        });

        // Render initial page
        Router.render();

        console.log('✅ Application initialized successfully');
    }
};

// Start the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
