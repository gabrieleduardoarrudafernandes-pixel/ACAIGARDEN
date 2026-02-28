"use client";

import React, { useState, useEffect } from 'react';
import { Product, ProductSizeVariant, Topping, ProductSize } from '@/types';
import { FRUTAS, COMPLEMENTOS, CREMOSOS, BASES_SMOOTHIE } from '@/lib/menu-data';
import { OrderItem } from '@/types';
import { useOrder } from '@/context/OrderContext';
import { X, Check } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid'; // Actually I installed uuid

interface ProductConfiguratorProps {
    product: Product;
    onClose: () => void;
}

export default function ProductConfigurator({ product, onClose }: ProductConfiguratorProps) {
    const { addItem } = useOrder();
    const [selectedSize, setSelectedSize] = useState<ProductSizeVariant | null>(null);
    const [selectedFruits, setSelectedFruits] = useState<Topping[]>([]);
    const [selectedComplements, setSelectedComplements] = useState<Topping[]>([]);
    const [selectedCremes, setSelectedCremes] = useState<Topping[]>([]);
    const [selectedBase, setSelectedBase] = useState<Topping | null>(null);
    const [isZero, setIsZero] = useState(false);
    const [observation, setObservation] = useState('');

    useEffect(() => {
        if (!selectedSize) return;
        // Logic to reset or keep selections
    }, [selectedSize]);

    const handleToggleTopping = (
        topping: Topping,
        currentList: Topping[],
        setList: React.Dispatch<React.SetStateAction<Topping[]>>
    ) => {
        const index = currentList.findIndex(t => t.id === topping.id);
        if (index >= 0) {
            setList(currentList.filter(t => t.id !== topping.id));
        } else {
            setList([...currentList, topping]);
        }
    };

    const calculateItemTotal = () => {
        if (!selectedSize) return 0;
        let total = selectedSize.price;

        if (product.id === 'smoothie' && selectedBase) {
            total += selectedBase.price;
        }

        if (isZero && selectedSize.zeroSurcharge) {
            total += selectedSize.zeroSurcharge;
        }

        // Paid toppings
        [...selectedFruits, ...selectedComplements, ...selectedCremes].filter(t => t.price > 0).forEach(t => {
            total += t.price;
        });

        // Extra toppings (R$ 2.00 each over limit)
        // We count ALL items in the category as slots (free or paid)
        const totalFruits = selectedFruits.length;
        const totalComplements = selectedComplements.length;
        const totalCremes = selectedCremes.length;

        if (totalFruits > selectedSize.maxFruits) {
            total += (totalFruits - selectedSize.maxFruits) * 1.5;
        }
        if (totalComplements > selectedSize.maxComplements) {
            total += (totalComplements - selectedSize.maxComplements) * 1.5;
        }
        if (totalCremes > selectedSize.maxCremes) {
            total += (totalCremes - selectedSize.maxCremes) * 1.5;
        }

        return total;
    };

    const isLimitReached = (currentCount: number, max: number) => {
        return currentCount >= max;
    };

    const handleAddToOrder = () => {
        if (!selectedSize) return alert("Selecione um tamanho.");
        if (product.id === 'smoothie' && !selectedBase) return alert("Selecione a base do smoothie.");

        const newItem: OrderItem = {
            id: uuidv4(),
            productName: product.name,
            size: selectedSize.size,
            basePrice: selectedSize.price,
            base: selectedBase?.name,
            basePriceExtra: selectedBase?.price,
            selectedFruits,
            selectedComplements,
            selectedCremes,
            isZero,
            zeroSurcharge: isZero ? selectedSize.zeroSurcharge : 0,
            observation,
            calculateTotal: calculateItemTotal,
        };

        addItem(newItem);
        onClose();
    };

    const totalPrice = calculateItemTotal();

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col animate-in fade-in zoom-in duration-200">
                <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                    <h2 className="text-2xl font-bold text-purple-900">{product.name}</h2>
                    <button onClick={onClose}><X className="text-gray-500 hover:text-red-500" /></button>
                </div>

                <div className="p-6 space-y-8">
                    <section>
                        <h3 className="text-xl font-extrabold text-black mb-3 border-b-2 border-purple-100 pb-1">1. Escolha o Tamanho</h3>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {product.sizes.map(variant => (
                                <button
                                    key={variant.size}
                                    onClick={() => setSelectedSize(variant)}
                                    className={`min-w-[120px] flex-1 p-4 rounded-lg border-2 text-center transition-all ${selectedSize?.size === variant.size
                                        ? 'border-purple-600 bg-purple-50 text-purple-900 ring-2 ring-purple-200'
                                        : 'border-gray-200 hover:border-purple-300'
                                        }`}
                                >
                                    <div className="text-xl font-bold">{variant.size}</div>
                                    <div className="text-lg text-green-700">R$ {variant.price.toFixed(2)}</div>
                                    <div className="text-xs text-gray-500 mt-2">
                                        {variant.maxFruits > 0 && <div>{variant.maxFruits} Frutas</div>}
                                        {variant.maxComplements > 0 && <div>{variant.maxComplements} Compl.</div>}
                                        {variant.maxCremes > 0 && <div>{variant.maxCremes} Cremes</div>}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {selectedSize && (product.id === 'acai' || product.id === 'smoothie') && (
                        <section>
                            <h3 className="text-xl font-extrabold text-black mb-3 border-b-2 border-blue-100 pb-1">Opção Zero Açúcar</h3>
                            <button
                                onClick={() => setIsZero(!isZero)}
                                className={`w-full p-4 rounded-xl border-2 flex justify-between items-center transition-all shadow-sm ${isZero
                                    ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-100'
                                    : 'border-gray-200 hover:border-blue-200 hover:bg-gray-50 text-gray-700'
                                    }`}
                            >
                                <div className="flex flex-col text-left">
                                    <span className="text-lg font-extrabold flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${isZero ? 'bg-blue-600 animate-pulse' : 'bg-gray-300'}`} />
                                        Açaí Zero Açúcar
                                    </span>
                                    <span className="text-xs text-gray-500 font-medium">Extraído diretamente da polpa, sem adição de xaropes.</span>
                                </div>
                                <div className="text-right">
                                    <div className={`text-xl font-black ${isZero ? 'text-blue-700' : 'text-gray-400'}`}>
                                        {isZero && <Check className="inline mr-2 stroke-[3]" size={20} />}
                                        + R$ {selectedSize.zeroSurcharge?.toFixed(2).replace('.', ',')}
                                    </div>
                                </div>
                            </button>
                        </section>
                    )}

                    {selectedSize && (
                        <>
                            {product.id === 'smoothie' && (
                                <section>
                                    <h3 className="text-xl font-extrabold text-black mb-3 border-b-2 border-green-100 pb-1">Escolha a Base</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {BASES_SMOOTHIE.map(base => (
                                            <button
                                                key={base.id}
                                                onClick={() => setSelectedBase(base)}
                                                className={`p-3 rounded border text-lg font-bold text-gray-900 ${selectedBase?.id === base.id ? 'bg-green-100 border-green-500 ring-1 ring-green-500' : 'hover:bg-gray-50'}`}
                                            >
                                                {base.name} {base.price > 0 && `(+R$ ${base.price})`}
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {selectedSize.maxFruits > 0 && (
                                <section>
                                    <h3 className="text-xl font-extrabold text-black mb-3 flex justify-between items-center border-b-2 border-purple-100 pb-1">
                                        <span>2. Frutas</span>
                                        <span className={`text-sm px-2 py-1 rounded ${selectedFruits.length > selectedSize.maxFruits ? "bg-red-100 text-red-700 font-bold" : "bg-gray-100 text-gray-600"}`}>
                                            {selectedFruits.length} / {selectedSize.maxFruits}
                                        </span>
                                    </h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {FRUTAS.map(fruit => {
                                            const isSelected = selectedFruits.some(f => f.id === fruit.id);
                                            const isOverLimit = !isSelected && selectedFruits.length >= selectedSize.maxFruits;

                                            return (
                                                <button
                                                    key={fruit.id}
                                                    onClick={() => handleToggleTopping(fruit, selectedFruits, setSelectedFruits)}
                                                    className={`p-3 rounded border text-left flex flex-col transition-colors ${isSelected ? 'bg-purple-100 border-purple-500 ring-1 ring-purple-500' : 'hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <div className="flex justify-between items-center w-full">
                                                        <span className="font-bold text-gray-900 text-lg">{fruit.name}</span>
                                                        {isSelected && <Check size={20} className="text-purple-600 stroke-[3]" />}
                                                    </div>
                                                    {isOverLimit && <div className="text-xs text-red-600 font-bold">+ R$ 1,50</div>}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </section>
                            )}

                            {selectedSize.maxComplements > 0 && (
                                <section>
                                    <h3 className="text-xl font-extrabold text-black mb-3 flex justify-between items-center border-b-2 border-purple-100 pb-1">
                                        <span>3. Complementos</span>
                                        <span className={`text-sm px-2 py-1 rounded ${selectedComplements.length > selectedSize.maxComplements ? "bg-red-100 text-red-700 font-bold" : "bg-gray-100 text-gray-600"}`}>
                                            {selectedComplements.length} / {selectedSize.maxComplements}
                                        </span>
                                    </h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {COMPLEMENTOS.map(comp => {
                                            const isSelected = selectedComplements.some(t => t.id === comp.id);
                                            const isFree = comp.price === 0;
                                            const isOverLimit = !isSelected && isFree && selectedComplements.length >= selectedSize.maxComplements;

                                            return (
                                                <button
                                                    key={comp.id}
                                                    onClick={() => handleToggleTopping(comp, selectedComplements, setSelectedComplements)}
                                                    className={`p-3 rounded border text-left transition-colors ${isSelected ? 'bg-purple-100 border-purple-500 ring-1 ring-purple-500' : 'hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <div className="font-bold text-gray-900 text-lg">{comp.name}</div>
                                                    {!isFree && <div className="text-sm text-green-700 font-extrabold">+ R$ {comp.price.toFixed(2)}</div>}
                                                    {isOverLimit && <div className="text-xs text-red-600 font-bold">+ R$ 1,50</div>}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </section>
                            )}

                            {selectedSize.maxCremes > 0 && (
                                <section>
                                    <h3 className="text-xl font-extrabold text-black mb-3 flex justify-between items-center border-b-2 border-purple-100 pb-1">
                                        <span>4. Cremosos</span>
                                        <span className={`text-sm px-2 py-1 rounded ${selectedCremes.length > selectedSize.maxCremes ? "bg-red-100 text-red-700 font-bold" : "bg-gray-100 text-gray-600"}`}>
                                            {selectedCremes.length} / {selectedSize.maxCremes}
                                        </span>
                                    </h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {CREMOSOS.map(creme => {
                                            const isSelected = selectedCremes.some(t => t.id === creme.id);
                                            const isFree = creme.price === 0;
                                            const isOverLimit = !isSelected && isFree && selectedCremes.length >= selectedSize.maxCremes;

                                            return (
                                                <button
                                                    key={creme.id}
                                                    onClick={() => handleToggleTopping(creme, selectedCremes, setSelectedCremes)}
                                                    className={`p-3 rounded border text-left transition-colors ${isSelected ? 'bg-purple-100 border-purple-500 ring-1 ring-purple-500' : 'hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <div className="font-bold text-gray-900 text-lg">{creme.name}</div>
                                                    {!isFree && <div className="text-sm text-green-700 font-extrabold">+ R$ {creme.price.toFixed(2)}</div>}
                                                    {isOverLimit && <div className="text-xs text-red-600 font-bold">+ R$ 1,50</div>}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </section>
                            )}

                            <section>
                                <h3 className="text-xl font-extrabold text-black mb-2 border-b-2 border-gray-100 pb-1">Observação</h3>
                                <textarea
                                    className="w-full border rounded p-2 focus:ring-2 focus:ring-purple-500 outline-none font-bold text-gray-900 placeholder:text-gray-500 placeholder:font-bold"
                                    placeholder="Ex: Sem granola na borda, capricha no leite em pó..."
                                    value={observation}
                                    onChange={(e) => setObservation(e.target.value)}
                                    rows={3}
                                />
                            </section>
                        </>
                    )}
                </div>

                <div className="p-4 border-t bg-gray-50 sticky bottom-0 flex justify-between items-center shadow-inner">
                    <div className="text-xl font-bold">
                        Total: <span className="text-green-600">R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <button
                        onClick={handleAddToOrder}
                        disabled={!selectedSize}
                        className="bg-purple-900 text-white px-8 py-3 rounded-lg hover:bg-purple-800 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg shadow-lg transition-transform active:scale-95"
                    >
                        Adicionar
                    </button>
                </div>
            </div>
        </div>
    );
}
