import type { ShoppingRequest, ShoppingResponse } from '../types/shopping.types';

const API_BASE_URL = 'http://localhost:3000';

export async function fetchShoppingRecommendations(
    query: string
): Promise<ShoppingResponse> {
    const response = await fetch(`${API_BASE_URL}/shopping`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query } as ShoppingRequest),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
}
