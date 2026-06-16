# 01 — Fases y Alcance

Estructura de entrega y cobro. Cada fase es un entregable cerrado y cobrable.

| Momento | Monto | Entregable |
|---|---|---|
| Enganche | USD 500 | Web + catálogo replicable base (= **Caballito de Troya**) |
| Fase 1 — Administración | USD 1.000 | Contratos, Scoring por voz, Dashboard contable |
| Fase 2 — Marketing | USD 1.500 | Catálogo replicable multi-plataforma, Variantes IA, Métricas de ads |
| Fase 3 — Ventas | USD 3.000 | CRM, Chatbot WhatsApp, Chatwoot, Tareas, Métricas de ventas |
| **Total** | **USD 6.000** | Sistema completo |

Mantenimiento: USD 300/mes (dev) → USD 600/mes (prod). Costo-a-resultados (USD 4.000 x 20 ventas) = **stand-by**.

---

## FASE 0 — Enganche / Caballito de Troya (USD 500)

La pieza de entrada. **Es la Tarea 2.** Detalle completo en `.claude/prompts/TAREA-2-caballito-troya.md`.

- Web pública épica con branding de la agencia (logo, colores, identidad).
- Catálogo de vehículos dinámico (CRUD de stock, fotos, ficha técnica completa, precio, estado, km).
- Replicación del catálogo a portales (IG, FB, Marketplace, grupos FB, catálogo WhatsApp, ML, OLX, Alamaula, etc.).
- Chatbot web que filtra/asesora y **deriva a WhatsApp** con `wa.link` precargado con toda la info que ya dio el cliente.
- Botones "Ir a WhatsApp" en todos lados + favoritos/carrito → WhatsApp con los autos guardados.
- Cotizador exacto (contado / cuotas / % de entrega + resto en cuotas) dentro de cada unidad y global.
- Animaciones 3D futuristas (recorrido 360 de autos y de la agencia, proceso de compra/venta/cotización/consignación).
- Opción "Postulate para trabajar con nosotros".
- SEO real + responsive/mobile-first.

---

## FASE 1 — Administración (USD 1.000)

### 1.1 Contratos automatizados
Al cerrar una venta en el CRM: toma datos de cliente + vehículo → completa plantilla → genera PDF →
envía por WhatsApp/email → firma (mecanismo **PENDIENTE**: DocuSign / firma por WhatsApp / digital propia)
→ se carga al sistema vinculado a cliente y vehículo. Estados: generado / enviado / firmado / cargado / vencido.

### 1.2 Scoring — llamada de verificación con agente de voz IA
Práctica estándar del rubro, automatizada. Agente de voz (Retell como 1ª opción) llama al cliente con
la info de la venta precargada, hace el protocolo (qué compró, cómo paga, cuotas, firmó contrato,
garantía), valida contra los datos reales, graba, transcribe, y da resultado: **Aprobado / Con
observaciones / Rechazado** (alerta al gerente). Sirve como respaldo legal.

### 1.3 Dashboard contable / financiero
Visibilidad total en tiempo real para dueño/gerente:
- **Stock:** costo de adquisición (manual), precio publicado, margen potencial, días en stock, estado.
- **Ventas:** precio final, costo, ganancia bruta, comisiones (vendedor/supervisor/gerente, % configurable),
  ganancia neta, método de pago, fecha, cliente, vendedor.
- **Gastos:** fijos (sueldos, alquiler, servicios, impuestos, seguros, software) y variables (mecánico,
  traslados, documentación, publicidad). Carga manual.
- **Consolidado:** facturación, ganancia bruta/neta, margen %, costo promedio por vehículo, top 5 vehículos
  rentables, top 5 vendedores, alertas de gasto.
- **Costo publicitario por vehículo:** integración Meta Ads → ROI por vehículo, costo por lead, costo por venta.

---

## FASE 2 — Marketing (USD 1.500)

### 2.1 Catálogo replicable
Se sube el vehículo UNA vez → se publica en todas las plataformas. Carga: fotos + datos básicos →
el sistema busca la ficha técnica del modelo en internet → la combina con los datos del vehículo →
ficha completa. Replica a: web, Instagram, Facebook (página + Marketplace), catálogo WhatsApp Business,
portales (ML Autos, DeMotores, OLX, Alamaula, etc. — **viabilidad de API por portal, ver PENDIENTES**).
Gestión de estado: publicado / pausado / vendido (despublica automático al vender).

### 2.2 Variantes IA de fotos
Toma fotos reales → genera variantes profesionales (set fondo negro, fondo blanco, ambientadas, múltiples
ángulos). ~10 por set, ~3 sets = ~30 fotos por vehículo. **Los defectos reales se mantienen** (la foto
representa el estado real). Herramienta **PENDIENTE** (Veo 3 / Flux / nano-banana / alternativa). Mide qué
tipo de foto performa mejor.

### 2.3 Métricas de marketing
Meta Ads (gasto, CPC, costo por lead, conversiones, ROI por campaña, costo por venta). Perfiles de público
(edad + zona + género + tipo de vehículo = perfil de comprador). Rendimiento por plataforma y por catálogo
(vistas, clics a WhatsApp, engagement, ranking vistos vs vendidos).

---

## FASE 3 — Ventas (USD 3.000)

### 3.1 CRM completo
Datos por lead/cliente, pipeline de 12 etapas (Nuevo → ... → Cierre / Perdido), temperatura
(frío/tibio/caliente/en cierre), seguimientos automáticos, reactivación, asignación de vendedores
(round-robin / manual / reasignación).

### 3.2 Chatbot de WhatsApp
Agente IA completo: texto, fotos/álbumes, audios (TTS rioplatense), catálogos WhatsApp, documentos (fichas
PDF), ubicación, links. Procesa audios (speech-to-text) y fotos del cliente. Conoce stock, fichas, precios,
financiación, info de la agencia, garantías. Herramientas: buscar vehículos, disponibilidad en tiempo real,
simular financiación, agendar visitas/llamadas, derivar a humano, enviar referencias/testimonios. Flujo:
bienvenida → indagación → asesoramiento → financiación → confianza → derivación.

### 3.3 WhatsApp de vendedores (Chatwoot)
Vendedores trabajan en Chatwoot (no su WhatsApp personal). El bot deriva → la conversación aparece en la
bandeja del vendedor asignado con todo el historial y contexto. **Arquitectura de números = PENDIENTE**
(Baileys/QR vs WABA oficial multi-agente — ver PENDIENTES).

### 3.4 Gestor de tareas
Tareas automáticas (del bot) + manuales (gerentes/supervisores). Tipo, asignado, cliente/vehículo vinculado,
fecha, estado, resultado, prioridad. Vista calendario + lista. Métricas de cumplimiento por vendedor.

### 3.5 Métricas de ventas
Del chatbot (conversaciones, tasa de respuesta, avance por etapa, derivación, objeciones), de vendedores
(leads, tiempo de respuesta, conversión, facturación, comisiones, tareas), de pipeline (funnel, velocidad,
motivos de pérdida) y cruzadas (bot+humano vs solo humano).

---

## Roles y permisos
Dueño / Gerente general / Gerente de área / Supervisor / Vendedor / Marketing. Jerárquico, adaptable por
agencia. Detalle de permisos en `05-modelo-de-datos.md`.

## Futuro (no incluido en las 3 fases)
- Fase 4: gestión de Ads + remarketing.
- Conversión a SaaS multi-tenant comercializado.
- Capacitación a la agencia.
- Captación en frío de usados (scraper estilo Yacoub adaptado a autos — ver PENDIENTES, alto potencial).
