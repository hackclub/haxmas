import { AIRTABLE_API_KEY, AIRTABLE_BASE_ID } from '$app/env/private';

export interface AirtableRecord<F> {
	id: string;
	fields: F;
}

export interface SnowflakeFields {
	Email?: string;
	'Snowflake Count'?: number;
}

export function airtable(path: string, init: Omit<RequestInit, 'headers'> = {}): Promise<Response> {
	return fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${path}`, {
		...init,
		headers: {
			Authorization: `Bearer ${AIRTABLE_API_KEY}`,
			'Content-Type': 'application/json'
		}
	});
}

export function updateRecord(table: string, id: string, fields: Record<string, unknown>) {
	return airtable(`${encodeURIComponent(table)}/${id}`, {
		method: 'PATCH',
		body: JSON.stringify({ fields })
	});
}

export async function listRecords<F>(
	table: string,
	filterByFormula?: string
): Promise<AirtableRecord<F>[] | null> {
	const records: AirtableRecord<F>[] = [];
	let offset: string | undefined;

	do {
		const params = new URLSearchParams();
		if (filterByFormula) params.set('filterByFormula', filterByFormula);
		if (offset) params.set('offset', offset);

		const response = await airtable(`${encodeURIComponent(table)}?${params}`);
		if (!response.ok) {
			console.error(`airtable list ${table} failed:`, response.status);
			return null;
		}

		const page: { records: AirtableRecord<F>[]; offset?: string } = await response.json();
		records.push(...page.records);
		offset = page.offset;
	} while (offset);

	return records;
}

export function emailFormula(email: string): string {
	const escaped = email.replaceAll('\\', '\\\\').replaceAll("'", "\\'");
	return `TRIM({Email}) = '${escaped}'`;
}

export async function findSnowflakeRecord(email: string) {
	const records = await listRecords<SnowflakeFields>('Snowflake Count', emailFormula(email));
	return records && (records[0] ?? undefined);
}
