// Where a relative link in the course text leads on the site. Pages of the course open here; every other file
// (ready-to-copy kit files, practice files, notes) opens in the course's public repository.
export function courseLink(href, from, { repo, hasPage }) {
	const u = new URL(href, 'https://x/course/' + from);
	const path = decodeURIComponent(u.pathname.slice(1));
	const inCourse = path.startsWith('course/') ? path.slice(7) : null;
	const diagram = path.match(/\.gitbook\/assets\/diagrams\/(?:.*\/)?([^/]+)$/);
	if (diagram) return '@/diagrams/' + diagram[1];
	if (inCourse && hasPage(inCourse)) return '@/learn/' + inCourse.replace(/\.md$/, '') + u.hash;
	return `https://github.com/NaguiPinetta/${repo}/${path.endsWith('/') ? 'tree' : 'blob'}/main${u.pathname}${u.hash}`;
}
