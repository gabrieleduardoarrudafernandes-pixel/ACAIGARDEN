"use client";

import React, { useState } from 'react';
import { Product } from '@/types';
import { PRODUCTS, BEBIDAS } from '@/lib/menu-data';
import ProductConfigurator from './ProductConfigurator';
import { useOrder } from '@/context/OrderContext';
import { v4 as uuidv4 } from 'uuid';

export default function ProductList() {
    const { addItem } = useOrder();
    const [selectedCategory, setSelectedCategory] = useState<'Tigelas' | 'Bebidas'>('Tigelas');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const handleQuickAdd = (product: Product) => {
        if (product.sizes.length === 1 && product.sizes[0].size === 'Unico') {
            const variant = product.sizes[0];
            addItem({
                id: uuidv4(),
                productName: product.name,
                size: 'Unico',
                basePrice: variant.price,
                selectedFruits: [],
                selectedComplements: [],
                selectedCremes: [],
                calculateTotal: () => variant.price
            });
        } else {
            setSelectedProduct(product);
        }
    };

    return (
        <div className="flex-1 p-6 overflow-y-auto pb-32">
            <div className="flex space-x-4 mb-8 sticky top-0 bg-neutral-100 py-4 z-10">
                <button
                    onClick={() => setSelectedCategory('Tigelas')}
                    className={`px-8 py-3 rounded-full text-lg font-bold shadow-sm transition-all ${selectedCategory === 'Tigelas'
                        ? 'bg-purple-900 text-white shadow-purple-900/30'
                        : 'bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                >
                    Açaí & Smoothies
                </button>
                <button
                    onClick={() => setSelectedCategory('Bebidas')}
                    className={`px-8 py-3 rounded-full text-lg font-bold shadow-sm transition-all ${selectedCategory === 'Bebidas'
                        ? 'bg-purple-900 text-white shadow-purple-900/30'
                        : 'bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                >
                    Bebidas
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {selectedCategory === 'Tigelas' ? (
                    PRODUCTS.map(product => (
                        <div
                            key={product.id}
                            onClick={() => setSelectedProduct(product)}
                            className="bg-white rounded-2xl shadow-sm p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all border border-transparent hover:border-purple-200 flex flex-col justify-between h-56"
                        >
                            <h3 className="text-2xl font-bold text-gray-800">{product.name}</h3>
                            <div className="mt-auto">
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">A partir de</p>
                                <p className="text-2xl font-bold text-purple-700">R$ {product.sizes[0].price.toFixed(2)}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    BEBIDAS.map(drink => (
                        <div
                            key={drink.id}
                            onClick={() => handleQuickAdd(drink)}
                            className="bg-white rounded-2xl shadow-sm p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all border border-transparent hover:border-green-200 flex flex-col justify-between h-56"
                        >
                            <h3 className="text-2xl font-bold text-gray-800">{drink.name}</h3>
                            <div className="mt-auto">
                                <p className="text-2xl font-bold text-green-700">R$ {drink.sizes[0].price.toFixed(2)}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedProduct && selectedCategory === 'Tigelas' && (
                <ProductConfigurator
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </div>
    );
}
