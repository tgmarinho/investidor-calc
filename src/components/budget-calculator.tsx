"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  PieChart,
  Plus,
  Minus,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calculator,
} from "lucide-react";

interface BudgetItem {
  id: string;
  name: string;
  amount: number;
  type: "revenue" | "expense";
  category: string;
}

interface Category {
  id: string;
  name: string;
  type: "revenue" | "expense";
}

export default function BudgetCalculator() {
  const [items, setItems] = useState<BudgetItem[]>([]);
  const [newItem, setNewItem] = useState({
    name: "",
    amount: 0,
    type: "revenue" as "revenue" | "expense",
    category: "",
  });

  const categories: Category[] = [
    { id: "salary", name: "Salário", type: "revenue" },
    { id: "freelance", name: "Freelance", type: "revenue" },
    { id: "investments", name: "Investimentos", type: "revenue" },
    { id: "other_revenue", name: "Outras Receitas", type: "revenue" },
    { id: "housing", name: "Moradia", type: "expense" },
    { id: "food", name: "Alimentação", type: "expense" },
    { id: "transport", name: "Transporte", type: "expense" },
    { id: "health", name: "Saúde", type: "expense" },
    { id: "education", name: "Educação", type: "expense" },
    { id: "entertainment", name: "Entretenimento", type: "expense" },
    { id: "other_expense", name: "Outras Despesas", type: "expense" },
  ];

  const addItem = () => {
    if (newItem.name && newItem.amount > 0 && newItem.category) {
      const item: BudgetItem = {
        id: Date.now().toString(),
        ...newItem,
      };
      setItems([...items, item]);
      setNewItem({ name: "", amount: 0, type: "revenue", category: "" });
    }
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (
    id: string,
    field: keyof BudgetItem,
    value: string | number
  ) => {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const getTotalRevenue = () => {
    return items
      .filter((item) => item.type === "revenue")
      .reduce((sum, item) => sum + item.amount, 0);
  };

  const getTotalExpenses = () => {
    return items
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.amount, 0);
  };

  const getBalance = () => {
    return getTotalRevenue() - getTotalExpenses();
  };

  const getItemsByCategory = (categoryId: string) => {
    return items.filter((item) => item.category === categoryId);
  };

  const getCategoryTotal = (categoryId: string) => {
    return getItemsByCategory(categoryId).reduce(
      (sum, item) => sum + item.amount,
      0
    );
  };

  const revenueCategories = categories.filter((cat) => cat.type === "revenue");
  const expenseCategories = categories.filter((cat) => cat.type === "expense");

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChart className="h-5 w-5" />
            Adicionar Item ao Orçamento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="item-name">Nome do Item</Label>
              <Input
                id="item-name"
                placeholder="Ex: Salário, Aluguel..."
                value={newItem.name}
                onChange={(e) =>
                  setNewItem({ ...newItem, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="item-amount">Valor</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="item-amount"
                  type="number"
                  placeholder="0"
                  value={newItem.amount || ""}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      amount: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="item-type">Tipo</Label>
              <div className="flex gap-2">
                <Button
                  variant={newItem.type === "revenue" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNewItem({ ...newItem, type: "revenue" })}
                  className="flex-1"
                >
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Receita
                </Button>
                <Button
                  variant={newItem.type === "expense" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNewItem({ ...newItem, type: "expense" })}
                  className="flex-1"
                >
                  <TrendingDown className="h-4 w-4 mr-1" />
                  Despesa
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="item-category">Categoria</Label>
              <select
                id="item-category"
                value={newItem.category}
                onChange={(e) =>
                  setNewItem({ ...newItem, category: e.target.value })
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Selecione...</option>
                {categories
                  .filter((cat) => cat.type === newItem.type)
                  .map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            <Button onClick={addItem} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Item
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <TrendingUp className="h-5 w-5" />
              Receitas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueCategories.map((category) => {
                const categoryItems = getItemsByCategory(category.id);
                const total = getCategoryTotal(category.id);

                if (categoryItems.length === 0) return null;

                return (
                  <div key={category.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{category.name}</span>
                      <span className="font-mono text-green-600">
                        R${" "}
                        {total.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {categoryItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center text-sm text-muted-foreground"
                        >
                          <span>{item.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono">
                              R${" "}
                              {item.amount.toLocaleString("pt-BR", {
                                minimumFractionDigits: 2,
                              })}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeItem(item.id)}
                              className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <TrendingDown className="h-5 w-5" />
              Despesas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expenseCategories.map((category) => {
                const categoryItems = getItemsByCategory(category.id);
                const total = getCategoryTotal(category.id);

                if (categoryItems.length === 0) return null;

                return (
                  <div key={category.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{category.name}</span>
                      <span className="font-mono text-red-600">
                        R${" "}
                        {total.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {categoryItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center text-sm text-muted-foreground"
                        >
                          <span>{item.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono">
                              R${" "}
                              {item.amount.toLocaleString("pt-BR", {
                                minimumFractionDigits: 2,
                              })}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeItem(item.id)}
                              className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Resumo do Orçamento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border bg-green-50 dark:bg-green-950 p-4 text-center">
              <div className="text-sm text-green-600 dark:text-green-400">
                Total de Receitas
              </div>
              <div className="text-2xl font-bold text-green-700 dark:text-green-300">
                R${" "}
                {getTotalRevenue().toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                })}
              </div>
            </div>
            <div className="rounded-lg border bg-red-50 dark:bg-red-950 p-4 text-center">
              <div className="text-sm text-red-600 dark:text-red-400">
                Total de Despesas
              </div>
              <div className="text-2xl font-bold text-red-700 dark:text-red-300">
                R${" "}
                {getTotalExpenses().toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                })}
              </div>
            </div>
            <div
              className={`rounded-lg border p-4 text-center ${
                getBalance() >= 0
                  ? "bg-green-50 dark:bg-green-950"
                  : "bg-red-50 dark:bg-red-950"
              }`}
            >
              <div
                className={`text-sm ${
                  getBalance() >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                Saldo
              </div>
              <div
                className={`text-2xl font-bold ${
                  getBalance() >= 0
                    ? "text-green-700 dark:text-green-300"
                    : "text-red-700 dark:text-red-300"
                }`}
              >
                R${" "}
                {getBalance().toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
