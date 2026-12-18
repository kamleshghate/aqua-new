import { Reveal } from '@/components/Reveal';
import { HELP_SECTION } from '@/lib/data/ticketsPage';

// Small line icons (inline SVG, inherit text colour) used in front of each detail line.
const svgProps = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
};

const LINE_ICONS = {
    clock: (
        <svg {...svgProps}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </svg>
    ),
    // Water slide
    ride: (
        <svg {...svgProps}>
            <path d="M4 21V5a2 2 0 0 1 4 0v3" />
            <path d="M4 12h4" />
            <path d="M8 8c6 0 6 5 12 5" />
            <path d="M8 12c5 0 5 5 12 5" />
            <path d="M3 21h18" />
        </svg>
    ),
    phone: (
        <svg {...svgProps}>
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
    ),
    mail: (
        <svg {...svgProps}>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-10 6L2 7" />
        </svg>
    ),
    pin: (
        <svg {...svgProps}>
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    ),
};

function DetailLine({ icon, text, href }) {
    const content = href ? (
        <a href={href} className="hover:text-brand-700 hover:underline underline-offset-2 break-all">
            {text}
        </a>
    ) : (
        <span>{text}</span>
    );

    return (
        <li className="flex items-start gap-2">
            {LINE_ICONS[icon] && (
                <span className="mt-[3px] shrink-0 text-brand-700">{LINE_ICONS[icon]}</span>
            )}
            {content}
        </li>
    );
}

// "Everything you need to know" cards.
export function BottomStrip({ data }) {
    const heading = data?.heading || HELP_SECTION.heading;
    const items = data?.items?.length ? data.items : HELP_SECTION.items;

    return (
        <section className="section-shell bg-brand-50" style={{ paddingTop: 40, paddingBottom: 60 }}>
            <div className="container-x">
                <Reveal className="section-head">
                    <div>
                        <h2 className="h1">{heading}</h2>
                    </div>
                </Reveal>
                <Reveal className="grid grid-cols-4 gap-5 max-[1180px]:grid-cols-2 max-[720px]:grid-cols-1">
                    {items.map((h) => (
                        <div key={h.title} className="help-card-sm">
                            <div className="help-icon">{h.icon}</div>
                            <h4 className="text-base font-semibold mb-1.5">{h.title}</h4>
                            {h.lines?.length ? (
                                <ul className="list-none p-0 m-0 flex flex-col gap-1.5 text-[13px] text-ink-2 leading-relaxed">
                                    {h.lines.map((l) => (
                                        <DetailLine key={l.text} {...l} />
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-[13px] text-ink-2 leading-relaxed m-0">{h.desc}</p>
                            )}
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
