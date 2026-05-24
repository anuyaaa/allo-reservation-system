"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
interface Product {
  inventoryId: string;
  productName: string;
  warehouseName: string;
  totalQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }

  async function reserveProduct(inventoryId: string) {
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          inventoryId,
          quantity: 1,
        }),
      });

      if (response.status === 409) {
        toast.error(
           "Sorry, stock is no longer available."
        );
        return;
      }

      const data = await response.json();

      window.location.href = `/reservation/${data.id}`;
    } catch (error) {
      console.error("Reservation failed");
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#A3B18A] text-3xl font-semibold text-black">
        Loading products...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#A3B18A] p-10">
      <h1 className="mb-10 text-5xl font-bold tracking-tight text-black">
        Allo Inventory Reservation System
      </h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.inventoryId}
            className="rounded-3xl bg-[#DAD7CD] p-7 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <h2 className="mb-5 text-3xl font-bold text-black">
              {product.productName}
            </h2>

            <div className="space-y-3 text-lg">
              <p className="text-black">
                <span className="font-semibold">
                  Warehouse:
                </span>{" "}
                {product.warehouseName}
              </p>

              <p className="text-black">
                <span className="font-semibold">
                  Total Stock:
                </span>{" "}
                {product.totalQuantity}
              </p>

              <p className="text-black">
                <span className="font-semibold">
                  Reserved:
                </span>{" "}
                {product.reservedQuantity}
              </p>

              <p className="text-[#588157] text-xl font-bold">
                Available: {product.availableQuantity}
              </p>
            </div>

            <button
              onClick={() =>
                reserveProduct(product.inventoryId)
              }
              className="mt-8 w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white transition duration-300 hover:bg-[#344E41]"
            >
              Reserve
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}