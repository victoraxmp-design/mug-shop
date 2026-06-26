export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSize {
  name: string;
  ml: number;
  priceModifier: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  category: string;
}

export interface CartCustomization {
  text: string;
  colorHex: string;
  colorName: string;
  sizeName: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customization: CartCustomization;
  cartId: string;
}
