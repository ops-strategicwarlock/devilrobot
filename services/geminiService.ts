
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Initialize with direct access to process.env.API_KEY as per guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async getInvestigationAdvice(query: string, context: string = "") {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `
          You are an expert OSINT (Open Source Intelligence) Investigator. 
          The user is conducting an investigation and needs advice.
          
          Current Framework Context: ${context}
          User Query: ${query}

          Provide a concise, professional step-by-step investigation workflow. 
          Suggest specific categories of tools (like 'Domain WHOIS' or 'Reverse Image Search') and explain the logic behind each step.
          Maintain a neutral, ethical, and professional tone. Do not provide instructions for illegal activities.
        `,
        config: {
          temperature: 0.7,
          // Avoid setting maxOutputTokens without also providing a thinkingBudget in Gemini 3 series
        },
      });

      // Directly access .text property
      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm sorry, I encountered an error while processing your request. Please try again later.";
    }
  }

  async summarizeTool(toolName: string, url: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Briefly summarize what the OSINT tool "${toolName}" at ${url} does and how it helps investigators. Keep it to 2-3 sentences.`,
      });
      // Directly access .text property
      return response.text;
    } catch (error) {
      return `Tool information for ${toolName} is currently unavailable.`;
    }
  }
}

export const geminiService = new GeminiService();
