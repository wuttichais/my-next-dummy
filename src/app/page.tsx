"use client";

import Image from "next/image";
import { useProducts } from "@/hooks/use-products";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Home() {
  const [skip, setSkip] = useState(0);
  const limit = 10;
  const { data, isLoading, isError } = useProducts(limit, skip);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg">Loading products...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-red-500">Failed to load products</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">DummyJSON Products</h1>
        <p className="mt-2 text-muted-foreground">
          Showing {data?.products.length} of {data?.total} products
        </p>
      </header>

      <main className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.products.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-1">{product.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">${product.price}</span>
                  <span className="text-sm text-muted-foreground">
                    Rating: {product.rating}/5
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            onClick={() => setSkip((prev) => Math.max(0, prev - limit))}
            disabled={skip === 0}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {Math.floor(skip / limit) + 1} of{" "}
            {Math.ceil((data?.total ?? 0) / limit)}
          </span>
          <Button
            variant="outline"
            onClick={() => setSkip((prev) => prev + limit)}
            disabled={skip + limit >= (data?.total ?? 0)}
          >
            Next
          </Button>
        </div>
      </main>
    </div>
  );
}
