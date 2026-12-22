import { redirect } from '@sveltejs/kit';
import { findSnowflakeRecord, listRecords } from '#lib/server/airtable.js';
import type { PageServerLoad } from './$types';

export interface ShopFields {
	'Item Name': string;
	Cost: string;
	Image?: { url: string }[];
	Order?: number;
}

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(302, '/landing');
	}

	const [records, snowflakeRecord] = await Promise.all([
		listRecords<ShopFields>('Shop'),
		findSnowflakeRecord(locals.user.email)
	]);

	const items = (records ?? [])
		.map((record) => ({
			id: record.id,
			name: record.fields['Item Name'],
			cost: record.fields.Cost,
			image: record.fields.Image?.[0]?.url ?? null,
			order: record.fields.Order ?? 999
		}))
		.sort((a, b) => a.order - b.order);

	return { items, snowflakeCount: snowflakeRecord?.fields['Snowflake Count'] ?? 0 };
};
