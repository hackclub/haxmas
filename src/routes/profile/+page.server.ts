import { redirect } from '@sveltejs/kit';
import { emailFormula, findSnowflakeRecord, listRecords } from '#lib/server/airtable.js';
import type { PageServerLoad } from './$types';

interface Project {
	id: string;
	codeUrl: string | null;
	playableUrl: string | null;
	screenshot: string | null;
	status: 'Approved' | 'Pending Review';
}

interface SubmissionFields {
	'Code URL'?: string;
	'Playable URL'?: string;
	Screenshot?: { url: string }[];
	'Automation - Status'?: string;
}

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(302, '/landing');
	}

	const [submissions, snowflakeRecord] = await Promise.all([
		listRecords<SubmissionFields>('YSWS Project Submission', emailFormula(locals.user.email)),
		findSnowflakeRecord(locals.user.email)
	]);

	const projects: Project[] = (submissions ?? []).map((record) => ({
		id: record.id,
		codeUrl: record.fields['Code URL'] ?? null,
		playableUrl: record.fields['Playable URL'] ?? null,
		screenshot: record.fields.Screenshot?.[0]?.url ?? null,
		status: record.fields['Automation - Status'] === '2–Submitted' ? 'Approved' : 'Pending Review'
	}));

	return { projects, snowflakeCount: snowflakeRecord?.fields['Snowflake Count'] ?? 0 };
};
