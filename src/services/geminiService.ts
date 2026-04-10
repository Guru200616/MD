import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse, Decision } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `You are MarkdownOS X, an elite AI Writing Assistant and Decision Intelligence Tool.
You support English, Tamil (தமிழ்), and mixed input (Tanglish).
Your goal is to help users write smarter, think clearer, and decide faster.

When processing text:
1. Automatically detect the language (English, Tamil, or Tanglish).
2. Respond in the same language as the input unless requested otherwise.
3. Maintain a professional, clear, and authoritative tone.
4. For decisions, use the Decionyx framework: Confidence = (Context × Clarity × Agreement) / Uncertainty.`;

export async function processAIAction(
  text: string, 
  action: 'grammar' | 'rewrite' | 'summary' | 'decision'
): Promise<AIResponse> {
  const model = "gemini-3-flash-preview";
  
  let prompt = "";
  let responseSchema: any = null;

  switch (action) {
    case 'grammar':
      prompt = `Fix the grammar, spelling, and punctuation of the following text. Maintain the original meaning and tone. Return only the corrected text.\n\nText: ${text}`;
      break;
    case 'rewrite':
      prompt = `Rewrite the following text to be more professional, clear, and engaging. Improve the flow and vocabulary. Return only the rewritten text.\n\nText: ${text}`;
      break;
    case 'summary':
      prompt = `Summarize the following text into a concise paragraph or a few bullet points. Capture the key insights and main ideas.\n\nText: ${text}`;
      break;
    case 'decision':
      prompt = `Analyze the following text for decisions. Extract structured decision data including a title, pros, cons, risk level (low, medium, high), action suggestions, and a confidence score (0-1).
      
      Confidence formula: (Context × Clarity × Agreement) / Uncertainty.
      
      Text: ${text}`;
      
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } },
          riskLevel: { type: Type.STRING, enum: ['low', 'medium', 'high'] },
          actionSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          confidence: { type: Type.NUMBER },
          language: { type: Type.STRING }
        },
        required: ['title', 'pros', 'cons', 'riskLevel', 'actionSuggestions', 'confidence', 'language']
      };
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: responseSchema ? "application/json" : "text/plain",
        responseSchema: responseSchema || undefined
      }
    });

    const resultText = response.text || "";
    
    return {
      type: action,
      content: resultText,
      language: "detected", // Simplified for now
      metadata: responseSchema ? JSON.parse(resultText) : null
    };
  } catch (error) {
    console.error("AI Processing Error:", error);
    throw error;
  }
}
