import { Product, SKU } from "@/types";

// Mock product data
export const mockProduct: Product = {
  id: "prod-001",
  name: "Allium Wool Shift Dress",
  description: "A study in simplicity and scale, this wool dress is punctuated by oversized allium blooms that rise with sculptural precision. The streamlined shape and sleeveless cut offer a modern counterpoint to the natural beauty of the print.",
  image: "https://m.media-amazon.com/images/I/61kkfYZU2FL._AC_UL750_FMwebp_QL65_.jpg",
  basePrice: 299.99,
  variants: {
    color: [
      { id: "color-1", name: "color", value: "black", displayName: "White" },
      { id: "color-2", name: "color", value: "white", displayName: "Black" },
      { id: "color-3", name: "color", value: "blue", displayName: "Blue" },
    ],
    size: [
      { id: "size-1", name: "size", value: "s", displayName: "S" },
      { id: "size-2", name: "size", value: "m", displayName: "M" },
    ],
  },
  skus: [
    { id: "sku-001", variantCombination: { color: "black", size: "s" }, price: 299.99, stock: 15 },
    { id: "sku-002", variantCombination: { color: "black", size: "m" }, price: 349.99, stock: 8 },
    { id: "sku-003", variantCombination: { color: "white", size: "s" }, price: 299.99, stock: 20 },
    { id: "sku-004", variantCombination: { color: "white", size: "m" }, price: 349.99, stock: 5 },
    { id: "sku-005", variantCombination: { color: "blue", size: "s" }, price: 299.99, stock: 0 },
    { id: "sku-006", variantCombination: { color: "blue", size: "m" }, price: 349.99, stock: 12 },
  ],
};

// Mock API: Get product details
export async function fetchProductDetails(productId: string): Promise<Product> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  // Simulate random API error (10% chance)
  if (Math.random() < 0.1) {
    throw new Error("Failed to fetch product details. Please try again.");
  }
  
  return mockProduct;
}

// Mock API: Add to cart
export async function addToCart(
  productId: string,
  skuId: string,
  quantity: number
): Promise<{ success: boolean; cartCount: number }> {
  // Simulate random API error (5% chance)
  if (Math.random() < 0.05) {
    throw new Error("Failed to add item to cart. Please try again.");
  }
  
  return { success: true, cartCount: quantity };
}

// Helper function to find SKU by variant combination
export function findSKUByVariants(
  skus: SKU[],
  color: string,
  size: string
): SKU | undefined {
  return skus.find(
    (sku) =>
      sku.variantCombination.color === color && sku.variantCombination.size === size
  );
}
