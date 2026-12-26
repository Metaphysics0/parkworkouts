import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

// The rest of the site is prerendered; this endpoint has to run on the server.
export const prerender = false;

const MAX = { name: 100, email: 200, goal: 5000, choice: 50 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Abuse limits. Counters live in memory, so each server instance keeps its own;
// that's enough to stop a script hammering the form. Resend's own daily quota is the backstop.
const PER_IP = { max: 3, windowMs: 10 * 60 * 1000 };
const PER_INSTANCE = { max: 30, windowMs: 60 * 60 * 1000 };
const MIN_FILL_MS = 3000;

const sendsByIp = new Map<string, number[]>();
let recentSends: number[] = [];

/** Records a send and reports whether it stays within the limit. */
function allow(times: number[], limit: { max: number; windowMs: number }, now: number) {
	const recent = times.filter((t) => now - t < limit.windowMs);
	const ok = recent.length < limit.max;
	if (ok) recent.push(now);
	return { ok, recent };
}

function field(data: Record<string, unknown>, key: string, max: number): string {
	const value = data[key];
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/**
 * Sends a coaching request from the /coaching page to Ryan's inbox through Resend.
 * Needs RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (an address on a domain verified in Resend).
 */
export const POST: RequestHandler = async ({ request, url, getClientAddress }) => {
	// Only accept sends from this site's own pages.
	if (request.headers.get('origin') !== url.origin) {
		return json({ error: 'Send the form from parkworkouts.com.' }, { status: 403 });
	}

	let data: Record<string, unknown>;
	try {
		data = await request.json();
	} catch {
		data = {};
	}
	if (typeof data !== 'object' || data === null) data = {};

	// Honeypot: people never see this field, so anything in it came from a bot.
	if (field(data, 'website', 200)) return json({ ok: true });

	// People take more than a few seconds to fill in the form; scripts usually don't.
	// The page sends time elapsed, not a timestamp, so a wrong clock can't drop a real message.
	const elapsedMs = typeof data.elapsedMs === 'number' ? data.elapsedMs : 0;
	if (elapsedMs < MIN_FILL_MS) return json({ ok: true });

	const name = field(data, 'name', MAX.name);
	const email = field(data, 'email', MAX.email);
	const goal = field(data, 'goal', MAX.goal);
	const level = field(data, 'level', MAX.choice);
	const days = field(data, 'days', MAX.choice);

	if (!name || !goal) {
		return json({ error: 'Add your name and a few words about your goal.' }, { status: 400 });
	}
	if (!EMAIL_PATTERN.test(email)) {
		return json({ error: 'Check your email address so I can reply.' }, { status: 400 });
	}

	const now = Date.now();
	const ip = getClientAddress();
	const perIp = allow(sendsByIp.get(ip) ?? [], PER_IP, now);
	sendsByIp.set(ip, perIp.recent);
	if (!perIp.ok) {
		return json(
			{ error: 'You’ve sent a few messages already. I’ll reply to those first.' },
			{ status: 429 }
		);
	}
	const total = allow(recentSends, PER_INSTANCE, now);
	recentSends = total.recent;
	if (!total.ok) {
		return json({ error: 'The form is busy right now.' }, { status: 429 });
	}
	if (sendsByIp.size > 5000) sendsByIp.clear();

	const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
		console.error(
			'Coaching form is missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL'
		);
		return json({ error: 'Email isn’t set up yet.' }, { status: 503 });
	}

	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${RESEND_API_KEY}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			from: CONTACT_FROM_EMAIL,
			to: [CONTACT_TO_EMAIL],
			reply_to: email,
			subject: `New coaching request from ${name}`,
			text: [
				`Name: ${name}`,
				`Email: ${email}`,
				`Pull-ups in a row: ${level || 'not given'}`,
				`Days per week: ${days || 'not given'}`,
				'',
				goal
			].join('\n')
		})
	});

	if (!response.ok) {
		console.error('Resend rejected the coaching email', response.status, await response.text());
		return json({ error: 'The message didn’t go through.' }, { status: 502 });
	}

	return json({ ok: true });
};
