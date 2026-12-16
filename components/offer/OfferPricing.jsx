import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { OfferIcon } from '@/components/offer/OfferIcons';
import { formatINR } from '@/lib/data/ticketsPage';
import { savePercent } from '@/lib/data/offerDetails';

const CARD_STYLES = {
    blue: {
        card: 'bg-gradient-to-br from-[#D9F5FB] via-brand-50 to-white',
        icon: 'text-brand-700',
    },
    yellow: {
        card: 'bg-gradient-to-br from-[#FFF4C7] via-[#FFF9E3] to-white',
        icon: 'text-ink',
    },
};

// Short yellow strokes either side of the title.
function Sparks({ flip = false }) {
    return (
        <svg
            viewBox="0 0 40 32"
            className={`w-8 h-7 md:w-11 md:h-9 text-sun shrink-0 ${flip ? '-scale-x-100' : ''}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            aria-hidden="true"
        >
            <path d="M36 4 24 12" />
            <path d="M38 16H22" />
            <path d="M34 28 24 21" />
        </svg>
    );
}

function PriceCard({ card }) {
    const style = CARD_STYLES[card.variant] || CARD_STYLES.blue;
    return (
        <div
            className={`rounded-rl border-2 border-white shadow-s2 ${style.card} px-5 py-5 md:px-7 md:py-6
        flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-0`}
        >
            <div className="flex items-center gap-4 sm:w-[38%] sm:pr-4">
                <OfferIcon name={card.icon} className={`w-12 h-12 md:w-14 md:h-14 shrink-0 ${style.icon}`} strokeWidth={1.6} />
                <h3 className="text-[19px] md:text-[22px] font-bold text-brand-900 leading-tight m-0">{card.label}</h3>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-1">
                {card.prices.map((p, i) => {
                    const save = p.save || (savePercent(p.price, p.strike) ? `Save ${savePercent(p.price, p.strike)}%` : null);
                    return (
                        <div
                            key={p.label}
                            className={`flex flex-col items-start sm:flex-1 sm:px-5 ${i > 0 ? 'border-l border-ink-2/25 pl-4' : 'sm:border-l sm:border-ink-2/25'
                                }`}
                        >
                            <span className="text-[14px] md:text-[15px] font-semibold text-brand-900 leading-tight min-h-[36px] flex items-end">
                                {p.label}
                            </span>
                            <span className="text-[30px] md:text-[38px] font-extrabold text-brand-900 leading-none tracking-tight mt-1">
                                {formatINR(p.price)}*
                            </span>
                            {p.strike && <s className="text-[14px] text-ink-2 mt-1">{formatINR(p.strike)}</s>}
                            {save && (
                                <span className="mt-2 inline-flex rounded-full bg-sun px-3 py-1 text-[13px] font-bold text-ink">
                                    {save}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export function OfferPricing({ detail }) {
    return (
        <section className="bg-gradient-to-b from-white to-brand-50 pt-4 pb-10 md:pb-14">
            <div className="container-x">
                <Reveal className="flex items-center justify-center gap-3 md:gap-5 mb-6 md:mb-8">
                    <Sparks flip />
                    <h1 className="text-[30px] md:text-[48px] font-extrabold tracking-tight text-brand-900 text-center leading-tight m-0">
                        {detail.name}
                    </h1>
                    <Sparks />
                </Reveal>

                <Reveal className="grid gap-5 lg:grid-cols-2">
                    {detail.priceCards.map((card) => (
                        <PriceCard key={card.label} card={card} />
                    ))}
                </Reveal>

                <Reveal className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
                    {detail.features?.length > 0 && (
                        <ul className="m-0 flex-1 list-none rounded-rl bg-white/80 px-5 py-4 shadow-s1 grid gap-4 sm:grid-cols-3 sm:gap-0 md:px-8">
                            {detail.features.map((f, i) => (
                                <li
                                    key={f.text}
                                    className={`flex items-center gap-3 sm:px-5 ${i > 0 ? 'sm:border-l sm:border-ink-2/25' : 'sm:pl-0'}`}
                                >
                                    <OfferIcon name={f.icon} className="w-9 h-9 shrink-0 text-brand-600" strokeWidth={1.6} />
                                    <span className="text-[14px] md:text-[15px] font-medium text-brand-900 leading-snug">{f.text}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    <Link
                        href={detail.bookUrl || '#'}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-sun px-12 py-4 text-[20px] font-bold text-brand-900 shadow-cta transition-shadow hover:shadow-cta-hover lg:min-w-[280px]"
                    >
                        {detail.bookLabel || 'Book Now'} <span aria-hidden="true">→</span>
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}