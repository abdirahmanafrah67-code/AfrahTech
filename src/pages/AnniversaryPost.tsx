import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Post } from '../data/blog';
import ArticleBody from '../components/ArticleBody';
import { ANNIVERSARY, anniversaryPhase, daysUntilAnniversary } from '../data/anniversary';

// Apple-style neutral palette (deliberately not the brand colours)
const INK = '#1d1d1f';
const MUTED = '#6e6e73';
const BLUE = '#0071e3';
const LINK = '#0066cc';
const PANEL = '#f5f5f7';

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
    new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

const pillClass = 'inline-flex items-center rounded-full px-5 py-2.5 text-[15px] text-white transition-colors hover:brightness-110';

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

    // The offer has its own section on this page, and the closing carries the
    // team signature, so leave both out of the story text
    const giftAt = post.body.findIndex((b) => b.type === 'h2' && b.text.startsWith('Our anniversary gift'));
    const story = post.body.filter(
        (b, i) => !(giftAt >= 0 && (i === giftAt || i === giftAt + 1)) && !(b.type === 'p' && b.text.startsWith('**The Afraino Team**')),
    );

    const statusLabel =
        phase === 'before'
            ? days === 0
                ? 'Celebrating today, December 5.'
                : `Celebrating in ${days} ${days === 1 ? 'day' : 'days'}, on December 5.`
            : phase === 'offer'
              ? 'The anniversary offer is live until December 31.'
              : 'Celebrated December 5, 2026.';

    return (
        <article lang={post.lang} className="bg-white" style={{ color: INK }}>
            {/* Headline */}
            <header className="pt-28 md:pt-36 px-4 sm:px-6">
                <motion.div {...rise()} className="max-w-[860px] mx-auto text-center">
                    <p className="text-[14px] font-semibold" style={{ color: MUTED }}>
                        Company News · <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </p>
                    <h1 className="mt-4 text-[48px] sm:text-[64px] md:text-[80px] leading-[1.02] font-semibold tracking-[-0.045em]">
                        Afraino turns one.
                    </h1>
                    <p className="mt-5 max-w-[640px] mx-auto text-[19px] md:text-[24px] leading-[1.35]" style={{ color: MUTED }}>
                        A year of building apps, websites and AI from Mogadishu. To celebrate, every service is {ANNIVERSARY.discount} off
                        until December 31.
                    </p>
                    <p className="mt-4 text-[14px]" style={{ color: MUTED }}>{statusLabel}</p>
                    <div className="mt-7 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
                        <a href="#offer" className={pillClass} style={{ background: BLUE }}>
                            Get {ANNIVERSARY.discount} off
                        </a>
                        <a href="#story" className="inline-flex items-center gap-0.5 text-[17px] hover:underline" style={{ color: LINK }}>
                            Read the story <ChevronRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>

                <motion.div {...rise(0.15)} className="mt-12 md:mt-16 max-w-[1024px] mx-auto">
                    <div className="rounded-[28px] py-10 md:py-14 px-6 flex justify-center" style={{ background: PANEL }}>
                        <img
                            src="/blog/afraino-one-year-poster.jpg"
                            alt={post.coverAlt}
                            width={1024}
                            height={1280}
                            className="w-full max-w-[340px] md:max-w-[400px] h-auto rounded-[20px] shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
                        />
                    </div>
                </motion.div>
            </header>

            {/* Year one in numbers */}
            <section className="py-16 md:py-24 px-4 sm:px-6">
                <dl className="max-w-[1024px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 text-center">
                    {stats.map((s, i) => (
                        <motion.div key={s.label} {...rise(i * 0.08)}>
                            <dt className="sr-only">{s.label}</dt>
                            <dd className="text-[40px] md:text-[56px] leading-none font-semibold tracking-[-0.04em]">{s.value}</dd>
                            <dd className="mt-2 text-[14px] md:text-[15px]" style={{ color: MUTED }}>{s.label}</dd>
                        </motion.div>
                    ))}
                </dl>
            </section>

            {/* Anniversary offer */}
            <section id="offer" className="scroll-mt-24 px-4 sm:px-6">
                <motion.div {...rise()} className="max-w-[1024px] mx-auto rounded-[28px] py-16 md:py-24 px-6 text-center" style={{ background: PANEL }}>
                    <img src={ANNIVERSARY.badgeLarge} alt="1 Year Anniversary badge" width={80} height={80} className="mx-auto w-16 h-16 md:w-20 md:h-20 rounded-full" />
                    <p className="mt-6 text-[17px] md:text-[19px] font-semibold" style={{ color: MUTED }}>Our anniversary gift</p>
                    <h2 className="mt-1 text-[64px] sm:text-[96px] md:text-[120px] leading-[0.95] font-semibold tracking-[-0.05em]">
                        {ANNIVERSARY.discount} off.
                    </h2>
                    <p className="mt-5 text-[21px] md:text-[24px] leading-[1.3]">Every Afraino service. December 5 to 31.</p>
                    <ul className="mt-8 flex flex-wrap justify-center gap-2">
                        {services.map((s) => (
                            <li key={s} className="rounded-full bg-white px-4 py-2 text-[14px]">{s}</li>
                        ))}
                    </ul>
                    <div className="mt-10 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
                        <Link to="/book" className={pillClass} style={{ background: BLUE }}>Book a free consultation</Link>
                        <a href={WHATSAPP_OFFER} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[17px] hover:underline" style={{ color: LINK }}>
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
            <section id="story" className="scroll-mt-24 pt-20 md:pt-28 px-4 sm:px-6">
                <div className="max-w-[720px] mx-auto">
                    <h2 className="text-[32px] md:text-[48px] leading-[1.08] font-semibold tracking-[-0.035em]">Our first year.</h2>
                    <ArticleBody blocks={story} className="mt-8" />
                </div>
            </section>

            {/* Built in year one */}
            <section className="py-20 md:py-28 px-4 sm:px-6">
                <div className="max-w-[1024px] mx-auto">
                    <h2 className="text-[32px] md:text-[48px] leading-[1.08] font-semibold tracking-[-0.035em] text-center">Built in year one.</h2>
                    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {builtThisYear.map((p, i) => {
                            const external = p.href.startsWith('http');
                            const inner = (
                                <>
                                    <div className="aspect-[4/3] overflow-hidden">
                                        <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                                    </div>
                                    <div className="p-5">
                                        <h3 className="flex items-center gap-1 text-[17px] font-semibold">
                                            {p.name} {external && <ArrowUpRight className="w-4 h-4 opacity-50" />}
                                        </h3>
                                        <p className="mt-1 text-[14px] leading-[1.45]" style={{ color: MUTED }}>{p.text}</p>
                                    </div>
                                </>
                            );
                            const cls = 'group block rounded-[22px] overflow-hidden h-full';
                            return (
                                <motion.div key={p.name} {...rise(i * 0.05)}>
                                    {external ? (
                                        <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls} style={{ background: PANEL }}>{inner}</a>
                                    ) : (
                                        <Link to={p.href} className={cls} style={{ background: PANEL }}>{inner}</Link>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            {post.faq.length > 0 && (
                <section className="pb-20 px-4 sm:px-6">
                    <div className="max-w-[720px] mx-auto">
                        <h2 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.02em]">Questions</h2>
                        <div className="mt-5 divide-y divide-black/[0.08] border-y border-black/[0.08]">
                            {post.faq.map((f) => (
                                <details key={f.q} className="group py-4">
                                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[16px] font-medium">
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
            <section className="px-4 sm:px-6">
                <motion.div {...rise()} className="max-w-[1024px] mx-auto rounded-[28px] py-20 md:py-28 px-6 text-center" style={{ background: PANEL }}>
                    <h2 className="text-[40px] md:text-[64px] leading-[1.05] font-semibold tracking-[-0.045em]">Here’s to year two.</h2>
                    <p className="mt-4 text-[19px] md:text-[21px]" style={{ color: MUTED }}>Stay tuned to what we are building.</p>
                    <div className="mt-8 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
                        <Link to="/book" className={pillClass} style={{ background: BLUE }}>Start your project</Link>
                        <Link to="/portfolio" className="inline-flex items-center gap-0.5 text-[17px] hover:underline" style={{ color: LINK }}>
                            See our work <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <p className="mt-10 text-[14px]" style={{ color: MUTED }}>The Afraino Team, Mogadishu</p>
                </motion.div>
            </section>

            {/* Keep reading */}
            <div className="max-w-[1024px] mx-auto px-4 sm:px-6 py-20">
                <h2 className="text-[22px] font-semibold tracking-[-0.02em]">Keep reading</h2>
                <div className="mt-5 grid sm:grid-cols-3 gap-4">
                    {related.map((p) => (
                        <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-[18px] overflow-hidden flex flex-col" style={{ background: PANEL }}>
                            <div className="aspect-video overflow-hidden">
                                <img src={p.cover} alt={p.coverAlt} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                            </div>
                            <div className="p-4">
                                <h3 className="text-[15px] leading-[1.3] font-semibold">{p.title}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </article>
    );
}
