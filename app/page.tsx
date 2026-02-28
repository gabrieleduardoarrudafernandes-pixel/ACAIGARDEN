"use client";

import { OrderSummary } from "@/components/pos/OrderSummary";
import ProductList from "@/components/pos/ProductList";

export default function Home() {
  return (
    <div className="flex h-full">
      {/* Main Content Area (Left/Center) */}
      <div className="flex-1 w-2/3 pr-[33%] min-h-screen relative z-10">
        <ProductList />
      </div>

      {/* Sidebar (Right) */}
      <OrderSummary />
    </div>
  );
}
