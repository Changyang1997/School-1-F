// API Service for Google Sheets Integration
// NamTheun2 School Management System

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbymogefyrWezDYCaT_lLXWBGwwlEccZst4pXIP76Awb7jwsOq4GQZpJnDEeVHy2k9Rq/exec';

const api = {
    // Fetch all data from Google Sheets
    fetchData: async function () {
        try {
            // Add timestamp to prevent browser caching
            const response = await fetch(`${SCRIPT_URL}?action=read&t=${new Date().getTime()}`);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error("Error fetching data:", error);
            return null;
        }
    },

    // Fetch rules document
    fetchRules: async function () {
        try {
            const response = await fetch(`${SCRIPT_URL}?action=get_rules&t=${new Date().getTime()}`);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error("Error fetching rules:", error);
            return null;
        }
    },

    // Save data to Google Sheets
    saveData: async function (key, value) {
        try {
            const response = await fetch(`${SCRIPT_URL}?action=write`, {
                method: 'POST',
                body: JSON.stringify({ key, value }),
            });
            return await response.json();
        } catch (error) {
            console.error("Error saving data:", error);
            return { status: 'error', message: error };
        }
    },

    // Upload file
    uploadFile: async function (fileData, fileName) {
        try {
            const response = await fetch(`${SCRIPT_URL}?action=upload`, {
                method: 'POST',
                body: JSON.stringify({ type: 'upload', fileData, fileName }),
            });
            return await response.json();
        } catch (error) {
            console.error("Error uploading file:", error);
            return { status: 'error', message: error };
        }
    }
};
