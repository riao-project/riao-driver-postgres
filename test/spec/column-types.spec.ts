import 'jasmine';
import { ColumnType } from '@riao/dbal';
import { PostgresDataDefinitionBuilder } from '../../src/ddl-builder';
import { PostgresQueryBuilder } from '../../src/query-builder';

describe('Postgres column types', () => {
	it('uses the same dialect types for DDL and queries', () => {
		const ddl = new PostgresDataDefinitionBuilder();
		const types = ddl.getColumnTypes();

		expect(types.TIMESTAMP).toBe('TIMESTAMPTZ');
		expect(types.BLOB).toBe('BYTEA');
		expect(new PostgresQueryBuilder().getColumnTypes()).toEqual(types);
		expect(ddl.getQueryBuilder().getColumnTypes()).toEqual(types);
		expect(ddl.createColumnType({
			name: 'created',
			type: ColumnType.TIMESTAMP,
		})
			.toDatabaseQuery().sql).toBe('TIMESTAMPTZ');
	});

	it('preserves auto-incrementing serial types', () => {
		const sql = new PostgresDataDefinitionBuilder()
			.createTableColumn({
				name: 'id',
				type: ColumnType.BIGINT,
				autoIncrement: true,
			})
			.toDatabaseQuery().sql;

		expect(sql).toContain('BIGSERIAL');
	});
});
