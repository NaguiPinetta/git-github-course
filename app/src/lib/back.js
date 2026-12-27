// The module a lesson belongs to, as { n, name } (null outside a module, e.g. the capstone).
export function backFor(toc, here) {
	const m = toc.find((e) => e.mod && e.mod.n === here?.module);
	return m ? { n: m.mod.n, name: m.mod.name } : null;
}
