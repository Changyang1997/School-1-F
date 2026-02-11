import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export const exportToCSV = (filename: string, headers: string[], data: any[][]) => {
    // Add BOM for proper UTF-8 handling in Excel
    const csvContent = [
        '\uFEFF' + headers.join(','), 
        ...data.map(row => row.map(item => {
            // Escape quotes and wrap in quotes
            const cell = String(item === null || item === undefined ? '' : item);
            return `"${cell.replace(/"/g, '""')}"`;
        }).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};

const fetchFontBase64 = async (url: string): Promise<string> => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch font from ${url}`);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            // remove data:font/*;base64, prefix
            resolve(result.split(',')[1]); 
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

export const exportToPDF = async (filename: string, title: string, headers: string[], data: any[][], orientation: 'portrait' | 'landscape' = 'portrait') => {
    const doc = new jsPDF({
        orientation: orientation
    });
    
    // URLs for Noto Sans Lao (Regular and Bold)
    // Using jsDelivr CDN for reliability and English/Lao support
    const fontRegularUrl = 'https://cdn.jsdelivr.net/gh/googlefonts/noto-fonts@main/hinted/ttf/NotoSansLao/NotoSansLao-Regular.ttf';
    const fontBoldUrl = 'https://cdn.jsdelivr.net/gh/googlefonts/noto-fonts@main/hinted/ttf/NotoSansLao/NotoSansLao-Bold.ttf';

    let fontLoaded = false;

    try {
        // Fetch both fonts in parallel
        const [fontRegular, fontBold] = await Promise.all([
            fetchFontBase64(fontRegularUrl),
            fetchFontBase64(fontBoldUrl)
        ]);

        // Register Regular Font
        doc.addFileToVFS("NotoSansLao-Regular.ttf", fontRegular);
        doc.addFont("NotoSansLao-Regular.ttf", "NotoSansLao", "normal");

        // Register Bold Font
        doc.addFileToVFS("NotoSansLao-Bold.ttf", fontBold);
        doc.addFont("NotoSansLao-Bold.ttf", "NotoSansLao", "bold");

        fontLoaded = true;
    } catch (error) {
        console.warn("Failed to load Lao fonts. Falling back to default (English only).", error);
    }

    // Set font for Title (Bold)
    if (fontLoaded) {
        doc.setFont("NotoSansLao", "bold");
    } else {
        doc.setFont("helvetica", "bold");
    }
    
    doc.setFontSize(16);
    doc.text(title, 14, 15);

    // Set font for Date/Subtitle (Regular)
    if (fontLoaded) {
        doc.setFont("NotoSansLao", "normal");
    } else {
        doc.setFont("helvetica", "normal");
    }
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString('lo-LA')}`, 14, 22);

    autoTable(doc, {
        startY: 25,
        head: [headers],
        body: data,
        styles: { 
            font: fontLoaded ? 'NotoSansLao' : 'helvetica', 
            fontStyle: 'normal',
            fontSize: 9, 
            cellPadding: 3,
        },
        headStyles: {
            font: fontLoaded ? 'NotoSansLao' : 'helvetica',
            fontStyle: 'bold', // This will now use the registered Bold font
            fillColor: [41, 99, 235], // Blue 600
            textColor: 255
        },
        alternateRowStyles: {
            fillColor: [248, 250, 252] // Slate 50
        },
        theme: 'grid',
    });
    
    doc.save(`${filename}.pdf`);
};
