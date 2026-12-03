import { crearMedidaCorrectivaRepository, listarMedidasCorrectivasRepository } from './repository.mjs';

export async function crearMedidaCorrectivaService(nombre, categoria) {
  const medidaCorrectivaId = Date.now();
  const medidaCorrectiva = { medidaCorrectivaId, nombre, categoria };
  await crearMedidaCorrectivaRepository(medidaCorrectiva);
  return medidaCorrectiva;
}

export function listarMedidasCorrectivasService() {
  return listarMedidasCorrectivasRepository();
}
