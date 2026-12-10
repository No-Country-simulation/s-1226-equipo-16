export type CategoriaGasto =
  | 'Alimentación'
  | 'Transporte'
  | 'Salud'
  | 'Vivienda'
  | 'Educación'
  | 'Ocio'
  | 'Servicios'
  | 'Otros';

export type PerfilFinanciero = 'Saludable' | 'En observación' | 'En riesgo';

export interface TransaccionInput {
  id?: string;
  descripcion: string;
  monto: number;
}

export interface AnalisisFinancieroRequest {
  ingreso_mensual: number;
  nivel_endeudamiento: number;
  frecuencia_ahorro: 'Nunca' | 'Ocasional' | 'Mensual';
  transacciones: TransaccionInput[];
}

export interface TransaccionClasificada extends TransaccionInput {
  categoria: CategoriaGasto;
  confianza: number;
}

export interface ResumenCategoria {
  categoria: CategoriaGasto;
  total: number;
  porcentaje_ingreso: number;
}

export interface AnalisisFinancieroResponse {
  perfil_financiero: PerfilFinanciero;
  probabilidad: number;
  total_gastos: number;
  balance_mensual: number;
  resumen_gastos: ResumenCategoria[];
  transacciones_clasificadas: TransaccionClasificada[];
  recomendaciones: string[];
}