# Decisiones PENDIENTES (confirmar con Nacho/Sami)

> Estas son las decisiones abiertas. Cada una tiene **mi recomendación por default** (para no bloquear).
> Mientras no se confirme lo contrario, el proyecto avanza con la recomendación marcada.
> Cuando se confirme una → moverla a un ADR en esta carpeta y actualizar acá.

| ID | Tema | Recomendación (default) | ¿Bloquea? | Estado |
|---|---|---|---|---|
| P-A | **Cliente piloto** | Conseguir piloto en paralelo; mientras tanto construir el Caballito con datos demo. El piloto define prioridades de fases. | No | 🟡 Abierto |
| P-B | **Multi-tenant** | SÍ desde el día 1 (`agencia_id` + RLS por tenant). Ya aplicado en arquitectura y modelo de datos. | No | 🟢 Aplicado, falta OK formal |
| P-C | **WhatsApp de vendedores** | **Híbrido:** bot en número oficial (WABA/Evolution) + vendedores como agentes en **Chatwoot sobre el mismo número oficial**. Baileys/QR con números personales SOLO si lo piden, asumiendo riesgo de ban (documentado). | Para Fase 3, no antes | 🔴 Abierto (decisión grande) |
| P-D | **Fork vs rebuild del CRM** | El Caballito (web pública) es **construcción nueva** (no forkea el CRM viejo). El CRM interno (Fase 3) **reusa patrones y código** de `america-crm-f869076`. | No | 🟡 Parcial |
| P-E | **Stack web (Next.js + separación)** | Web pública Next.js SSR + software interno aparte, una sola Supabase. **Validado por el pedido de web épica/SEO/3D.** | No | 🟢 Confirmado (implícito) |
| P-F | **Versión canónica del CRM viejo** | Hay 3 copias (`America Crdozo CRM ZIP`, `america-crm-f869076`, `america-crm-ce5c978`) y difieren. Para reuso de Fase 3, **abrir las 3 y elegir la mejor** (o que Nacho diga cuál corre en prod). | No (Tareas 1-2 son nuevas) | 🔴 Abierto |

## Decisiones técnicas a resolver en su sprint (no urgentes ahora)

| ID | Tema | Opciones | Cuándo se decide |
|---|---|---|---|
| T-1 | Firma digital de contratos | DocuSign vs firma por WhatsApp vs digital propia | Fase 1 (Admin) |
| T-2 | Proveedor de voz para scoring | Retell (1ª opción) vs alternativas | Fase 1 (Admin) |
| T-3 | Herramienta de variantes IA de fotos | Veo 3 vs Flux vs nano-banana vs otra | Fase 2 (Marketing) |
| T-4 | Viabilidad de API por portal | ML Autos (tiene API), OLX/Alamaula/grupos FB (probable semi-automatización n8n+browser) | Fase 2 / Caballito |
| T-5 | Template base de contratos | Lo provee la agencia vs genérico | Fase 1 (Admin) |
| T-6 | Tasas/entidades de financiación | Carga manual configurable por agencia (las APIs bancarias no suelen ser públicas) | Caballito / Fase 3 |

## Cómo se cierra una decisión
1. Nacho/Sami confirman.
2. Se crea `ADR-XXX-<tema>.md` con: contexto, opciones, decisión, consecuencias.
3. Se actualiza esta tabla (estado → ✅ + link al ADR) y se guarda en engram (type=decision).
