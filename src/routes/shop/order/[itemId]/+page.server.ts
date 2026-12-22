import { redirect, fail } from '@sveltejs/kit';
import {
	airtable,
	findSnowflakeRecord,
	updateRecord,
	type AirtableRecord
} from '#lib/server/airtable.js';
import type { ShopFields } from '../../+page.server.js';
import type { PageServerLoad, Actions } from './$types';

const ITEM_ID = /^rec[A-Za-z0-9]{14}$/;

async function getItem(itemId: string) {
	if (!ITEM_ID.test(itemId)) return null;
	const response = await airtable(`Shop/${itemId}`);
	if (!response.ok) return null;
	const item: AirtableRecord<ShopFields> = await response.json();
	const costMatch = item.fields.Cost?.match(/^(\d+)\s+Snowflakes?$/i);
	return { item, cost: costMatch ? parseInt(costMatch[1], 10) : null };
}

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!locals.user) {
		throw redirect(302, '/landing');
	}

	const [found, snowflakeRecord] = await Promise.all([
		getItem(params.itemId),
		findSnowflakeRecord(locals.user.email)
	]);

	if (!found || found.cost === null) {
		throw redirect(302, '/shop');
	}

	const snowflakeCount = snowflakeRecord?.fields['Snowflake Count'] ?? 0;
	if (snowflakeCount < found.cost) {
		throw redirect(302, '/shop');
	}

	return {
		item: {
			id: found.item.id,
			name: found.item.fields['Item Name'],
			cost: found.item.fields.Cost,
			costValue: found.cost,
			image: found.item.fields.Image?.[0]?.url ?? null
		},
		email: locals.user.email,
		snowflakeCount,
		snowflakeRecordId: snowflakeRecord?.id ?? null
	};
};

export const actions: Actions = {
	default: async ({ request, locals, params }) => {
		if (!locals.user) {
			throw redirect(302, '/landing');
		}

		const formData = await request.formData();
		const field = (name: string) => formData.get(name)?.toString().trim() ?? '';
		const firstName = field('firstName');
		const lastName = field('lastName');
		const addressLine1 = field('addressLine1');
		const addressLine2 = field('addressLine2');
		const city = field('city');
		const state = field('state');
		const country = field('country');
		const zipCode = field('zipCode');
		const phoneNumber = field('phoneNumber');
		const notes = field('notes');

		if (
			!firstName ||
			!lastName ||
			!addressLine1 ||
			!city ||
			!state ||
			!country ||
			!zipCode ||
			!phoneNumber
		) {
			return fail(400, { error: 'Please fill in all required fields' });
		}

		const [found, snowflakeRecord] = await Promise.all([
			getItem(params.itemId),
			findSnowflakeRecord(locals.user.email)
		]);

		if (!found) {
			return fail(400, { error: 'Item not found' });
		}
		if (found.cost === null) {
			return fail(400, { error: 'This item cannot be purchased with snowflakes' });
		}
		if (snowflakeRecord === null) {
			return fail(500, { error: 'Failed to verify snowflake balance' });
		}
		if (!snowflakeRecord) {
			return fail(400, { error: 'Snowflake balance not found' });
		}

		const currentBalance = snowflakeRecord.fields['Snowflake Count'] ?? 0;
		if (currentBalance < found.cost) {
			return fail(400, { error: 'Not enough snowflakes' });
		}

		const updateResponse = await updateRecord('Snowflake Count', snowflakeRecord.id, {
			'Snowflake Count': currentBalance - found.cost
		});
		if (!updateResponse.ok) {
			return fail(500, { error: 'Failed to update snowflake balance' });
		}

		const orderResponse = await airtable('Shop%20Orders', {
			method: 'POST',
			body: JSON.stringify({
				fields: {
					'First Name': firstName,
					'Last Name': lastName,
					Item: [found.item.id],
					Email: locals.user.email,
					'Address Line 1': addressLine1,
					'Address Line 2': addressLine2,
					City: city,
					State: state,
					Country: country,
					'Zip Code': zipCode,
					'Phone Number': phoneNumber,
					Notes: notes
				}
			})
		});

		if (!orderResponse.ok) {
			await updateRecord('Snowflake Count', snowflakeRecord.id, {
				'Snowflake Count': currentBalance
			});
			return fail(500, { error: 'Failed to create order' });
		}

		throw redirect(302, '/shop?success=true');
	}
};
