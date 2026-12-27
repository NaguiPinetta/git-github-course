// Everything course-specific that the app engine needs. The engine files read only this.
// To start a new course from this engine: copy app/, then edit this file.
export default {
	title: 'Git and GitHub',
	// lines of the pixel title on the home page (letters A–Z, digits and spaces)
	pixel: ['GIT AND', 'GITHUB'],
	tagline: 'A hands-on course for people who work in a team repository',
	// number of lessons the outline must have (checked by the tests)
	lessons: 90,
	// the section heading that becomes a writing card
	noteHeading: 'Playbook note',
	kitName: 'Work kit',
	kitLede: 'Each module adds one tool to your work kit, most of them real files for your repository at work.',
	// folder the learner cloned the course into, for the "run it" box
	repoDir: 'git-github-course',
	// localStorage key prefix (keeps two courses on one browser apart)
	storage: 'gg',
	cardTypes: [
		['Watch', 'A short video for the lesson.', 'w'],
		['Read', 'The key points, with the full lesson text one tap away.', 'r'],
		['Try', 'Commands to run in your practice repo, then what you should see.', 't'],
		['At work', 'The same move on your real repository, safely.', 'e'],
		['Check', 'The lesson questions, answer hidden until you ask.', 'c'],
		['Write', 'Your notes for the team Git playbook, kept here.', 'n']
	]
};
