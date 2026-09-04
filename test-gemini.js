import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function test() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: 'Call the compile_pdf_collections tool for /my-pdfs to output master.html',
      config: {
        tools: [{
          functionDeclarations: [{
            name: "compile_pdf_collections",
            description: "Groups scanned PDF files into categories and generates a compiled HTML portal.",
            parameters: {
              type: "OBJECT",
              properties: {
                pdfDirectory: { type: "STRING" },
                outputName: { type: "STRING" }
              },
              required: ["pdfDirectory"]
            }
          }]
        }]
      }
    });
    console.log("Function Calls:", JSON.stringify(response.functionCalls, null, 2));
  } catch (e) {
    console.error(e);
  }
}
test();
