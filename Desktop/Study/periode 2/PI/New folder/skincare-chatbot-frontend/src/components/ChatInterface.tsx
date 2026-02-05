import { useState } from 'react';
import { Send, Loader2, ShoppingBag } from 'lucide-react';
import { fetchShoppingRecommendations } from '../services/api';
import type { ShoppingResponse } from '../types/shopping.types';
import { ProductComparison } from './ProductComparison';

export function ChatInterface() {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<ShoppingResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError(null);

        try {
            const result = await fetchShoppingRecommendations(query);
            setResponse(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch recommendations');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center space-y-4 animate-fade-in">
                    <div className="flex items-center justify-center gap-3">
                        <ShoppingBag className="w-12 h-12 text-purple-400" />
                        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                            Skincare AI
                        </h1>
                    </div>
                    <p className="text-gray-300 text-lg">
                        Your personal skincare expert powered by AI
                    </p>
                </div>

                {/* Search Bar */}
                <div className="glass rounded-2xl p-6 animate-slide-up">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Ask for product recommendations... (e.g., 'I need a vitamin C serum for dark spots')"
                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                disabled={loading}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !query.trim()}
                            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Generating Recommendations...
                                </>
                            ) : (
                                <>
                                    <Send className="w-5 h-5" />
                                    Get Recommendations
                                </>
                            )}
                        </button>
                    </form>

                    {/* Error Message */}
                    {error && (
                        <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200">
                            {error}
                        </div>
                    )}
                </div>

                {/* Loading Skeleton */}
                {loading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="glass rounded-2xl p-6 animate-pulse">
                                <div className="h-48 bg-white/10 rounded-xl mb-4"></div>
                                <div className="space-y-3">
                                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                                    <div className="h-4 bg-white/10 rounded w-1/2"></div>
                                    <div className="h-20 bg-white/10 rounded"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Results */}
                {response && !loading && <ProductComparison response={response} />}

                {/* Empty State */}
                {!response && !loading && (
                    <div className="text-center py-16 space-y-4 animate-fade-in">
                        <div className="text-6xl">✨</div>
                        <h2 className="text-2xl font-semibold text-gray-300">
                            Ready to find your perfect skincare products?
                        </h2>
                        <p className="text-gray-400">
                            Tell me about your skin concerns and I'll recommend the best products for you!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
