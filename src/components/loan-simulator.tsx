"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Home,
  Calculator,
  DollarSign,
  Calendar,
  Percent,
  Table,
} from "lucide-react";

interface LoanParams {
  principal: number;
  rate: number;
  periods: number;
  method: "price" | "sac";
}

interface PaymentSchedule {
  period: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
}

export default function LoanSimulator() {
  const [params, setParams] = useState<LoanParams>({
    principal: 0,
    rate: 0,
    periods: 0,
    method: "price",
  });

  const [schedule, setSchedule] = useState<PaymentSchedule[]>([]);
  const [totalInterest, setTotalInterest] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const updateParam = (
    field: keyof LoanParams,
    value: string | "price" | "sac"
  ) => {
    setParams((prev) => ({
      ...prev,
      [field]:
        field === "method"
          ? (value as "price" | "sac")
          : parseFloat(value as string) || 0,
    }));
  };

  const calculatePrice = (
    principal: number,
    rate: number,
    periods: number
  ): number => {
    if (rate === 0) return principal / periods;
    const monthlyRate = rate / 100;
    return (
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, periods))) /
      (Math.pow(1 + monthlyRate, periods) - 1)
    );
  };

  const calculateSAC = (
    principal: number,
    rate: number,
    periods: number
  ): PaymentSchedule[] => {
    const monthlyRate = rate / 100;
    const principalPayment = principal / periods;
    const schedule: PaymentSchedule[] = [];
    let balance = principal;

    for (let i = 1; i <= periods; i++) {
      const interest = balance * monthlyRate;
      const payment = principalPayment + interest;
      balance -= principalPayment;

      schedule.push({
        period: i,
        payment: payment,
        interest: interest,
        principal: principalPayment,
        balance: Math.max(0, balance),
      });
    }

    return schedule;
  };

  const calculatePriceSchedule = (
    principal: number,
    rate: number,
    periods: number
  ): PaymentSchedule[] => {
    const monthlyRate = rate / 100;
    const payment = calculatePrice(principal, rate, periods);
    const schedule: PaymentSchedule[] = [];
    let balance = principal;

    for (let i = 1; i <= periods; i++) {
      const interest = balance * monthlyRate;
      const principalPayment = payment - interest;
      balance -= principalPayment;

      schedule.push({
        period: i,
        payment: payment,
        interest: interest,
        principal: principalPayment,
        balance: Math.max(0, balance),
      });
    }

    return schedule;
  };

  const calculateLoan = () => {
    if (params.principal <= 0 || params.periods <= 0) return;

    let newSchedule: PaymentSchedule[];

    if (params.method === "price") {
      newSchedule = calculatePriceSchedule(
        params.principal,
        params.rate,
        params.periods
      );
      setMonthlyPayment(
        calculatePrice(params.principal, params.rate, params.periods)
      );
    } else {
      newSchedule = calculateSAC(params.principal, params.rate, params.periods);
      // Para SAC, o pagamento varia, então mostramos o primeiro
      setMonthlyPayment(newSchedule[0]?.payment || 0);
    }

    setSchedule(newSchedule);

    const total = newSchedule.reduce(
      (sum, payment) => sum + payment.interest,
      0
    );
    setTotalInterest(total);
  };

  const clearAll = () => {
    setParams({
      principal: 0,
      rate: 0,
      periods: 0,
      method: "price",
    });
    setSchedule([]);
    setTotalInterest(0);
    setMonthlyPayment(0);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            Parâmetros do Financiamento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="principal">Valor Financiado</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="principal"
                  type="number"
                  placeholder="0"
                  value={params.principal || ""}
                  onChange={(e) => updateParam("principal", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Taxa de Juros (% a.m.)</Label>
              <div className="relative">
                <Percent className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="rate"
                  type="number"
                  step="0.01"
                  placeholder="0"
                  value={params.rate || ""}
                  onChange={(e) => updateParam("rate", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="periods">Número de Períodos</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="periods"
                  type="number"
                  placeholder="0"
                  value={params.periods || ""}
                  onChange={(e) => updateParam("periods", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="method">Sistema de Amortização</Label>
              <Select
                value={params.method}
                onValueChange={(value) => updateParam("method", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price">Price (Francês)</SelectItem>
                  <SelectItem value="sac">SAC (Constante)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <Button onClick={calculateLoan} className="flex-1">
              <Calculator className="h-4 w-4 mr-2" />
              Calcular
            </Button>
            <Button onClick={clearAll} variant="outline">
              Limpar
            </Button>
          </div>
        </CardContent>
      </Card>

      {schedule.length > 0 && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Table className="h-5 w-5" />
                Resumo do Financiamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-lg border bg-muted p-4 text-center">
                  <div className="text-sm text-muted-foreground">
                    Valor Financiado
                  </div>
                  <div className="text-2xl font-bold">
                    R${" "}
                    {params.principal.toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  <div className="text-sm text-muted-foreground">
                    {params.method === "price"
                      ? "Prestação Fixa"
                      : "1ª Prestação"}
                  </div>
                  <div className="text-2xl font-bold">
                    R${" "}
                    {monthlyPayment.toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  <div className="text-sm text-muted-foreground">
                    Total de Juros
                  </div>
                  <div className="text-2xl font-bold">
                    R${" "}
                    {totalInterest.toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Planilha de Pagamentos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Período</th>
                      <th className="text-right p-2">Pagamento</th>
                      <th className="text-right p-2">Juros</th>
                      <th className="text-right p-2">Amortização</th>
                      <th className="text-right p-2">Saldo Devedor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {schedule.map((payment) => (
                      <tr
                        key={payment.period}
                        className="border-b hover:bg-muted/50"
                      >
                        <td className="p-2">{payment.period}</td>
                        <td className="text-right p-2 font-mono">
                          R${" "}
                          {payment.payment.toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                          })}
                        </td>
                        <td className="text-right p-2 font-mono">
                          R${" "}
                          {payment.interest.toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                          })}
                        </td>
                        <td className="text-right p-2 font-mono">
                          R${" "}
                          {payment.principal.toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                          })}
                        </td>
                        <td className="text-right p-2 font-mono">
                          R${" "}
                          {payment.balance.toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
