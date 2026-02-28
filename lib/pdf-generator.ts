import jsPDF from 'jspdf';
import { applyPlugin } from 'jspdf-autotable';
import { Order, OrderItem } from '@/types';
import fs from 'fs';
import path from 'path';
import { formatCurrency } from './utils';
import { v4 as uuidv4 } from 'uuid';

// Apply the plugin to jsPDF
// @ts-ignore
applyPlugin(jsPDF);

// Augment jsPDF to include autoTable
declare module 'jspdf' {
    interface jsPDF {
        autoTable: (options: any) => jsPDF;
    }
}

export async function generateOrderPDF(order: Order) {
    const doc = new jsPDF();

    // Try to load logo
    try {
        const logoPath = path.join(process.cwd(), 'public', 'logo.png');
        if (fs.existsSync(logoPath)) {
            const logoData = fs.readFileSync(logoPath).toString('base64');
            // Assuming PNG, adjust format if needed. 
            // addImage(imageData, format, x, y, w, h)
            doc.addImage(logoData, 'PNG', 10, 10, 30, 30);
        }
    } catch (e) {
        console.error("Could not load logo for PDF", e);
    }

    // Header
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    // Adjust position to account for logo
    doc.text('Açaí Garden', 50, 25);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Pedido #' + order.id.slice(0, 6).toUpperCase(), 50, 32);
    doc.text(new Date().toLocaleString('pt-BR'), 50, 38);

    // Customer Info
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Cliente: ${order.customerName}`, 14, 55);

    // Table Items
    const tableBody = order.items.map(item => {
        const details = [
            item.isZero ? 'Açaí Zero Açúcar' : '',
            item.base ? `Base: ${item.base}` : '',
            item.selectedFruits.length ? `Frutas: ${item.selectedFruits.map(f => f.name).join(', ')}` : '',
            item.selectedComplements.length ? `Compl: ${item.selectedComplements.map(c => c.name).join(', ')}` : '',
            item.selectedCremes.length ? `Cremes: ${item.selectedCremes.map(c => c.name).join(', ')}` : '',
            item.observation ? `Obs: ${item.observation}` : ''
        ].filter(Boolean).join('\n');

        return [
            `${item.productName} (${item.size})\n${details}`,
            formatCurrency(item.calculateTotal ? item.calculateTotal() : (item as any).total || 0) // Handle both obj with func or raw data
        ];
    });

    doc.autoTable({
        startY: 60,
        head: [['Item / Detalhes', 'Valor']],
        body: tableBody,
        theme: 'grid',
        styles: { fontSize: 10, cellPadding: 2 },
        columnStyles: {
            0: { cellWidth: 140 }, // Width for details
            1: { cellWidth: 40, halign: 'right' }
        }
    });

    // Total
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`Total: ${formatCurrency(order.total)}`, 190, finalY, { align: 'right' });

    // Save to file
    // Format: Year-Month-Day_Hour-Minute-Second
    const now = new Date();
    const dateStr = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0');
    const timeStr = String(now.getHours()).padStart(2, '0') + '-' +
        String(now.getMinutes()).padStart(2, '0') + '-' +
        String(now.getSeconds()).padStart(2, '0');

    const sanitizedName = order.customerName.replace(/[^a-z0-9]/gi, '_');
    const fileName = `PEDIDO_${sanitizedName}_${dateStr}_${timeStr}.pdf`;

    const pedidosDir = path.join(process.cwd(), 'PEDIDOS');
    if (!fs.existsSync(pedidosDir)) {
        fs.mkdirSync(pedidosDir, { recursive: true });
    }

    const filePath = path.join(pedidosDir, fileName);
    const pdfBuffer = doc.output('arraybuffer');

    fs.writeFileSync(filePath, Buffer.from(pdfBuffer));

    return fileName;
}
