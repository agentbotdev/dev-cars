# 05 — Modelo de Datos (propuesta v0, a validar)

> Esquema **multi-tenant** desde el día 1. Todo cuelga de `agencias`. RLS por `agencia_id` + por rol.
> Derivado del CRM viejo (mapeo `propiedad → vehiculo`) + entidades nuevas del blueprint.
> Tipos se generan con `supabase gen types`. Esto es la base para la 1ª migración.

## Patrón multi-tenant (regla universal)

- **Toda** tabla de negocio lleva `agencia_id UUID NOT NULL REFERENCES agencias(id)`.
- RLS habilitado en todas. Policy base:
  ```sql
  -- lectura/escritura solo dentro de la propia agencia
  using (agencia_id = (auth.jwt() ->> 'agencia_id')::uuid)
  ```
- Capas de rol encima (ej. un `vendedor` solo ve leads con `vendedor_asignado = auth.uid()`).

## Tablas core

### `agencias` (tenant)
`id UUID PK`, `nombre`, `slug` (para subdominio/URL), `logo_url`, `colores JSONB` (branding),
`whatsapp_principal`, `direccion`, `config JSONB` (financiación, comisiones %, integraciones),
`plan`, `activo`, timestamps.

### `profiles` (usuarios — extiende `auth.users`)
`id UUID PK = auth.users.id`, `agencia_id`, `nombre`, `rol` (CHECK: dueño / gerente_general /
gerente_area / supervisor / vendedor / marketing), `supervisor_id` (self-ref), `avatar_url`,
`telefono`, `activo`.

### `vehiculos` (la entidad central — mapea `propiedades`)
- **Identidad:** `id UUID PK`, `agencia_id`, `marca`, `modelo`, `version`, `anio`, `tipo`
  (sedan/hatchback/suv/pickup/coupe/utilitario/furgon/moto/otro), `tipo_operacion`
  (venta/permuta/consignacion), `estado` (publicado/reservado/señado/vendido/en_prep/pausado/baja).
- **Mecánica:** `kilometraje`, `combustible` (nafta/diesel/gnc/hibrido/electrico), `cilindrada`,
  `potencia_hp`, `caja` (manual/automatica/cvt), `traccion` (4x2/4x4/awd), `color`, `puertas`.
- **Equipamiento (booleans, estructura reusada de amenities):** `aire_acondicionado`, `abs`,
  `airbags`, `tapizado_cuero`, `techo_corredizo`, `camara_retroceso`, `sensores_estacionamiento`,
  `bluetooth`, `gps`, `pantalla_multimedia`, `llantas_aleacion`, `control_crucero`, `start_stop`...
- **Legal/estado:** `titulo_al_dia`, `verificacion_policial`, `deuda_patentes`, `apto_credito`,
  `unico_dueno`, `service_oficial`, `estado_general` (excelente/muy_bueno/bueno/regular).
- **Identificadores:** `patente`, `vin_chasis`, `motor_nro`, `external_id` (si hay sync de stock — NO como PK).
- **Precio:** `precio`, `moneda` (def USD), `acepta_permuta`, `precio_costo` (adquisición, solo dueño/gerente),
  `historial_precios JSONB`.
- **Marketing/portales:** `publicado_web`, `publicado_mercadolibre` + `link_`, `publicado_marketplace`,
  `publicado_olx`, `publicado_alamaula`, `publicado_ig`, `publicado_fb`, `publicado_wsp_catalog` (+links),
  `foto_portada_url`, `variantes_ia_fotos JSONB`, `tour_360_url`, `video_url`.
- **Gestión/analítica:** `dias_en_stock`, `fecha_publicacion`, `cargado_por`, `tomado_por` (consignación),
  `vistas`, `clics_whatsapp`, `consultas`, `leads_generados`.
- **Ubicación stock:** `sucursal_id` (no dirección — los autos no tienen domicilio).
- Timestamps + trigger `updated_at`.

### `fotos`
`id UUID PK`, `agencia_id`, `vehiculo_id`, `url`, `thumbnail_url`, `es_portada`, `orden`,
`es_variante_ia`, `tipo_variante` (real/estudio_negro/estudio_blanco/ambientada), timestamps.

### `leads` (reuso ~90% del CRM viejo)
`id UUID PK`, `agencia_id`, `nombre`, `telefono`, `whatsapp`, `email`, `ciudad`, `fuente`
(facebook/instagram/web/whatsapp/referido/portal/presencial), `utm_campaign`, `primer_mensaje`,
**preferencias:** `marca_buscada[]`, `modelo_buscado[]`, `combustible_buscado`, `presupuesto_max`,
`tipo_compra` (contado/financiado/permuta), `vehiculo_consulta_inicial_id`, `vehiculos_enviados_ids[]`,
**estado:** `temperatura` (frio/tibio/caliente/en_cierre/perdido/derivado/cerrado), `etapa` (pipeline 12),
`score` (0-100), **IA:** `intenciones_detectadas[]`, `sentimiento`, `recomendacion_ia`,
**asignación:** `vendedor_asignado`, `notas_internas`, `tags[]`, timestamps.

### `visitas` (test drives / visitas a la agencia — mapea `visitas`)
`id UUID PK`, `agencia_id`, `lead_id`, `vehiculo_id`, `vendedor_id`, `tipo` (visita/test_drive/llamada),
`fecha_hora`, `estado` (agendada/confirmada/realizada/cancelada/reprogramada), `notas`, `resultado`, timestamps.

### `cotizaciones`
`id UUID PK`, `agencia_id`, `lead_id`, `vehiculo_id`, `modalidad` (contado/cuotas/mixto),
`anticipo`, `monto_financiar`, `cantidad_cuotas`, `tasa`, `entidad`, `monto_cuota`, `total`,
`generada_por` (bot/web/vendedor), timestamps.

### `favoritos` (carrito de la web pública)
`id UUID PK`, `agencia_id`, `vehiculo_id`, `session_id` o `lead_id`, timestamps.
(El usuario web guarda autos → al ir a WhatsApp se mandan todos con contexto.)

### `operaciones` (ventas cerradas — para el dashboard contable)
`id UUID PK`, `agencia_id`, `vehiculo_id`, `lead_id`, `vendedor_id`, `precio_venta`, `precio_costo`,
`ganancia_bruta`, `metodo_pago`, `comision_vendedor`, `comision_supervisor`, `comision_gerente`,
`ganancia_neta`, `fecha`, `contrato_id`, `scoring_id`, timestamps.

### `gastos`
`id UUID PK`, `agencia_id`, `tipo` (fijo/variable), `categoria`, `descripcion`, `monto`, `vehiculo_id` (opcional),
`fecha`, timestamps.

### `tareas` (reescribir bien — en el CRM viejo era MOCK)
`id UUID PK`, `agencia_id`, `titulo`, `tipo` (llamada/visita/seguimiento/gestion), `vendedor_asignado`,
`lead_id` (opc), `vehiculo_id` (opc), `fecha_hora`, `estado` (pendiente/en_progreso/completada/cancelada/vencida),
`resultado`, `prioridad`, `creada_por` (bot/manual), timestamps.

### `contratos`
`id UUID PK`, `agencia_id`, `operacion_id`, `pdf_url`, `estado` (generado/enviado/firmado/cargado/vencido),
`datos JSONB`, `firma_metodo`, `firmado_at`, timestamps.

### `scoring_llamadas`
`id UUID PK`, `agencia_id`, `operacion_id`, `lead_id`, `audio_url`, `transcripcion`, `resultado`
(aprobado/observaciones/rechazado), `alertas JSONB`, `duracion`, timestamps.

### `conversaciones` / `mensajes` (historial del bot — crear de verdad, eran tablas fantasma)
`conversaciones`: `id`, `agencia_id`, `lead_id`, `canal` (whatsapp/web/messenger), `estado`, `vendedor_id`.
`mensajes`: `id`, `agencia_id`, `conversacion_id`, `rol` (cliente/bot/vendedor), `tipo` (texto/audio/foto/doc),
`contenido`, `media_url`, `created_at`.

### `publicaciones_portales` (tracking de replicación — crear de verdad)
`id UUID PK`, `agencia_id`, `vehiculo_id`, `portal`, `estado` (publicado/pausado/error), `link`,
`publicado_at`, `metricas JSONB`.

## Catálogo público y RLS
- La **web pública** lee `vehiculos` con `estado IN (publicado, reservado)` y `publicado_web = true`
  vía SSR (server-side, con una policy de lectura pública filtrada o un service role acotado).
- Los **datos sensibles** (`precio_costo`, márgenes, datos de clientes) NUNCA se exponen al público:
  se sirven solo en rutas autenticadas del CRM.

> ⚠️ Esto es **v0**. Se valida y refina en la 1ª migración real (Sprint 0). NO crear tablas que ningún
> service vaya a usar, y NO usar ninguna tabla que no esté en una migración (lección "tablas fantasma").
