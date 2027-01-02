import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { marked } from 'marked';
import { courseLink } from '../src/lib/links.js';

const root = join(import.meta.dirname, '../..');
const course = join(root, 'course');
const repo = 'git-github-course';
// the site makes pages from .md files, but not from those in folders or files whose name starts with a dot
const hasPage = (p) => p.endsWith('.md') && !/(^|\/)\./.test(p) && existsSync(join(course, p));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name.startsWith('.') ? [] : e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.md') ? [relative(course, join(d, e.name))] : []));
const go = (href, from) => courseLink(href, from, { repo, hasPage });
const github = `https://github.com/NaguiPinetta/${repo}`;

test('a link to a page opens on the site, other files and folders open on GitHub', () => {
	assert.equal(go('README.md#a', 'kit/x.md'), '@/learn/kit/README#a');
	assert.equal(go('files/.github/a.yml', 'kit/x.md'), `${github}/blob/main/course/kit/files/.github/a.yml`);
	assert.equal(go('files/', 'kit/x.md'), `${github}/tree/main/course/kit/files/`);
	assert.equal(go('../../../docs/a.md', 'modules/m01/x.md'), `${github}/blob/main/docs/a.md`);
});

test('every relative link in the course leads to a page, file or folder that exists', () => {
	const dead = [];
	for (const from of walk(course)) {
		if (from.startsWith('kit/files/')) continue; // templates: their links belong to the reader's repository
		const html = marked.parse(readFileSync(join(course, from), 'utf8'));
		for (const [, v] of html.matchAll(/href="([^"]+)"/g)) {
			if (/^([a-z]+:|#)/i.test(v)) continue;
			const to = go(v, from);
			if (to.startsWith('@/diagrams/')) continue;
			if (to.startsWith('@/learn/')) continue;
			const path = decodeURIComponent(new URL(to).pathname.split('/main/')[1]);
			const file = join(root, path);
			if (!existsSync(file) || statSync(file).isDirectory() !== path.endsWith('/')) dead.push(`${from}: ${v}`);
		}
	}
	assert.deepEqual(dead, []);
});
