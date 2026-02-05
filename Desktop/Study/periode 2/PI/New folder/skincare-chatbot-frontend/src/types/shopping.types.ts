export interface Product {
    id: string;
    name: string;
    brand: string;
    price: number;
    description: string;
    keyIngredients: string[];
    skinTypes: string[];
    benefits: string[];
    imageUrl?: string;
    rating?: number;
}

export interface ShoppingResponse {
    query: string;
    recommendations: Product[];
    reasoning: string;
}

export interface ShoppingRequest {
    query: string;
}
