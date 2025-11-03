export interface Product {
    id: string;
    name: string;
    category: string;
    quantity: number;
    unit: string;
    minStock: number;
    price: number;
    supplier: string;
    lastUpdated: Date;
  }