
import { GoogleGenAI, Type } from "@google/genai";
import { TimetableEntry } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const timetableSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        date: {
          type: Type.STRING,
          description: 'The date of the exam in YYYY-MM-DD format. Infer the year if not specified, assuming the near future.',
        },
        subjectCode: {
          type: Type.STRING,
          description: 'The subject code, e.g., HNDIT4212.',
        },
        subjectName: {
          type: Type.STRING,
          description: 'The full name of the subject.',
        },
        startTime: {
          type: Type.STRING,
          description: 'The start time of the exam in 24-hour HH:mm format.',
        },
        endTime: {
          type: Type.STRING,
          description: 'The end time of the exam in 24-hour HH:mm format.',
        },
      },
      required: ['date', 'subjectCode', 'subjectName', 'startTime', 'endTime'],
    },
};

export async function extractTimetableFromImage(base64Image: string, mimeType: string): Promise<TimetableEntry[]> {
  try {
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType,
      },
    };

    const textPart = {
      text: `Analyze this image of an exam timetable. Extract all schedule information and return it as a structured JSON array according to the provided schema. Pay close attention to merged cells and correctly associate dates with all corresponding exams. Convert all times to 24-hour format.`,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: timetableSchema,
      },
    });
    
    const jsonString = response.text.trim();
    const parsedData = JSON.parse(jsonString);

    if (!Array.isArray(parsedData)) {
        throw new Error("API did not return a valid array.");
    }

    return parsedData.map((item: Omit<TimetableEntry, 'id'>) => ({
      ...item,
      id: crypto.randomUUID(),
    }));

  } catch (error) {
    console.error("Error extracting timetable from image:", error);
    throw new Error("Failed to process the timetable image. The image might be unclear or the format is not recognized. Please try again with a clearer image.");
  }
}
