
import { Product, Topping, ProductSizeVariant, ProductSize } from '@/types';

export const FRUTAS: Topping[] = [
    { id: 'f1', name: 'Banana', price: 0, category: 'Frutas' },
    { id: 'f2', name: 'Morango', price: 0, category: 'Frutas' },
    { id: 'f3', name: 'Manga', price: 0, category: 'Frutas' },
    { id: 'f4', name: 'Uva', price: 0, category: 'Frutas' },
];

export const COMPLEMENTOS: Topping[] = [
    { id: 'c1', name: 'Ovomaltine', price: 0, category: 'Complementos' },
    { id: 'c2', name: 'Amendoim', price: 0, category: 'Complementos' },
    { id: 'c3', name: 'Canudo Wafer', price: 0, category: 'Complementos' },
    { id: 'c4', name: 'Granola', price: 0, category: 'Complementos' },
    { id: 'c5', name: 'Confete', price: 0, category: 'Complementos' },
    { id: 'c6', name: 'Leite em Pó', price: 0, category: 'Complementos' },
    { id: 'c7', name: 'Paçoca', price: 0, category: 'Complementos' },
    { id: 'c8', name: 'KitKat', price: 0, category: 'Complementos' },
    { id: 'c9', name: 'Chocoball', price: 0, category: 'Complementos' },
    { id: 'c10', name: 'Whey Protein', price: 6.99, category: 'Complementos' },
];

export const CREMOSOS: Topping[] = [
    { id: 'cr1', name: 'Mel', price: 0, category: 'Cremosos' },
    { id: 'cr2', name: 'Leite Condensado', price: 0, category: 'Cremosos' },
    { id: 'cr3', name: 'Nutella', price: 1.99, category: 'Cremosos' },
    { id: 'cr4', name: 'Galak', price: 1.99, category: 'Cremosos' },
];

export const BASES_SMOOTHIE: Topping[] = [
    { id: 'b1', name: 'Água', price: 0, category: 'Base' },
    { id: 'b2', name: 'Leite', price: 0.99, category: 'Base' },
    { id: 'b3', name: 'Água de Coco', price: 2.99, category: 'Base' },
];

export const PRODUCTS: Product[] = [
    {
        id: 'acai',
        name: 'Açaí',
        sizes: [
            { size: 'P', price: 24.99, maxFruits: 2, maxComplements: 2, maxCremes: 1, zeroSurcharge: 1.99 },
            { size: 'M', price: 34.99, maxFruits: 3, maxComplements: 3, maxCremes: 2, zeroSurcharge: 2.99 },
            { size: 'G', price: 44.99, maxFruits: 4, maxComplements: 4, maxCremes: 2, zeroSurcharge: 3.99 },
        ],
    },
    {
        id: 'smoothie',
        name: 'Smoothie',
        sizes: [
            { size: 'P', price: 21.99, maxFruits: 2, maxComplements: 2, maxCremes: 1, zeroSurcharge: 1.99 },
            { size: 'M', price: 26.99, maxFruits: 3, maxComplements: 3, maxCremes: 2, zeroSurcharge: 2.99 },
            { size: 'G', price: 31.99, maxFruits: 4, maxComplements: 4, maxCremes: 2, zeroSurcharge: 3.99 },
        ],
    },
    {
        id: 'vitaminas',
        name: 'Vitaminas',
        sizes: [
            { size: 'P', price: 14.99, maxFruits: 4, maxComplements: 0, maxCremes: 0 },
            { size: 'M', price: 19.99, maxFruits: 4, maxComplements: 0, maxCremes: 0 },
            { size: 'G', price: 24.99, maxFruits: 4, maxComplements: 0, maxCremes: 0 },
        ],
    },
];

export const BEBIDAS: Product[] = [
    {
        id: 'coca',
        name: 'Coca Cola',
        sizes: [{ size: 'Unico', price: 7.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
    {
        id: 'coca-zero',
        name: 'Coca Cola Zero',
        sizes: [{ size: 'Unico', price: 7.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
    {
        id: 'guarana',
        name: 'Guaraná',
        sizes: [{ size: 'Unico', price: 7.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
    {
        id: 'guarana-zero',
        name: 'Guaraná Zero',
        sizes: [{ size: 'Unico', price: 7.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
    {
        id: 'agua',
        name: 'Água',
        sizes: [{ size: 'Unico', price: 3.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
    {
        id: 'agua-gas',
        name: 'Água com Gás',
        sizes: [{ size: 'Unico', price: 4.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
    {
        id: 'agua-coco-garrafa',
        name: 'Água de Coco',
        sizes: [{ size: 'Unico', price: 11.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
    {
        id: 'jungle',
        name: 'Jungle',
        sizes: [{ size: 'Unico', price: 12.99, maxFruits: 0, maxComplements: 0, maxCremes: 0 }]
    },
];
