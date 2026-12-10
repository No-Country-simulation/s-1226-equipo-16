import type { AnalisisFinancieroRequest, AnalisisFinancieroResponse } from '../types/finance';
import { generarRespuestaMock } from '../mocks/financeMock';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
const USE_MOCK = true; // Cambiar a false cuando Backend despliegue en OCI

export async function analizarFinanzas(
  payload: AnalisisFinancieroRequest
): Promise<AnalisisFinancieroResponse> {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return generarRespuestaMock(payload);
  }

  const response = await fetch(`${API_URL}/analisis-financiero`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Error del servidor (${response.status})`);
  }

  return response.json();
}