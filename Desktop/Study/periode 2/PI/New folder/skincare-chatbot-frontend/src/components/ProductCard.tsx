import type { Product } from '../types/shopping.types';
import { Star, Heart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <div className="glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 animate-slide-up group">
            {/* Product Image */}
            <div className="relative overflow-hidden rounded-xl mb-4 bg-gradient-to-br from-purple-400/20 to-pink-400/20 h-48 flex items-center justify-center">
                {product.imageUrl ? (
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="text-6xl">✨</div>
                )}
                <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
                >
                    <Heart
                        className={`w-5 h-5 ${isFavorite ? 'fill-pink-500 text-pink-500' : 'text-white'}`}
                    />
                </button>
            </div>

            {/* Product Info */}
            <div className="space-y-3">
                <div>
                    <p className="text-sm text-purple-300 font-medium">{product.brand}</p>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-purple-300 transition-colors">
                        {product.name}
                    </h3>
                </div>

                {/* Rating */}
                {product.rating && (
                    <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(product.rating!)
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-400'
                                    }`}
                            />
                        ))}
                        <span className="text-sm text-gray-300 ml-2">{product.rating}</span>
                    </div>
                )}

                {/* Price */}
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        ${product.price.toFixed(2)}
                    </span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-300 line-clamp-2">{product.description}</p>

                {/* Key Ingredients */}
                <div>
                    <p className="text-xs font-semibold text-purple-300 mb-2">Key Ingredients</p>
                    <div className="flex flex-wrap gap-1.5">
                        {product.keyIngredients.slice(0, 3).map((ingredient, index) => (
                            <span
                                key={index}
                                className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30"
                            >
                                {ingredient}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Skin Types */}
                <div>
                    <p className="text-xs font-semibold text-pink-300 mb-2">Best For</p>
                    <div className="flex flex-wrap gap-1.5">
                        {product.skinTypes.map((type, index) => (
                            <span
                                key={index}
                                className="text-xs px-2 py-1 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30"
                            >
                                {type}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Benefits */}
                <div>
                    <p className="text-xs font-semibold text-green-300 mb-2">Benefits</p>
                    <ul className="text-xs text-gray-300 space-y-1">
                        {product.benefits.slice(0, 3).map((benefit, index) => (
                            <li key={index} className="flex items-start gap-1">
                                <span className="text-green-400 mt-0.5">✓</span>
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CTA Button */}
                <button className="w-full btn-primary mt-4">
                    View Details
                </button>
            </div>
        </div>
    );
}
