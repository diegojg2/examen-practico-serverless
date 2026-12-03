import { crearMedidaCorrectivaService, listarMedidasCorrectivasService } from './service.mjs';

export async function crearHandler(event) {
  const { nombre, categoria } = JSON.parse(event.body);
  const medidaCorrectiva = await crearMedidaCorrectivaService(nombre, categoria);
  return { statusCode: 201, body: JSON.stringify(medidaCorrectiva) };
}

export async function listarHandler() {
  const medidasCorrectivas = await listarMedidasCorrectivasService();
  return { statusCode: 200, body: JSON.stringify(medidasCorrectivas) };
}
