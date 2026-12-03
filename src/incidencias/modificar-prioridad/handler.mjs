import { modificarPrioridadService } from './service.mjs';

export async function handler(event) {
  const incidenciaId = Number(event.pathParameters.incidenciaId);
  const { prioridad } = JSON.parse(event.body);
  const resultado = await modificarPrioridadService(incidenciaId, prioridad);
  return { statusCode: 200, body: JSON.stringify(resultado) };
}