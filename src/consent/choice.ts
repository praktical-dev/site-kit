// The visitor's cookie choice: kept in localStorage (essential, so it needs no
// consent), applied to the page, and announced to the site's own code.
export interface Choice {
	version: string;
	granted: Record<string, boolean>;
	at: number;
}

const KEY = 'praktical-consent';

// What each category leaves behind, removed when it is withdrawn.
const LEFTOVERS: Record<string, string[]> = {
	analytics: ['ph_', '__ph', '_ga', '_gid', '_gat'],
	marketing: ['_fbp', '_fbc', '_gcl', 'fr', '_ttp', '_uet']
};

export function stored(version: string): Choice | null {
	try {
		const choice = JSON.parse(localStorage.getItem(KEY) || 'null') as Choice | null;
		return choice && choice.version === version ? choice : null; // a new notice asks again
	} catch {
		return null;
	}
}

export function save(version: string, granted: Record<string, boolean>): Choice {
	const choice = { version, granted, at: Date.now() };
	try {
		localStorage.setItem(KEY, JSON.stringify(choice));
	} catch {
		/* private mode: the choice lasts for this page only */
	}
	return choice;
}

/** Runs the site's scripts held back as <script type="text/plain" data-consent="analytics">. */
export function activate(granted: Record<string, boolean>): string[] {
	const ran: string[] = [];
	document.querySelectorAll<HTMLScriptElement>('script[type="text/plain"][data-consent]').forEach((held) => {
		const category = held.dataset.consent!;
		if (!granted[category]) return;
		const script = document.createElement('script');
		for (const { name, value } of Array.from(held.attributes)) {
			if (name !== 'type' && name !== 'data-consent') script.setAttribute(name, value);
		}
		if (held.dataset.type) script.type = held.dataset.type;
		script.text = held.text;
		held.replaceWith(script);
		ran.push(category);
	});
	return ran;
}

/** Removes what a withdrawn category stored, on this host and its parent domains. */
export function forget(category: string): void {
	const prefixes = LEFTOVERS[category] || [];
	const hit = (name: string) => prefixes.some((p) => name.startsWith(p));
	for (const raw of document.cookie.split(';')) {
		const name = raw.split('=')[0].trim();
		if (!hit(name)) continue;
		const parts = location.hostname.split('.');
		for (let i = 0; i < parts.length - 1; i++) {
			const domain = parts.slice(i).join('.');
			document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
		}
		document.cookie = `${name}=; Max-Age=0; path=/`;
	}
	try {
		for (const key of Object.keys(localStorage)) if (hit(key)) localStorage.removeItem(key);
		for (const key of Object.keys(sessionStorage)) if (hit(key)) sessionStorage.removeItem(key);
	} catch {
		/* nothing stored */
	}
}
