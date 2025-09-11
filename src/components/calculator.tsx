"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calculator,
  DollarSign,
  TrendingUp,
  Home,
  PieChart,
  Percent,
  ArrowUpDown,
  Plus,
  Minus,
  X,
  Divide,
  Equal,
} from "lucide-react";
import FinancialCalculator from "./financial-calculator";
import LoanSimulator from "./loan-simulator";
import BudgetCalculator from "./budget-calculator";
import AdvancedCalculator from "./advanced-calculator";

export default function CalculatorApp() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (
    firstValue: number,
    secondValue: number,
    operation: string
  ): number => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const ButtonGrid = () => (
    <div className="grid grid-cols-4 gap-2">
      <Button variant="outline" onClick={clear} className="col-span-2">
        C
      </Button>
      <Button variant="outline" onClick={() => performOperation("÷")}>
        <Divide className="h-4 w-4" />
      </Button>
      <Button variant="outline" onClick={() => performOperation("×")}>
        <X className="h-4 w-4" />
      </Button>

      <Button variant="outline" onClick={() => inputNumber("7")}>
        7
      </Button>
      <Button variant="outline" onClick={() => inputNumber("8")}>
        8
      </Button>
      <Button variant="outline" onClick={() => inputNumber("9")}>
        9
      </Button>
      <Button variant="outline" onClick={() => performOperation("-")}>
        <Minus className="h-4 w-4" />
      </Button>

      <Button variant="outline" onClick={() => inputNumber("4")}>
        4
      </Button>
      <Button variant="outline" onClick={() => inputNumber("5")}>
        5
      </Button>
      <Button variant="outline" onClick={() => inputNumber("6")}>
        6
      </Button>
      <Button variant="outline" onClick={() => performOperation("+")}>
        <Plus className="h-4 w-4" />
      </Button>

      <Button variant="outline" onClick={() => inputNumber("1")}>
        1
      </Button>
      <Button variant="outline" onClick={() => inputNumber("2")}>
        2
      </Button>
      <Button variant="outline" onClick={() => inputNumber("3")}>
        3
      </Button>
      <Button variant="outline" onClick={handleEquals} className="row-span-2">
        <Equal className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        onClick={() => inputNumber("0")}
        className="col-span-2"
      >
        0
      </Button>
      <Button variant="outline" onClick={inputDecimal}>
        .
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-foreground">
            Calculadora do Investidor
          </h1>
          <p className="mt-2 text-muted-foreground">
            Desenvolvida pela CVM - Comissão de Valores Mobiliários
          </p>
        </div>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Básica
            </TabsTrigger>
            <TabsTrigger value="financial" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Financeira
            </TabsTrigger>
            <TabsTrigger value="loans" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Financiamentos
            </TabsTrigger>
            <TabsTrigger value="budget" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Orçamento
            </TabsTrigger>
            <TabsTrigger value="advanced" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Avançado
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Calculadora Básica
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-lg border bg-muted p-4 text-right">
                    <div className="text-3xl font-mono">{display}</div>
                  </div>
                  <ButtonGrid />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="financial" className="mt-6">
            <FinancialCalculator />
          </TabsContent>

          <TabsContent value="loans" className="mt-6">
            <LoanSimulator />
          </TabsContent>

          <TabsContent value="budget" className="mt-6">
            <BudgetCalculator />
          </TabsContent>

          <TabsContent value="advanced" className="mt-6">
            <AdvancedCalculator />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
