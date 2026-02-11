
import { GoogleGenAI } from "@google/genai";
import { Student, AttendanceRecord, ScoreRecord } from "../types";

export const generateSchoolReport = async (
    students: Student[],
    scores: ScoreRecord[],
    attendance: AttendanceRecord[]
): Promise<string> => {
    // Ensure API Key is available.
    if (!process.env.API_KEY) {
        return "ບໍ່ພົບ API Key ກະລຸນາກວດສອບການຕັ້ງຄ່າ environment variable";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // 1. Prepare Data Analysis
    
    // Average scores per subject
    const subjectScores: Record<string, number[]> = {};
    scores.forEach(record => {
        Object.entries(record.scores).forEach(([subj, score]) => {
            if(!subjectScores[subj]) subjectScores[subj] = [];
            subjectScores[subj].push(Number(score));
        });
    });

    const averageScoresText = Object.entries(subjectScores)
        .map(([subj, list]) => {
            const avg = list.reduce((a, b) => a + b, 0) / list.length;
            return `- ${subj}: ${avg.toFixed(2)}/10`;
        })
        .join('\n');

    // Attendance analysis
    const totalStudents = students.length || 1;
    const absentCount = attendance.length;
    // Group absence by grade
    const absenceByGrade: Record<string, number> = {};
    attendance.forEach(att => {
        const student = students.find(s => s.id === att.studentId);
        if(student) {
            absenceByGrade[student.grade] = (absenceByGrade[student.grade] || 0) + 1;
        }
    });
    const absenceText = Object.entries(absenceByGrade)
        .map(([g, c]) => `- ${g}: ${c} ຄັ້ງ`)
        .join('\n');

    // Construct Prompt
    const prompt = `
    ເຈົ້າແມ່ນຜູ້ຊ່ຽວຊານດ້ານການບໍລິຫານການສຶກສາ ແລະ ນັກວິເຄາະຂໍ້ມູນ (Data Analyst).
    ກະລຸນາວິເຄາະຂໍ້ມູນໂຮງຮຽນຕໍ່ໄປນີ້ ເພື່ອເຮັດບົດລາຍງານສະຫຼຸບໃຫ້ຜູ້ບໍລິຫານ:

    [ຂໍ້ມູນທົ່ວໄປ]
    - ຈຳນວນນັກຮຽນທັງໝົດ: ${totalStudents} ຄົນ
    - ຈຳນວນບັນທຶກການຂາດຮຽນລວມ: ${absentCount} ລາຍການ

    [ຜົນການຮຽນສະເລ່ຍ (ເຕັມ 10)]
    ${averageScoresText || "ຍັງບໍ່ມີຂໍ້ມູນຄະແນນ"}

    [ສະຖິຕິການຂາດຮຽນແຍກຕາມຊັ້ນຮຽນ]
    ${absenceText || "ບໍ່ມີຂໍ້ມູນການຂາດຮຽນ"}

    [ຄຳສັ່ງ]
    ວິເຄາະຂໍ້ມູນຂ້າງເທິງ ແລະ ຂຽນບົດລາຍງານເປັນ ພາສາລາວ (Lao Language), ໂດຍແບ່ງເປັນ 3 ສ່ວນ:
    1. 📊 ພາບລວມ ແລະ ຜົນສຳເລັດ: ວິເຄາະຈຸດເດັ່ນ ແລະ ວິຊາທີ່ຄວນພັດທະນາ.
    2. 📉 ແນວໂນ້ມການມາຮຽນ: ລະບຸຄວາມຜິດປົກກະຕິ ຫຼື ກຸ່ມທີ່ໜ້າເປັນຫ່ວງ.
    3. 💡 ຂໍ້ສະເໜີແນະຍຸດທະສາດ: ແນະນຳ 3 ແນວທາງປະຕິບັດທີ່ເປັນຮູບປະທຳ ເພື່ອຍົກລະດັບຄຸນນະພາບໂຮງຮຽນ.

    ການໃຊ້ພາສາ: ເປັນທາງການ, ກະທັດຮັດ, ແລະ ສ້າງແຮງບັນດານໃຈ (ໃຊ້ຫົວຂໍ້ ແລະ ລາຍການ ເພື່ອອ່ານງ່າຍ).
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                temperature: 0.7,
            }
        });
        return response.text || "ບໍ່ສາມາດສ້າງບົດລາຍງານໄດ້ໃນຂະນະນີ້";
    } catch (error) {
        console.error("Gemini Error:", error);
        return "ເກີດຂໍ້ຜິດພາດໃນການເຊື່ອມຕໍ່ກັບລະບົບ AI: " + (error instanceof Error ? error.message : "Unknown error");
    }
};
