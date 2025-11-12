import { GoogleGenAI, Type } from '@google/genai';
import type { SpotDetails } from '../types';

const apiKey = "AIzaSyBApAFAR3ZyphoOvc5Lir4EQfJ3xB6kgts";

if (!apiKey) {
    throw new Error("API key is not set in services/geminiService.ts");
}

const ai = new GoogleGenAI({ apiKey: apiKey });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        description: {
            type: Type.STRING,
            description: "Uma descrição detalhada e atrativa do local, com 2 a 3 parágrafos. Destaque os pontos fortes e a beleza natural ou histórica.",
        },
        whatToDo: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Uma lista com 3 a 5 atividades principais para fazer no local (ex: 'Trilhas ecológicas', 'Passeios de barco', 'Observação de golfinhos').",
        },
        estimatedCost: {
            type: Type.STRING,
            description: "Uma estimativa de custos em Reais (BRL), descrevendo o que está incluído. Ex: 'Passeios a partir de R$ 100 por pessoa', 'Entrada gratuita, estacionamento R$ 20'.",
        },
        reviewSummary: {
            type: Type.STRING,
            description: "Um breve resumo do que os visitantes costumam comentar online. Ex: 'Frequentemente elogiado pela natureza preservada, mas alguns visitantes mencionam a necessidade de levar repelente.'",
        },
        tips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Uma lista com 2 a 3 dicas úteis para quem vai visitar. Ex: 'Leve protetor solar e repelente', 'Prefira visitar durante a maré baixa'.",
        },
    },
    required: ["description", "whatToDo", "estimatedCost", "reviewSummary", "tips"],
};

export async function getSpotDetails(spotName: string, cityName: string): Promise<SpotDetails> {
  const prompt = `Você é um assistente de viagens especializado no litoral sul de São Paulo. Forneça um guia turístico completo sobre "${spotName}" em "${cityName}". Baseie-se em conhecimento público e informações online. Responda em português do Brasil e formate a saída como um objeto JSON, seguindo o esquema fornecido.`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: responseSchema,
            temperature: 0.7,
        },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    // Basic validation
    if (
        !parsedData.description ||
        !Array.isArray(parsedData.whatToDo) ||
        !parsedData.estimatedCost
    ) {
        throw new Error('Invalid data structure received from API');
    }

    return parsedData as SpotDetails;
  } catch (error) {
    console.error("Error fetching details from Gemini API:", error);
    throw new Error("Failed to parse or retrieve details from the AI model.");
  }
}
