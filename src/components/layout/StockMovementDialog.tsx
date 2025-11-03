import { Product } from "@/shared/interfaces/product";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowDown, ArrowUp } from "lucide-react";

interface StockMovementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
  onSave: (type: "entrada" | "saida", quantity: number, reason: string) => void;
}

export function StockMovementDialog({
  open,
  onOpenChange,
  product,
  onSave,
}: StockMovementDialogProps) {
  const [type, setType] = useState<"entrada" | "saida">("entrada");
  const [quantity, setQuantity] = useState(0);
  const [reason, setReason] = useState("");

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setType("entrada");
      setQuantity(0);
      setReason("");
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity <= 0) {
      alert("Quantidade deve ser maior que zero");
      return;
    }
    if (!reason.trim()) {
      alert("Por favor, informe o motivo da movimentação");
      return;
    }
    onSave(type, quantity, reason);
  };

  const estimatedStock =
    type === "entrada"
      ? product.quantity + quantity
      : product.quantity - quantity;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Movimentação de Estoque</DialogTitle>
          <DialogDescription>
            Registre entrada ou saída de estoque para {product.name}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="rounded-lg bg-gray-50 p-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-gray-500">Produto</p>
                  <p className="text-gray-900">{product.name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Estoque Atual</p>
                  <p className="text-gray-900">
                    {product.quantity} {product.unit}
                  </p>
                </div>
              </div>
            </div>

            <Tabs value={type} onValueChange={(v) => setType(v as "entrada" | "saida")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="entrada" className="flex items-center gap-2">
                  <ArrowUp className="h-4 w-4" />
                  Entrada
                </TabsTrigger>
                <TabsTrigger value="saida" className="flex items-center gap-2">
                  <ArrowDown className="h-4 w-4" />
                  Saída
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="grid gap-2">
              <Label htmlFor="quantity">Quantidade ({product.unit})</Label>
              <Input
                id="quantity"
                type="number"
                min="0.01"
                step="0.01"
                value={quantity || ""}
                onChange={(e) => setQuantity(parseFloat(e.target.value) || 0)}
                placeholder="0"
                required
              />
            </div>

            {quantity > 0 && (
              <div className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Estoque após movimentação:</span>
                  <span
                    className={
                      estimatedStock < 0
                        ? "text-red-600"
                        : estimatedStock <= product.minStock
                        ? "text-orange-600"
                        : "text-green-600"
                    }
                  >
                    {estimatedStock} {product.unit}
                  </span>
                </div>
                {estimatedStock < 0 && (
                  <p className="text-red-500 mt-2">
                    Quantidade insuficiente em estoque
                  </p>
                )}
                {estimatedStock >= 0 && estimatedStock <= product.minStock && (
                  <p className="text-orange-500 mt-2">
                    Atenção: Estoque ficará abaixo do mínimo
                  </p>
                )}
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="reason">Motivo da Movimentação</Label>
              <Textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={
                  type === "entrada"
                    ? "Ex: Compra de estoque, Devolução de fornecedor..."
                    : "Ex: Uso na cozinha, Venda, Descarte..."
                }
                rows={3}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={estimatedStock < 0}>
              Confirmar {type === "entrada" ? "Entrada" : "Saída"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
