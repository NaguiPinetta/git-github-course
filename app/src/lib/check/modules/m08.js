// Checks for Module 8. Format: see ../README.md.
// The local exercises share one practice repository, team-lab (built by practice/m08-team-lab.sh), and read the
// committed files access-map.md, .github/CODEOWNERS and project-plan.md. The Markdown helpers below are inline
// because text.js has no section or table reader.

const SLUG = 'modules/m08-teams-organizations-and-projects/';
const ROLES = ['read', 'triage', 'write', 'maintain', 'admin'];

const committed = (r, git, path) => r.fileAt(git, 'HEAD', path);

// Text of a section: from a heading that starts with `name` to the next heading of the same or a higher level.
function section(md, name) {
	const lines = md.split('\n');
	let start = -1, level = 0;
	for (let i = 0; i < lines.length; i++) {
		const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(lines[i]);
		if (m && start < 0 && m[2].toLowerCase().startsWith(name.toLowerCase())) { start = i; level = m[1].length; continue; }
		if (m && start >= 0 && m[1].length <= level) return lines.slice(start + 1, i).join('\n');
	}
	return start < 0 ? null : lines.slice(start + 1).join('\n');
}
const bullets = (s) => (s || '').split('\n').filter((l) => /^\s*[-*]\s+\S/.test(l)).map((l) => l.replace(/^\s*[-*]\s+/, ''));
const numbered = (s) => (s || '').split('\n').filter((l) => /^\s*\d+\.\s+\S/.test(l));

// Rows of the first Markdown table: { head: [cells], rows: [[cells]] }
function table(md) {
	const t = md.split('\n').filter((l) => l.trim().startsWith('|'));
	const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
	if (t.length < 2) return { head: [], rows: [] };
	return { head: cells(t[0]).map((c) => c.toLowerCase()), rows: t.slice(2).map(cells) };
}

// Does a CODEOWNERS pattern match a path? A close copy of GitHub's rules: a leading / anchors to the root, a
// pattern with a slash in the middle is anchored, a trailing / means a folder and everything below it, * does not
// cross folders and ** does. A pattern ending in * does not reach into sub-folders (docs/* is only the direct files).
function matches(pattern, path) {
	if (pattern === '*') return true;
	let p = pattern;
	const dirOnly = p.endsWith('/');
	const anchored = p.startsWith('/') || p.replace(/\/$/, '').includes('/');
	p = p.replace(/^\//, '').replace(/\/$/, '');
	const reach = dirOnly || !(p.endsWith('*') && !p.endsWith('**'));
	let re = '';
	for (let i = 0; i < p.length; i++) {
		const c = p[i];
		if (c === '*' && p[i + 1] === '*') { if (p[i + 2] === '/') { re += '(?:.*/)?'; i += 2; } else { re += '.*'; i += 1; } }
		else if (c === '*') re += '[^/]*';
		else if (c === '?') re += '[^/]';
		else re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
	}
	return new RegExp((anchored ? '^' : '^(?:.*/)?') + re + (reach ? '(?:/.*)?' : '') + '$').test(path);
}
function rules(text) {
	return text.split('\n').map((l) => l.replace(/(^|\s)#.*$/, '').trim()).filter(Boolean).map((l) => { const [pattern, ...owners] = l.split(/\s+/); return { pattern, owners }; });
}

// ---------- the files the fixtures write (same text the lessons show) ----------
const MAP = [
	'# Access map for team-lab', '', 'Last reviewed: 2026-12-14', '',
	'| Person or team | Role | Why | Review date |', '|---|---|---|---|',
	'| @sam-example | admin | Owns the repository and its settings | 2027-03-14 |',
	'| @robin-example | write | Core developer, merges reviewed pull requests | 2027-03-14 |',
	'| @kim-example | triage | Sorts issues and labels, does not change code | 2027-03-14 |',
	'| @lee-example | read | Contractor, reads code and comments | 2027-03-14 |', '',
	'### Main branch protection', '',
	'- Who may push to main: nobody directly; every change arrives by pull request.',
	'- Required reviews: one approving review, from someone other than the author.',
	'- Required checks: the CI check named "build" must pass before merge.', ''
].join('\n');
const ORG = [
	'', '### Organization owners', '', '- @sam-example', '- @robin-example', '',
	'### Base permission', '', 'Base permission: read. Members see every repository and get more access through teams.', ''
].join('\n');
const OWNERS = [
	'# Everything has a default owner. Later lines win over earlier ones.', '*            @example-org/maintainers', '',
	'# Documentation', '/docs/       @example-org/docs-team', '',
	'# Front-end code', '*.js         @example-org/web-team', '*.css        @example-org/web-team', '',
	'# Automation and deployment: tighter control', '/.github/    @example-org/maintainers', '/scripts/    @example-org/maintainers', ''
].join('\n');
const PLAN = [
	'# Project plan for team-lab', '', '### Fields', '',
	'- Status (single select): Backlog, Ready, In progress, In review, Done', '- Priority (single select): P1, P2, P3',
	'- Iteration (iteration, 2 weeks)', '- Target date (date)', '',
	'### Views', '', '- Table "All work": every item, grouped by Status', '- Board "Current iteration": columns from Status, filtered to the current iteration', '',
	'### Items', '', '- #1 Fix the typo on the menu page', '- #2 Add parking info', '- #3 Move the retro to Friday', ''
].join('\n');
const BOARD = [
	'', '### Board', '', 'Columns come from the Status field:', '', '- Backlog', '- Ready', '- In progress', '- In review', '- Done', '',
	'WIP limit: 3 items In progress per person, 5 items In review for the team.', '',
	'### Triage', '', '1. Every new item lands in Backlog with no priority.',
	'2. On Monday the team reads the new items, sets Priority and drops what we will not do.',
	'3. Items we will do this iteration move to Ready, in priority order.', ''
].join('\n');
const ROAD = [
	'', '### Roadmap', '', '- Layout: roadmap, bars drawn from Start date to Target date',
	'- Milestone "Launch": due 2027-03-31, groups everything needed for the launch',
	'- Iteration: 2 weeks, used for planning the sprint, not for the launch date',
	'- Items without a Target date are not on the roadmap; Priority P1 items always have one',
	'- Review: first Monday of each month, move or remove dates that are no longer true', ''
].join('\n');
const AUTO = [
	'', '### Automations', '', '- Item added to project: set Status to Backlog', '- Item closed: set Status to Done',
	'- Pull request merged: set Status to Done', '- Auto-add: issues and pull requests from this repository that carry the label "board"',
	'- Auto-archive: Done items disappear from the board after the period we choose in the settings', ''
].join('\n');

// fixture helpers: write a file from text and commit it
const put = (path, text, msg, append = false) => `cd team-lab && mkdir -p "$(dirname ${path})" && cat ${append ? '>>' : '>'} ${path} <<'EOF_M08'\n${text}\nEOF_M08\ngit add ${path} && git commit -qm "${msg}"`;
const LAB = 'bash "$COURSE/practice/m08-team-lab.sh" >/dev/null';
const s81 = put('access-map.md', MAP, 'Add access map');
const s82 = put('access-map.md', ORG, 'Add organization owners and base permission', true);
const s83 = put('.github/CODEOWNERS', OWNERS, 'Add CODEOWNERS');
const s84 = put('project-plan.md', PLAN, 'Add project plan');
const s85 = put('project-plan.md', BOARD, 'Add board columns and triage flow', true);
const s86 = put('project-plan.md', ROAD, 'Add roadmap', true);
const s87 = put('project-plan.md', AUTO, 'Add automations', true);

const upTo = (...steps) => [LAB, ...steps];
// a bad start for the plan lessons: a plan that is only a title
const thin = (file, text) => [LAB, put(file, text, 'Add ' + file)];

export const local = {
	'8.1': {
		title: 'Lesson 8.1 · Collaborators and members',
		dir: 'team-lab',
		checks: [
			{ name: 'access-map.md is committed', test: (r, git) => r.tracked(git, 'access-map.md') && committed(r, git, 'access-map.md').length > 0, hint: 'Step 4: git add access-map.md, then git commit -m "Add access map".' },
			{ name: 'The table has the columns Person or team, Role, Why and Review date', test: (r, git) => table(committed(r, git, 'access-map.md')).head.join('|') === 'person or team|role|why|review date', hint: 'Step 3: the header row must be exactly | Person or team | Role | Why | Review date |.' },
			{ name: 'At least three people or teams, each with a reason', test: (r, git) => { const t = table(committed(r, git, 'access-map.md')).rows; return t.length >= 3 && t.every((c) => c[0] && c[2]); }, hint: 'Step 3: one row for each person or team, with a name and a Why.' },
			{ name: 'Every role is read, triage, write, maintain or admin', test: (r, git) => { const t = table(committed(r, git, 'access-map.md')).rows; return t.length > 0 && t.every((c) => ROLES.includes((c[1] || '').toLowerCase())); }, hint: 'Step 3: use only the five repository roles in the Role column.' },
			{ name: 'No more than half of the rows are admin (least privilege)', test: (r, git) => { const t = table(committed(r, git, 'access-map.md')).rows; return t.length > 0 && t.filter((c) => (c[1] || '').toLowerCase() === 'admin').length * 2 <= t.length; }, hint: 'Give most people write, triage or read; keep admin for very few.' },
			{ name: 'Every row has a review date like 2027-03-14', test: (r, git) => { const t = table(committed(r, git, 'access-map.md')).rows; return t.length > 0 && t.every((c) => /^\d{4}-\d{2}-\d{2}$/.test(c[3] || '')); }, hint: 'Step 3: write the review date as YYYY-MM-DD in the last column.' },
			{ name: 'A Main branch protection section covers reviews and checks', test: (r, git) => { const s = section(committed(r, git, 'access-map.md'), 'Main branch protection'); return !!s && /review/i.test(s) && /check/i.test(s); }, hint: 'Step 3: add the section "Main branch protection" with who may push, required reviews and required checks.' }
		],
		fixtures: {
			good: upTo(s81),
			bad: upTo(put('access-map.md', '# Access\n\n| Person | Role |\n|---|---|\n| @sam-example | owner |\n| @robin-example | admin |\n', 'Add access map'))
		}
	},
	'8.2': {
		title: 'Lesson 8.2 · Organizations',
		dir: 'team-lab',
		checks: [
			{ name: 'The committed access map has an Organization owners section', test: (r, git) => section(committed(r, git, 'access-map.md'), 'Organization owners') !== null, hint: 'Step 3: append the section "Organization owners" to access-map.md and commit it (step 4).' },
			{ name: 'At least two different owners are listed', test: (r, git) => new Set(bullets(section(committed(r, git, 'access-map.md'), 'Organization owners'))).size >= 2, hint: 'Step 3: list two owners as bullet points, so the organization is never locked.' },
			{ name: 'A Base permission section names read or none', test: (r, git) => /base permission:\s*(read|none|no permission)/i.test(section(committed(r, git, 'access-map.md'), 'Base permission') || ''), hint: 'Step 3: write "Base permission: read." in the section "Base permission".' },
			{ name: 'The lesson 8.1 table is still there', test: (r, git) => table(committed(r, git, 'access-map.md')).rows.length >= 3, hint: 'Append with >> in step 3; a single > would overwrite the table from Lesson 8.1.' }
		],
		fixtures: {
			good: upTo(s81, s82),
			bad: upTo(s81, put('access-map.md', '\n### Organization owners\n\n- @sam-example\n\n### Base permission\n\nBase permission: write.\n', 'Add organization', true))
		}
	},
	'8.3': {
		title: 'Lesson 8.3 · Teams and code owners',
		dir: 'team-lab',
		checks: [
			{ name: '.github/CODEOWNERS is committed', test: (r, git) => r.tracked(git, '.github/CODEOWNERS'), hint: 'Steps 2 and 3: write .github/CODEOWNERS, then git add and git commit.' },
			{ name: 'The file passes the CODEOWNERS validator', test: (r, git, ctx) => ctx.text.codeowners(committed(r, git, '.github/CODEOWNERS')).ok, hint: 'Each line is a pattern and then owners such as @example-org/web-team; no ! and no [ ].' },
			{ name: 'The first rule is the default owner *', test: (r, git) => (rules(committed(r, git, '.github/CODEOWNERS'))[0] || {}).pattern === '*', hint: 'The last matching line wins, so the broad * rule goes first.' },
			{ name: 'At least one owner is a team (@org/team)', test: (r, git) => rules(committed(r, git, '.github/CODEOWNERS')).some((x) => x.owners.some((o) => /^@[\w.-]+\/[\w.-]+$/.test(o))), hint: 'Use @example-org/web-team style owners for teams.' },
			{ name: 'Every pattern matches a file that exists', test: (r, git) => { const files = r.trackedFiles(git); const bad = rules(committed(r, git, '.github/CODEOWNERS')).filter((x) => !files.some((f) => matches(x.pattern, f))); return bad.length === 0 && files.length > 0; }, hint: 'Run git ls-files and compare: a pattern like /documentation/ matches nothing when the folder is docs/.' },
			{ name: 'The .github folder is owned by a rule other than *', test: (r, git) => rules(committed(r, git, '.github/CODEOWNERS')).some((x) => x.pattern !== '*' && matches(x.pattern, '.github/CODEOWNERS')), hint: 'Add /.github/ with your maintainers team, so changes to CODEOWNERS need their review.' }
		],
		fixtures: {
			good: upTo(s83),
			bad: upTo(put('.github/CODEOWNERS', '/documentation/ docs-team\n*.js @example-org/web-team\n!*.md @example-org/docs-team\n', 'Add CODEOWNERS'))
		}
	},
	'8.4': {
		title: 'Lesson 8.4 · Planning with GitHub Projects',
		dir: 'team-lab',
		checks: [
			{ name: 'project-plan.md is committed', test: (r, git) => r.tracked(git, 'project-plan.md') && committed(r, git, 'project-plan.md').length > 0, hint: 'Step 3: git add project-plan.md, then git commit -m "Add project plan".' },
			{ name: 'It has Fields, Views and Items sections', test: (r, git) => ['Fields', 'Views', 'Items'].every((n) => section(committed(r, git, 'project-plan.md'), n) !== null), hint: 'Step 2: the plan needs the sections Fields, Views and Items.' },
			{ name: 'Fields names Status, Priority and Iteration', test: (r, git) => { const s = section(committed(r, git, 'project-plan.md'), 'Fields') || ''; return /status/i.test(s) && /priority/i.test(s) && /iteration/i.test(s); }, hint: 'Step 2: list the fields Status, Priority, Iteration and Target date.' },
			{ name: 'Views uses at least two different layouts', test: (r, git) => { const s = (section(committed(r, git, 'project-plan.md'), 'Views') || '').toLowerCase(); return ['table', 'board', 'roadmap'].filter((w) => s.includes(w)).length >= 2; }, hint: 'Step 2: name a table view and a board view.' },
			{ name: 'Items lists at least three issues, like #1', test: (r, git) => bullets(section(committed(r, git, 'project-plan.md'), 'Items')).filter((b) => /#\d+/.test(b)).length >= 3, hint: 'Step 2: three bullet points under Items, each starting with an issue number such as #1.' }
		],
		fixtures: {
			good: upTo(s84),
			bad: upTo(put('project-plan.md', '# Plan\n\n### Fields\n\n- Status\n\n### Views\n\n- Table "All work"\n', 'Add project plan'))
		}
	},
	'8.5': {
		title: 'Lesson 8.5 · Kanban boards',
		dir: 'team-lab',
		checks: [
			{ name: 'The committed plan has a Board section with at least four columns', test: (r, git) => bullets(section(committed(r, git, 'project-plan.md'), 'Board')).length >= 4, hint: 'Step 2: append the Board section with one bullet for each column, then commit (step 3).' },
			{ name: 'The columns include In progress and Done', test: (r, git) => { const b = bullets(section(committed(r, git, 'project-plan.md'), 'Board')).join('\n').toLowerCase(); return b.includes('in progress') && b.includes('done'); }, hint: 'A board needs at least a stage where work happens and a Done column.' },
			{ name: 'Every column is also a Status option in Fields', test: (r, git) => { const md = committed(r, git, 'project-plan.md'); const st = (bullets(section(md, 'Fields')).find((b) => /^status/i.test(b)) || '').toLowerCase(); const cols = bullets(section(md, 'Board')); return cols.length > 0 && cols.every((c) => st.includes(c.toLowerCase())); }, hint: 'Columns come from the Status field: use the same words in Fields and in Board.' },
			{ name: 'A WIP limit with a number is written down', test: (r, git) => /WIP limit[^\n]*\d/i.test(committed(r, git, 'project-plan.md')), hint: 'Step 2: add a line such as "WIP limit: 3 items In progress per person".' },
			{ name: 'A Triage section has at least three numbered steps', test: (r, git) => numbered(section(committed(r, git, 'project-plan.md'), 'Triage')).length >= 3, hint: 'Step 2: write the triage flow as steps 1, 2 and 3.' }
		],
		fixtures: {
			good: upTo(s84, s85),
			bad: upTo(s84, put('project-plan.md', '\n### Board\n\n- Todo\n- Doing\n\nWIP limit: none\n', 'Add board', true))
		}
	},
	'8.6': {
		title: 'Lesson 8.6 · Roadmaps',
		dir: 'team-lab',
		checks: [
			{ name: 'The committed plan has a Roadmap section', test: (r, git) => section(committed(r, git, 'project-plan.md'), 'Roadmap') !== null, hint: 'Step 3: append the Roadmap section to project-plan.md and commit it (step 4).' },
			{ name: 'It names a Start date and a Target date', test: (r, git) => { const s = section(committed(r, git, 'project-plan.md'), 'Roadmap') || ''; return /start date/i.test(s) && /target date/i.test(s); }, hint: 'A roadmap bar needs two date fields: say which are Start date and Target date.' },
			{ name: 'It explains both a milestone and an iteration', test: (r, git) => { const s = section(committed(r, git, 'project-plan.md'), 'Roadmap') || ''; return /milestone/i.test(s) && /iteration/i.test(s); }, hint: 'Add one line for the milestone and one for the iteration.' },
			{ name: 'A milestone due date is written as YYYY-MM-DD', test: (r, git) => /\b\d{4}-\d{2}-\d{2}\b/.test(section(committed(r, git, 'project-plan.md'), 'Roadmap') || ''), hint: 'Step 3: "due 2027-03-31" or another real date.' },
			{ name: 'A review rhythm is stated', test: (r, git) => bullets(section(committed(r, git, 'project-plan.md'), 'Roadmap')).some((b) => /^review/i.test(b)), hint: 'Add a line starting with "Review:" and how often the roadmap is checked.' }
		],
		fixtures: {
			good: upTo(s84, s85, s86),
			bad: upTo(s84, put('project-plan.md', '\n### Roadmap\n\n- Layout: roadmap\n- Milestone "Launch": soon\n', 'Add roadmap', true))
		}
	},
	'8.7': {
		title: 'Lesson 8.7 · Project automations',
		dir: 'team-lab',
		checks: [
			{ name: 'The committed plan has an Automations section', test: (r, git) => section(committed(r, git, 'project-plan.md'), 'Automations') !== null, hint: 'Step 3: append the Automations section to project-plan.md and commit it (step 4).' },
			{ name: 'At least three of the five automations are listed', test: (r, git) => { const s = section(committed(r, git, 'project-plan.md'), 'Automations') || ''; return [/item added/i, /item closed/i, /pull request merged/i, /auto-add/i, /auto-archive/i].filter((re) => re.test(s)).length >= 3; }, hint: 'List item added, item closed, pull request merged, auto-add and auto-archive.' },
			{ name: 'The status workflows say which Status they set', test: (r, git) => bullets(section(committed(r, git, 'project-plan.md'), 'Automations')).filter((b) => /set status to \w+/i.test(b)).length >= 2, hint: 'Write each as "Item closed: set Status to Done".' },
			{ name: 'The Status values are real columns of the board', test: (r, git) => { const md = committed(r, git, 'project-plan.md'); const cols = bullets(section(md, 'Board')).map((c) => c.toLowerCase()); const set = bullets(section(md, 'Automations')).map((b) => /set status to ([\w ]+)/i.exec(b)).filter(Boolean).map((m) => m[1].trim().toLowerCase()); return set.length > 0 && set.every((v) => cols.some((c) => c.startsWith(v))); }, hint: 'An automation can only set a Status that exists: use the same words as the Board section.' }
		],
		fixtures: {
			good: upTo(s84, s85, s86, s87),
			bad: upTo(s84, s85, put('project-plan.md', '\n### Automations\n\n- Item closed: set Status to Finished\n- Item added: nothing yet\n', 'Add automations', true))
		}
	}
};

const SAMPLE_MAP = '# Access map\n\n| Person or team | Role | Why | Review date |\n|---|---|---|---|\n| @sam-example | admin | Owns the repository | 2027-03-14 |\n| @robin-example | write | Core developer | 2027-03-14 |\n\n## Main branch protection\n\n- Pull request required; one review; the build check must pass.\n';

export const browser = {
	[SLUG + '8-1-collaborators-and-members']: [
		{
			after: '**Who has access?**',
			k: 'input',
			title: 'Check: an access map',
			prompt: 'Write the skeleton of an access map: a title, a table with the columns Person or team, Role, Why and Review date, and a section called "Main branch protection".',
			validator: 'markdownSections',
			args: ['Main branch protection'],
			placeholder: '# Access map\n\n| Person or team | Role | Why | Review date |\n|---|---|---|---|\n...',
			sample: SAMPLE_MAP,
			wrong: '| Person | Role |\n|---|---|\n| Sam | admin |\n'
		}
	],
	[SLUG + '8-3-teams-and-code-owners']: [
		{
			after: '**Syntax.**',
			k: 'input',
			title: 'Check: a CODEOWNERS file',
			prompt: 'Write a CODEOWNERS file: a default owner for everything, then the docs folder owned by the team @example-org/docs-team.',
			validator: 'codeowners',
			args: {},
			placeholder: '* @example-org/maintainers\n/docs/ ...',
			sample: '# Default owner\n*       @example-org/maintainers\n\n# Documentation\n/docs/  @example-org/docs-team\n',
			wrong: '*       example-org/maintainers\n!/docs/ @example-org/docs-team\n'
		}
	],
	[SLUG + '8-4-planning-with-github-projects']: [
		{
			after: '**A plan on paper first.**',
			k: 'input',
			title: 'Check: a project plan',
			prompt: 'Write the skeleton of a project plan: a title and the sections Fields, Views and Items.',
			validator: 'markdownSections',
			args: ['Fields', 'Views', 'Items'],
			placeholder: '# Project plan\n\n## Fields\n...',
			sample: '# Project plan\n\n## Fields\n\n- Status (single select)\n- Priority (single select)\n\n## Views\n\n- Table "All work"\n\n## Items\n\n- #1 First task\n',
			wrong: '# Project plan\n\n## Fields\n\n- Status\n'
		}
	],
	[SLUG + '8-5-kanban-boards']: [
		{
			after: '**A triage flow**',
			k: 'input',
			title: 'Check: a board section',
			prompt: 'Write the skeleton of a board plan: a title and the sections Board and Triage.',
			validator: 'markdownSections',
			args: ['Board', 'Triage'],
			placeholder: '# Board plan\n\n## Board\n...',
			sample: '# Board plan\n\n## Board\n\n- Backlog\n- In progress\n- Done\n\nWIP limit: 3 items In progress per person.\n\n## Triage\n\n1. New items land in Backlog.\n',
			wrong: '# Board plan\n\n## Board\n\n- Backlog\n'
		}
	],
	[SLUG + '8-7-project-automations']: [
		{
			after: '**Write the rules down.**',
			k: 'input',
			title: 'Check: an automation list',
			prompt: 'Write the skeleton of an automation list: a title and a section called "Automations" that lists at least one rule.',
			validator: 'markdownSections',
			args: ['Automations'],
			placeholder: '# Project rules\n\n## Automations\n...',
			sample: '# Project rules\n\n## Automations\n\n- Item closed: set Status to Done\n',
			wrong: 'Automations: item closed sets Done\n'
		}
	]
};
