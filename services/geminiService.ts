
import { GoogleGenAI } from "@google/genai";
import { InspectionRecord } from "../types";

export const analyzeBatchQuality = async (records: InspectionRecord[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const summary = records.map(r => 
    `- Lote: ${r.batchId}, Status: ${r.status}, Defeitos: ${r.defects.join(', ') || 'Nenhum'}`
  ).join('\n');

  const prompt = `
    Como um especialista em controle de qualidade na indústria de compensados, analise os seguintes registros de inspeção recentes e forneça um breve resumo executivo (máximo 150 palavras) em português. 
    Identifique padrões de defeitos e sugira ações corretivas imediatas na linha de produção.

    Dados:
    ${summary}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "Não foi possível gerar a análise no momento.";
  } catch (error) {
    console.error("Erro na análise Gemini:", error);
    return "Erro ao conectar com o serviço de IA.";
  }
};
