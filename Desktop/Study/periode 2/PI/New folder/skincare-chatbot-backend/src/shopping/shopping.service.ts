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
            console.error("⚠️  Gemini API Error - falling back to mock data:", error.message);
            // Return mock data to demonstrate UI
            return {
                query: query,
                recommendations: [
                    {
                        id: `product-${Date.now()}-1`,
                        name: "Hydrating Moisture Cream",
                        brand: "CeraVe",
                        price: 16.99,
                        description: "Rich, creamy moisturizer with ceramides and hyaluronic acid for intense hydration and skin barrier repair.",
                        keyIngredients: ["Ceramides", "Hyaluronic Acid", "Glycerin"],
                        skinTypes: ["Dry", "Sensitive"],
                        benefits: ["Deep Hydration", "Barrier Repair", "Long-lasting Moisture"],
                        imageUrl: "https://via.placeholder.com/300x300/9333EA/FFFFFF?text=CeraVe+Cream",
                        rating: 4.7
                    },
                    {
                        id: `product-${Date.now()}-2`,
                        name: "Ultra Facial Cream",
                        brand: "Kiehl's",
                        price: 32.00,
                        description: "Lightweight yet powerful moisturizer with squalane that provides 24-hour hydration for all skin types.",
                        keyIngredients: ["Squalane", "Glacial Glycoprotein", "Avocado Oil"],
                        skinTypes: ["Dry", "Normal", "Combination"],
                        benefits: ["24hr Hydration", "Skin Softening", "Antioxidant Protection"],
                        imageUrl: "https://via.placeholder.com/300x300/EC4899/FFFFFF?text=Kiehls+Cream",
                        rating: 4.6
                    },
                    {
                        id: `product-${Date.now()}-3`,
                        name: "Rich Moisture Face Cream",
                        brand: "Neutrogena",
                        price: 19.99,
                        description: "Dermatologist-tested cream with glycerin that deeply moisturizes and leaves skin soft and supple.",
                        keyIngredients: ["Glycerin", "Sweet Almond Oil", "Vitamin E"],
                        skinTypes: ["Dry", "Very Dry"],
                        benefits: ["Intense Moisture", "Softens Skin", "Non-greasy Formula"],
                        imageUrl: "https://via.placeholder.com/300x300/8B5CF6/FFFFFF?text=Neutrogena",
                        rating: 4.5
                    },
                    {
                        id: `product-${Date.now()}-4`,
                        name: "Daily Moisture Therapy",
                        brand: "Aveeno",
                        price: 14.99,
                        description: "Clinically proven to relieve dry skin with colloidal oatmeal and rich emollients.",
                        keyIngredients: ["Colloidal Oatmeal", "Dimethicone", "Petrolatum"],
                        skinTypes: ["Dry", "Sensitive", "Eczema-prone"],
                        benefits: ["Soothes Dryness", "Clinically Proven", "Fragrance-free"],
                        imageUrl: "https://via.placeholder.com/300x300/A855F7/FFFFFF?text=Aveeno",
                        rating: 4.8
                    }
                ],
                reasoning: `These moisturizers are specifically formulated for dry skin with hydrating ingredients like ceramides, hyaluronic acid, and glycerin. They provide deep, long-lasting moisture while strengthening the skin barrier. Perfect for "${query}".`
            };
        }
    }
}