import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { ANNIVERSARY, anniversaryPhase } from '../data/anniversary';

const DISMISS_KEY = 'afraino-anniversary-bar-dismissed';

const readDismissed = () => {
    try {
        return localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
        return false;
    }
};

// Apple-style promo ribbon under the navigation bar
export default function AnnouncementBar() {
    const { pathname } = useLocation();
    const [dismissed, setDismissed] = useState(readDismissed);
    const phase = anniversaryPhase();

    if (dismissed || phase === 'ended' || pathname === ANNIVERSARY.postUrl) return null;

    const dismiss = () => {
        setDismissed(true);
        try {
            localStorage.setItem(DISMISS_KEY, '1');
        } catch {
            /* storage unavailable: hide for this visit only */
        }
    };

    return (
        <div className="relative bg-[#f5f5f7] border-b border-black/[0.06] text-[12px] md:text-[13px] text-[#1d1d1f]">
            <div className="max-w-[1024px] mx-auto px-10 py-2 md:py-2.5 flex items-center justify-center gap-2 text-center">
                <img src={ANNIVERSARY.badge} alt="" width={18} height={18} className="w-[18px] h-[18px] rounded-full flex-shrink-0" />
                <p>
                    {phase === 'before' ? (
                        <>
                            <span className="hidden sm:inline">Afraino turns one on December 5. Celebrate with </span>
                            <span className="sm:hidden">Afraino turns one: </span>
                            {ANNIVERSARY.discount} off all services, Dec 5–31.
                        </>
                    ) : (
                        <>
                            <span className="hidden sm:inline">Afraino turns one. Celebrate with </span>
                            <span className="sm:hidden">Afraino turns one: </span>
                            {ANNIVERSARY.discount} off all services until December 31.
                        </>
                    )}{' '}
                    <Link to={ANNIVERSARY.postUrl} className="text-[#0066cc] hover:underline whitespace-nowrap">
                        {phase === 'before' ? 'Learn more' : 'Claim offer'} ›
                    </Link>
                </p>
            </div>
            <button
                onClick={dismiss}
                aria-label="Hide anniversary offer"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#1d1d1f]/40 hover:text-[#1d1d1f] transition-colors"
            >
                <X className="w-3.5 h-3.5" />
            </button>
        </div>
    );
}
