import { buscarIncidenciaRepository, buscarmedidaCorrectivaRepository, asignarmedidaCorrectivaRepository } from './repository.mjs';

export class ReferenciaInexistenteError extends Error {}

export async function asignarmedidaCorrectivaService(incidenciaId, medidaCorrectivaId, ubicacion) {
  const incidencia = await buscarIncidenciaRepository(incidenciaId);
  const medidaCorrectiva = await buscarmedidaCorrectivaRepository(medidaCorrectivaId);
  if (!incidencia || !medidaCorrectiva) {
    throw new ReferenciaInexistenteError('No existe la incidencia o la medida correctiva');
  }
  return asignarmedidaCorrectivaRepository(incidenciaId, medidaCorrectivaId, ubicacion);
}
