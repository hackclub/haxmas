import { error } from '@sveltejs/kit';
import hljs from 'highlight.js';
import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import type { EntryGenerator, PageServerLoad } from './$types';

const days = import.meta.glob<string>('/src/content/day-*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

const marked = new Marked(
	markedHighlight({
		langPrefix: 'hljs language-',
		highlight(code, lang) {
			const language = hljs.getLanguage(lang) ? lang : 'plaintext';
			return hljs.highlight(code, { language }).value;
		}
	})
);

export const entries: EntryGenerator = () =>
	Array.from({ length: 12 }, (_, i) => ({ day: String(i + 1) }));

export const load: PageServerLoad = async ({ params }) => {
	const markdown = days[`/src/content/day-${params.day}.md`];
	if (!markdown) {
		throw error(404, 'Day not found');
	}
	return { day: params.day, html: await marked.parse(markdown) };
};
