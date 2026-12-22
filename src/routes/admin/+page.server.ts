import { redirect, fail } from '@sveltejs/kit';
import {
	airtable,
	findSnowflakeRecord,
	listRecords,
	updateRecord,
	type AirtableRecord
} from '#lib/server/airtable.js';
import type { ShopFields } from '../shop/+page.server.js';
import type { PageServerLoad, Actions } from './$types';

interface ShopOrderFields {
	'First Name': string;
	'Last Name': string;
	Item?: string[];
	Email: string;
	'Address Line 1': string;
	'Address Line 2'?: string;
	City: string;
	State: string;
	Country: string;
	'Zip Code': string;
	'Phone Number': string;
	Notes?: string;
	Status?: string;
}

const COMPLETED_STATUSES = ['Rejected With Refund', 'Rejected Without Refund', 'Shipped'];
const RECORD_ID = /^rec[A-Za-z0-9]{14}$/;

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(302, '/landing');
	}

	if (!locals.user.admin) {
		throw redirect(302, '/');
	}

	const [orders, items] = await Promise.all([
		listRecords<ShopOrderFields>('Shop Orders'),
		listRecords<ShopFields>('Shop')
	]);

	if (!orders) {
		return { orders: [], error: 'Failed to fetch orders' };
	}

	const itemNames = new Map((items ?? []).map((item) => [item.id, item.fields['Item Name']]));

	return {
		orders: orders
			.filter((order) => !COMPLETED_STATUSES.includes(order.fields.Status ?? ''))
			.map((order) => {
				const itemId = order.fields.Item?.[0] ?? null;
				return {
					id: order.id,
					firstName: order.fields['First Name'],
					lastName: order.fields['Last Name'],
					email: order.fields.Email,
					itemId,
					itemName: (itemId && itemNames.get(itemId)) ?? 'Unknown Item',
					addressLine1: order.fields['Address Line 1'],
					addressLine2: order.fields['Address Line 2'] ?? '',
					city: order.fields.City,
					state: order.fields.State,
					country: order.fields.Country,
					zipCode: order.fields['Zip Code'],
					phoneNumber: order.fields['Phone Number'],
					notes: order.fields.Notes ?? '',
					status: order.fields.Status ?? 'Pending'
				};
			})
	};
};

async function setStatus(orderId: string, fields: Record<string, string>) {
	const response = await updateRecord('Shop Orders', orderId, fields);
	if (!response.ok) {
		return fail(500, { error: 'Failed to update order status' });
	}
	throw redirect(302, '/admin');
}

export const actions: Actions = {
	rejectWithRefund: async ({ request, locals }) => {
		if (!locals.user?.admin) {
			return fail(403, { error: 'Unauthorized' });
		}

		const formData = await request.formData();
		const orderId = formData.get('orderId')?.toString() ?? '';
		const userEmail = formData.get('userEmail')?.toString();
		const itemId = formData.get('itemId')?.toString() ?? '';

		if (!RECORD_ID.test(orderId) || !userEmail || !RECORD_ID.test(itemId)) {
			return fail(400, { error: 'Missing required fields' });
		}

		const itemResponse = await airtable(`Shop/${itemId}`);
		let refundAmount = 0;
		if (itemResponse.ok) {
			const item: AirtableRecord<ShopFields> = await itemResponse.json();
			const costMatch = item.fields.Cost?.match(/^(\d+)\s+Snowflakes?$/i);
			if (costMatch) {
				refundAmount = parseInt(costMatch[1], 10);
			}
		}

		if (refundAmount > 0) {
			const userRecord = await findSnowflakeRecord(userEmail);
			if (userRecord) {
				await updateRecord('Snowflake Count', userRecord.id, {
					'Snowflake Count': (userRecord.fields['Snowflake Count'] ?? 0) + refundAmount
				});
			}
		}

		return setStatus(orderId, { Status: 'Rejected With Refund' });
	},

	rejectWithoutRefund: async ({ request, locals }) => {
		if (!locals.user?.admin) {
			return fail(403, { error: 'Unauthorized' });
		}

		const orderId = (await request.formData()).get('orderId')?.toString() ?? '';
		if (!RECORD_ID.test(orderId)) {
			return fail(400, { error: 'Missing order ID' });
		}

		return setStatus(orderId, { Status: 'Rejected Without Refund' });
	},

	markShipped: async ({ request, locals }) => {
		if (!locals.user?.admin) {
			return fail(403, { error: 'Unauthorized' });
		}

		const formData = await request.formData();
		const orderId = formData.get('orderId')?.toString() ?? '';
		const trackingLabel = formData.get('trackingLabel')?.toString();

		if (!RECORD_ID.test(orderId) || !trackingLabel) {
			return fail(400, { error: 'Missing required fields' });
		}

		return setStatus(orderId, { Status: 'Shipped', 'Shipping Information': trackingLabel });
	}
};
