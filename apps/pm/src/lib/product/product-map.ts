/**
 * Mapa del PRODUCTO AgentBot Autos — curado de docs/00 y docs/01.
 * Estructura jerárquica: Áreas → Features → (cada feature tiene una simulación gráfica).
 * Datos puros (sin Node) → importable desde Client Components.
 */

/** Clave de la simulación gráfica a renderizar para cada feature. */
export type SimKey =
  | "web-publica"
  | "catalogo"
  | "replicacion"
  | "chat-web"
  | "favoritos"
  | "cotizador"
  | "tour-3d"
  | "postulate"
  | "contratos"
  | "scoring"
  | "dashboard"
  | "variantes-ia"
  | "metricas-mkt"
  | "crm"
  | "bot-whatsapp"
  | "chatwoot"
  | "tareas"
  | "metricas-ventas";

export interface ProductFeature {
  id: string;
  nombre: string;
  tagline: string;
  descripcion: string;
  /** Lo que hace, en bullets accionables. */
  detalles: string[];
  /** Pasos del proceso (para el mini-flow del detalle). */
  pasos?: string[];
  sim: SimKey;
  /** Estado de desarrollo de la feature. */
  estado: "listo" | "en_curso" | "planificado";
}

export interface ProductArea {
  id: string;
  nombre: string;
  fase: string;
  monto: string;
  /** Color de acento (token CSS de la paleta Apple). */
  accent: string;
  /** Nombre del icono lucide. */
  icon: string;
  resumen: string;
  /** Frase del GAP que cierra esta área. */
  gap: string;
  features: ProductFeature[];
}

export const PRODUCT_AREAS: ProductArea[] = [
  {
    id: "enganche",
    nombre: "Enganche · Caballito de Troya",
    fase: "Fase 0",
    monto: "USD 500",
    accent: "var(--color-teal)",
    icon: "Globe",
    resumen:
      "La web pública épica + catálogo replicable + bot que deriva a WhatsApp. El gancho comercial que abre la puerta a las 3 fases.",
    gap: "Cierra el gap de presencia y primer contacto: la agencia aparece pro, atiende 24/7 y captura cada lead.",
    features: [
      {
        id: "web-publica",
        nombre: "Web pública épica",
        tagline: "Sitio con branding de la agencia, SEO real",
        descripcion:
          "Sitio Next.js SSR con identidad de la agencia (logo, colores), indexable en Google, con preview en WhatsApp (OG tags) y mobile-first.",
        detalles: [
          "Branding por agencia (logo, colores, identidad)",
          "SEO real: cada vehículo con URL indexable + sitemap",
          "OG tags → preview lindo al compartir en WhatsApp",
          "Responsive / mobile-first",
        ],
        pasos: ["Branding", "Home + secciones", "SEO/OG", "Deploy"],
        sim: "web-publica",
        estado: "listo",
      },
      {
        id: "catalogo",
        nombre: "Catálogo dinámico",
        tagline: "Stock con ficha técnica completa",
        descripcion:
          "Listado de vehículos con filtros, ficha técnica completa por unidad (precio, km, estado, equipamiento) y galería.",
        detalles: [
          "Filtros por marca, precio, tipo, combustible",
          "Ficha técnica completa + equipamiento",
          "Galería de fotos + estado real del vehículo",
          "Gestión de estado: publicado / reservado / vendido",
        ],
        pasos: ["Cargar unidad", "Ficha completa", "Publicar", "Filtrar/Ver"],
        sim: "catalogo",
        estado: "listo",
      },
      {
        id: "replicacion-base",
        nombre: "Catálogo replicable",
        tagline: "Subís una vez, se publica en todos lados",
        descripcion:
          "El vehículo se carga una vez y se replica a portales: IG, FB, Marketplace, catálogo WhatsApp, ML, OLX, Alamaula.",
        detalles: [
          "Una carga → múltiples plataformas",
          "Instagram, Facebook, Marketplace, WhatsApp Business",
          "ML Autos, OLX, Alamaula (según API/semi-automatización)",
          "Despublica automático al vender",
        ],
        pasos: ["Cargar 1 vez", "Combinar ficha", "Replicar", "Trackear"],
        sim: "replicacion",
        estado: "planificado",
      },
      {
        id: "chat-web",
        nombre: "Chatbot web → WhatsApp",
        tagline: "Filtra, asesora y deriva con contexto",
        descripcion:
          "Un asistente en la web que filtra y asesora, y deriva a WhatsApp con un wa.link precargado con toda la info que ya dio el cliente.",
        detalles: [
          "Filtra y asesora en la web",
          "Transición animada a WhatsApp",
          "wa.link precargado con el contexto del cliente",
          "Cero fricción: el vendedor recibe todo masticado",
        ],
        pasos: ["Cliente pregunta", "Bot asesora", "Arma contexto", "→ WhatsApp"],
        sim: "chat-web",
        estado: "planificado",
      },
      {
        id: "favoritos",
        nombre: "Favoritos → WhatsApp",
        tagline: "El carrito de autos que termina en una charla",
        descripcion:
          "El cliente guarda autos favoritos y, al ir a WhatsApp, se mandan todos con su contexto. Botones a WhatsApp en todos lados.",
        detalles: [
          "Guardar varios autos como favoritos",
          "Al contactar, se mandan todos juntos",
          "Botones 'Ir a WhatsApp' en cada rincón",
          "Persistencia entre sesiones",
        ],
        pasos: ["Guardar autos", "Abrir favoritos", "Ir a WhatsApp", "Mandar todo"],
        sim: "favoritos",
        estado: "listo",
      },
      {
        id: "cotizador",
        nombre: "Cotizador exacto",
        tagline: "Contado, cuotas o entrega + cuotas",
        descripcion:
          "Cotizador dentro de cada unidad y global: contado, en cuotas, o % de entrega + resto en cuotas, con sistema francés.",
        detalles: [
          "Modalidades: contado / cuotas / mixto",
          "Sliders en vivo (anticipo, plazo)",
          "Cálculo con sistema francés",
          "Resultado → WhatsApp",
        ],
        pasos: ["Elegir auto", "Ajustar anticipo/plazo", "Ver cuota", "Cotizar"],
        sim: "cotizador",
        estado: "listo",
      },
      {
        id: "tour-3d",
        nombre: "Animaciones 3D",
        tagline: "Recorrido 360 de autos y de la agencia",
        descripcion:
          "Recorridos 360 de los vehículos y de la agencia, y animaciones del proceso de compra/venta/cotización/consignación.",
        detalles: [
          "Recorrido 360 de cada auto",
          "Tour 3D de la agencia",
          "Animación del proceso de compra/venta",
          "Transiciones futuristas (R3F + GSAP)",
        ],
        pasos: ["Capturar 360", "Montar viewer", "Integrar a ficha", "Animar"],
        sim: "tour-3d",
        estado: "planificado",
      },
      {
        id: "postulate",
        nombre: "Postulate para trabajar",
        tagline: "Reclutamiento desde la misma web",
        descripcion:
          "Sección para que potenciales vendedores se postulen, con su info derivada a WhatsApp del responsable.",
        detalles: [
          "Formulario de postulación",
          "Datos → WhatsApp del responsable",
          "Suma talento sin esfuerzo extra",
        ],
        pasos: ["Completar form", "Enviar", "→ WhatsApp RRHH"],
        sim: "postulate",
        estado: "listo",
      },
    ],
  },
  {
    id: "administracion",
    nombre: "Administración",
    fase: "Fase 1",
    monto: "USD 1.000",
    accent: "var(--color-blue)",
    icon: "Briefcase",
    resumen:
      "Contratos automáticos, scoring por voz con IA y dashboard contable en tiempo real. Ahorra recursos y da visibilidad total.",
    gap: "Cierra el gap administrativo: menos tiempo en papeleo, respaldo legal automático, y números reales al instante.",
    features: [
      {
        id: "contratos",
        nombre: "Contratos automatizados",
        tagline: "De la venta al PDF firmado, solo",
        descripcion:
          "Al cerrar una venta: toma datos de cliente + vehículo, completa la plantilla, genera PDF, lo envía y trackea la firma.",
        detalles: [
          "Datos del CRM → plantilla → PDF",
          "Envío por WhatsApp / email",
          "Estados: generado / enviado / firmado / cargado",
          "Vinculado a cliente y vehículo",
        ],
        pasos: ["Cierre de venta", "Generar PDF", "Enviar", "Firmar y archivar"],
        sim: "contratos",
        estado: "planificado",
      },
      {
        id: "scoring",
        nombre: "Scoring por voz IA",
        tagline: "Llamada de verificación automática",
        descripcion:
          "Un agente de voz IA (Retell) llama al cliente, hace el protocolo de verificación, graba, transcribe y da resultado.",
        detalles: [
          "Llamada automática con info precargada",
          "Protocolo: qué compró, cómo paga, garantía",
          "Graba + transcribe (Whisper)",
          "Resultado: Aprobado / Observaciones / Rechazado",
        ],
        pasos: ["Disparar llamada", "Protocolo IA", "Transcribir", "Resultado"],
        sim: "scoring",
        estado: "planificado",
      },
      {
        id: "dashboard",
        nombre: "Dashboard contable",
        tagline: "Visibilidad financiera en tiempo real",
        descripcion:
          "Stock, ventas, gastos y consolidado: margen neto real, costo por venta, ROI publicitario por vehículo. Para dueño y gerente.",
        detalles: [
          "Stock: costo, precio, margen, días en stock",
          "Ventas: ganancia bruta/neta, comisiones",
          "Gastos fijos y variables",
          "Top vehículos rentables + top vendedores",
        ],
        pasos: ["Cargar costos", "Registrar ventas", "Consolidar", "Decidir"],
        sim: "dashboard",
        estado: "planificado",
      },
    ],
  },
  {
    id: "marketing",
    nombre: "Marketing",
    fase: "Fase 2",
    monto: "USD 1.500",
    accent: "var(--color-purple)",
    icon: "Megaphone",
    resumen:
      "Catálogo replicable multi-plataforma, variantes IA de fotos y métricas de marketing. Multiplica publicaciones de calidad y mide lo que funciona.",
    gap: "Cierra el gap de difusión: más publicaciones, mejores fotos, y decisiones de stock basadas en datos de público.",
    features: [
      {
        id: "replicacion",
        nombre: "Replicación multi-plataforma",
        tagline: "Un vehículo, todas las vidrieras",
        descripcion:
          "Carga única que busca la ficha técnica del modelo en internet, la combina con los datos del vehículo y publica en todas las plataformas.",
        detalles: [
          "Carga única → ficha enriquecida automática",
          "Web, IG, FB, Marketplace, WhatsApp, portales",
          "Estado: publicado / pausado / vendido",
          "Despublica automático al vender",
        ],
        pasos: ["Subir fotos+datos", "Buscar ficha modelo", "Combinar", "Replicar"],
        sim: "replicacion",
        estado: "planificado",
      },
      {
        id: "variantes-ia",
        nombre: "Variantes IA de fotos",
        tagline: "De foto real a set profesional",
        descripcion:
          "Toma fotos reales y genera variantes profesionales (fondo negro/blanco, ambientadas, múltiples ángulos). Los defectos reales se mantienen.",
        detalles: [
          "~30 fotos por vehículo (3 sets de ~10)",
          "Estudio fondo negro / blanco / ambientadas",
          "Mantiene los defectos reales (foto honesta)",
          "Mide qué tipo de foto performa mejor",
        ],
        pasos: ["Foto real", "Generar variantes", "Set profesional", "Medir"],
        sim: "variantes-ia",
        estado: "planificado",
      },
      {
        id: "metricas-mkt",
        nombre: "Métricas de marketing",
        tagline: "ROI por vehículo y perfiles de comprador",
        descripcion:
          "Meta Ads (gasto, CPC, costo por lead, ROI por campaña), perfiles de público y rendimiento por plataforma y catálogo.",
        detalles: [
          "Meta Ads: gasto, CPC, costo por lead, ROI",
          "Perfil de comprador (edad + zona + tipo de auto)",
          "Rendimiento por plataforma",
          "Ranking vistos vs vendidos",
        ],
        pasos: ["Conectar Meta", "Recolectar", "Perfilar", "Optimizar"],
        sim: "metricas-mkt",
        estado: "planificado",
      },
    ],
  },
  {
    id: "ventas",
    nombre: "Ventas",
    fase: "Fase 3",
    monto: "USD 3.000",
    accent: "var(--color-green)",
    icon: "TrendingUp",
    resumen:
      "CRM completo, chatbot de WhatsApp, Chatwoot para vendedores, gestor de tareas y métricas de ventas. El corazón del cierre.",
    gap: "Cierra el gap de venta en cada paso: respuesta instantánea, asesoramiento impecable, derivación con contexto y todo medido.",
    features: [
      {
        id: "crm",
        nombre: "CRM completo",
        tagline: "Pipeline de 12 etapas con temperatura",
        descripcion:
          "Datos por lead/cliente, pipeline de 12 etapas, temperatura (frío→en cierre), seguimientos automáticos y asignación de vendedores.",
        detalles: [
          "Pipeline de 12 etapas (Nuevo → Cierre/Perdido)",
          "Temperatura: frío / tibio / caliente / en cierre",
          "Seguimientos y reactivación automáticos",
          "Asignación: round-robin / manual",
        ],
        pasos: ["Entra lead", "Califica", "Avanza etapas", "Cierra"],
        sim: "crm",
        estado: "planificado",
      },
      {
        id: "bot-whatsapp",
        nombre: "Chatbot de WhatsApp",
        tagline: "Asesor IA 24/7 con voz rioplatense",
        descripcion:
          "Agente IA completo: texto, fotos, audios (TTS rioplatense), catálogos, fichas PDF. Conoce stock, precios, financiación y deriva a humano.",
        detalles: [
          "Texto, fotos/álbumes, audios (TTS), documentos",
          "Procesa audios y fotos del cliente",
          "Busca stock, simula financiación, agenda visitas",
          "Flujo: bienvenida → indagación → asesora → deriva",
        ],
        pasos: ["Mensaje cliente", "Indaga", "Asesora", "Deriva a humano"],
        sim: "bot-whatsapp",
        estado: "planificado",
      },
      {
        id: "chatwoot",
        nombre: "WhatsApp de vendedores",
        tagline: "Chatwoot: el bot deriva con todo el contexto",
        descripcion:
          "Los vendedores trabajan en Chatwoot (no su WhatsApp personal). El bot deriva y la conversación aparece en la bandeja del vendedor con todo el historial.",
        detalles: [
          "Bandeja unificada por vendedor",
          "El bot deriva con historial completo",
          "Número oficial (no personal)",
          "Trazabilidad de la conversación",
        ],
        pasos: ["Bot atiende", "Detecta cierre", "Deriva", "Vendedor toma"],
        sim: "chatwoot",
        estado: "planificado",
      },
      {
        id: "tareas",
        nombre: "Gestor de tareas",
        tagline: "Automáticas (bot) + manuales (gerencia)",
        descripcion:
          "Tareas automáticas del bot y manuales de gerencia: tipo, asignado, cliente/vehículo, fecha, estado y resultado. Vista calendario + lista.",
        detalles: [
          "Tareas automáticas del bot + manuales",
          "Vinculadas a cliente / vehículo",
          "Vista calendario + lista",
          "Métricas de cumplimiento por vendedor",
        ],
        pasos: ["Se crea tarea", "Se asigna", "Se ejecuta", "Se mide"],
        sim: "tareas",
        estado: "planificado",
      },
      {
        id: "metricas-ventas",
        nombre: "Métricas de ventas",
        tagline: "Del bot, del vendedor y del pipeline",
        descripcion:
          "Métricas del chatbot (conversaciones, derivación), de vendedores (conversión, facturación) y de pipeline (funnel, motivos de pérdida).",
        detalles: [
          "Bot: conversaciones, tasa de respuesta, derivación",
          "Vendedores: conversión, facturación, comisiones",
          "Pipeline: funnel, velocidad, motivos de pérdida",
          "Cruzadas: bot+humano vs solo humano",
        ],
        pasos: ["Capturar eventos", "Agregar", "Visualizar funnel", "Accionar"],
        sim: "metricas-ventas",
        estado: "planificado",
      },
    ],
  },
];

export function getArea(id: string): ProductArea | undefined {
  return PRODUCT_AREAS.find((a) => a.id === id);
}
