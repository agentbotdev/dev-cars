# 00 — Visión y Producto

## Qué es

**AgentBot Autos** es un servicio **todo-en-uno para agencias de autos** (usados, 0km y motos).
Combina tres productos troncales en una sola solución:

1. **Web pública integrada** — sitio de la agencia con catálogo dinámico, chatbot embebido,
   cotizador, favoritos y derivación a WhatsApp. Con branding de la agencia.
2. **Chatbot de WhatsApp** — agente IA que atiende, asesora, simula financiación, genera confianza
   y deriva al vendedor humano con todo el contexto.
3. **Software interno** — CRM + dashboard contable + catálogo replicable multi-plataforma + gestor
   de tareas + scoring por voz IA + variantes IA de fotos + métricas de TODO.

## La tesis (el corazón del producto)

> En cada interacción del proceso de venta hay un **GAP**: el vendedor que contesta tarde, el que
> graba el audio sin ganas, el que no manda la ficha técnica por fiaca, el que no personaliza la
> financiación al perfil del cliente, el que no tira 5 autos porque le da paja buscar. **Hoy nadie
> mide ese gap. Las agencias ni saben que existe.**

AgentBot Autos hace tres cosas con ese gap:
- **Lo cierra** con la mejor tecnología (bot 24/7, recursos de calidad automáticos, cotizaciones al instante).
- **Lo mide** en cada paso (procesos, KPIs, timelapse de todo).
- **Lo mejora** con el know-how de venta de Nacho y Sami hecho software.

Ese es el diferencial: no es "otro CRM genérico", es una **máquina de cerrar el gap de venta**
construida por gente que vivió el rubro de adentro.

## Para quién (cliente ideal)

Agencias **medianas con estructura propia** (no lotes chicos ni mega-concesionarias):
- 25 a 50 vehículos en stock (autos + motos)
- ~10 vendedores, 2 supervisores, 1 gerente
- 15 a 25 ventas mensuales
- Dueño facturando USD 15.000–20.000 de profit mensual
- Venden usados, 0km y motos (las tres líneas)
- Referencia mental: un escalón abajo de Feres (Córdoba); con estructura armada pero no mega.

## Qué da en cada área

- **Administración:** ahorra recursos/personal/tiempo. Contratos automáticos, scoring por voz,
  visibilidad financiera total en tiempo real.
- **Marketing:** potencia la medición, las campañas que funcionan, las imágenes/recursos visuales,
  la accesibilidad del catálogo, multiplica publicaciones de calidad (variantes IA), y construye
  perfiles de comprador para mejores decisiones de stock/inversión.
- **Ventas:** cierra el gap en cada paso — recursos de calidad que manda la IA (fichas, fotos,
  flyers, videos de entrega, PDFs), asesoramiento impecable de financiación, procesos medidos y
  mejorados por categorización de perfiles, KPIs y objetivos para todo, backup y medición de
  decisiones, recomendaciones. Cubre TODO de punta a punta.

## Qué NO es (por ahora)

- No es SaaS multi-tenant comercializado aún (pero **se diseña multi-tenant desde el día 1** para
  poder serlo sin reescribir — ver `02-arquitectura.md`).
- No incluye gestión de ads ni remarketing (Fase 4, futura).
- No incluye capacitación ni consultoría (extra futuro).

## Modelo comercial (resumen — detalle en `01-fases-y-alcance.md`)

- Enganche inicial: **USD 500** (web + catálogo replicable base).
- Total del producto: **USD 6.000** (3 fases).
- Mantenimiento: **USD 300/mes** en desarrollo, **USD 600/mes** en producción.

## El "Caballito de Troya" (estrategia de entrada)

El enganche se transforma en el **gancho comercial**: una web pública ÉPICA + catálogo replicable +
bot que deriva a WhatsApp. Es lo que se le muestra al cliente para que diga "esto lo quiero", y por
ahí entran las 3 fases. Es la **Tarea 2** de este proyecto (ver `.claude/prompts/TAREA-2-caballito-troya.md`).
