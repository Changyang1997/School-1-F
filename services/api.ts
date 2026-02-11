
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbymogefyrWezDYCaT_lLXWBGwwlEccZst4pXIP76Awb7jwsOq4GQZpJnDEeVHy2k9Rq/exec';

export const api = {
  fetchData: async () => {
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

  fetchRules: async () => {
    try {
      const response = await fetch(`${SCRIPT_URL}?action=get_rules&t=${new Date().getTime()}`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error("Error fetching rules:", error);
      return null;
    }
  },

  saveData: async (key: string, value: any) => {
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

  uploadFile: async (fileData: string, fileName: string) => {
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
