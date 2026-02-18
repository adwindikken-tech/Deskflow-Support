
import { GoogleGenAI, Type } from "@google/genai";
import { Ticket, Order, Shipment, Customer, SheetColumn } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIDraft = async (
  ticket: Ticket,
  order: Order | undefined,
  shipment: Shipment | undefined,
  customer: Customer | undefined
): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  const lastMessage = ticket.messages[ticket.messages.length - 1]?.text || "";
  
  const context = `
    Customer: ${customer?.name || "N/A"}
    Order: ${order?.id || "N/A"}
    Category: ${ticket.category}
    Last Message: "${lastMessage}"
  `;

  const prompt = `
    You are an elite support specialist. Generate a warm, direct reply.
    ${context}
    If it's damaged, apologize sincerely and offer a resolution.
    If it's a return, provide clear instructions.
    Signature: "Best, Deskflow Team". Output ONLY text.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { temperature: 0.7 }
    });
    return response.text?.trim() || "Draft failed.";
  } catch (error) {
    return "Error generating draft.";
  }
};

export interface OptimizationAdvice {
  title: string;
  action_items: string[];
  impact_score: string;
}

export const getWebsiteOptimizationAdvice = async (tickets: Ticket[]): Promise<OptimizationAdvice[]> => {
  const model = 'gemini-3-flash-preview';
  const categories = tickets.reduce((acc: Record<string, number>, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {});
  const dataSummary = Object.entries(categories).map(([cat, count]) => `${cat}: ${count} cases`).join(", ");

  const prompt = `
    Analyze these support ticket trends: ${dataSummary}.
    Act as a Senior UX & Conversion Rate Optimization (CRO) Expert.
    Provide exactly 3 highly specific, actionable website improvements to reduce this support volume.
    
    Output must be a JSON array of objects with this structure:
    [
      {
        "title": "Short Descriptive Title",
        "action_items": ["Action point 1", "Action point 2"],
        "impact_score": "High/Medium/Low"
      }
    ]
    
    Keep the action items extremely punchy and technical (e.g., "Add a 'Return Label' button to the Order Confirmation page").
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { 
        temperature: 0.4,
        responseMimeType: "application/json"
      }
    });
    
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Advice error", e);
    return [];
  }
};

export const extractDataForSheet = async (
  ticket: Ticket, 
  columns: SheetColumn[],
  customer?: Customer,
  order?: Order
): Promise<Record<string, string>> => {
  const model = 'gemini-3-pro-preview';
  
  const conversation = ticket.messages.map(m => `${m.from}: ${m.text}`).join("\n");
  const columnNames = columns.map(c => c.name).join(", ");

  const prompt = `
    You are a data entry automation agent. 
    Analyze the following support conversation and extract values for these specific spreadsheet headers: [${columnNames}].
    
    TICKET CONTEXT:
    Customer Name: ${customer?.name || "Unknown"}
    Order Number: ${order?.id || "Unknown"}
    Full Conversation History:
    ${conversation}

    RULES:
    1. Return a JSON object where keys match the exact headers provided.
    2. If a specific piece of information is missing, use "N/A".
    3. Be concise and professional with the values.
    4. For headers like "Product Type" or "Issue Description", synthesize the core point from the text.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("AI Sheet Extraction error", e);
    const fallback: Record<string, string> = {};
    columns.forEach(c => fallback[c.name] = "Extraction error");
    return fallback;
  }
};
