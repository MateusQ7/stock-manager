export interface StockMovement {
    id: string;
    productId: string;
    productName: string;
    type: "entrada" | "saida";
    quantity: number;
    reason: string;
    date: Date;
    user: string;
  }