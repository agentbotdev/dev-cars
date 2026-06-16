# 03 — Objetivos y KPIs

La tesis del GAP, hecha métrica. Esto es lo que la PM App (Tarea 1) tiene que poder mostrar y trackear.

## A. Objetivos del PRODUCTO (qué tiene que lograr el software para la agencia)

| # | Objetivo | Cómo se mide (KPI) |
|---|---|---|
| O1 | Cerrar el gap de tiempo de respuesta | Tiempo 1ª respuesta (bot vs vendedor), % leads respondidos < 5 min |
| O2 | Aumentar volumen y calidad de publicaciones | Publicaciones por vehículo, plataformas activas, engagement por variante |
| O3 | Mejorar la conversión del embudo | Tasa de avance por etapa, conversión lead→venta, velocidad del pipeline |
| O4 | Dar visibilidad financiera real | Margen neto real, costo por venta, ROI publicitario por vehículo |
| O5 | Ahorrar recursos/personal/tiempo | Horas ahorradas (scoring, contratos, publicaciones automáticas) |
| O6 | Elevar la calidad de cada interacción | % interacciones con ficha+fotos+cotización completas, CSAT |
| O7 | Decisiones basadas en datos | Perfiles de comprador generados, recomendaciones de stock/inversión |

## B. Objetivos del NEGOCIO (AgentBot como empresa — Nacho + Sami)

| # | Objetivo | KPI |
|---|---|---|
| N1 | Cerrar el primer cliente piloto | Piloto firmado + enganche cobrado |
| N2 | Entregar las 3 fases con calidad | Fases entregadas a tiempo, bugs en prod, satisfacción del cliente |
| N3 | Validar el modelo para escalar a SaaS | Clientes activos, MRR de mantenimiento, costo de delivery por cliente |
| N4 | Demostrar ROI argumentable | Ventas atribuibles al sistema, ahorro demostrable |

## C. KPIs del proceso de venta (el GAP medido, paso por paso)

Cada uno es un "gap" que antes nadie medía:

| Etapa del proceso | Gap que se mide | KPI |
|---|---|---|
| Primer contacto | Demora en responder | Tiempo 1ª respuesta, % atendidos por bot 24/7 |
| Indagación | Calidad del perfilado | % leads con perfil completo (presupuesto, uso, financiación) |
| Asesoramiento | Calidad de recursos enviados | % con fotos de calidad + ficha técnica + comparativa |
| Financiación | Personalización | % con cotización personalizada al perfil; nº de simulaciones |
| Confianza | Prueba social entregada | % con referencias/testimonios enviados |
| Derivación | Calidad del traspaso | % derivaciones que cierran; tiempo bot→humano |
| Cierre | Eficiencia | Tiempo total a cierre (con bot vs sin bot); tasa de cierre por vendedor |
| Post-venta | Respaldo y control | % scoring aprobado; contratos firmados a tiempo |

## D. KPIs operativos del sistema

- **Bot:** conversaciones iniciadas/activas, tasa de respuesta, avance por etapa, tasa de derivación,
  tiempo promedio, mensajes por conversación, horarios pico, objeciones frecuentes, vehículos consultados vs vendidos.
- **Vendedores:** leads recibidos/atendidos, tiempo de respuesta, ventas cerradas, conversión, facturación,
  comisiones, tareas completadas vs pendientes/vencidas.
- **Marketing:** gasto, CPC, costo por lead, conversiones, ROI por campaña, costo por venta, leads por plataforma.
- **Catálogo:** vistas por vehículo, clics a WhatsApp, ranking vistos vs vendidos, días en stock.

## E. Objetivos del PROYECTO de desarrollo (para la PM App)

| # | Objetivo de desarrollo | Definición de "hecho" |
|---|---|---|
| D1 | Caballito de Troya en producción | Web pública desplegada, catálogo operativo, bot→WhatsApp andando, demostrable a clientes |
| D2 | Infra sana (Auth+RLS+multi-tenant) | Migraciones versionadas, RLS testeado, tipos generados |
| D3 | Fase 1 (Admin) entregada | Contratos + scoring + dashboard contable funcionando |
| D4 | Fase 2 (Marketing) entregada | Catálogo replicable + variantes IA + métricas ads |
| D5 | Fase 3 (Ventas) entregada | CRM + bot completo + Chatwoot + tareas + métricas |
| D6 | Sistema de calidad sostenido | Tests en lo crítico, handoffs al día, deuda técnica controlada |

> La **PM App (Tarea 1)** debe permitir trackear el avance de D1–D6, el roadmap (doc 04), y el backlog
> (`tareas/BACKLOG.md`), mostrando % de avance por fase, hitos cumplidos y dependencias.
