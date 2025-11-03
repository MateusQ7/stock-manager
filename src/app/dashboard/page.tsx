import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/shared/interfaces/product";
import { StockMovement } from "@/shared/interfaces/stockMovement";
import { Package, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DashboardProps {
  products: Product[];
  movements: StockMovement[];
}

export function Dashboard({ products, movements }: DashboardProps) {
  const totalProducts = products.length;
  const lowStockProducts = products.filter((p) => p.quantity <= p.minStock);
  const totalValue = products.reduce((sum, p) => sum + p.quantity * p.price, 0);

  const recentMovements = movements.slice(0, 5);
  const todayMovements = movements.filter(
    (m) => m.date.toDateString() === new Date().toDateString()
  );

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="space-y-6">
      {lowStockProducts.length > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Atenção: Produtos com estoque baixo</AlertTitle>
          <AlertDescription>
            {lowStockProducts.length} produto(s) precisam de reposição urgente.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-gray-600">Total de Produtos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{totalProducts}</div>
            <p className="text-gray-500">itens cadastrados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-gray-600">Estoque Baixo</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{lowStockProducts.length}</div>
            <p className="text-gray-500">produtos necessitam reposição</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-gray-600">Valor Total</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">
              {totalValue.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </div>
            <p className="text-gray-500">em estoque</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-gray-600">Movimentações Hoje</CardTitle>
            <TrendingDown className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{todayMovements.length}</div>
            <p className="text-gray-500">registros</p>
          </CardContent>
        </Card>
      </div>

      {lowStockProducts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Produtos Necessitando Reposição</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0"
                >
                  <div className="flex-1">
                    <p className="text-gray-900">{product.name}</p>
                    <p className="text-gray-500">{product.category}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        product.quantity === 0
                          ? "destructive"
                          : product.quantity < product.minStock / 2
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {product.quantity} {product.unit}
                    </Badge>
                    <p className="text-gray-500">
                      Min: {product.minStock} {product.unit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Movimentações Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentMovements.length === 0 ? (
                <p className="text-gray-500">Nenhuma movimentação registrada</p>
              ) : (
                recentMovements.map((movement) => (
                  <div
                    key={movement.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-gray-900">{movement.productName}</p>
                      <p className="text-gray-500">{movement.reason}</p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          movement.type === "entrada" ? "default" : "secondary"
                        }
                      >
                        {movement.type === "entrada" ? "+" : "-"}
                        {movement.quantity}
                      </Badge>
                      <p className="text-gray-500">
                        {movement.date.toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Produtos por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categories.map((category) => {
                const categoryProducts = products.filter(
                  (p) => p.category === category
                );
                const categoryValue = categoryProducts.reduce(
                  (sum, p) => sum + p.quantity * p.price,
                  0
                );
                return (
                  <div
                    key={category}
                    className="flex items-center justify-between border-b pb-3 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-gray-900">{category}</p>
                      <p className="text-gray-500">
                        {categoryProducts.length} produtos
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-900">
                        {categoryValue.toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
