import { test } from 'node:test';
import assert from 'node:assert/strict';
import { backFor } from '../src/lib/back.js';

const toc = [
	{ slug: 'm01-x/README', mod: { n: 1, name: 'Repository basics' }, module: 1 },
	{ slug: 'm01-x/1-1-a', module: 1, level: 2 },
	{ slug: 'capstone/README', level: 2 }
];

test('a module lesson links back to its module', () => assert.deepEqual(backFor(toc, toc[1]), { n: 1, name: 'Repository basics' }));
test('the module page itself links back to its module', () => assert.deepEqual(backFor(toc, toc[0]), { n: 1, name: 'Repository basics' }));
test('the capstone has no module', () => assert.equal(backFor(toc, toc[2]), null));
test('an unknown page has no module', () => assert.equal(backFor(toc, undefined), null));
