import { Play, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const facebookVideoUrl = 'https://www.facebook.com/share/v/1HNUYMQDmm/?mibextid=wwXIfr';

const facts = [
    { value: '2025', label: 'Founded in Mogadishu' },
    { value: '20+', label: 'Projects delivered' },
    { value: '7+', label: 'Countries served' },
    { value: '3', label: 'Apps on Google Play' },
];

export default function Hero() {
    const { t } = useTranslation();

    return (
        <>
        <section id="home" className="bg-[#f5f5f7] relative overflow-hidden pt-12">
            <div className="max-w-[1024px] mx-auto px-6 pt-16 md:pt-24 text-center text-[#0A2E28]">
                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.05 }}
                    className="text-[44px] leading-[1.05] md:text-[80px] md:leading-[1.03] font-semibold tracking-[-0.035em]"
                >
                    {t('hero.title_part1')}
                    <br />
                    {t('hero.title_part2')}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.12 }}
                    className="subhead mt-5 max-w-[640px] mx-auto text-[#0A2E28]/65"
                >
                    {t('hero.description')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-8 flex flex-wrap items-center justify-center gap-4"
                >
                    <Link to="/book" className="btn-primary">
                        {t('hero.cta_start')}
                    </Link>
                    <a
                        href={facebookVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill border border-[#0A2E28]/30 text-[#0A2E28] hover:bg-[#0A2E28]/5"
                    >
                        <Play className="w-4 h-4 fill-current" />
                        Watch Afraino
                    </a>
                </motion.div>

                <Link to="/portfolio" className="mt-5 inline-flex items-center gap-0.5 text-[17px] text-[#1a7a1a] hover:underline underline-offset-4">
                    {t('hero.cta_work')} <ChevronRight className="w-4 h-4" />
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative mx-auto mt-6 max-w-[600px] px-6"
            >
                <img
                    src="/vr_hero2.png"
                    alt="Afraino AI experience"
                    className="w-full h-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_75%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
                />
            </motion.div>
        </section>

        {/* Company facts (all confirmed by the owner) */}
        <dl className="bg-white border-b border-black/[0.06]">
            <div className="max-w-[1024px] mx-auto px-4 sm:px-6 py-8 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 text-center">
                {facts.map((f) => (
                    <div key={f.label}>
                        <dd className="text-[28px] md:text-[34px] leading-none font-semibold tracking-[-0.03em] text-[#0A2E28]">{f.value}</dd>
                        <dt className="mt-2 text-[14px] md:text-[15px] text-[#0A2E28]/65">{f.label}</dt>
                    </div>
                ))}
            </div>
        </dl>
        </>
    );
}
