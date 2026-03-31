"use client";

import { useState } from "react";
import { AppFooter } from "@/components/AppFooter";
import { AppHeader } from "@/components/AppHeader";
import { AppSidebar } from "@/components/AppSidebar";
import { ProductForm } from "@/components/ProductForm";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Product } from "@/types/product";

type ProductFormData = {
  name: string;
  detail: string;
  price: string;
};

const initialFormData: ProductFormData = {
  name: "",
  detail: "",
  price: "",
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);

  const updateFormData = (field: keyof ProductFormData, value: string) => {
    setFormData((prevState) => ({ ...prevState, [field]: value }));
  };

  const handleAddProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedPrice = Number.parseFloat(formData.price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) return;

    const newProduct: Product = {
      id: crypto.randomUUID(),
      name: formData.name.trim(),
      detail: formData.detail.trim(),
      price: parsedPrice,
    };

    if (!newProduct.name || !newProduct.detail) return;

    setProducts((currentProducts) => [newProduct, ...currentProducts]);
    setFormData(initialFormData);
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px]">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AppHeader />

          <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-7 lg:px-10 lg:py-10">
            <div className="grid gap-7 xl:grid-cols-[minmax(350px,0.95fr)_minmax(0,1.35fr)]">
              <ProductForm
                formData={formData}
                onChange={updateFormData}
                onSubmit={handleAddProduct}
              />
              <ProductShowcase products={products} />
            </div>
          </main>

          <AppFooter />
        </div>
      </div>
    </div>
  );
}
