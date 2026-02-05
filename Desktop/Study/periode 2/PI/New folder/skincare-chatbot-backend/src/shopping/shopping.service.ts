import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { ShoppingResponse } from '../common/types/shopping.types';

@Injectable()
export class ShoppingService {
    private genAI: GoogleGenerativeAI;
    private model: any;

    constructor(private configService: ConfigService) {
        const apiKey = this.configService.get<string>('GEMINI_API_KEY');

        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not set in environment variables');
        }

        this.genAI = new GoogleGenerativeAI(apiKey);

        // --- CHANGED MODEL HERE ---
        // 'gemini-1.5-flash' is the most reliable free-tier model right now.
        // It is faster and rarely gives 404 errors.
        this.model = this.genAI.getGenerativeModel({
            model: 'gemini-1.5-flash',
            generationConfig: {
                temperature: 0.7,
                responseMimeType: 'application/json',
            },
        });
    }

    async getRecommendations(query: string): Promise<ShoppingResponse> {
        const prompt = `You are a personal shopper API. 
        Task: Analyze the query "${query}" and return valid JSON.
        
        JSON Structure:
        {
          "query": "${query}",
          "recommendations": [
            {
               "id": "1", 
               "name": "Product Name", 
               "brand": "Brand", 
               "price": 25.00, 
               "description": "Why this works", 
               "keyIngredients": ["Ingredient A"], 
               "skinTypes": ["All"], 
               "benefits": ["Hydrating"], 
               "imageUrl": "placeholder", 
               "rating": 4.5
            }
          ],
          "reasoning": "Summary of choice"
        }
        
        Create 3 recommendations.`;

        try {
            const result = await this.model.generateContent(prompt);
            const text = result.response.text();

            if (!text) throw new Error('Empty response from Gemini');

            // Clean up any potential markdown formatting
            const cleanJson = text.replace(/```json|```/g, '').trim();

            const parsedResponse = JSON.parse(cleanJson) as ShoppingResponse;

            // Assign unique IDs
            parsedResponse.recommendations = parsedResponse.recommendations.map((p, i) => ({
                ...p,
                id: p.id || `prod-${Date.now()}-${i}`,
            }));

            return parsedResponse;
        } catch (error) {
            console.error("Gemini Error:", error);
            // This will show you exactly what went wrong in the terminal
            throw new InternalServerErrorException(`Gemini Failed: ${error.message}`);
        }
    }
}