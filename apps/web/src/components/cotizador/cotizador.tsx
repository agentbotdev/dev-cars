"use client";

import { useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { cotizar, anticipoMinimo } from "@/lib/cotizador";
import { mensajeCotizacion } from "@/lib/whatsapp";
import { formatPrecio } from "@/lib/format";
import type { Vehiculo, Agencia } from "@/types";

export function Cotizador({
  vehiculo,
  agencia,
}: {
  vehiculo: Vehiculo;
  agencia: Agencia;
}) {
  const [modalidad, setModalidad] = useState<"contado" | "cuotas">("cuotas");
  const [planId, setPlanId] = useState(agencia.financiacion[0].id);
  const plan =
    agencia.financiacion.find((p) => p.id === planId) ?? agencia.financiacion[0];

  const minAnt = anticipoMinimo(vehiculo.precio, plan);
  const [anticipo, setAnticipo] = useState(minAnt);
  const [cuotas, setCuotas] = useState(
    plan.cuotas[Math.floor(plan.cuotas.length / 2)],
  );

  function handlePlan(id: string) {
    const p = agencia.financiacion.find((x) => x.id === id);
    if (!p) return;
    setPlanId(id);
    setAnticipo(anticipoMinimo(vehiculo.precio, p));
    setCuotas(p.cuotas[Math.floor(p.cuotas.length / 2)]);
  }

  const cot = useMemo(
    () =>
      cotizar({
        vehiculo,
        modalidad,
        plan,
        anticipo,
        cantidadCuotas: cuotas,
      }),
    [vehiculo, modalidad, plan, anticipo, cuotas],
  );

  const pctAnticipo = Math.round((anticipo / vehiculo.precio) * 100);
  const m = vehiculo.moneda;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h3 className="font-heading text-lg font-semibold">Cotizá tu compra</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Simulá cómo pagarla. Valores referenciales.
      </p>

      <Tabs
        value={modalidad}
        onValueChange={(v) => setModalidad(v as "contado" | "cuotas")}
        className="mt-4"
      >
        <TabsList className="w-full">
          <TabsTrigger value="cuotas">En cuotas</TabsTrigger>
          <TabsTrigger value="contado">Contado</TabsTrigger>
        </TabsList>

        <TabsContent value="cuotas" className="pt-5">
          {agencia.financiacion.length > 1 && (
            <div className="mb-5">
              <label className="mb-1.5 block text-sm font-medium">Plan</label>
              <Select value={planId} onValueChange={(v) => handlePlan(String(v))}>
                <SelectTrigger className="w-full">
                  <SelectValue>
                    {(v) => {
                      const p = agencia.financiacion.find((x) => x.id === v);
                      return p ? `${p.nombre} · ${p.entidad}` : "Plan";
                    }}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {agencia.financiacion.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.nombre} · {p.entidad}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium">Anticipo</label>
              <span className="font-mono text-sm">
                {formatPrecio(anticipo, m)}{" "}
                <span className="text-muted-foreground">({pctAnticipo}%)</span>
              </span>
            </div>
            <Slider
              value={[anticipo]}
              min={minAnt}
              max={vehiculo.precio}
              step={500}
              onValueChange={(v) =>
                setAnticipo(Array.isArray(v) ? v[0] : (v as number))
              }
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Mínimo {formatPrecio(minAnt, m)} ({Math.round(plan.anticipo_min_pct * 100)}%)
            </p>
          </div>

          <div className="mb-6">
            <label className="mb-1.5 block text-sm font-medium">Cuotas</label>
            <Select
              value={String(cuotas)}
              onValueChange={(v) => setCuotas(Number(v))}
            >
              <SelectTrigger className="w-full">
                <SelectValue>{(v) => `${v} cuotas`}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {plan.cuotas.map((c) => (
                  <SelectItem key={c} value={String(c)}>
                    {c} cuotas
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-xl bg-brand/5 p-4">
            <p className="text-sm text-muted-foreground">Cuota mensual estimada</p>
            <p className="font-mono text-3xl font-semibold text-brand">
              {formatPrecio(cot.montoCuota, m)}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-y-1.5 text-sm">
              <dt className="text-muted-foreground">A financiar</dt>
              <dd className="text-right font-mono">{formatPrecio(cot.montoFinanciar, m)}</dd>
              <dt className="text-muted-foreground">Cantidad</dt>
              <dd className="text-right font-mono">{cuotas} cuotas</dd>
              <dt className="text-muted-foreground">TNA referencial</dt>
              <dd className="text-right font-mono">{Math.round(plan.tasa_anual * 100)}%</dd>
              <dt className="text-muted-foreground">Total estimado</dt>
              <dd className="text-right font-mono">{formatPrecio(cot.totalFinanciado, m)}</dd>
            </dl>
          </div>
        </TabsContent>

        <TabsContent value="contado" className="pt-5">
          <div className="rounded-xl bg-brand/5 p-5 text-center">
            <p className="text-sm text-muted-foreground">Precio de contado</p>
            <p className="font-mono text-4xl font-semibold text-brand">
              {formatPrecio(vehiculo.precio, m)}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Pagando de contado conseguís el mejor precio. ¡Hacemos número!
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-5">
        <WhatsappButton
          numero={agencia.whatsapp}
          mensaje={mensajeCotizacion(agencia, vehiculo, cot)}
          label="Enviar cotización por WhatsApp"
          fullWidth
        />
      </div>
    </div>
  );
}
