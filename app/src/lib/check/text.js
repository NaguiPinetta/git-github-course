// Browser-level checks: shape and syntax of what a learner types. Pure functions, no Git needed.
// Every validator returns { ok, messages: [{ level: 'error' | 'warn' | 'ok', text }] }.
import { parseDocument } from 'yaml';

const result = (messages) => ({ ok: !messages.some((m) => m.level === 'error'), messages });
const err = (text) => ({ level: 'error', text });
const warn = (text) => ({ level: 'warn', text });
const good = (text) => ({ level: 'ok', text });

// ---------- shell words ----------
export function words(line) {
	const out = [];
	let cur = '', q = null, any = false;
	for (let i = 0; i < line.length; i++) {
		const c = line[i];
		if (q) { if (c === q) q = null; else if (c === '\\' && q === '"' && i + 1 < line.length) cur += line[++i]; else cur += c; continue; }
		if (c === '"' || c === "'") { q = c; any = true; continue; }
		if (c === '\\' && i + 1 < line.length) { cur += line[++i]; any = true; continue; }
		if (/\s/.test(c)) { if (cur || any) out.push(cur); cur = ''; any = false; continue; }
		cur += c;
	}
	if (q) return { words: out, open: q };
	if (cur || any) out.push(cur);
	return { words: out, open: null };
}

// Known subcommands and their common options. Not complete Git; enough to catch typos in lessons.
const SUB = {
	init: ['-b', '--initial-branch', '-q', '--quiet', '--bare'],
	config: ['--global', '--local', '--system', '--list', '-l', '--show-origin', '--get', '--unset', '--edit', '-e', '--add'],
	status: ['-s', '--short', '-b', '--branch', '--porcelain', '-u', '--untracked-files', '--ignored'],
	add: ['-p', '--patch', '-A', '--all', '-u', '--update', '-n', '--dry-run', '-f', '--force', '-i', '-N', '.'],
	commit: ['-m', '--message', '-a', '--all', '--amend', '--no-edit', '-v', '--verbose', '-F', '--fixup', '--allow-empty', '-S', '--signoff', '-s', '--no-verify', '-n', '-q', '-p'],
	restore: ['--staged', '-S', '--worktree', '-W', '--source', '-s', '-p', '--patch', '.'],
	rm: ['--cached', '-r', '-f', '-n', '--dry-run', '-q'],
	mv: ['-f', '-n', '-k', '-v'],
	log: ['--oneline', '--graph', '--all', '--stat', '-p', '--patch', '--decorate', '--author', '--since', '--until', '--grep', '-S', '-G', '--follow', '--first-parent', '--merges', '--no-merges', '--reverse', '--format', '--pretty', '--date', '-n', '--name-only', '--name-status', '--abbrev-commit', '--left-right', '--cherry-pick'],
	show: ['--stat', '--name-only', '--name-status', '--format', '--pretty', '--oneline', '-s', '--no-patch'],
	diff: ['--staged', '--cached', '--stat', '--name-only', '--name-status', '--word-diff', '--color-words', '--check', '-w', '--ignore-all-space', '--no-index', '-U', '--unified'],
	branch: ['-a', '--all', '-r', '--remotes', '-v', '-vv', '-d', '--delete', '-D', '-m', '--move', '-M', '-c', '--copy', '--merged', '--no-merged', '--show-current', '-u', '--set-upstream-to', '--unset-upstream', '--list', '--contains', '-f', '--force'],
	switch: ['-c', '--create', '-C', '--force-create', '-d', '--detach', '--orphan', '-', '-t', '--track', '--discard-changes', '-f'],
	checkout: ['-b', '-B', '-t', '--track', '-', '--detach', '-f', '--force', '--orphan', '-p', '--ours', '--theirs', '--'],
	merge: ['--no-ff', '--ff-only', '--ff', '--squash', '--abort', '--continue', '-m', '--no-edit', '--no-commit', '-s', '--strategy', '-X'],
	stash: ['push', 'list', 'pop', 'apply', 'drop', 'show', 'clear', 'branch', '-m', '--message', '-u', '--include-untracked', '-a', '--all', '-p', '--patch', '-k', '--keep-index', '--staged', '-S', '-p'],
	clone: ['--depth', '-b', '--branch', '--bare', '--mirror', '-o', '--origin', '--recurse-submodules', '--single-branch', '--filter', '-q'],
	remote: ['add', 'remove', 'rm', 'rename', 'set-url', 'get-url', 'show', 'prune', '-v', '--verbose', 'update'],
	fetch: ['--all', '--prune', '-p', '--tags', '--dry-run', '--depth', 'origin', 'upstream'],
	pull: ['--rebase', '-r', '--no-rebase', '--ff-only', '--ff', '--no-ff', '--autostash', '--all'],
	push: ['-u', '--set-upstream', '--force-with-lease', '--force', '-f', '--tags', '--follow-tags', '--delete', '-d', '--all', '--dry-run', '-n', '--no-verify', '--atomic'],
	rebase: ['-i', '--interactive', '--onto', '--continue', '--abort', '--skip', '--autosquash', '--autostash', '-x', '--exec', '--root', '--update-refs'],
	'cherry-pick': ['-x', '-e', '--edit', '-n', '--no-commit', '--continue', '--abort', '--skip', '-m', '--mainline'],
	revert: ['--no-edit', '-n', '--no-commit', '-m', '--mainline', '--continue', '--abort'],
	reset: ['--soft', '--mixed', '--hard', '--keep', '--merge', '-p', '--patch', '-q', '--'],
	reflog: ['show', 'expire', '--all', '-n', '--date'],
	tag: ['-a', '--annotate', '-m', '--message', '-d', '--delete', '-l', '--list', '-n', '-s', '--sign', '-f', '--force', '--contains', '--points-at', '--sort'],
	bisect: ['start', 'good', 'bad', 'new', 'old', 'skip', 'reset', 'run', 'log', 'visualize', 'view', 'terms', 'replay'],
	worktree: ['add', 'list', 'remove', 'prune', 'move', 'lock', 'unlock', 'repair', '-b', '-B', '--detach', '--force', '-f'],
	submodule: ['add', 'update', 'init', 'status', 'sync', 'deinit', 'foreach', '--init', '--recursive', '--remote'],
	'format-patch': ['-1', '-n', '-o', '--output-directory', '--stdout', '--cover-letter', '--root'],
	am: ['--continue', '--abort', '--skip', '-3', '--3way', '--signoff', '-s'],
	apply: ['--check', '--stat', '--index', '--3way', '-3', '-R', '--reverse'],
	'check-ignore': ['-v', '--verbose', '-n', '--non-matching', '--no-index', '-q'],
	'check-attr': ['-a', '--all', '--cached'],
	lfs: ['install', 'track', 'untrack', 'ls-files', 'status', 'pull', 'push', 'migrate', 'fetch'],
	'filter-branch': ['--tree-filter', '--index-filter', '--msg-filter', '--subdirectory-filter', '--prune-empty', '--', '--all', '-f', '--force'],
	'filter-repo': ['--path', '--invert-paths', '--replace-text', '--analyze', '--force'],
	grep: ['-n', '-i', '-w', '-l', '-c', '-E', '-e'],
	blame: ['-L', '-w', '-C', '-M', '-e'],
	'rev-parse': ['--short', '--abbrev-ref', '--show-toplevel', '--git-dir', '--verify', 'HEAD'],
	help: [],
	version: []
};
export const GIT_SUBCOMMANDS = Object.keys(SUB);

function closest(word, list) {
	const d = (a, b) => { const m = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) m[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; };
	let best = null, bd = 3;
	for (const w of list) { const x = d(word, w); if (x < bd) { bd = x; best = w; } }
	return best;
}

/**
 * Check one git command line.
 * @param {string} line
 * @param {{ sub?: string, has?: string[], not?: string[] }} expect  sub: required subcommand; has: words that must appear; not: words that must not
 */
export function gitCommand(line, expect = {}) {
	const m = [];
	const t = line.trim().replace(/^\$\s*/, '');
	if (!t) return result([err('Type a command.')]);
	const { words: w, open } = words(t);
	if (open) return result([err(`A ${open === '"' ? 'double' : 'single'} quote is not closed.`)]);
	if (w[0] !== 'git') return result([err(`Git commands start with "git" (you typed "${w[0]}").`)]);
	let i = 1;
	while (w[i] === '-C' || w[i] === '-c') i += 2; // global options with a value
	const sub = w[i];
	if (!sub) return result([err('Add a subcommand after "git", for example "git status".')]);
	if (!SUB[sub]) {
		const c = closest(sub, GIT_SUBCOMMANDS);
		return result([err(`"${sub}" is not a Git command this course uses.${c ? ` Did you mean "${c}"?` : ''}`)]);
	}
	const known = SUB[sub];
	for (const a of w.slice(i + 1)) {
		if (!a.startsWith('-') || a === '-' || a === '--') continue;
		const flag = a.includes('=') ? a.slice(0, a.indexOf('=')) : a;
		if (/^-n?\d+$/.test(flag) || /^-[A-Za-z]{2,}$/.test(flag) && flag.slice(1).split('').every((ch) => known.includes('-' + ch))) continue;
		if (!known.includes(flag)) {
			const c = closest(flag, known.filter((k) => k.startsWith('-')));
			m.push(warn(`"${flag}" is not a common option of git ${sub}.${c ? ` Did you mean "${c}"?` : ''}`));
		}
	}
	if (expect.sub && sub !== expect.sub) m.push(err(`This step uses "git ${expect.sub}", not "git ${sub}".`));
	for (const h of expect.has || []) if (!w.includes(h) && !w.some((x) => x.startsWith(h + '='))) m.push(err(`Missing "${h}".`));
	for (const n of expect.not || []) if (w.includes(n)) m.push(err(`Leave out "${n}" here.`));
	if (sub === 'commit' && (w.includes('-m') || w.includes('--message'))) {
		const k = Math.max(w.indexOf('-m'), w.indexOf('--message'));
		if (k === w.length - 1 || w[k + 1].startsWith('-')) m.push(err('After -m comes the message, in quotes.'));
	}
	if (sub === 'push' && (w.includes('--force') || w.includes('-f'))) m.push(warn('Prefer --force-with-lease: it refuses to overwrite work you have not seen.'));
	if (!m.some((x) => x.level === 'error')) m.unshift(good(`Looks like a valid "git ${sub}" command.`));
	return result(m);
}

// ---------- gh commands ----------
// Command groups with their subcommands (null: the group takes no subcommand) and the options people use.
// Not complete: enough to catch typos in lessons. Unknown options only warn.
const GH_GLOBAL = ['--help', '-R', '--repo', '--json', '--jq', '-q', '--template', '-t', '--web', '-w'];
const GH = {
	repo: { subs: ['create', 'list', 'archive', 'autolink', 'clone', 'delete', 'deploy-key', 'edit', 'fork', 'gitignore', 'license', 'rename', 'set-default', 'sync', 'unarchive', 'view'], flags: ['--public', '--private', '--internal', '--clone', '-c', '--description', '-d', '--source', '-s', '--push', '--remote', '-r', '--template', '-p', '--add-readme', '--gitignore', '-g', '--license', '-l', '--limit', '-L', '--visibility', '--fork', '--branch', '-b', '--yes', '--confirm', '--force', '--org', '--default-branch', '--homepage', '-h', '--accept-visibility-change-consequences', '--clone', '--remote-name', '--fork-name', '--language', '--topic', '--archived', '--source', '--no-archived'] },
	issue: { subs: ['create', 'list', 'status', 'close', 'comment', 'delete', 'develop', 'edit', 'lock', 'pin', 'reopen', 'transfer', 'unlock', 'unpin', 'view'], flags: ['--title', '-t', '--body', '-b', '--body-file', '-F', '--label', '-l', '--assignee', '-a', '--milestone', '-m', '--project', '-p', '--state', '-s', '--limit', '-L', '--author', '-A', '--search', '-S', '--mention', '--comments', '-c', '--reason', '-r', '--editor', '-e', '--recover', '--template', '--yes', '--add-label', '--remove-label', '--add-assignee', '--remove-assignee', '--name', '--base', '--checkout', '--list', '--app'] },
	pr: { subs: ['create', 'list', 'view', 'checkout', 'diff', 'review', 'merge', 'close', 'reopen', 'status', 'edit', 'ready', 'comment', 'checks', 'lock', 'revert', 'unlock', 'update-branch'], flags: ['--fill', '-f', '--fill-first', '--fill-verbose', '--draft', '-d', '--title', '-t', '--body', '-b', '--body-file', '-F', '--base', '-B', '--head', '-H', '--reviewer', '-r', '--assignee', '-a', '--label', '-l', '--milestone', '-m', '--project', '-p', '--dry-run', '--editor', '-e', '--no-maintainer-edit', '--recover', '--template', '-T', '--state', '-s', '--limit', '-L', '--author', '-A', '--search', '-S', '--app', '--comments', '-c', '--approve', '--request-changes', '--squash', '--merge', '-m', '--rebase', '-r', '--auto', '--disable-auto', '--delete-branch', '--admin', '--subject', '--match-head-commit', '--branch', '--detach', '--force', '--recurse-submodules', '--patch', '--name-only', '--color', '--watch', '--fail-fast', '--required', '--interval', '-i', '--undo', '--comment', '--edit-last', '--delete-last', '--yes', '--add-label', '--remove-label', '--add-reviewer', '--remove-reviewer', '--add-assignee', '--remove-assignee', '--rebase'] },
	release: { subs: ['create', 'list', 'delete', 'delete-asset', 'download', 'edit', 'upload', 'verify', 'verify-asset', 'view'], flags: ['--title', '-t', '--notes', '-n', '--notes-file', '-F', '--notes-from-tag', '--notes-start-tag', '--generate-notes', '--draft', '-d', '--prerelease', '-p', '--latest', '--target', '--verify-tag', '--discussion-category', '--fail-on-no-commits', '--pattern', '-p', '--dir', '--output', '-O', '--archive', '-A', '--clobber', '--limit', '-L', '--exclude-drafts', '--exclude-pre-releases', '--order', '--yes', '--cleanup-tag', '--tag', '--repo'] },
	api: { subs: null, flags: ['--method', '-X', '--field', '-F', '--raw-field', '-f', '--header', '-H', '--input', '--include', '-i', '--paginate', '--slurp', '--silent', '--verbose', '--cache', '--hostname', '--preview', '-p'] },
	auth: { subs: ['login', 'logout', 'refresh', 'setup-git', 'status', 'switch', 'token'], flags: ['--hostname', '-h', '--scopes', '-s', '--web', '-w', '--with-token', '--git-protocol', '-p', '--clipboard', '-c', '--insecure-storage', '--skip-ssh-key', '--active', '-a', '--show-token', '-t', '--user', '-u', '--reset-scopes', '--remove-scopes', '-r', '--force', '-f'] },
	workflow: { subs: ['disable', 'enable', 'list', 'run', 'view'], flags: ['--ref', '-r', '--field', '-F', '--raw-field', '-f', '--json', '--yaml', '-y', '--web', '-w', '--all', '-a', '--limit', '-L', '--jq', '-q'] },
	run: { subs: ['cancel', 'delete', 'download', 'list', 'rerun', 'view', 'watch'], flags: ['--workflow', '-w', '--branch', '-b', '--status', '-s', '--event', '-e', '--user', '-u', '--commit', '-c', '--created', '--limit', '-L', '--all', '-a', '--log', '--log-failed', '--job', '-j', '--verbose', '-v', '--exit-status', '--failed', '--interval', '-i', '--name', '-n', '--dir', '-D', '--attempt'] },
	label: { subs: ['clone', 'create', 'delete', 'edit', 'list'], flags: ['--color', '-c', '--description', '-d', '--name', '-n', '--force', '-f', '--limit', '-L', '--search', '-S', '--order', '--sort', '--yes'] },
	search: { subs: ['code', 'commits', 'issues', 'prs', 'repos'], flags: ['--limit', '-L', '--owner', '--repo', '-R', '--state', '--author', '--label', '--language', '--sort', '--order', '--match', '--visibility', '--topic', '--stars', '--forks', '--created', '--updated', '--archived', '--assignee', '--extension', '--filename', '--draft', '--merged', '--review', '--include-prs', '--comments', '--mentions', '--involves', '--no-label', '--no-assignee', '--app', '--head', '--base', '--closed', '--commenter', '--reactions', '--interactions', '--milestone', '--project', '--team-mentions', '--visibility'] },
	gist: { subs: ['clone', 'create', 'delete', 'edit', 'list', 'rename', 'view'], flags: ['--public', '-p', '--secret', '-s', '--desc', '-d', '--filename', '-f', '--add', '-a', '--remove', '--web', '-w', '--raw', '-r', '--files', '--limit', '-L', '--yes', '--remove-all'] },
	secret: { subs: ['delete', 'list', 'set'], flags: ['--app', '-a', '--body', '-b', '--env', '-e', '--env-file', '-f', '--org', '-o', '--repos', '-r', '--visibility', '-v', '--user', '--no-store', '--no-repos-selected'] },
	variable: { subs: ['delete', 'get', 'list', 'set'], flags: ['--body', '-b', '--env', '-e', '--env-file', '-f', '--org', '-o', '--repos', '-r', '--visibility', '-v', '--no-repos-selected'] },
	alias: { subs: ['delete', 'import', 'list', 'set'], flags: ['--shell', '-s', '--clobber', '--all'] },
	extension: { subs: ['browse', 'create', 'exec', 'install', 'list', 'remove', 'search', 'upgrade'], flags: ['--force', '--all', '--dry-run', '--pin', '--precompiled', '--limit', '-L', '--owner', '--license', '--sort', '--order'] },
	browse: { subs: null, flags: ['--branch', '-b', '--commit', '-c', '--no-browser', '-n', '--projects', '-p', '--releases', '-r', '--settings', '-s', '--wiki', '-w', '--actions'] },
	codespace: { subs: ['code', 'cp', 'create', 'delete', 'edit', 'jupyter', 'list', 'logs', 'ports', 'rebuild', 'ssh', 'stop', 'view'], flags: ['--branch', '-b', '--machine', '-m', '--location', '-l', '--display-name', '-d', '--idle-timeout', '--retention-period', '--codespace', '-c', '--all', '--force', '-f', '--days', '--org', '-o', '--user', '-u', '--default-permissions', '--devcontainer-path', '--status', '--web', '-w', '--insiders', '--follow', '--full', '--profile', '--server-port', '--recursive', '-r', '--expand', '-e'] },
	project: { subs: ['close', 'copy', 'create', 'delete', 'edit', 'field-create', 'field-delete', 'field-list', 'item-add', 'item-archive', 'item-create', 'item-delete', 'item-edit', 'item-list', 'link', 'list', 'mark-template', 'unlink', 'view'], flags: ['--owner', '--title', '--limit', '-L', '--closed', '--format', '--web', '-w', '--url', '--id', '--body', '--description', '--readme', '--visibility', '--name', '--data-type', '--single-select-options', '--project-id', '--field-id', '--undo', '--repo', '-R', '--team', '-T', '--source-owner', '--target-owner', '--drafts', '--query', '-q'] },
	status: { subs: null, flags: ['--org', '-o', '--exclude', '-e'] },
	config: { subs: ['clear-cache', 'get', 'list', 'set'], flags: ['--host', '-h'] },
	ruleset: { subs: ['check', 'list', 'view'], flags: ['--default', '--org', '-o', '--parents', '-p', '--limit', '-L', '--web', '-w', '--no-parents'] },
	cache: { subs: ['delete', 'list'], flags: ['--all', '-a', '--key', '-k', '--limit', '-L', '--order', '--ref', '--sort', '--succeed-on-no-caches'] },
	attestation: { subs: ['download', 'inspect', 'trust-policy', 'verify', 'verify-asset'], flags: ['--owner', '-o', '--repo', '-R', '--bundle', '-b', '--limit', '-L', '--predicate-type', '--format', '--signer-repo', '--signer-workflow', '--cert-oidc-issuer', '--deny-self-hosted-runners', '--hostname', '--digest-alg', '-d', '--bundle-from-oci', '--custom-trusted-root', '--no-public-good', '--source-ref', '--source-digest', '--signer-digest'] }
};
export const GH_GROUPS = Object.keys(GH);

const GH_TOKEN_RE = /\b(?:ghp|gho|ghs|ghu|ghr)_[A-Za-z0-9]+|\bgithub_pat_[A-Za-z0-9_]+/;
const GH_OPERATORS = new Set(['|', '||', '&&', ';', '<', '>', '>>', '2>', '2>&1', '&']);

// Check one parsed gh command. Returns { m: messages, key: 'pr create', w: words } (key is '' when the command is not usable).
function ghParse(t) {
	const m = [];
	if (GH_TOKEN_RE.test(t)) return { m: [err('That looks like a GitHub token. Never type or paste one into a command; use "gh auth login", or the GH_TOKEN environment variable. If it is real, revoke it on GitHub now.')], key: '', w: [] };
	const { words: all, open } = words(t);
	if (open) return { m: [err(`A ${open === '"' ? 'double' : 'single'} quote is not closed.`)], key: '', w: all };
	const cut = all.findIndex((x, n) => n > 0 && GH_OPERATORS.has(x));
	const w = cut < 0 ? all : all.slice(0, cut);
	if (w[0] !== 'gh') return { m: [err(`GitHub CLI commands start with "gh" (you typed "${w[0]}").`)], key: '', w };
	if (!w[1]) return { m: [err('Add a command after "gh", for example "gh pr list".')], key: '', w };
	if (w[1] === '--version' || w[1] === 'help') return { m: [], key: w[1], w };
	const group = w[1];
	if (!GH[group]) {
		const c = closest(group, GH_GROUPS);
		return { m: [err(`"${group}" is not a gh command group this course uses.${c ? ` Did you mean "${c}"?` : ''}`)], key: '', w };
	}
	const spec = GH[group];
	let key = group, i = 2;
	if (spec.subs) {
		const sub = w[2];
		if (!sub || sub.startsWith('-')) return { m: [err(`Add a subcommand after "gh ${group}", for example "gh ${group} ${spec.subs[0]}".`)], key: '', w };
		if (!spec.subs.includes(sub)) {
			const c = closest(sub, spec.subs);
			return { m: [err(`"${sub}" is not a subcommand of gh ${group}.${c ? ` Did you mean "${c}"?` : ` Try: ${spec.subs.slice(0, 6).join(', ')}.`}`)], key: '', w };
		}
		key = `${group} ${sub}`; i = 3;
	}
	const known = [...spec.flags, ...GH_GLOBAL];
	for (let k = i; k < w.length; k++) {
		const a = w[k];
		if (a === '--with-token') {
			const next = w[k + 1];
			if (next && !next.startsWith('-')) m.push(err('--with-token takes no value: it reads the token from standard input. Use "< file" or a pipe, never the token itself.'));
			continue;
		}
		if (!a.startsWith('-') || a === '-' || a === '--') continue;
		const flag = a.includes('=') ? a.slice(0, a.indexOf('=')) : a;
		if (flag === '--with-token') { m.push(err('--with-token takes no value: it reads the token from standard input.')); continue; }
		if (/^-\d+$/.test(flag) || /^-[A-Za-z]{2,}$/.test(flag) && flag.slice(1).split('').every((ch) => known.includes('-' + ch))) continue;
		if (!known.includes(flag)) {
			const c = closest(flag, known.filter((x) => x.startsWith('--')));
			m.push(warn(`"${flag}" is not a common option of gh ${key}.${c ? ` Did you mean "${c}"?` : ''}`));
		}
	}
	return { m, key, w };
}

const ghHas = (w, h) => h.split('|').some((x) => w.includes(x) || w.some((y) => y.startsWith(x + '=')));
const ghMissing = (h) => `Missing ${h.split('|').map((x) => `"${x}"`).join(' or ')}.`;

/**
 * Check one gh command line, or several (one per line) when expect.multi is true.
 * @param {string} text
 * @param {{ sub?: string, has?: string[], not?: string[], multi?: boolean }} expect  sub: required command, e.g. 'pr create'; has: words that must appear ("a|b" accepts either); not: words that must not; multi: allow one command per line
 */
export function ghCommand(text, expect = {}) {
	const lines = text.split('\n').map((l) => l.trim().replace(/^\$\s*/, '')).filter(Boolean);
	if (!lines.length) return result([err('Type a command.')]);
	if (lines.length > 1 && !expect.multi) return result([err('Type one command, on one line.')]);
	const parsed = lines.map(ghParse);
	const m = [];
	parsed.forEach((p, n) => { for (const x of p.m) m.push(lines.length > 1 ? { ...x, text: `Line ${n + 1}: ${x.text}` } : x); });
	if (!m.some((x) => x.level === 'error')) {
		const usable = parsed.filter((p) => p.key);
		const pick = expect.sub ? usable.filter((p) => p.key === expect.sub) : usable;
		if (expect.sub && !pick.length) {
			const shown = usable.map((p) => `"gh ${p.key}"`).join(', ');
			m.push(err(lines.length > 1 ? `None of your lines is "gh ${expect.sub}".` : `This step uses "gh ${expect.sub}", not ${shown}.`));
		} else {
			const best = pick.find((p) => (expect.has || []).every((h) => ghHas(p.w, h))) || pick[0];
			if (best) for (const h of expect.has || []) if (!ghHas(best.w, h)) m.push(err(ghMissing(h)));
			for (const n of expect.not || []) if (usable.some((p) => p.w.includes(n))) m.push(err(`Leave out "${n}" here.`));
		}
	}
	if (!m.some((x) => x.level === 'error')) m.unshift(good(parsed.length > 1 ? `Looks like ${parsed.length} valid gh commands.` : `Looks like a valid "gh ${parsed[0].key}" command.`));
	return result(m);
}

// ---------- .gitignore ----------
function globToRe(glob) {
	let re = '';
	for (let i = 0; i < glob.length; i++) {
		const c = glob[i];
		if (c === '*') {
			if (glob[i + 1] === '*') {
				const before = i === 0 || glob[i - 1] === '/';
				const after = glob[i + 2] === '/' || i + 2 === glob.length;
				if (before && after) { if (glob[i + 2] === '/') { re += '(?:.*/)?'; i += 2; } else { re += '.*'; i += 1; } continue; }
			}
			re += '[^/]*';
		} else if (c === '?') re += '[^/]';
		else if (c === '[') { const j = glob.indexOf(']', i + 2); if (j < 0) re += '\\['; else { let cls = glob.slice(i + 1, j); if (cls[0] === '!') cls = '^' + cls.slice(1); re += '[' + cls.replace(/\\/g, '\\\\') + ']'; i = j; } }
		else if (c === '\\' && i + 1 < glob.length) re += '\\' + glob[++i];
		else re += c.replace(/[.+^${}()|]/g, '\\$&');
	}
	return re;
}

export function parseIgnore(text) {
	const rules = [];
	text.split('\n').forEach((raw, n) => {
		let p = raw.replace(/(?<!\\)\s+$/, '');
		if (!p || p.startsWith('#')) return;
		let neg = false;
		if (p.startsWith('!')) { neg = true; p = p.slice(1); }
		else if (p.startsWith('\\!') || p.startsWith('\\#')) p = p.slice(1);
		let dirOnly = false;
		if (p.endsWith('/')) { dirOnly = true; p = p.slice(0, -1); }
		const anchored = p.includes('/');
		if (p.startsWith('/')) p = p.slice(1);
		const body = globToRe(p);
		const re = new RegExp('^' + (anchored ? '' : '(?:.*/)?') + body + '$');
		rules.push({ line: n + 1, raw, neg, dirOnly, re });
	});
	return rules;
}

// Is `path` ignored? Dirs end with "/". Follows Git: a path inside an ignored directory stays ignored.
export function isIgnored(rules, path) {
	const isDir = path.endsWith('/');
	const parts = path.replace(/\/$/, '').split('/');
	for (let k = 1; k <= parts.length; k++) {
		const sub = parts.slice(0, k).join('/');
		const dir = k < parts.length || isDir;
		let state = false, by = null;
		for (const r of rules) if ((!r.dirOnly || dir) && r.re.test(sub)) { state = !r.neg; by = r; }
		if (state && k < parts.length) return { ignored: true, by };
		if (k === parts.length) return { ignored: state, by };
	}
	return { ignored: false, by: null };
}

/** @param {{ ignore?: string[], keep?: string[] }} expect paths that must be ignored / must not be */
export function gitignore(text, expect = {}) {
	const m = [];
	const rules = parseIgnore(text);
	if (!rules.length) return result([err('No patterns yet. One pattern per line; # starts a comment.')]);
	text.split('\n').forEach((l, n) => { if (/^\s+\S/.test(l)) m.push(warn(`Line ${n + 1}: leading spaces are part of the pattern.`)); });
	for (const p of expect.ignore || []) { const r = isIgnored(rules, p); m.push(r.ignored ? good(`${p} is ignored (line ${r.by.line}: ${r.by.raw.trim()}).`) : err(`${p} should be ignored but is not.`)); }
	for (const p of expect.keep || []) { const r = isIgnored(rules, p); m.push(r.ignored ? err(`${p} must stay tracked, but line ${r.by.line} (${r.by.raw.trim()}) ignores it.`) : good(`${p} is kept.`)); }
	return result(m);
}

// ---------- commit messages and branch names ----------
export const CONVENTIONAL = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([\w./-]+\))?!?: \S/;

/** @param {{ conventional?: boolean, max?: number }} opts */
export function commitMessage(msg, opts = {}) {
	const m = [];
	const max = opts.max || 72;
	const ls = msg.replace(/\r/g, '').replace(/\n+$/, '').split('\n');
	const subject = ls[0] || '';
	if (!subject.trim()) return result([err('The first line (the subject) is empty.')]);
	if (subject.length > max) m.push(err(`The subject is ${subject.length} characters; keep it to ${max} or fewer (about 50 is ideal).`));
	else if (subject.length > 50) m.push(warn(`The subject is ${subject.length} characters; about 50 reads best in one-line logs.`));
	if (/\.\s*$/.test(subject)) m.push(warn('Leave the full stop off the subject line.'));
	const first = subject.replace(CONVENTIONAL.test(subject) ? /^[^:]+:\s*/ : /^/, '').split(/\s+/)[0] || '';
	if (/(ed|ing)$/i.test(first) && !/^(need|feed|seed|bring|string|ring)$/i.test(first)) m.push(warn(`Write the subject as a command ("Add", "Fix"), not "${first}".`));
	if (ls.length > 1 && ls[1].trim() !== '') m.push(err('Leave the second line blank: it separates the subject from the body.'));
	ls.slice(2).forEach((l, i) => { if (l.length > max && !/^\s*(https?:|[-*] \S+:\/\/)/.test(l)) m.push(warn(`Body line ${i + 3} is ${l.length} characters; wrap at ${max}.`)); });
	if (opts.conventional && !CONVENTIONAL.test(subject)) m.push(err('Conventional Commits start with a type and a colon, for example "fix: handle empty input" or "feat(login): add passkeys".'));
	if (!m.some((x) => x.level === 'error')) m.unshift(good('The message follows the rules.'));
	return result(m);
}

/** Git's own ref-name rules plus an optional team pattern (a RegExp or its source string). */
export function branchName(name, opts = {}) {
	const m = [];
	const n = name.trim();
	if (!n) return result([err('Type a branch name.')]);
	if (/\s/.test(n)) m.push(err('Branch names cannot contain spaces; use - instead.'));
	if (/[~^:?*[\\]/.test(n)) m.push(err('Branch names cannot contain ~ ^ : ? * [ or \\.'));
	if (n.includes('..')) m.push(err('Branch names cannot contain "..".'));
	if (n.includes('@{')) m.push(err('Branch names cannot contain "@{".'));
	if (n.startsWith('-')) m.push(err('Branch names cannot start with "-".'));
	if (n.endsWith('/') || n.endsWith('.') || n.endsWith('.lock')) m.push(err('Branch names cannot end with "/", "." or ".lock".'));
	if (n.includes('//') || n.split('/').some((p) => p.startsWith('.'))) m.push(err('Each part between slashes must be non-empty and must not start with ".".'));
	if (n === '@' || n === 'HEAD') m.push(err(`"${n}" is reserved.`));
	if (/[A-Z]/.test(n)) m.push(warn('Lower case avoids trouble on computers that ignore letter case.'));
	if (opts.pattern) { const re = typeof opts.pattern === 'string' ? new RegExp(opts.pattern) : opts.pattern; if (!re.test(n)) m.push(err(`Does not match the team pattern ${re.source}.`)); }
	if (!m.some((x) => x.level === 'error')) m.unshift(good('A valid branch name.'));
	return result(m);
}

// ---------- YAML, workflows, dependabot, CODEOWNERS, Markdown ----------
export function yaml(text) {
	const doc = parseDocument(text, { prettyErrors: true });
	const m = [];
	for (const e of doc.errors) m.push(err(`Line ${e.linePos?.[0]?.line ?? '?'}: ${e.message.split('\n')[0]}`));
	for (const w of doc.warnings) m.push(warn(`Line ${w.linePos?.[0]?.line ?? '?'}: ${w.message.split('\n')[0]}`));
	if (/^\t/m.test(text)) m.push(err('YAML does not allow tabs for indentation; use spaces.'));
	const r = result(m);
	r.data = m.some((x) => x.level === 'error') ? null : doc.toJS();
	if (r.ok) r.messages.unshift(good('Valid YAML.'));
	return r;
}

const CRON = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]];
export function cron(expr) {
	const f = expr.trim().split(/\s+/);
	if (f.length !== 5) return `has ${f.length} fields; GitHub expects 5 (minute hour day month weekday)`;
	for (let i = 0; i < 5; i++) {
		for (const part of f[i].split(',')) {
			const [range, step] = part.split('/');
			if (step !== undefined && !/^\d+$/.test(step)) return `field ${i + 1} has a bad step "${step}"`;
			if (range === '*') continue;
			const nums = range.split('-');
			if (!nums.every((x) => /^\d+$/.test(x))) return `field ${i + 1} ("${f[i]}") is not a number, range or *`;
			if (nums.some((x) => +x < CRON[i][0] || +x > CRON[i][1])) return `field ${i + 1} must be between ${CRON[i][0]} and ${CRON[i][1]}`;
		}
	}
	return null;
}

export function workflow(text) {
	const y = yaml(text);
	if (!y.ok) return y;
	const m = [];
	const d = y.data;
	if (!d || typeof d !== 'object') return result([err('A workflow is a YAML mapping with "on" and "jobs".')]);
	const on = d.on ?? d.true; // YAML 1.1 parsers read "on" as true
	if (on == null) m.push(err('Missing "on": what starts this workflow (push, pull_request, schedule, workflow_dispatch...).'));
	const sched = on && typeof on === 'object' && !Array.isArray(on) ? on.schedule : null;
	if (sched) for (const s of Array.isArray(sched) ? sched : []) { const e = s && s.cron ? cron(String(s.cron)) : 'is missing "cron"'; if (e) m.push(err(`Schedule "${s?.cron ?? ''}" ${e}.`)); }
	if (!d.jobs || typeof d.jobs !== 'object' || !Object.keys(d.jobs).length) m.push(err('Missing "jobs": at least one job.'));
	else for (const [id, job] of Object.entries(d.jobs)) {
		if (!/^[A-Za-z_][\w-]*$/.test(id)) m.push(err(`Job id "${id}" must start with a letter or _ and use only letters, digits, - and _.`));
		if (!job || typeof job !== 'object') { m.push(err(`Job "${id}" is empty.`)); continue; }
		if (job.uses) continue; // reusable workflow call
		if (!job['runs-on']) m.push(err(`Job "${id}" needs "runs-on" (for example ubuntu-latest).`));
		if (!Array.isArray(job.steps) || !job.steps.length) { m.push(err(`Job "${id}" needs a list of "steps".`)); continue; }
		job.steps.forEach((s, i) => {
			const where = `Job "${id}", step ${i + 1}`;
			if (!s || (!s.uses && !s.run)) return m.push(err(`${where} needs "uses" or "run".`));
			if (s.uses && s.run) m.push(err(`${where} has both "uses" and "run"; split it into two steps.`));
			if (s.uses && !s.uses.startsWith('./') && !s.uses.startsWith('docker://')) {
				if (!s.uses.includes('@')) m.push(err(`${where}: "${s.uses}" needs a version, for example @v5.`));
				else {
					const [name, ref] = s.uses.split('@');
					if (/^(main|master|HEAD)$/.test(ref)) m.push(warn(`${where}: "${s.uses}" follows a moving branch; pin a version or a commit SHA.`));
					else if (!/^[0-9a-f]{40}$/.test(ref) && !/^(actions|github)\//.test(name)) m.push(warn(`${where}: "${name}" is a third-party action; pinning to a full commit SHA is safer than "@${ref}".`));
				}
			}
		});
	}
	if (/\$\{\{\s*secrets\.[A-Z_]+\s*\}\}/.test(text) && /echo .*\$\{\{\s*secrets\./.test(text)) m.push(warn('Avoid echoing secrets; GitHub masks known secrets but derived values can leak.'));
	if (!m.some((x) => x.level === 'error')) m.unshift(good('The workflow has a valid shape.'));
	return result(m);
}

export function dependabot(text) {
	const y = yaml(text);
	if (!y.ok) return y;
	const d = y.data || {};
	const m = [];
	if (d.version !== 2) m.push(err('Start with "version: 2".'));
	if (!Array.isArray(d.updates) || !d.updates.length) m.push(err('Add an "updates" list with at least one entry.'));
	else d.updates.forEach((u, i) => {
		for (const k of ['package-ecosystem', 'directory']) if (!u?.[k] && !(k === 'directory' && u?.directories)) m.push(err(`Update ${i + 1} needs "${k}".`));
		if (!u?.schedule?.interval) m.push(err(`Update ${i + 1} needs "schedule: interval:" (daily, weekly or monthly).`));
	});
	if (!m.some((x) => x.level === 'error')) m.unshift(good('The Dependabot file has a valid shape.'));
	return result(m);
}

/** A GitHub issue form (.github/ISSUE_TEMPLATE/*.yml). */
export function issueForm(text) {
	const y = yaml(text);
	if (!y.ok) return y;
	const d = y.data || {};
	const m = [];
	for (const k of ['name', 'description']) if (!d[k] || typeof d[k] !== 'string') m.push(err(`Add a top-level "${k}".`));
	if (!Array.isArray(d.body) || !d.body.length) m.push(err('Add a "body" list with at least one field.'));
	else {
		const ids = new Set();
		const TYPES = ['markdown', 'textarea', 'input', 'dropdown', 'checkboxes'];
		d.body.forEach((f, i) => {
			const where = `Field ${i + 1}`;
			if (!f || !TYPES.includes(f.type)) return m.push(err(`${where}: "type" must be one of ${TYPES.join(', ')}.`));
			if (f.type === 'markdown') { if (!f.attributes?.value) m.push(err(`${where}: a markdown field needs attributes.value.`)); return; }
			if (!f.attributes?.label) m.push(err(`${where}: needs attributes.label.`));
			if (f.type === 'dropdown' && !(Array.isArray(f.attributes?.options) && f.attributes.options.length)) m.push(err(`${where}: a dropdown needs attributes.options.`));
			if (f.type === 'checkboxes' && !(Array.isArray(f.attributes?.options) && f.attributes.options.every((o) => o && o.label))) m.push(err(`${where}: checkboxes need options, each with a label.`));
			if (f.id) { if (ids.has(f.id)) m.push(err(`${where}: id "${f.id}" is used twice.`)); ids.add(f.id); }
		});
		if (d.body.every((f) => f?.type === 'markdown')) m.push(err('A form needs at least one field people can fill in, not only markdown.'));
	}
	if (!m.some((x) => x.level === 'error')) m.unshift(good('The issue form has a valid shape.'));
	return result(m);
}

export function codeowners(text) {
	const m = [];
	let n = 0;
	text.split('\n').forEach((raw, i) => {
		const l = raw.replace(/(^|\s)#.*$/, '').trim();
		if (!l) return;
		n++;
		const [pat, ...owners] = l.split(/\s+/);
		if (pat.startsWith('!')) m.push(err(`Line ${i + 1}: CODEOWNERS does not support "!" patterns.`));
		if (/\[.*\]/.test(pat)) m.push(err(`Line ${i + 1}: CODEOWNERS does not support [ ] ranges.`));
		for (const o of owners) if (!/^@[\w.-]+(\/[\w.-]+)?$/.test(o) && !/^[^@\s]+@[^@\s]+\.\w+$/.test(o)) m.push(err(`Line ${i + 1}: "${o}" is not an owner; use @user, @org/team or an email.`));
	});
	if (!n) m.push(err('No rules yet: a path pattern followed by one or more owners.'));
	if (!m.some((x) => x.level === 'error')) m.unshift(good(`${n} rule${n > 1 ? 's' : ''}; the last matching rule wins.`));
	return result(m);
}

/** Required Markdown headings (any level), matched case-insensitively by their start. */
export function markdownSections(text, required = []) {
	const heads = [...text.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)].map((x) => x[1].toLowerCase());
	const m = [];
	if (!/^#\s+\S/m.test(text)) m.push(err('Start with a title line: "# Name".'));
	for (const r of required) m.push(heads.some((h) => h.startsWith(r.toLowerCase())) ? good(`Has "${r}".`) : err(`Missing a "${r}" section.`));
	return result(m);
}

export const VALIDATORS = { gitCommand, ghCommand, gitignore, commitMessage, branchName, yaml, workflow, dependabot, issueForm, codeowners, markdownSections };
