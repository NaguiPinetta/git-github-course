// The checks component: one place for browser checks (text.js), local repo checks (repo.js) and the
// per-module exercise registry (modules/mNN.js). Self-contained: imports nothing from the rest of the app.
import * as m00 from './modules/m00.js';
import * as m01 from './modules/m01.js';
import * as m02 from './modules/m02.js';
import * as m03 from './modules/m03.js';
import * as m04 from './modules/m04.js';
import * as m05 from './modules/m05.js';
import * as m06 from './modules/m06.js';
import * as m07 from './modules/m07.js';
import * as m08 from './modules/m08.js';
import * as m09 from './modules/m09.js';
import * as m10 from './modules/m10.js';
import * as m11 from './modules/m11.js';
import * as m12 from './modules/m12.js';
import * as m13 from './modules/m13.js';
import * as m14 from './modules/m14.js';

const ALL = [m00, m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14];

/** Local exercises: id ("2.4") -> { title, dir, checks: [{ name, test(r, git, ctx), hint }], fixtures: { good, bad } } */
export const LOCAL = Object.assign({}, ...ALL.map((m) => m.local));

/** Browser exercises: lesson slug -> [{ after, k: 'input', title, prompt, validator, args, placeholder, sample }] */
export const BROWSER = Object.assign({}, ...ALL.map((m) => m.browser));

import { repo } from './repo.js';
export { repo };
// text.js (validators) is imported separately: it needs the yaml package, and the local checker must run
// without an npm install for exercises that do not use it.

/** Run one local exercise. git(args) runs git in the exercise folder; ctx carries { dir, readFile, exists, isExecutable, text }. */
export function runLocal(id, git, ctx) {
	const ex = LOCAL[id];
	if (!ex) return null;
	return ex.checks.map((c) => {
		let pass = false, error = null;
		try { pass = !!c.test(repo, git, ctx); } catch (e) { error = e.message; }
		return { name: c.name, pass, hint: c.hint, error };
	});
}
