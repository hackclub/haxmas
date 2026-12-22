import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	AIRTABLE_API_KEY: {},
	AIRTABLE_BASE_ID: {},
	DATABASE_URL: {},
	HACKCLUB_CLIENT_ID: {},
	HACKCLUB_CLIENT_SECRET: {},
	HACKCLUB_REDIRECT_URI: {}
});
