import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

export const TABLA_MEDIDAS_CORRECTIVAS = new Table({
  name: process.env.MEDIDAS_CORRECTIVAS,
  documentClient: db,
  partitionKey: { name: 'MEDIDAS_CORRECTIVAS_ID', type: 'number' }
});

export const TABLA_INCIDENCIAS_MEDIDAS = new Table({
  name: process.env.TABLA_INCIDENCIAS_MEDIDAS,
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  sortKey: { name: 'MEDIDA_CORRECTIVA_ID', type: 'number' },
  indexes: {
    PorMedidaCorrectiva: {
      type: 'global',
      partitionKey: { name: 'MEDIDA_CORRECTIVA_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' }
    }
  }
});

export const MODELO_MEDIDA_CORRECTIVA = new Entity({
  name: 'MedidaCorrectiva_examen-ch03-20261203',
  table: TABLA_MEDIDAS_CORRECTIVAS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    medidaCorrectivaId: number().key().savedAs('MEDIDA_CORRECTIVA_ID'),
    nombre: string().savedAs('NOMBRE'),
    categoria: string().savedAs('CATEGORIA'),
  })
});

export const MODELO_INCIDENCIA_MEDIDA = new Entity({
  name: 'incidenciaMedida_examen-ch03-20261203',
  table: TABLA_INCIDENCIAS_MEDIDAS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
    medidaCorrectivaId: number().key().savedAs('MEDIDA_CORRECTIVA_ID'),
    estado: string().savedAs('ESTADO'),
    observacion: string().savedAs('OBSERVACION')
  })
});
