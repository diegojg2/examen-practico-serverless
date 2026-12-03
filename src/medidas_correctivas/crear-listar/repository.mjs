import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_MEDIDA_CORRECTIVA } from '../../models/medidaCorrectiva-incidenciaMedida.model.mjs';

export async function crearMedidaCorrectivaRepository(medidaCorrectiva) {
  await MODELO_MEDIDA_CORRECTIVA.build(EntityRepository).put(
    medidaCorrectiva,
    { condition: { attr: 'medidaCorrectivaId', exists: false } }
  );
}

export async function listarMedidasCorrectivasRepository() {
  const { Items = [] } = await MODELO_MEDIDA_CORRECTIVA.build(EntityRepository).scan(
    { consistent: true }
  );
  return Items;
}
