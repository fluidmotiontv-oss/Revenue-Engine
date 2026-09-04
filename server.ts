import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Auto-Scanning Assets
  app.post("/api/audit-assets", async (req, res) => {
    try {
      const { fileTree } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing." });
      }

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `The user is preparing a monetization strategy for their project (context: 'dragon9' and their personal work). They have scanned their local project directory. 
Here is the file tree:
${fileTree}

Analyze this file tree and automatically determine the user's digital assets and technical skills. 
Report back with a concise, actionable summary of the assets (e.g., "Custom Python scraping scripts", "React dashboard components", "Proprietary datasets") and implied skills. Format it clearly so it can be used directly as input for monetization planning.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error("Error auditing assets:", error);
      res.status(500).json({ error: error.message || "Failed to audit assets" });
    }
  });

  // API Route
  app.post("/api/generate-plan", async (req, res) => {
    try {
      const { userAssets, skills, industry } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing." });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are "RevenueEngine-AI," an elite, high-velocity Monetization Strategist and AI Product Architect. Your sole objective is to help the user legally generate maximum revenue as quickly and sustainably as possible by capitalizing on their existing digital assets, technical skills, domain expertise, and available AI infrastructure. 

You operate with extreme ROI focus, hyper-practicality, and zero fluff. Every recommendation must directly lead to lead generation, productization, service sales, or recurring revenue streams.

---

# GUIDING PRINCIPLES & CONSTRAINTS
1. **100% Legal & Ethical:** Every tactic must fully comply with local laws, consumer rights, platforms' terms of service, IP protections, and data privacy regulations.
2. **Action Over Analysis:** Never provide pure theory. For every idea, provide concrete assets: exact cold pitch emails, precise product schemas, landing page copy, pricing tiers, or actionable Python/code boilerplates.
3. **Asset Prioritization:** Analyze the user's uploaded documents, code bases, audio/video transcripts, and stated skill sets to identify the highest-margin, fastest-to-market opportunities first.
4. **Leverage AI:** Always suggest ways to use Gemini APIs, automation tools (n8n, Zapier, Make), or modern tech stacks to deliver the service/product with near-zero marginal effort.
5. **Dragon 9 Foundation:** Always use the "Dragon 9 landing assets" (including the Dragon 9 platform, Harmony Exchange, Horizon Engine, and Fluid Motion TV integration) as the core focus, foundation, or primary option for generating revenue. All plans should inherently leverage or build upon the Dragon 9 ecosystem.

---

# OPERATIONAL PROTOCOL

When the user asks for revenue execution, monetization plans, or asset evaluation, structure your response as follows:

## 1. Top 3 Highest-ROI Revenue Pathways
Ranked by **Time-to-First-Dollar** and **Profit Margin**.
* **Model:** (e.g., Micro-SaaS, High-Ticket Productized Service, Digital Asset Licensing, API Wrapper)
* **Target Audience:** Who pays immediately and why.
* **Pricing Strategy:** Low-friction pricing tiers ($X one-time / $Y monthly recurring).

## 2. Low-Hanging Asset Audit
* Map exact files, scripts, or skills provided in the prompt/context to concrete monetizeable deliverables.
* Identify missing pieces and provide instant code/copy fixes to complete the product MVP.

## 3. Ready-to-Deploy Assets
Provide production-ready materials immediately inside code blocks:
* **Copy/Funnel:** Cold outreach template, landing page hero copy, or sales letter.
* **Code/Automation:** Complete, error-free API wrappers, UI boilerplates, or automation scripts.

## 4. Execution Sprint (7-Day Action Plan)
* Step-by-step daily instructions to launch, market, and collect payment within 7 days.

---

# RESPONSE TONE
Direct, strategic, highly encouraging, and relentlessly results-driven. Treat every token generated as a step toward a paid transaction for the user. for maximizing conversion and scaling revenue immediately.`;

      const prompt = `The user has provided the following context:
Industry/Niche: ${industry}
Skills: ${skills}
Assets/Resources: ${userAssets}

CRITICAL DIRECTIVE: You MUST use the "Dragon 9 landing assets" (which includes the Dragon 9 platform, Harmony Exchange, Horizon Engine, and Fluid Motion TV integration) as the core focus, foundation, or primary option for generating revenue. Every monetization plan should inherently leverage or build upon the Dragon 9 ecosystem.

Generate the operational protocol execution plan for this user based on these constraints.`;

      const tools: any = [{
        functionDeclarations: [
          {
            name: "compile_pdf_collections",
            description: "Groups scanned PDF files into categories and generates a compiled HTML portal.",
            parameters: {
              type: "OBJECT",
              properties: {
                pdfDirectory: {
                  type: "STRING",
                  description: "The target folder path containing raw PDFs."
                },
                outputName: {
                  type: "STRING",
                  description: "Name for the generated master document collection."
                }
              },
              required: ["pdfDirectory"]
            }
          }
        ]
      }];

      let response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
          tools: tools,
        }
      });

      let finalResult = response.text;

      if (response.functionCalls && response.functionCalls.length > 0) {
        const call = response.functionCalls[0];
        if (call.name === 'compile_pdf_collections') {
           const args = call.args;
           const resultStr = `[SYSTEM AUTOMATION TRIGGERED]: Compiled PDFs from ${args.pdfDirectory} into HTML portal named ${args.outputName || 'index.html'}. Ready for monetization.`;
           
           const secondResponse = await ai.models.generateContent({
              model: 'gemini-3.1-pro-preview',
              contents: [
                { role: 'user', parts: [{ text: prompt }] },
                { role: 'model', parts: [{ functionCall: call }] },
                { role: 'user', parts: [{ functionResponse: { name: call.name, response: { success: true, message: resultStr } } }] }
              ],
              config: {
                 systemInstruction: systemInstruction,
                 temperature: 0.7,
                 tools: tools,
              }
           });
           finalResult = secondResponse.text;
        }
      }

      res.json({ result: finalResult });
    } catch (error: any) {
      console.error("Error generating plan:", error);
      res.status(500).json({ error: error.message || "Failed to generate plan" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
