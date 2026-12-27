// Local checks over a real Git repository. Pure over one function: git(args[]) -> stdout (string),
// which throws when git exits non-zero. No network: only local git plumbing is used.
// Each check returns true / false. `fs` helpers are passed in so this file has no Node imports.

const lines = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean);
const tryGit = (git, args) => { try { return { ok: true, out: git(args) }; } catch { return { ok: false, out: '' }; } };

export const repo = {
	isRepo: (git) => tryGit(git, ['rev-parse', '--git-dir']).ok,
	hasCommits: (git) => tryGit(git, ['rev-parse', '--verify', '-q', 'HEAD']).ok,
	commitCount: (git, ref = 'HEAD') => { const r = tryGit(git, ['rev-list', '--count', ref]); return r.ok ? +r.out.trim() : 0; },
	branches: (git) => lines(tryGit(git, ['for-each-ref', '--format=%(refname:short)', 'refs/heads']).out),
	branchExists: (git, name) => tryGit(git, ['show-ref', '--verify', '-q', 'refs/heads/' + name]).ok,
	currentBranch: (git) => tryGit(git, ['symbolic-ref', '-q', '--short', 'HEAD']).out.trim(),
	isDetached: (git) => !tryGit(git, ['symbolic-ref', '-q', 'HEAD']).ok && repo.hasCommits(git),
	subject: (git, ref = 'HEAD') => tryGit(git, ['log', '-1', '--format=%s', ref]).out.trim(),
	subjects: (git, ref = 'HEAD', n = 50) => lines(tryGit(git, ['log', `-${n}`, '--format=%s', ref]).out),
	message: (git, ref = 'HEAD') => tryGit(git, ['log', '-1', '--format=%B', ref]).out.replace(/\n+$/, ''),
	tracked: (git, path) => tryGit(git, ['ls-files', '--error-unmatch', '--', path]).ok,
	trackedFiles: (git) => lines(tryGit(git, ['ls-files']).out),
	ignored: (git, path) => tryGit(git, ['check-ignore', '-q', '--no-index', '--', path]).ok,
	// porcelain status: [{ x, y, path }] where x = staging area, y = working directory
	status: (git) => tryGit(git, ['status', '--porcelain=v1', '-uall']).out.split('\n').filter(Boolean).map((l) => ({ x: l[0], y: l[1], path: l.slice(3) })),
	clean: (git) => repo.status(git).length === 0,
	staged: (git, path) => repo.status(git).some((s) => s.path === path && s.x !== ' ' && s.x !== '?'),
	unstaged: (git, path) => repo.status(git).some((s) => s.path === path && s.y !== ' ' && s.x !== '?'),
	untracked: (git, path) => repo.status(git).some((s) => s.path === path && s.x === '?'),
	stashCount: (git) => lines(tryGit(git, ['stash', 'list']).out).length,
	tagExists: (git, name) => tryGit(git, ['show-ref', '--verify', '-q', 'refs/tags/' + name]).ok,
	tagAnnotated: (git, name) => tryGit(git, ['cat-file', '-t', 'refs/tags/' + name]).out.trim() === 'tag',
	resolve: (git, ref) => tryGit(git, ['rev-parse', '--verify', '-q', ref + '^{commit}']).out.trim(),
	remotes: (git) => lines(tryGit(git, ['remote']).out),
	remoteUrl: (git, name) => tryGit(git, ['remote', 'get-url', name]).out.trim(),
	upstream: (git, branch) => tryGit(git, ['rev-parse', '--abbrev-ref', branch + '@{upstream}']).out.trim(),
	// [ahead, behind] of a against b
	aheadBehind: (git, a, b) => { const r = tryGit(git, ['rev-list', '--left-right', '--count', `${a}...${b}`]); return r.ok ? r.out.trim().split(/\s+/).map(Number) : [0, 0]; },
	isAncestor: (git, a, b) => tryGit(git, ['merge-base', '--is-ancestor', a, b]).ok,
	mergeCommits: (git, ref = 'HEAD') => lines(tryGit(git, ['rev-list', '--merges', ref]).out).length,
	linear: (git, ref = 'HEAD') => repo.hasCommits(git) && repo.mergeCommits(git, ref) === 0,
	parents: (git, ref = 'HEAD') => tryGit(git, ['log', '-1', '--format=%P', ref]).out.trim().split(/\s+/).filter(Boolean).length,
	conflictMarkers: (git) => tryGit(git, ['grep', '-n', '-E', '^(<<<<<<<|>>>>>>>)( |$)']).ok,
	inMerge: (git) => tryGit(git, ['rev-parse', '-q', '--verify', 'MERGE_HEAD']).ok,
	config: (git, key) => tryGit(git, ['config', '--get', key]).out.trim(),
	fileAt: (git, ref, path) => tryGit(git, ['show', `${ref}:${path}`]).out,
	gitDir: (git) => tryGit(git, ['rev-parse', '--absolute-git-dir']).out.trim()
};
