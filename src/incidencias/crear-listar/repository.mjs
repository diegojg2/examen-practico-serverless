import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/pieza-incidencia.model.mjs';

export async function crearIncidenciaRepository(incidencia) {
  await MODELO_INCIDENCIA.build(EntityRepository).put(
    incidencia,
    { condition: { attr: 'incidenciaId', exists: false } }
  );
}

export async function listarIncidenciasRepository() {
  const { Items = [] } = await MODELO_INCIDENCIA.build(EntityRepository).scan(
    { consistent: true }
  );
  return Items;
}