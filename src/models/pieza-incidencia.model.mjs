import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

export const TABLA_PIEZAS = new Table({
  name: process.env.TABLA_PIEZAS, documentClient: db,
  partitionKey: { name: 'PIEZA_ID', type: 'number' }
});

export const TABLA_INCIDENCIA = new Table({
  name: process.env.TABLA_INCIDENCIA, documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  indexes: {
    PorPieza: {
      type: 'global',
      partitionKey: { name: 'PIEZA_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' }
    }
  }
});

export const MODELO_PIEZA = new Entity({
  name: 'Pieza', table: TABLA_PIEZAS,
  entityAttribute: false, timestamps: false,
  schema: item({
    piezaId: number().key().savedAs('PIEZA_ID'),
    nombre: string().savedAs('NOMBRE'),
    antiguedadAnios: number().savedAs('ANTIGUEDAD_ANIOS'),
    sala: string().savedAs('SALA')
  })
});

export const MODELO_INCIDENCIA = new Entity({
  name: 'Incidencia', table: TABLA_INCIDENCIAS,
  entityAttribute: false, timestamps: false,
  schema: item({
    incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    ubicacion: string().savedAs('UBICACION'),
    piezaId: number().savedAs('PIEZA_ID')
  })
});