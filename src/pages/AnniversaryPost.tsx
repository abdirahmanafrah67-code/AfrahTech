import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Post } from '../data/blog';
import ArticleBody from '../components/ArticleBody';
import { ANNIVERSARY, anniversaryPhase, daysUntilAnniversary } from '../data/anniversary';

// Colours taken from the anniversary poster
const TEAL_TOP = '#013132';
const TEAL_BOTTOM = '#017571';
const GOLD = '#f7c600';
const INK = '#1d1d1f';
const MUTED = '#6e6e73';

const stats = [
    { value: '20+', label: 'Projects delivered' },
    { value: '7+', label: 'Countries served' },
    { value: '3', label: 'Apps live on Google Play' },
    { value: '2025', label: 'Founded December 5' },
];

const services = ['Mobile apps', 'Websites', 'AI & chatbots', 'UI/UX design', 'Branding'];

const builtThisYear = [
    { name: 'Mehrad', text: 'Loan and debt tracking with an AI assistant.', image: '/portfolio/mehrad.jpg', href: '/portfolio/mehrad' },
    { name: 'IKEN', text: 'Food delivery from home chefs and restaurants.', image: '/portfolio/iken.jpg', href: 'https://play.google.com/store/apps/details?id=com.afraino.iken' },
    { name: 'PROPMAS', text: 'Find, compare and save properties.', image: '/portfolio/propmas.jpg', href: 'https://play.google.com/store/apps/details?id=com.propmas' },
    { name: 'Kabba Real Estate', text: 'Property website for the Dominican Republic.', image: '/portfolio/kabba.jpg', href: 'https://www.kabbarealestate.com' },
    { name: 'Bokhol', text: 'B2B seafood platform for Europe, in four languages.', image: '/portfolio/bokhol.jpg', href: 'https://www.bokhol.nl' },
    { name: 'ANFA COLLECTION', text: 'WhatsApp AI chatbot that answers customers 24/7.', image: '/portfolio/anfa.jpg', href: '/portfolio/anfa-collection' },
];

const WHATSAPP_OFFER = `https://wa.me/252619849199?text=${encodeURIComponent("Hi Afraino, I'd like to claim the 50% anniversary offer.")}`;

const formatDate = (iso: string) =>
    new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function AnniversaryPost({ post, related }: { post: Post; related: Post[] }) {
    const reduceMotion = useReducedMotion();
    const phase = anniversaryPhase();
    const days = daysUntilAnniversary();
    const rise = (delay = 0) =>
        reduceMotion
            ? {}
            : {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, margin: '-60px' },
                  transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] },
              };

    // The offer has its own section on this page, so leave it out of the story text
    const giftAt = post.body.findIndex((b) => b.type === 'h2' && b.text.startsWith('Our anniversary gift'));
    // (the closing band carries the team signature, so drop it from the text too)
    const story = post.body.filter(
        (b, i) => !(giftAt >= 0 && (i === giftAt || i === giftAt + 1)) && !(b.type === 'p' && b.text.startsWith('**The Afraino Team**')),
    );

    const statusLabel =
        phase === 'before'
            ? days === 0
                ? 'Celebrating today · December 5'
                : `Celebrating in ${days} ${days === 1 ? 'day' : 'days'} · December 5`
            : phase === 'offer'
              ? 'Anniversary offer live · Ends December 31'
              : 'Celebrated December 5, 2026';

    return (
        <article lang={post.lang} className="bg-white">
            {/* Hero */}
            <section
                className="relative overflow-hidden pt-28 md:pt-32 pb-20 md:pb-28 text-white"
                style={{ background: `linear-gradient(180deg, ${TEAL_TOP} 0%, #01504e 55%, ${TEAL_BOTTOM} 100%)` }}
            >
                <div
                    aria-hidden="true"
                    className="absolute -right-40 top-1/3 w-[700px] h-[700px] rounded-full opacity-30 blur-3xl"
                    style={{ background: 'radial-gradient(circle, #19c9a6 0%, transparent 65%)' }}
                />
                <div className="relative max-w-[1024px] mx-auto px-4 sm:px-6 grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-10 items-center">
                    <motion.div {...rise()}>
                        <div className="flex items-center gap-3 text-[13px] text-white/60">
                            <img src={ANNIVERSARY.badge} alt="" width={36} height={36} className="w-9 h-9 rounded-full" />
                            <span>
                                Company News · <time dateTime={post.date}>{formatDate(post.date)}</time>
                            </span>
                        </div>
                        <h1 className="mt-6 text-[48px] sm:text-[64px] md:text-[76px] leading-[1.02] font-semibold tracking-[-0.04em]">
                            Afraino
                            <br />
                            turns <span style={{ color: GOLD }}>one.</span>
                        </h1>
                        <p className="mt-6 max-w-[460px] text-[19px] md:text-[21px] leading-[1.4] text-white/75">
                            A year of building apps, websites and AI from Mogadishu. To celebrate, every service is{' '}
                            <span className="text-white font-semibold">{ANNIVERSARY.discount} off</span> until December 31.
                        </p>
                        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] text-white/90">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: GOLD }} />
                            {statusLabel}
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <a
                                href="#offer"
                                className="inline-flex items-center rounded-full px-6 py-3 text-[15px] font-semibold transition-transform hover:scale-[1.03]"
                                style={{ background: GOLD, color: '#0A2E28' }}
                            >
                                Get {ANNIVERSARY.discount} off
                            </a>
                            <a href="#story" className="inline-flex items-center gap-0.5 text-[17px] text-white hover:underline">
                                Read the story <ChevronRight className="w-4 h-4" />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div {...rise(0.15)} className="mx-auto w-full max-w-[300px] md:max-w-[380px]">
                        <img
                            src="/blog/afraino-one-year-poster.jpg"
                            alt={post.coverAlt}
                            width={1024}
                            height={1280}
                            className="w-full h-auto rounded-[28px] ring-1 ring-white/10 shadow-[0_40px_90px_rgba(0,0,0,0.45)]"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Year one in numbers */}
            <section className="py-16 md:py-20 border-b border-black/[0.06]">
                <dl className="max-w-[1024px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 text-center">
                    {stats.map((s, i) => (
                        <motion.div key={s.label} {...rise(i * 0.08)}>
                            <dt className="sr-only">{s.label}</dt>
                            <dd className="text-[34px] md:text-[44px] leading-none font-semibold tracking-[-0.03em]" style={{ color: INK }}>
                                {s.value}
                            </dd>
                            <dd className="mt-2 text-[14px]" style={{ color: MUTED }}>{s.label}</dd>
                        </motion.div>
                    ))}
                </dl>
            </section>

            {/* Anniversary offer */}
            <section id="offer" className="scroll-mt-24 bg-[#f5f5f7] py-20 md:py-28">
                <motion.div {...rise()} className="max-w-[820px] mx-auto px-4 sm:px-6 text-center">
                    <img src={ANNIVERSARY.badgeLarge} alt="1 Year Anniversary badge" width={96} height={96} className="mx-auto w-20 h-20 md:w-24 md:h-24 rounded-full" />
                    <p className="mt-6 text-[17px] md:text-[19px] font-semibold" style={{ color: TEAL_BOTTOM }}>Our anniversary gift</p>
                    <h2 className="mt-2 text-[64px] sm:text-[96px] md:text-[128px] leading-[0.95] font-semibold tracking-[-0.05em]" style={{ color: INK }}>
                        {ANNIVERSARY.discount} off.
                    </h2>
                    <p className="mt-5 text-[21px] md:text-[24px] leading-[1.3] font-medium" style={{ color: INK }}>
                        Every Afraino service. December 5 to 31.
                    </p>
                    <ul className="mt-8 flex flex-wrap justify-center gap-2">
                        {services.map((s) => (
                            <li key={s} className="rounded-full bg-white px-4 py-2 text-[14px]" style={{ color: INK }}>{s}</li>
                        ))}
                    </ul>
                    <div className="mt-10 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
                        <Link to="/book" className="btn-primary">Book a free consultation</Link>
                        <a href={WHATSAPP_OFFER} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[17px] hover:underline" style={{ color: '#0066cc' }}>
                            <MessageCircle className="w-4 h-4" /> Claim on WhatsApp
                        </a>
                    </div>
                    <p className="mt-8 max-w-[560px] mx-auto text-[12px] leading-[1.5]" style={{ color: MUTED }}>
                        {phase === 'before' && 'The offer opens on December 5. Book your free consultation now to be first in line. '}
                        {ANNIVERSARY.discount} off applies to new projects agreed between 5 and 31 December 2026. The work itself can start later.
                    </p>
                </motion.div>
            </section>

            {/* The story */}
            <section id="story" className="scroll-mt-24 pt-20 md:pt-24">
                <div className="max-w-[720px] mx-auto px-4 sm:px-6">
                    <h2 className="text-[32px] md:text-[44px] leading-[1.1] font-semibold tracking-[-0.03em]" style={{ color: INK }}>
                        Our first year.
                    </h2>
                    <ArticleBody blocks={story} className="mt-8" />
                </div>
            </section>

            {/* Built in year one */}
            <section className="py-20 md:py-24">
                <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
                    <h2 className="text-[32px] md:text-[44px] leading-[1.1] font-semibold tracking-[-0.03em] text-center" style={{ color: INK }}>
                        Built in year one.
                    </h2>
                    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {builtThisYear.map((p, i) => {
                            const external = p.href.startsWith('http');
                            const inner = (
                                <>
                                    <div className="aspect-[4/3] overflow-hidden">
                                        <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                                    </div>
                                    <div className="p-5">
                                        <h3 className="flex items-center gap-1 text-[17px] font-semibold" style={{ color: INK }}>
                                            {p.name} {external && <ArrowUpRight className="w-4 h-4 opacity-50" />}
                                        </h3>
                                        <p className="mt-1 text-[14px] leading-[1.45]" style={{ color: MUTED }}>{p.text}</p>
                                    </div>
                                </>
                            );
                            return (
                                <motion.div key={p.name} {...rise(i * 0.05)}>
                                    {external ? (
                                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block bg-[#f5f5f7] rounded-[22px] overflow-hidden h-full">{inner}</a>
                                    ) : (
                                        <Link to={p.href} className="group block bg-[#f5f5f7] rounded-[22px] overflow-hidden h-full">{inner}</Link>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            {post.faq.length > 0 && (
                <section className="pb-20">
                    <div className="max-w-[720px] mx-auto px-4 sm:px-6">
                        <h2 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.02em]" style={{ color: INK }}>Questions</h2>
                        <div className="mt-5 divide-y divide-black/[0.08] border-y border-black/[0.08]">
                            {post.faq.map((f) => (
                                <details key={f.q} className="group py-4">
                                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[16px] font-medium" style={{ color: INK }}>
                                        {f.q}
                                        <ChevronRight className="w-4 h-4 flex-shrink-0 opacity-40 transition-transform group-open:rotate-90" />
                                    </summary>
                                    <p className="mt-2 text-[15px] leading-[1.6]" style={{ color: MUTED }}>{f.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Closing */}
            <section
                className="py-24 md:py-32 text-center text-white"
                style={{ background: `linear-gradient(180deg, ${TEAL_TOP} 0%, ${TEAL_BOTTOM} 100%)` }}
            >
                <motion.div {...rise()} className="max-w-[720px] mx-auto px-4 sm:px-6">
                    <h2 className="text-[40px] md:text-[64px] leading-[1.05] font-semibold tracking-[-0.04em]">
                        Here’s to <span style={{ color: GOLD }}>year two.</span>
                    </h2>
                    <p className="mt-5 text-[19px] md:text-[21px] text-white/75">Stay tuned to what we are building.</p>
                    <div className="mt-8 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
                        <Link
                            to="/book"
                            className="inline-flex items-center rounded-full px-6 py-3 text-[15px] font-semibold transition-transform hover:scale-[1.03]"
                            style={{ background: GOLD, color: '#0A2E28' }}
                        >
                            Start your project
                        </Link>
                        <Link to="/portfolio" className="inline-flex items-center gap-0.5 text-[17px] text-white hover:underline">
                            See our work <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <p className="mt-10 text-[14px] text-white/50">— The Afraino Team, Mogadishu</p>
                </motion.div>
            </section>

            {/* Keep reading */}
            <div className="max-w-[1024px] mx-auto px-4 sm:px-6 py-16">
                <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0A2E28]">Keep reading</h2>
                <div className="mt-5 grid sm:grid-cols-3 gap-4">
                    {related.map((p) => (
                        <Link key={p.slug} to={`/blog/${p.slug}`} className="group surface rounded-[18px] overflow-hidden flex flex-col">
                            <div className="aspect-video overflow-hidden">
                                <img src={p.cover} alt={p.coverAlt} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                            </div>
                            <div className="p-4">
                                <h3 className="text-[15px] leading-[1.3] font-semibold text-[#0A2E28]">{p.title}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </article>
    );
}
