export type ProductSize = 'P' | 'M' | 'G' | 'Unico';

export interface Topping {
    id: string;
    name: string;
    price: number;
    category: 'Frutas' | 'Complementos' | 'Cremosos' | 'Base' | 'Adicional';
    isExtra?: boolean;
}

export interface ToppingCategory {
    id: string;
    name: string;
    toppings: Topping[];
}

export interface ProductSizeVariant {
    size: ProductSize;
    price: number;
    maxFruits: number;
    maxComplements: number;
    maxCremes: number;
    zeroSurcharge?: number;
}

export interface Product {
    id: string;
    name: string;
    image?: string;
    sizes: ProductSizeVariant[];
}

export interface OrderItem {
    id: string;
    productName: string;
    size: ProductSize;
    basePrice: number;

    base?: string;
    basePriceExtra?: number;

    selectedFruits: Topping[];
    selectedComplements: Topping[];
    selectedCremes: Topping[];

    isZero?: boolean;
    zeroSurcharge?: number;

    observation?: string;

    calculateTotal: () => number;
}

export interface Order {
    id: string;
    customerName: string;
    items: OrderItem[];
    total: number;
    status: 'pending' | 'completed' | 'canceled';
    createdAt: Date;
}
