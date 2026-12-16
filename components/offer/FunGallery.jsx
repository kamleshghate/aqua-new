import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { OfferIcon } from '@/components/offer/OfferIcons';

const FALLBACKS = [
    'from-sun to-coral',
    'from-brand-600 to-brand-300',
    'from-brand-900 to-brand-400',
    'from-coral to-sun',
];

// "Dive Into The Fun" — heading on the left, 4 image cards with a label pill.
export function FunGallery({ gallery }) {
    if (!gallery?.items?.length) return null;
    const [line1, line2] = gallery.heading || ['Dive Into', 'The Fun'];

    return (
        <section className="bg-brand-50 py-10 md:py-12">
            <div className="container-x grid gap-6 lg:grid-cols-[200px_1fr] lg:items-center lg:gap-8">
                <Reveal className="relative">
                    <h2 className="m-0 -rotate-6 italic font-extrabold tracking-tight text-brand-900 leading-[1.05] text-[34px] md:text-[44px]">
                        {line1}
                        <br />
                        {line2}
                    </h2>
                    <svg viewBox="0 0 160 20" className="mt-1 w-36 -rotate-6 text-sun" fill="none" aria-hidden="true">
                        <path d="M4 16C50 6 100 3 156 4" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                    </svg>
                </Reveal>

                <Reveal className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                    {gallery.items.map((item, i) => (
                        <div
                            key={item.label}
                            className={`relative aspect-[4/3] overflow-hidden rounded-[28px] border-4 border-white shadow-s2 bg-gradient-to-br ${FALLBACKS[i % FALLBACKS.length]}`}
                        >
                            {item.image && (
                                <Image
                                    src={item.image}
                                    alt={item.label}
                                    fill
                                    sizes="(max-width: 768px) 50vw, 25vw"
                                    className="object-cover"
                                />
                            )}
                            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand-900/70 px-4 py-2 text-[13px] md:text-[16px] font-bold text-white backdrop-blur-sm">
                                <OfferIcon name={item.icon} className="w-5 h-5" />
                                {item.label}
                            </span>
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}