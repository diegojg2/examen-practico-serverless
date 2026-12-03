import { crearIncidenciaService, listarIncidenciaService } from './service.mjs';

export async function crearHandler(event) {
  const { nombre, antiguedadAnios, sala } = JSON.parse(event.body);
  const incidencia = await crearIncidenciaService(nombre, antiguedadAnios, sala);
  return { statusCode: 201, body: JSON.stringify(incidencia) };
}

export async function listarHandler() {
  const incidencias = await listarIncidenciasService();
  return { statusCode: 200, body: JSON.stringify(incidencias) };
}