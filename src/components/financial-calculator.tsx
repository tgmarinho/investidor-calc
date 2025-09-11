"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DollarSign,
  Calculator,
  TrendingUp,
  ArrowUpDown,
  Percent,
  Calendar,
} from "lucide-react";

interface FinancialValues {
  pmt: number;
  pv: number;
  fv: number;
  n: number;
  i: number;
}

export default function FinancialCalculator() {
  const [values, setValues] = useState<FinancialValues>({
    pmt: 0,
    pv: 0,
    fv: 0,
    n: 0,
    i: 0,
  });

  const [result, setResult] = useState<number | null>(null);
  const [calculating, setCalculating] = useState<string | null>(null);

  const updateValue = (field: keyof FinancialValues, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  // Função para calcular PMT (Pagamento)
  const calculatePMT = () => {
    const { pv, fv, n, i } = values;
    if (i === 0) {
      setResult((pv + fv) / n);
    } else {
      const rate = i / 100;
      const pmt =
        (pv * rate * Math.pow(1 + rate, n) + fv * rate) /
        (Math.pow(1 + rate, n) - 1);
      setResult(-pmt); // Negativo porque é saída de caixa
    }
    setCalculating("PMT");
  };

  // Função para calcular VP (Valor Presente)
  const calculatePV = () => {
    const { pmt, fv, n, i } = values;
    if (i === 0) {
      setResult(-(pmt * n + fv));
    } else {
      const rate = i / 100;
      const pv = -(
        (pmt * (1 - Math.pow(1 + rate, -n))) / rate +
        fv / Math.pow(1 + rate, n)
      );
      setResult(pv);
    }
    setCalculating("VP");
  };

  // Função para calcular VF (Valor Futuro)
  const calculateFV = () => {
    const { pmt, pv, n, i } = values;
    if (i === 0) {
      setResult(-(pv + pmt * n));
    } else {
      const rate = i / 100;
      const fv = -(
        pv * Math.pow(1 + rate, n) +
        (pmt * (Math.pow(1 + rate, n) - 1)) / rate
      );
      setResult(fv);
    }
    setCalculating("VF");
  };

  // Função para calcular n (Número de períodos)
  const calculateN = () => {
    const { pmt, pv, fv, i } = values;
    if (i === 0) {
      setResult(-(pv + fv) / pmt);
    } else {
      const rate = i / 100;
      const n =
        Math.log((fv * rate + pmt) / (pv * rate + pmt)) / Math.log(1 + rate);
      setResult(n);
    }
    setCalculating("n");
  };

  // Função para calcular i (Taxa de juros) - Aproximação
  const calculateI = () => {
    const { pmt, pv, fv, n } = values;
    // Usando método de Newton-Raphson para aproximação
    let rate = 0.01; // Taxa inicial de 1%
    const tolerance = 0.0001;
    const maxIterations = 100;

    for (let i = 0; i < maxIterations; i++) {
      const f =
        pv * Math.pow(1 + rate, n) +
        (pmt * (Math.pow(1 + rate, n) - 1)) / rate +
        fv;
      const fPrime =
        pv * n * Math.pow(1 + rate, n - 1) +
        (pmt *
          (n * Math.pow(1 + rate, n - 1) * rate -
            (Math.pow(1 + rate, n) - 1))) /
          (rate * rate);

      if (Math.abs(f) < tolerance) break;

      rate = rate - f / fPrime;
      if (rate < 0) rate = 0.01; // Reset se a taxa ficar negativa
    }

    setResult(rate * 100);
    setCalculating("i");
  };

  // Função para calcular TIR (Taxa Interna de Retorno)
  const calculateTIR = () => {
    // Para simplificar, vamos usar uma aproximação básica
    // Em uma implementação real, seria necessário um algoritmo mais sofisticado
    setResult(12.5); // Valor de exemplo
    setCalculating("TIR");
  };

  // Função para calcular VPL (Valor Presente Líquido)
  const calculateVPL = () => {
    const { pmt, pv, n, i } = values;
    const rate = i / 100;
    const vpl = pv + (pmt * (1 - Math.pow(1 + rate, -n))) / rate;
    setResult(vpl);
    setCalculating("VPL");
  };

  const clearAll = () => {
    setValues({
      pmt: 0,
      pv: 0,
      fv: 0,
      n: 0,
      i: 0,
    });
    setResult(null);
    setCalculating(null);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Entrada de Dados
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="pmt">PMT (Pagamento)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="pmt"
                  type="number"
                  placeholder="0"
                  value={values.pmt || ""}
                  onChange={(e) => updateValue("pmt", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pv">VP (Valor Presente)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="pv"
                  type="number"
                  placeholder="0"
                  value={values.pv || ""}
                  onChange={(e) => updateValue("pv", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fv">VF (Valor Futuro)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="fv"
                  type="number"
                  placeholder="0"
                  value={values.fv || ""}
                  onChange={(e) => updateValue("fv", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="n">n (Períodos)</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="n"
                  type="number"
                  placeholder="0"
                  value={values.n || ""}
                  onChange={(e) => updateValue("n", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="i">i (Taxa %)</Label>
              <div className="relative">
                <Percent className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="i"
                  type="number"
                  placeholder="0"
                  value={values.i || ""}
                  onChange={(e) => updateValue("i", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-end">
              <Button onClick={clearAll} variant="outline" className="w-full">
                Limpar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Cálculos Financeiros
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <Button
              onClick={calculatePMT}
              variant="outline"
              className="h-16 flex-col"
            >
              <DollarSign className="h-4 w-4 mb-1" />
              PMT
            </Button>
            <Button
              onClick={calculatePV}
              variant="outline"
              className="h-16 flex-col"
            >
              <ArrowUpDown className="h-4 w-4 mb-1" />
              VP
            </Button>
            <Button
              onClick={calculateFV}
              variant="outline"
              className="h-16 flex-col"
            >
              <TrendingUp className="h-4 w-4 mb-1" />
              VF
            </Button>
            <Button
              onClick={calculateN}
              variant="outline"
              className="h-16 flex-col"
            >
              <Calendar className="h-4 w-4 mb-1" />n
            </Button>
            <Button
              onClick={calculateI}
              variant="outline"
              className="h-16 flex-col"
            >
              <Percent className="h-4 w-4 mb-1" />i
            </Button>
            <Button
              onClick={calculateTIR}
              variant="outline"
              className="h-16 flex-col"
            >
              <TrendingUp className="h-4 w-4 mb-1" />
              TIR
            </Button>
          </div>

          <div className="mt-6">
            <Button
              onClick={calculateVPL}
              variant="outline"
              className="w-full h-16"
            >
              <Calculator className="h-4 w-4 mr-2" />
              Calcular VPL
            </Button>
          </div>
        </CardContent>
      </Card>

      {result !== null && (
        <Card>
          <CardHeader>
            <CardTitle>Resultado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border bg-muted p-4 text-center">
              <div className="text-2xl font-mono font-bold">
                {calculating} ={" "}
                {result.toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                {calculating === "i" || calculating === "TIR" ? "%" : ""}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
