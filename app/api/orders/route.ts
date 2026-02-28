
import { NextResponse } from 'next/server';
import { Order } from '@/types';
import { getOrders, saveOrder, removeOrder } from '@/lib/db';
import { generateOrderPDF } from '@/lib/pdf-generator';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
    const orders = getOrders(); // Read from file
    return NextResponse.json(orders);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { customerName, items, total } = body;

        if (!customerName || !items || items.length === 0) {
            return NextResponse.json({ error: 'Invalid order data' }, { status: 400 });
        }

        const newOrder: Order = {
            id: uuidv4(),
            customerName,
            items,
            total,
            status: 'pending',
            createdAt: new Date()
        };

        // Save to DB
        saveOrder(newOrder);

        // Generate PDF
        try {
            await generateOrderPDF(newOrder);
        } catch (pdfError) {
            console.error("Error generating PDF:", pdfError);
            // We don't fail the order if PDF fails, but we log it.
            // Maybe return a warning?
        }

        return NextResponse.json(newOrder, { status: 201 });
    } catch (error) {
        console.error("Error creating order:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    // We expect ID in query param ?id=...
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
    }

    removeOrder(id);
    return NextResponse.json({ success: true });
}
