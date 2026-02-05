import type { ShoppingResponse } from '../types/shopping.types';
import { ProductCard } from './ProductCard';
import { Sparkles } from 'lucide-react';

interface ProductComparisonProps {
    response: ShoppingResponse;
}

export function ProductComparison({ response }: ProductComparisonProps) {
    return (
        <div className="w-full max-w-7xl mx-auto space-y-8 animate-fade-in">
            {/* AI Reasoning */}
            <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    <h2 className="text-lg font-semibold text-purple-300">AI Recommendation</h2>
                </div>
                <p className="text-gray-300">{response.reasoning}</p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {response.recommendations.map((product, index) => (
                    <ProductCard key={product.id || index} product={product} />
                ))}
            </div>
        </div>
    );
}
