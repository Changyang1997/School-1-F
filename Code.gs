
// Google Apps Script for SmartSchool
const SHEET_ID = '1c1vhDPTXXtVD_-Z5_NWuNdsPYDSx5MIWzKQ7CYkRxwI'; 
const SHEET_NAME = 'Database';

function doGet(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    // Action: Read Database
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    
    // Get all data at once for performance
    const lastRow = sheet.getLastRow();
    const lastCol = Math.max(sheet.getLastColumn(), 44); // Ensure we read up to Col AR (44)
    const result = {};
    
    if (lastRow > 1) {
      // Get data including potentially empty columns up to AR
      const data = sheet.getRange(1, 1, lastRow, lastCol).getValues();
      
      // 1. Teachers (Cols A-G) -> Index 0-6
      result['school_teachers'] = [];
      for (let i = 1; i < data.length; i++) {
        if (data[i][0]) {
          result['school_teachers'].push({
            id: String(data[i][0]),
            firstName: String(data[i][1] || ""),
            lastName: String(data[i][2] || ""),
            position: String(data[i][3] || ""),
            phone: String(data[i][4] || ""),
            subjectSpecialty: String(data[i][5] || ""),
            profilePicture: String(data[i][6] || "")
          });
        }
      }

      // 2. Students (Cols H-M) -> Index 7-12
      // Key stored in Col N (Index 13)
      for (let i = 1; i < data.length; i++) {
        if (data[i][7]) { // ID exists
          const key = data[i][13]; 
          if (key) {
            if (!result[key]) result[key] = [];
            result[key].push({
              id: String(data[i][7]),
              studentId: String(data[i][8]),
              firstName: String(data[i][9] || ""),
              lastName: String(data[i][10] || ""),
              grade: String(data[i][11] || ""),
              classRoom: String(data[i][12] || "")
            });
          }
        }
      }

      // 3. Attendance (Cols O-S) -> Index 14-18
      // Key stored in Col S (Index 18)
      for (let i = 1; i < data.length; i++) {
        if (data[i][14]) {
          const key = data[i][18]; 
          if (key) {
            if (!result[key]) result[key] = [];
            result[key].push({
              id: String(data[i][14]),
              studentId: String(data[i][15]),
              date: formatDate(data[i][16]),
              reason: String(data[i][17] || "")
            });
          }
        }
      }

      // 4. Scores (Cols V-X) -> Index 21-23
      // Key stored in Col X (Index 23)
      for (let i = 1; i < data.length; i++) {
        if (data[i][21]) {
          const key = data[i][23]; 
          if (key) {
            let scoreData = { scores: {}, monthlyScores: {} };
            try {
              const raw = data[i][22];
              if (raw) {
                const parsed = JSON.parse(raw);
                // Handle legacy format (scores only) vs new format (scores + monthlyScores)
                scoreData.scores = parsed.scores || parsed || {};
                scoreData.monthlyScores = parsed.monthlyScores || {};
              }
            } catch(e) {}
            
            if (!result[key]) result[key] = [];
            result[key].push({
              studentId: String(data[i][21]),
              scores: scoreData.scores,
              monthlyScores: scoreData.monthlyScores
            });
          }
        }
      }
      
      // 5. Schedule (Cols Z-AI) -> Index 25-34
      // Key stored in Col AI (Index 34)
      for (let i = 1; i < data.length; i++) {
        if (data[i][25]) {
          const key = data[i][34];
          if (key) {
            if (!result[key]) result[key] = [];
            // Force Strings for IDs and foreign keys to ensure matching works in frontend
            result[key].push({
              id: String(data[i][25]),
              day: String(data[i][26] || ""),
              period: Number(data[i][27]),
              startTime: String(data[i][28] || ""),
              endTime: String(data[i][29] || ""),
              subjectId: String(data[i][30] || ""),
              teacherId: String(data[i][31] || ""),
              grade: String(data[i][32] || ""),
              classRoom: String(data[i][33] || "")
            });
          }
        }
      }

      // 6. Announcements (Cols AO-AQ) -> Index 40-42
      // AO(40): ID, AP(41): JSON Data, AQ(42): Key
      for (let i = 1; i < data.length; i++) {
        if (data[i][40]) {
          const key = data[i][42]; 
          if (key) {
            if (!result[key]) result[key] = [];
            let annData = {};
            try { annData = JSON.parse(data[i][41]); } catch(e) {}
            
            result[key].push({
              id: String(data[i][40]),
              ...annData
            });
          }
        }
      }

      // 7. Config/Lists (Cols AK-AN, AR)
      const grades = [];
      const years = [];
      const months = [];
      let gradeSubjects = {};
      let periodConfig = [];
      
      for(let i=1; i<data.length; i++) {
         if(data[i][36]) grades.push(String(data[i][36]));
         if(data[i][37]) years.push(String(data[i][37]));
         if(data[i][39]) months.push(String(data[i][39])); 
         
         if(i===1) {
            if(data[i][38]) try { gradeSubjects = JSON.parse(data[i][38]); } catch(e) {}
            if(data[i][43]) try { periodConfig = JSON.parse(data[i][43]); } catch(e) {} // Col AR (Index 43)
         }
      }
      result['school_grades'] = grades;
      result['school_years_list'] = years;
      result['school_grade_subjects'] = gradeSubjects;
      result['school_months_list'] = months;
      result['school_period_config'] = periodConfig;
    }

    return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({error: err.toString()})).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(45000); // 45s timeout
  
  try {
    const payload = JSON.parse(e.postData.contents);
    
    // Handle Data Update Request
    const key = payload.key;
    const value = payload.value;
    
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    
    if (key === 'school_teachers') {
      updateGlobalBlock(sheet, 1, 7, value, (item) => [
        item.id, item.firstName, item.lastName, item.position, item.phone, item.subjectSpecialty, item.profilePicture
      ]);
    }
    else if (key.indexOf('school_students') === 0) {
      updateColumnBlock(sheet, 8, 14, value, key, (item) => [
        item.id, item.studentId, item.firstName, item.lastName, item.grade, item.classRoom
      ]);
    }
    else if (key.indexOf('school_attendance') === 0) {
      updateColumnBlock(sheet, 15, 19, value, key, (item) => [
        item.id, item.studentId, item.date, item.reason
      ]);
    }
    else if (key.indexOf('school_scores') === 0) {
      updateColumnBlock(sheet, 22, 24, value, key, (item) => {
        const storageObj = {
            scores: item.scores || {},
            monthlyScores: item.monthlyScores || {}
        };
        return [
          item.studentId, JSON.stringify(storageObj)
        ];
      });
    }
    else if (key.indexOf('school_schedule') === 0) {
      updateColumnBlock(sheet, 26, 35, value, key, (item) => [
        item.id, item.day, item.period, item.startTime, item.endTime, item.subjectId, item.teacherId, item.grade, item.classRoom
      ]);
    }
    else if (key.indexOf('school_announcements') === 0) {
      updateColumnBlock(sheet, 41, 43, value, key, (item) => {
         const contentObj = {
             title: item.title,
             content: item.content,
             type: item.type,
             date: item.date,
             fileName: item.fileName,
             fileData: item.fileData 
         };
         return [item.id, JSON.stringify(contentObj)];
      });
    }
    else if (key === 'school_grades') {
      updateSimpleList(sheet, 37, value);
    }
    else if (key === 'school_years_list') {
      updateSimpleList(sheet, 38, value);
    }
    else if (key === 'school_grade_subjects') {
      sheet.getRange(2, 39).setValue(JSON.stringify(value));
    }
    else if (key === 'school_months_list') {
      updateSimpleList(sheet, 40, value);
    }
    else if (key === 'school_period_config') {
      sheet.getRange(2, 44).setValue(JSON.stringify(value)); // Col AR (Index 43 -> Col 44)
    }

    return ContentService.createTextOutput(JSON.stringify({status: 'success'})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({error: err.toString()})).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// --- Helpers ---

function updateColumnBlock(sheet, startCol, keyCol, data, key, mapFunc) {
  const lastRow = sheet.getLastRow();
  let existingData = [];
  
  if (lastRow > 1) {
    const numCols = keyCol - startCol + 1;
    const range = sheet.getRange(2, startCol, lastRow - 1, numCols);
    existingData = range.getValues();
  }
  
  const keptRows = existingData.filter(row => row[row.length - 1] !== key && row[0] !== "");
  
  const newRows = data.map(item => {
    const row = mapFunc(item);
    row.push(key); 
    return row;
  });
  
  const finalData = [...keptRows, ...newRows];
  
  if (lastRow > 1) {
    sheet.getRange(2, startCol, lastRow - 1, keyCol - startCol + 1).clearContent();
  }
  
  if (finalData.length > 0) {
    sheet.getRange(2, startCol, finalData.length, finalData[0].length).setValues(finalData);
  }
}

function updateGlobalBlock(sheet, startCol, endCol, data, mapFunc) {
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, startCol, lastRow - 1, endCol - startCol + 1).clearContent();
  }
  if (data.length > 0) {
    const rows = data.map(mapFunc);
    sheet.getRange(2, startCol, rows.length, rows[0].length).setValues(rows);
  }
}

function updateSimpleList(sheet, col, list) {
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, col, lastRow - 1, 1).clearContent();
  }
  if (list && list.length > 0) {
    const rows = list.map(item => [item]);
    sheet.getRange(2, col, rows.length, 1).setValues(rows);
  }
}

function formatDate(date) {
  if (!date) return "";
  if (typeof date === 'string') return date;
  try {
    return Utilities.formatDate(new Date(date), "GMT+7", "yyyy-MM-dd");
  } catch(e) { return String(date); }
}
