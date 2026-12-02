// First anniversary campaign (Afraino was founded 5 December 2025).
// Offer confirmed by the owner: 50% off all services for new projects
// booked from 5 to 31 December 2026. Everything hides itself after the end date.
export const ANNIVERSARY = {
    date: '2026-12-05',
    offerStart: '2026-12-05',
    offerEnd: '2026-12-31',
    discount: '50%',
    postUrl: '/blog/afraino-one-year-anniversary',
    badge: '/anniversary-badge-128.png',
    badgeLarge: '/anniversary-badge-512.png',
};

// Dates are compared in Mogadishu time (UTC+3)
const startOfDay = (iso: string) => new Date(`${iso}T00:00:00+03:00`).getTime();
const endOfDay = (iso: string) => new Date(`${iso}T23:59:59+03:00`).getTime();

export type AnniversaryPhase = 'before' | 'offer' | 'ended';

export const anniversaryPhase = (now = Date.now()): AnniversaryPhase =>
    now < startOfDay(ANNIVERSARY.offerStart) ? 'before' : now <= endOfDay(ANNIVERSARY.offerEnd) ? 'offer' : 'ended';

// Whole days left until the anniversary (0 on the day itself)
export const daysUntilAnniversary = (now = Date.now()) =>
    Math.max(0, Math.ceil((startOfDay(ANNIVERSARY.date) - now) / 86_400_000));
