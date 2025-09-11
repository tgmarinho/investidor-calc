"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  TrendingUp,
  Calculator,
  Percent,
  Plus,
  Minus,
  X,
  ArrowUpDown,
  DollarSign,
} from "lucide-react";

interface SuccessiveChange {
  id: string;
  value: number;
  percentage: number;
  type: "increase" | "decrease";
}

export default function AdvancedCalculator() {
  const [successiveChanges, setSuccessiveChanges] = useState<
    SuccessiveChange[]
  >([]);
  const [newChange, setNewChange] = useState({
    value: 0,
    percentage: 0,
    type: "increase" as "increase" | "decrease",
  });

  const [productValues, setProductValues] = useState<number[]>([]);
  const [newProductValue, setNewProductValue] = useState(0);

  const [compoundResult, setCompoundResult] = useState<number | null>(null);
  const [productResult, setProductResult] = useState<number | null>(null);

  // Adicionar mudança sucessiva
  const addSuccessiveChange = () => {
    if (newChange.value > 0 && newChange.percentage > 0) {
      const change: SuccessiveChange = {
        id: Date.now().toString(),
        ...newChange,
      };
      setSuccessiveChanges([...successiveChanges, change]);
      setNewChange({ value: 0, percentage: 0, type: "increase" });
    }
  };

  // Remover mudança sucessiva
  const removeSuccessiveChange = (id: string) => {
    setSuccessiveChanges(
      successiveChanges.filter((change) => change.id !== id)
    );
  };

  // Calcular acréscimos/descontos sucessivos
  const calculateSuccessiveChanges = () => {
    if (successiveChanges.length === 0) return;

    const firstChange = successiveChanges[0];
    if (!firstChange) return;

    let result = firstChange.value;

    for (let i = 1; i < successiveChanges.length; i++) {
      const change = successiveChanges[i];
      if (!change) continue;

      const multiplier =
        change.type === "increase"
          ? 1 + change.percentage / 100
          : 1 - change.percentage / 100;
      result *= multiplier;
    }

    setCompoundResult(result);
  };

  // Adicionar valor ao produtório
  const addProductValue = () => {
    if (newProductValue > 0) {
      setProductValues([...productValues, newProductValue]);
      setNewProductValue(0);
    }
  };

  // Remover valor do produtório
  const removeProductValue = (index: number) => {
    setProductValues(productValues.filter((_, i) => i !== index));
  };

  // Calcular produtório
  const calculateProduct = () => {
    if (productValues.length === 0) return;

    const result = productValues.reduce((acc, value) => acc * value, 1);
    setProductResult(result);
  };

  // Calcular índice de atualização de preços
  const calculatePriceIndex = () => {
    if (successiveChanges.length === 0) return;

    let index = 1;

    for (const change of successiveChanges) {
      const multiplier =
        change.type === "increase"
          ? 1 + change.percentage / 100
          : 1 - change.percentage / 100;
      index *= multiplier;
    }

    setCompoundResult(index);
  };

  const clearAll = () => {
    setSuccessiveChanges([]);
    setProductValues([]);
    setCompoundResult(null);
    setProductResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Acréscimos/Descontos Sucessivos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Percent className="h-5 w-5" />
            Acréscimos/Descontos Sucessivos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="change-value">Valor Inicial</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="change-value"
                    type="number"
                    placeholder="0"
                    value={newChange.value || ""}
                    onChange={(e) =>
                      setNewChange({
                        ...newChange,
                        value: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="change-percentage">Percentual (%)</Label>
                <div className="relative">
                  <Percent className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="change-percentage"
                    type="number"
                    step="0.01"
                    placeholder="0"
                    value={newChange.percentage || ""}
                    onChange={(e) =>
                      setNewChange({
                        ...newChange,
                        percentage: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tipo</Label>
                <div className="flex gap-2">
                  <Button
                    variant={
                      newChange.type === "increase" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setNewChange({ ...newChange, type: "increase" })
                    }
                    className="flex-1"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Acréscimo
                  </Button>
                  <Button
                    variant={
                      newChange.type === "decrease" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setNewChange({ ...newChange, type: "decrease" })
                    }
                    className="flex-1"
                  >
                    <Minus className="h-4 w-4 mr-1" />
                    Desconto
                  </Button>
                </div>
              </div>

              <div className="flex items-end">
                <Button onClick={addSuccessiveChange} className="w-full">
                  Adicionar
                </Button>
              </div>
            </div>

            {successiveChanges.length > 0 && (
              <div className="space-y-2">
                <Label>Mudanças Adicionadas:</Label>
                <div className="space-y-1">
                  {successiveChanges.map((change, index) => (
                    <div
                      key={change.id}
                      className="flex items-center justify-between p-2 border rounded"
                    >
                      <span className="text-sm">
                        {index === 0 ? "Valor inicial" : `Mudança ${index}`}: R${" "}
                        {change.value.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                        {index > 0 && (
                          <span
                            className={`ml-2 ${
                              change.type === "increase"
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {change.type === "increase" ? "+" : "-"}
                            {change.percentage}%
                          </span>
                        )}
                      </span>
                      {index > 0 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeSuccessiveChange(change.id)}
                          className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button onClick={calculateSuccessiveChanges}>
                <Calculator className="h-4 w-4 mr-2" />
                Calcular Resultado
              </Button>
              <Button onClick={calculatePriceIndex} variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Calcular Índice
              </Button>
            </div>

            {compoundResult !== null && (
              <div className="rounded-lg border bg-muted p-4 text-center">
                <div className="text-2xl font-mono font-bold">
                  R${" "}
                  {compoundResult.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {successiveChanges.length > 1
                    ? "Resultado Final"
                    : "Valor Inicial"}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Produtório de Fatores */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <X className="h-5 w-5" />
            Produtório de Fatores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="flex-1">
                <Label htmlFor="product-value">Valor</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="product-value"
                    type="number"
                    placeholder="0"
                    value={newProductValue || ""}
                    onChange={(e) =>
                      setNewProductValue(parseFloat(e.target.value) || 0)
                    }
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button onClick={addProductValue}>Adicionar</Button>
              </div>
            </div>

            {productValues.length > 0 && (
              <div className="space-y-2">
                <Label>Valores para Multiplicar:</Label>
                <div className="flex flex-wrap gap-2">
                  {productValues.map((value, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 border rounded"
                    >
                      <span className="text-sm font-mono">
                        {value.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeProductValue(index)}
                        className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Button onClick={calculateProduct} className="w-full">
              <Calculator className="h-4 w-4 mr-2" />
              Calcular Produtório
            </Button>

            {productResult !== null && (
              <div className="rounded-lg border bg-muted p-4 text-center">
                <div className="text-2xl font-mono font-bold">
                  {productResult.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Resultado do Produtório
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button onClick={clearAll} variant="outline">
          Limpar Tudo
        </Button>
      </div>
    </div>
  );
}
