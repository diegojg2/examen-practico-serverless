import { modificarPrioridadRepository } from './repository.mjs';

export function modificarPrioridadService(incidenciaId, prioridad) {
  return modificarPrioridadRepository(incidenciaId, prioridad);
}