import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'website');

const GLOBAL_BASES = [
  'Cotimax',
  'software de cotizaciones',
  'software para cotizar',
  'sistema de cotizaciones',
  'programa de cotizaciones',
  'cotizador',
  'cotizador en línea',
  'cotizador online',
  'software de presupuestos',
  'sistema de presupuestos',
  'presupuestos',
  'estimaciones',
  'propuestas comerciales',
  'cotización',
  'cotizacion',
  'cotizaciones',
  'cotizaciones en PDF',
  'descargar cotización',
  'descargar cotizacion',
  'imprimir cotización',
  'imprimir cotizacion',
  'previsualizar PDF',
  'generar PDF de cotización',
  'generar PDF de cotizacion',
  'control de costos',
  'costos y precios',
  'costo unitario',
  'costo base',
  'costo base automático',
  'cálculo de costo',
  'calculo de costo',
  'utilidad',
  'utilidades',
  'calcular utilidad',
  'calcular utilidades',
  'margen',
  'margen de ganancia',
  'rentabilidad',
  'ganancias',
  'flujo económico',
  'flujo economico',
  'flujo de efectivo',
  'entradas y salidas de dinero',
  'control financiero',
  'economía del negocio',
  'economia del negocio',
  'tablas de resultados',
  'dashboard',
  'analítica',
  'analitica',
  'métricas',
  'metricas',
  'indicadores',
  'KPI',
  'clientes',
  'registro de clientes',
  'base de datos de clientes',
  'proveedores',
  'registro de proveedores',
  'materiales',
  'registro de materiales',
  'insumos',
  'consumibles',
  'productos',
  'servicios',
  'catálogo de productos',
  'catalogo de productos',
  'catálogo de servicios',
  'catalogo de servicios',
  'registro de productos',
  'registro de servicios',
  'ingresos',
  'registro de ingresos',
  'ventas',
  'registro de ventas',
  'gastos',
  'egresos',
  'registro de gastos',
  'registro de egresos',
  'categorías',
  'categorias',
  'recordatorios',
  'seguimiento',
];

const GLOBAL_MODIFIERS = [
  'en México',
  'para México',
  'para negocios',
  'para PyMEs',
  'para pymes',
  'para freelancers',
  'para consultores',
  'para contratistas',
  'para talleres',
  'para empresas',
  'para equipos',
  'en la nube',
  'en línea',
  'online',
  'con PDF',
  'con descarga de PDF',
  'con impresión de PDF',
  'con utilidad',
  'con utilidades',
  'con margen',
  'con margen de ganancia',
  'con rentabilidad',
  'con flujo de efectivo',
  'con flujo económico',
  'con entradas y salidas',
  'con control financiero',
  'con control de ingresos y gastos',
  'con control de egresos',
  'con tablas de resultados',
  'con dashboard',
  'con analítica',
  'con reportes',
  'sin Excel',
  'sin hojas de cálculo',
  'para servicios',
  'para productos',
  'para servicios y productos',
  'para obra',
  'para construcción',
  'para remodelación',
  'para mantenimiento',
];

const FOCUS = {
  inicio: [
    'software para cotizaciones Cotimax',
    'software para cotizar rápido',
    'cotizaciones profesionales',
    'cotizar con utilidad real',
    'control de operación',
  ],
  precio: [
    'precio Cotimax',
    'planes Cotimax',
    'plan Starter',
    'plan Pro',
    'plan Empresa',
    'suscripción mensual',
    'MXN',
    'asientos',
    '2 a 50 usuarios',
    'cambiar plan',
    'cancelar suscripción',
    'administrar suscripción',
    'Stripe',
  ],
  'como-funciona': [
    'cómo funciona Cotimax',
    'cómo cotizar',
    'cómo calcular utilidad',
    'cómo registrar materiales',
    'cómo controlar ingresos y gastos',
    'pasos para cotizar',
  ],
  productos: [
    'módulos Cotimax',
    'funcionalidades Cotimax',
    'clientes materiales cotizaciones ingresos gastos',
    'software para administrar negocio',
  ],
  clientes: [
    'módulo de clientes',
    'CRM para cotizaciones',
    'seguimiento de clientes',
    'historial por cliente',
  ],
  proveedores: [
    'módulo de proveedores',
    'control de proveedores',
    'compras por proveedor',
    'gastos por proveedor',
  ],
  'productos-servicios': [
    'módulo de productos y servicios',
    'catálogo reusable',
    'componentes',
    'costeo por componentes',
  ],
  materiales: [
    'módulo de materiales',
    'costo unitario por material',
    'insumos y consumibles',
    'stock',
  ],
  cotizaciones: [
    'módulo de cotizaciones',
    'cotizaciones en PDF',
    'estatus de cotización',
    'seguimiento de cotizaciones',
  ],
  ingresos: [
    'módulo de ingresos',
    'registro de ventas',
    'métodos de pago',
    'fuente de ingreso',
  ],
  gastos: [
    'módulo de gastos',
    'egresos',
    'categorías de gasto',
    'proveedor (opcional)',
  ],
  recordatorios: [
    'módulo de recordatorios',
    'seguimiento de ventas',
    'pendientes',
    'agenda',
  ],
  analitica: [
    'módulo de analítica',
    'dashboard financiero',
    'métricas de rentabilidad',
    'tablas de resultados',
  ],
};

function makeKeywords(pageId) {
  const focusBases = FOCUS[pageId] ?? [];
  const bases = [...GLOBAL_BASES, ...focusBases];
  const modifiers = GLOBAL_MODIFIERS;

  const set = new Set();
  for (const base of bases) set.add(base);

  for (const base of bases) {
    for (const mod of modifiers) {
      set.add(`${base} ${mod}`);
      set.add(`${base} para ${mod.replace(/^para /, '').replace(/^en /, '').replace(/^con /, '').trim()}`);
      if (set.size >= 1400) break;
    }
    if (set.size >= 1400) break;
  }

  const arr = Array.from(set);
  // Ensure deterministic order while staying “natural-ish”
  arr.sort((a, b) => a.localeCompare(b, 'es'));

  // Guarantee minimum 1100 keywords (page request says 1000+)
  return arr.slice(0, Math.max(1100, arr.length)).join(', ');
}

function updateFile(filePath) {
  const abs = path.resolve(ROOT, filePath);
  const original = fs.readFileSync(abs, 'utf8');
  let updated = original;

  updated = updated.replace(/<!-- SEO_BLOB:([a-z0-9-]+) -->/g, (_m, pageId) => {
    const blob = makeKeywords(pageId);
    return `<p class="seo-blob">${blob}</p>`;
  });

  if (updated !== original) fs.writeFileSync(abs, updated, 'utf8');
}

const files = [
  'index.html',
  'precio.html',
  'como-funciona.html',
  'productos/productos.html',
  'productos/clientes.html',
  'productos/proveedores.html',
  'productos/productos-servicios.html',
  'productos/materiales.html',
  'productos/cotizaciones.html',
  'productos/ingresos.html',
  'productos/gastos.html',
  'productos/recordatorios.html',
  'productos/analitica.html',
];

for (const f of files) updateFile(f);
console.log('SEO blobs generated:', files.length);
