"use client";

import React, { useEffect, useState } from 'react';
import { Order } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { CheckCircle, Clock } from 'lucide-react';

export default function KitchenPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/orders');
            if (res.ok) {
                const data = await res.json();
                setOrders(data);
            }
        } catch (error) {
            console.error("Failed to fetch orders", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCompleteOrder = async (id: string) => {
        if (!confirm("Confirmar conclusão do pedido?")) return;

        try {
            await fetch(`/api/orders?id=${id}`, { method: 'DELETE' });
            setOrders(prev => prev.filter(o => o.id !== id));
        } catch (error) {
            alert("Erro ao finalizar pedido");
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    if (loading && orders.length === 0) {
        return <div className="p-8 text-center text-gray-500">Carregando pedidos...</div>;
    }

    return (
        <div className="p-8 bg-neutral-100 min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <Clock className="text-purple-900" />
                    Fila de Pedidos ({orders.length})
                </h1>
                <div className="text-sm text-gray-500">Atualizando automaticamente...</div>
            </div>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                    <h2 className="text-xl text-gray-400">Nenhum pedido pendente na cozinha.</h2>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {orders.map(order => (
                        <div key={order.id} className="bg-white rounded-xl shadow-md border-l-4 border-purple-500 flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
                            <div className="p-4 bg-purple-50 border-b flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-lg text-purple-900 line-clamp-1">{order.customerName}</h3>
                                    <p className="text-xs text-gray-500">#{order.id.slice(0, 6).toUpperCase()}</p>
                                    <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                                <div className="font-bold text-green-700 bg-green-100 px-2 py-1 rounded text-sm">
                                    {formatCurrency(order.total)}
                                </div>
                            </div>

                            <div className="p-4 flex-1 overflow-y-auto max-h-[300px] space-y-3">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="border-b pb-2 last:border-0 last:pb-0">
                                        <p className="font-bold text-gray-800">
                                            {item.productName} ({item.size})
                                            {item.isZero && <span className="ml-2 bg-blue-100 text-blue-800 text-[10px] px-1.5 py-0.5 rounded-full uppercase">Zero</span>}
                                        </p>

                                        <div className="text-sm text-gray-600 pl-2 mt-1 space-y-1">
                                            {item.base && <p><span className="font-semibold text-xs uppercase text-gray-400">Base:</span> {item.base}</p>}
                                            {item.selectedFruits.length > 0 && (
                                                <p><span className="font-semibold text-xs uppercase text-gray-400">Frutas:</span> {item.selectedFruits.map(f => f.name).join(', ')}</p>
                                            )}
                                            {item.selectedComplements.length > 0 && (
                                                <p><span className="font-semibold text-xs uppercase text-gray-400">Compl:</span> {item.selectedComplements.map(c => c.name).join(', ')}</p>
                                            )}
                                            {item.selectedCremes.length > 0 && (
                                                <p><span className="font-semibold text-xs uppercase text-gray-400">Cremes:</span> {item.selectedCremes.map(c => c.name).join(', ')}</p>
                                            )}
                                            {item.observation && (
                                                <div className="bg-yellow-50 p-2 rounded text-yellow-800 text-xs italic mt-1 border border-yellow-100">
                                                    Obs: {item.observation}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 bg-gray-50 border-t mt-auto">
                                <button
                                    onClick={() => handleCompleteOrder(order.id)}
                                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg shadow transition-colors flex justify-center items-center gap-2"
                                >
                                    <CheckCircle size={20} />
                                    Concluir Pedido
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
