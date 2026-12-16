'use client';

import { useState } from 'react';

const VISIBLE = 5;

const cardClass =
    'rounded-rm border border-line bg-gradient-to-b from-surface-alt to-white p-5 md:p-6 shadow-s1';

function Chevron({ open }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={`w-5 h-5 shrink-0 text-ink transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="m6 9 6 6 6-6" />
        </svg>
    );
}

function ReadMore({ expanded, onClick, count }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="mt-3 text-[15px] font-semibold text-brand-700 hover:text-brand-900"
        >
            {expanded ? 'Show less −' : `Read More${count ? ` (${count})` : ''} +`}
        </button>
    );
}

export function OfferFaqCard({ faqs = [], heading = 'Frequently Asked Questions' }) {
    const [openIndex, setOpenIndex] = useState(null);
    const [expanded, setExpanded] = useState(false);
    if (!faqs.length) return null;

    const shown = expanded ? faqs : faqs.slice(0, VISIBLE);

    return (
        <div className={cardClass}>
            <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight text-brand-900 mb-4">{heading}</h2>
            <div className="flex flex-col gap-2">
                {shown.map((f, i) => {
                    const open = openIndex === i;
                    return (
                        <div key={f.q} className="rounded-rs border border-line/70 bg-white">
                            <button
                                type="button"
                                aria-expanded={open}
                                onClick={() => setOpenIndex(open ? null : i)}
                                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[15px] text-ink"
                            >
                                {f.q}
                                <Chevron open={open} />
                            </button>
                            {open && <p className="px-4 pb-3 text-[14px] leading-relaxed text-ink-2 m-0">{f.a}</p>}
                        </div>
                    );
                })}
            </div>
            {faqs.length > VISIBLE && (
                <ReadMore expanded={expanded} onClick={() => setExpanded((v) => !v)} />
            )}
        </div>
    );
}

export function OfferTermsCard({ terms = [], heading = 'Terms & Conditions' }) {
    const [expanded, setExpanded] = useState(false);
    if (!terms.length) return null;

    const shown = expanded ? terms : terms.slice(0, VISIBLE);
    const hidden = terms.length - VISIBLE;

    return (
        <div className={cardClass}>
            <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight text-brand-900 mb-4">{heading}</h2>
            <ol className="m-0 list-decimal rounded-rs bg-white px-5 py-3 pl-10 shadow-s1">
                {shown.map((t, i) => (
                    <li key={i} className="py-1.5 pl-2 text-[15px] text-ink">
                        {t}
                    </li>
                ))}
            </ol>
            {hidden > 0 && (
                <ReadMore expanded={expanded} onClick={() => setExpanded((v) => !v)} count={hidden} />
            )}
        </div>
    );
}