import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { KNOW_BEFORE } from '@/lib/data/ticketsPage';

// "Know before you go" quick-link tiles.
export function BottomStrip({ locationSlug, data }) {
    const heading = data?.heading || KNOW_BEFORE.heading;
    const items = data?.items?.length ? data.items : KNOW_BEFORE.items;

    return (
        <section className="bg-white py-8 md:py-10">
            <div className="container-x">
                <Reveal>
                    <h2 className="text-[22px] md:text-[24px] font-bold tracking-tight text-ink mb-4">{heading}</h2>
                </Reveal>
                <Reveal className="grid grid-cols-4 gap-4 max-[1024px]:grid-cols-2 max-[480px]:grid-cols-1">
                    {items.map((item) => {
                        const href = item.href || `/${locationSlug}/${item.path}`;
                        const isPlain = href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http');
                        const Tag = isPlain ? 'a' : Link;
                        return (
                            <Tag
                                key={item.title}
                                href={href}
                                className="group block rounded-rs bg-brand-50 px-4 py-3.5 transition-colors hover:bg-brand-200/60"
                            >
                                <span className="block text-[16px] font-semibold text-ink">{item.title}</span>
                                <span className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] text-ink-2 group-hover:text-brand-700">
                                    {item.label}
                                    {/* <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span> */}
                                </span>
                            </Tag>
                        );
                    })}
                </Reveal>
            </div>
        </section>
    );
}
