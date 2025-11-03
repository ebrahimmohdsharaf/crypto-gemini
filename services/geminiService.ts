import { GoogleGenAI, Type } from "@google/genai";
import type { Analysis, AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        shortTerm: {
            type: Type.OBJECT,
            properties: {
                suggestion: {
                    type: Type.STRING,
                    description: "Must be one of: 'BUY', 'SELL', or 'HOLD'",
                },
                reasoning: {
                    type: Type.STRING,
                    description: "Detailed reasoning for the short-term suggestion, analyzing technical, fundamental, and sentiment factors.",
                },
            },
            required: ['suggestion', 'reasoning'],
        },
        longTerm: {
            type: Type.OBJECT,
            properties: {
                suggestion: {
                    type: Type.STRING,
                    description: "Must be one of: 'BUY', 'SELL', or 'HOLD'",
                },
                reasoning: {
                    type: Type.STRING,
                    description: "Detailed reasoning for the long-term suggestion, considering roadmap, adoption, and macro-economic factors.",
                },
            },
            required: ['suggestion', 'reasoning'],
        },
    },
    required: ['shortTerm', 'longTerm'],
};

export const getAnalysis = async (cryptoName: string): Promise<AnalysisResult> => {
    const prompt = `
        Provide a comprehensive investment analysis for ${cryptoName}.

        Your response MUST be in JSON format and adhere to the provided schema.

        - Short-term analysis should cover the next 1-4 weeks.
        - Long-term analysis should cover the next 6-12 months.
        - The 'suggestion' must be one of 'BUY', 'SELL', or 'HOLD'.
        - The 'reasoning' should be a concise but detailed paragraph explaining the factors that led to the suggestion. Include both positive and negative indicators and consider a mix of technical analysis (e.g., RSI, MACD, support/resistance levels), fundamental analysis (e.g., project news, updates, partnerships), and overall market sentiment.
    `;

    const systemInstruction = `You are an expert cryptocurrency analyst. Your analysis is based on synthesizing publicly available information. Your output must be balanced, acknowledging both risks and potential. You DO NOT provide financial advice. All analysis is for informational and educational purposes only.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
                temperature: 0.7,
            },
        });

        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);
        
        // Basic validation
        if (
            !result.shortTerm || !result.longTerm ||
            !['BUY', 'SELL', 'HOLD'].includes(result.shortTerm.suggestion) ||
            !['BUY', 'SELL', 'HOLD'].includes(result.longTerm.suggestion)
        ) {
            throw new Error("Invalid response structure from AI model.");
        }

        return result as AnalysisResult;

    } catch (error) {
        console.error("Error fetching or parsing Gemini response:", error);
        throw new Error("Failed to communicate with the AI model.");
    }
};

export const getDailyPrediction = async (cryptoName: string): Promise<Analysis> => {
    const prompt = `
        Provide a daily trading forecast for ${cryptoName} for the next 24 hours.
        Your response MUST be in JSON format and adhere to the provided schema.
        - The 'suggestion' must be one of 'BUY', 'SELL', or 'HOLD'.
        - The 'reasoning' should be a very brief, single-sentence justification based on immediate market indicators (e.g., momentum, recent price action, key support/resistance).
    `;
    
    const dailySchema = {
        type: Type.OBJECT,
        properties: {
            suggestion: {
                type: Type.STRING,
                description: "Must be one of: 'BUY', 'SELL', or 'HOLD'",
            },
            reasoning: {
                type: Type.STRING,
                description: "Brief, one-sentence justification for the 24-hour forecast.",
            },
        },
        required: ['suggestion', 'reasoning'],
    };

    const systemInstruction = `You are a trading analyst providing ultra short-term predictions. Focus only on the immediate 24-hour outlook. You DO NOT provide financial advice.`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: dailySchema,
                temperature: 0.5,
            },
        });

        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);

        if (!result.suggestion || !['BUY', 'SELL', 'HOLD'].includes(result.suggestion)) {
             throw new Error("Invalid response structure for daily prediction from AI model.");
        }

        return result as Analysis;

    } catch (error) {
        console.error("Error fetching or parsing Gemini daily prediction:", error);
        throw new Error("Failed to communicate with the AI model for daily prediction.");
    }
};