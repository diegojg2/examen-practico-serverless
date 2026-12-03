import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/pieza-incidencia.model.mjs';

export async function modificarPrioridad(incidenciaId, prioridad) {
  const { Attributes } = await MODELO_INCIDENCIA.build(EntityRepository).update(
    { incidenciaId, prioridad },
    {
      condition: { attr: 'incidenciaId', exists: true },
      returnValues: 'ALL_NEW'
    }
  );
  return Attributes;
}