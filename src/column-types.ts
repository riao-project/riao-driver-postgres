import { ColumnType } from '@riao/dbal';

export const postgresColumnTypes = {
	...ColumnType,
	TINYINT: 'SMALLINT',
	DOUBLE: 'REAL',
	TIMESTAMP: 'TIMESTAMPTZ',
	BLOB: 'BYTEA',
	SMALLSERIAL: 'SMALLSERIAL',
	SERIAL: 'SERIAL',
	BIGSERIAL: 'BIGSERIAL',
};
