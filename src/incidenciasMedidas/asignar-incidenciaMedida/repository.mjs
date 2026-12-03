import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/pieza-incidencia.model.mjs';
import { MODELO_INCIDENCIA_MEDIDA, MODELO_INCIDENCIA_CORRECTIVA } from '../../models/medidaCorrectiva-incidenciaMedida.model.mjs';

export async function buscarIncidenciaRepository(incidenciaId) {
  const { Item } = await MODELO_INCIDENCIA.build(EntityRepository).get(
    { incidenciaId },
    { consistent: true }
  );
  return Item;
}

export async function buscarMedidaCorrectivaRepository(medidaCorrectivaId) {
  const { Item } = await MODELO_MEDIDA_CORRECTIVA.build(EntityRepository).get(
    { medidaCorrectivaId },
    { consistent: true }
  );
  return Item;
}

export async function asignarMedidaCorrectivaRepository(incidenciaId, medidaCorrectivaId, rol) {
  const incidenciaMedida = { incidenciaId, medidaCorrectivaId, rol };
  await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository).put(
    incidenciaMedida,
    { condition: { attr: 'incidenciaId', exists: false } }
  );
  return incidenciaMedida;
}
