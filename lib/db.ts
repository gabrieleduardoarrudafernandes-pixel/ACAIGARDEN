
import fs from 'fs';
import path from 'path';
import { Order } from '@/types';

const DB_PATH = path.join(process.cwd(), 'orders.json');

export function getOrders(): Order[] {
    if (!fs.existsSync(DB_PATH)) {
        return [];
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    try {
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

export function saveOrder(order: Order) {
    const orders = getOrders();
    orders.push(order);
    fs.writeFileSync(DB_PATH, JSON.stringify(orders, null, 2));
}

export function removeOrder(orderId: string) {
    let orders = getOrders();
    orders = orders.filter(o => o.id !== orderId);
    fs.writeFileSync(DB_PATH, JSON.stringify(orders, null, 2));
}
