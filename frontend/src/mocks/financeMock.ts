import type { AnalisisFinancieroRequest, AnalisisFinancieroResponse, CategoriaGasto } from '../types/finance';

function clasificarMock(descripcion: string): CategoriaGasto {
  const texto = descripcion.toLowerCase();
  if (texto.includes('super') || texto.includes('comida') || texto.includes('restaurante')) return 'Alimentación';
  if (texto.includes('uber') || texto.includes('bencina') || texto.includes('combustible') || texto.includes('metro')) return 'Transporte';
  if (texto.includes('farmacia') || texto.includes('medico') || texto.includes('salud')) return 'Salud';
  if (texto.includes('arriendo') || texto.includes('alquiler') || texto.includes('hipoteca')) return 'Vivienda';
  if (texto.includes('curso') || texto.includes('universidad') || texto.includes('libro')) return 'Educación';
  if (texto.includes('netflix') || texto.includes('cine') || texto.includes('juego')) return 'Ocio';
  if (texto.includes('luz') || texto.includes('agua') || texto.includes('internet')) return 'Servicios';
  return 'Otros';
}

export function generarRespuestaMock(payload: AnalisisFinancieroRequest): AnalisisFinancieroResponse {
  const clasificadas = payload.transacciones.map((t) => ({
    ...t,
    categoria: clasificarMock(t.descripcion),
    confianza: 0.91,
  }));

  const totalGastos = clasificadas.reduce((acc, item) => acc + item.monto, 0);
  const agrupado = new Map<CategoriaGasto, number>();

  clasificadas.forEach((t) => {
    agrupado.set(t.categoria, (agrupado.get(t.categoria) || 0) + t.monto);
  });

  const resumen_gastos = Array.from(agrupado.entries()).map(([categoria, total]) => ({
    categoria,
    total,
    porcentaje_ingreso: payload.ingreso_mensual > 0 ? Number(((total / payload.ingreso_mensual) * 100).toFixed(1)) : 0,
  }));

  const ratioGasto = payload.ingreso_mensual > 0 ? totalGastos / payload.ingreso_mensual : 1;
  const perfil_financiero =
    ratioGasto > 0.85 || payload.nivel_endeudamiento > 40
      ? 'En riesgo'
      : ratioGasto > 0.65 || payload.frecuencia_ahorro === 'Nunca'
      ? 'En observación'
      : 'Saludable';

  return {
    perfil_financiero,
    probabilidad: 0.88,
    total_gastos: totalGastos,
    balance_mensual: payload.ingreso_mensual - totalGastos,
    resumen_gastos,
    transacciones_clasificadas: clasificadas,
    recomendaciones: [
      'Mantén tus gastos fijos por debajo del 50% de tus ingresos mensuales.',
      'Automatiza un ahorro mensual mínimo del 10% antes de realizar gastos variables.',
      'Revisa suscripciones y gastos en categoría Ocio para liberar flujo de caja.',
    ],
  };
}