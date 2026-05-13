// Variant types
export type VariantType = 'color' | 'size';

export interface VariantOption {
  id: string;
  name: string;
  value: string;
  displayName: string;
}

// SKU (Stock Keeping Unit) - represents a specific combination of variants
export interface SKU {
  id: string;
  variantCombination: Record<VariantType, string>;
  price: number;
  stock: number;
}

// Product type
export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrice: number;
  variants: {
    color: VariantOption[];
    size: VariantOption[];
  };
  skus: SKU[];
}

// Cart item type
export interface CartItem {
  productId: string;
  skuId: string;
  quantity: number;
  price: number;
}

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

// Loading and error states
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface ProductState {
  product: Product | null;
  loadingState: LoadingState;
  error: string | null;
}
