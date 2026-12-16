import { Reveal } from '@/components/Reveal';
import { HELP_SECTION } from '@/lib/data/ticketsPage';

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
                            <p className="text-[13px] text-ink-2 leading-relaxed m-0">{h.desc}</p>
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}