"use client";

import React, { createContext, useContext, useState } from 'react';
import { OrderItem } from '@/types';

interface OrderContextProps {
    currentOrderItems: OrderItem[];
    customerName: string;
    setCustomerName: (name: string) => void;
    addItem: (item: OrderItem) => void;
    removeItem: (itemId: string) => void;
    clearOrder: () => void;
    total: number;
}

const OrderContext = createContext<OrderContextProps | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentOrderItems, setCurrentOrderItems] = useState<OrderItem[]>([]);
    const [customerName, setCustomerName] = useState('');

    const addItem = (item: OrderItem) => {
        setCurrentOrderItems((prev) => [...prev, item]);
    };

    const removeItem = (itemId: string) => {
        setCurrentOrderItems((prev) => prev.filter((i) => i.id !== itemId));
    };

    const clearOrder = () => {
        setCurrentOrderItems([]);
        setCustomerName('');
    };

    const total = currentOrderItems.reduce((sum, item) => sum + item.calculateTotal(), 0);

    return (
        <OrderContext.Provider
            value={{
                currentOrderItems,
                customerName,
                setCustomerName,
                addItem,
                removeItem,
                clearOrder,
                total,
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export const useOrder = () => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error('useOrder must be used within an OrderProvider');
    }
    return context;
};
