"use client";

import { useState, useEffect } from "react";
import { Product, SKU, LoadingState } from "@/types";
import { fetchProductDetails, addToCart, findSKUByVariants } from "@/lib/mockData";
import ProductImage from "@/components/ProductImage";
import ProductInfo from "@/components/ProductInfo";
import VariantSelector from "@/components/VariantSelector";
import QuantitySelector from "@/components/QuantitySelector";
import AddToCartButton from "@/components/AddToCartButton";
import CartBadge from "@/components/CartBadge";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";

export default function ProductDetailPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [cartCount, setCartCount] = useState<number>(0);
  const [isAddingToCart, setIsAddingToCart] = useState<boolean>(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState<boolean>(false);

  // Get current SKU based on selected variants
  const currentSKU: SKU | undefined = product
    ? findSKUByVariants(product.skus, selectedColor, selectedSize)
    : undefined;

  // Check if current combination is out of stock
  const isOutOfStock = currentSKU?.stock === 0;

  // Fetch product on mount
  useEffect(() => {
    const loadProduct = async () => {
      setLoadingState("loading");
      setError(null);
      
      try {
        const data = await fetchProductDetails("prod-001");
        setProduct(data);
        
        // Set default selections to first available options
        const firstColor = data.variants.color[0].value;
        const firstSize = data.variants.size[0].value;
        setSelectedColor(firstColor);
        setSelectedSize(firstSize);
        
        setLoadingState("success");
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        setLoadingState("error");
      }
    };

    loadProduct();
  }, []);

  // Reset quantity when variant changes
  useEffect(() => {
    setQuantity(1);
  }, [selectedColor, selectedSize]);

  // Handle add to cart
  const handleAddToCart = async () => {
    if (!product || !currentSKU || isOutOfStock) return;

    setIsAddingToCart(true);
    setError(null);

    try {
      const result = await addToCart(product.id, currentSKU.id, quantity);
      setCartCount(prevCount => prevCount + result.cartCount);
      setShowSuccessMessage(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add to cart");
    } finally {
      setIsAddingToCart(false);
    }
  };

  // Handle quantity change
  const handleQuantityChange = (newQuantity: number) => {
    const maxQuantity = currentSKU?.stock || 1;
    if (newQuantity >= 1 && newQuantity <= maxQuantity) {
      setQuantity(newQuantity);
    }
  };

  // Render loading state
  if (loadingState === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  // Render error state
  if (loadingState === "error") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <ErrorMessage message={error || "Failed to load product"} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  // Render product page
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with cart badge */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">E-Commerce Store</h1>
          <CartBadge count={cartCount} />
        </div>
      </header>

      {/* Success message toast */}
      {showSuccessMessage && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          Added to cart successfully!
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <ErrorMessage message={error} />
        </div>
      )}

      {/* Main content */}
      {product && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Image */}
            <ProductImage src={product.image} alt={product.name} />

            {/* Product Info */}
            <div className="space-y-6">
              <ProductInfo
                name={product.name}
                description={product.description}
                price={currentSKU?.price || product.basePrice}
                stock={currentSKU?.stock || 0}
                isOutOfStock={isOutOfStock}
              />

              {/* Variant Selectors */}
              <div className="space-y-4">
                <VariantSelector
                  label="Color"
                  options={product.variants.color}
                  selectedValue={selectedColor}
                  onChange={setSelectedColor}
                  disabled={isAddingToCart}
                />

                <VariantSelector
                  label="Size"
                  options={product.variants.size}
                  selectedValue={selectedSize}
                  onChange={setSelectedSize}
                  disabled={isAddingToCart}
                />
              </div>

              {/* Quantity Selector */}
              {!isOutOfStock && (
                <QuantitySelector
                  quantity={quantity}
                  maxQuantity={currentSKU?.stock || 1}
                  onChange={handleQuantityChange}
                  disabled={isAddingToCart}
                />
              )}

              {/* Add to Cart Button */}
              <AddToCartButton
                onClick={handleAddToCart}
                disabled={isOutOfStock || isAddingToCart}
                isLoading={isAddingToCart}
                isOutOfStock={isOutOfStock}
              />
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
