import { crearIncidenciasRepository, listarIncidenciasRepository } from './repository.mjs';

export async function crearIncidenciaService(descripcion, prioridad, ubicacion, piezaId) {
  const incidenciaId = Date.now();
  const incidencia = { incidenciaId, descripcion, prioridad, ubicacion, piezaId };
  await crearIncidenciasRepository(incidencia);
  return incidencia;
}

export function listarIncidenciasService() {
  return listarIncidenciasRepository();
}