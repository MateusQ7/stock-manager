"use client";

import { useState } from "react";
import { Package, LayoutDashboard, History, LogOut } from "lucide-react";
import { Product } from "@/shared/interfaces/product";
import { StockMovement } from "@/shared/interfaces/stockMovement";
import Login from "@/app/login/page";
import { Dashboard } from "@/app/dashboard/page";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductList } from "@/components/layout/ProductList";
import { StockHistory } from "@/components/layout/StockHistory";

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Arroz Branco",
    category: "Grãos",
    quantity: 50,
    unit: "kg",
    minStock: 20,
    price: 4.5,
    supplier: "Distribuidora ABC",
    lastUpdated: new Date("2025-10-28"),
  },
  {
    id: "2",
    name: "Feijão Preto",
    category: "Grãos",
    quantity: 15,
    unit: "kg",
    minStock: 25,
    price: 6.8,
    supplier: "Distribuidora ABC",
    lastUpdated: new Date("2025-10-27"),
  },
  {
    id: "3",
    name: "Óleo de Soja",
    category: "Óleos",
    quantity: 30,
    unit: "L",
    minStock: 15,
    price: 8.2,
    supplier: "Comercial XYZ",
    lastUpdated: new Date("2025-10-29"),
  },
  {
    id: "4",
    name: "Tomate",
    category: "Hortaliças",
    quantity: 8,
    unit: "kg",
    minStock: 10,
    price: 5.5,
    supplier: "Hortifruti Silva",
    lastUpdated: new Date("2025-10-30"),
  },
  {
    id: "5",
    name: "Cebola",
    category: "Hortaliças",
    quantity: 25,
    unit: "kg",
    minStock: 15,
    price: 3.2,
    supplier: "Hortifruti Silva",
    lastUpdated: new Date("2025-10-29"),
  },
  {
    id: "6",
    name: "Carne Bovina",
    category: "Carnes",
    quantity: 12,
    unit: "kg",
    minStock: 20,
    price: 28.5,
    supplier: "Açougue Central",
    lastUpdated: new Date("2025-10-30"),
  },
  {
    id: "7",
    name: "Frango",
    category: "Carnes",
    quantity: 18,
    unit: "kg",
    minStock: 15,
    price: 12.9,
    supplier: "Açougue Central",
    lastUpdated: new Date("2025-10-29"),
  },
  {
    id: "8",
    name: "Sal",
    category: "Temperos",
    quantity: 40,
    unit: "kg",
    minStock: 10,
    price: 1.5,
    supplier: "Distribuidora ABC",
    lastUpdated: new Date("2025-10-25"),
  },
];

const initialMovements: StockMovement[] = [
  {
    id: "1",
    productId: "1",
    productName: "Arroz Branco",
    type: "entrada",
    quantity: 50,
    reason: "Compra de estoque",
    date: new Date("2025-10-28"),
    user: "João Silva",
  },
  {
    id: "2",
    productId: "3",
    productName: "Óleo de Soja",
    type: "saida",
    quantity: 5,
    reason: "Uso na cozinha",
    date: new Date("2025-10-29"),
    user: "Maria Santos",
  },
  {
    id: "3",
    productId: "6",
    productName: "Carne Bovina",
    type: "saida",
    quantity: 8,
    reason: "Preparo de refeições",
    date: new Date("2025-10-30"),
    user: "Pedro Costa",
  },
];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [movements, setMovements] = useState<StockMovement[]>(initialMovements);

  const handleLogin = (username: string) => {
    setCurrentUser(username);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser("");
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const handleAddProduct = (product: Omit<Product, "id" | "lastUpdated">) => {
    const newProduct: Product = {
      ...product,
      id: String(Date.now()),
      lastUpdated: new Date(),
    };
    setProducts([...products, newProduct]);
  };

  const handleUpdateProduct = (id: string, updatedProduct: Partial<Product>) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, ...updatedProduct, lastUpdated: new Date() } : p
      )
    );
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    setMovements(movements.filter((m) => m.productId !== id));
  };

  const handleStockMovement = (
    productId: string,
    type: "entrada" | "saida",
    quantity: number,
    reason: string
  ) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const newQuantity =
      type === "entrada"
        ? product.quantity + quantity
        : product.quantity - quantity;

    if (newQuantity < 0) {
      alert("Quantidade insuficiente em estoque!");
      return;
    }

    handleUpdateProduct(productId, { quantity: newQuantity });

    const newMovement: StockMovement = {
      id: String(Date.now()),
      productId,
      productName: product.name,
      type,
      quantity,
      reason,
      date: new Date(),
      user: currentUser,
    };

    setMovements([newMovement, ...movements]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900">Sistema de Gestão de Estoque - Restaurante</h1>
              <p className="text-gray-600">Gerencie produtos e controle de estoque</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-gray-900">{currentUser}</p>
                <p className="text-gray-500">Usuário conectado</p>
              </div>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Produtos
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              Histórico
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard products={products} movements={movements} />
          </TabsContent>

          <TabsContent value="products">
            <ProductList
              products={products}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onStockMovement={handleStockMovement}
            />
          </TabsContent>

          <TabsContent value="history">
            <StockHistory movements={movements} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
