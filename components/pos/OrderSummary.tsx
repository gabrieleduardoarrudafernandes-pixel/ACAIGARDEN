"use client";

import { useOrder } from "@/context/OrderContext";
import { formatCurrency } from "@/lib/utils";
import { Trash2 } from "lucide-react";

export function OrderSummary() {
    const { currentOrderItems, customerName, setCustomerName, removeItem, total, clearOrder } = useOrder();

    const handleCheckout = async () => {
        if (!customerName) return alert("Por favor, insira o nome do cliente.");
        if (currentOrderItems.length === 0) return alert("O carrinho está vazio.");

        try {
            // Remove function before sending
            const itemsToSend = currentOrderItems.map(item => ({
                ...item,
                total: item.calculateTotal()
                // We drop the calculateTotal function implicitly by JSON.stringify (it ignores functions)
                // But it's safer to not rely on implicit behavior if we can avoid it.
                // Actually JSON.stringify() skips functions, so it's fine.
            }));

            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ customerName, items: itemsToSend, total })
            });

            if (res.ok) {
                alert("Pedido enviado com sucesso!");
                clearOrder();
            } else {
                const err = await res.json();
                alert("Erro ao enviar pedido: " + (err.error || "Desconhecido"));
            }
        } catch (e) {
            console.error(e);
            alert("Erro de conexão.");
        }
    };

    return (
        <aside className="w-[400px] bg-white border-l flex flex-col h-screen fixed right-0 top-0 shadow-2xl z-20">
            <div className="p-6 bg-purple-900 text-white shadow-lg">
                <h2 className="text-2xl font-bold">Resumo do Pedido</h2>
            </div>

            <div className="p-6 bg-gray-50 border-b">
                <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Nome do Cliente</label>
                <input
                    type="text"
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 text-lg p-3 border font-extrabold text-gray-900 placeholder:text-gray-500 placeholder:font-bold"
                    placeholder="Ex: Ana Carolina"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                />
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {currentOrderItems.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-xl border shadow-sm relative group">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="font-bold text-purple-900 text-lg">
                                    {item.productName}
                                    <span className="text-sm bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full ml-1">{item.size}</span>
                                    {item.isZero && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full ml-1">Zero Açúcar</span>}
                                </p>
                            </div>
                            <p className="font-bold text-green-700">{formatCurrency(item.calculateTotal())}</p>
                        </div>

                        <div className="text-sm text-gray-600 space-y-1">
                            {item.base && <p><span className="font-semibold">Base:</span> {item.base}</p>}

                            {item.selectedFruits.length > 0 && (
                                <p><span className="font-semibold">Frutas:</span> {item.selectedFruits.map(f => f.name).join(', ')}</p>
                            )}
                            {item.selectedComplements.length > 0 && (
                                <p><span className="font-semibold">Compl:</span> {item.selectedComplements.map(c => c.name).join(', ')}</p>
                            )}
                            {item.selectedCremes.length > 0 && (
                                <p><span className="font-semibold">Cremes:</span> {item.selectedCremes.map(c => c.name).join(', ')}</p>
                            )}
                            {item.observation && (
                                <p className="text-orange-600 italic mt-2 bg-orange-50 p-2 rounded">Obs: {item.observation}</p>
                            )}
                        </div>

                        <button
                            onClick={() => removeItem(item.id)}
                            className="absolute top-4 right-4 bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200 transition-colors"
                            title="Remover item"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                ))}
                {currentOrderItems.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <p>Nenhum item adicionado.</p>
                        <p className="text-sm">Selecione itens à esquerda.</p>
                    </div>
                )}
            </div>

            <div className="p-6 border-t bg-white">
                <div className="flex justify-between items-center text-2xl font-bold text-gray-900 mb-6">
                    <span>Total:</span>
                    <span className="text-green-600">{formatCurrency(total)}</span>
                </div>
                <button
                    onClick={handleCheckout}
                    disabled={!customerName || currentOrderItems.length === 0}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-green-900/20 transition-all active:scale-[0.98] text-lg uppercase tracking-wide"
                >
                    Finalizar Pedido
                </button>
            </div>
        </aside>
    );
}
