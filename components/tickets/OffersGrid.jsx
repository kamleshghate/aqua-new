import Link from 'next/link';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { OFFER_CARDS, OFFERS_SECTION } from '@/lib/data/ticketsPage';

export function OffersGrid({ locationSlug, data, section }) {
  const offers = data?.length ? data : OFFER_CARDS;
  const s = { ...OFFERS_SECTION, ...(section || {}) };

  return (
    <section id="offers" className="bg-brand-50 py-8 md:py-10 scroll-mt-28">
      <div className="container-x">
        <Reveal className="mb-5">
          {s.eyebrow && (
            <span className="block text-[12px] font-semibold uppercase tracking-wide text-brand-700 mb-2">
              {s.eyebrow}
            </span>
          )}
          <h2 className="text-[26px] md:text-[30px] font-bold tracking-tight text-ink leading-tight">{s.heading}</h2>
          {s.subtitle && <p className="text-[15px] text-ink-2 mt-0.5 mb-0">{s.subtitle}</p>}
        </Reveal>

        <Reveal className="grid grid-cols-3 gap-4 max-[1024px]:grid-cols-2 max-[640px]:grid-cols-1">
          {offers.map((o) => {
            const detailsHref = o.detailsUrl || `/${locationSlug}/${o.detailsPath || `tickets-and-offers/${o.slug}`}`;
            return (
              <article
                key={o.slug}
                className="flex flex-col rounded-rs bg-white p-2 shadow-s1 transition-shadow duration-300 hover:shadow-s2"
              >
                <Link
                  href={detailsHref}
                  className="relative block aspect-[5/2] overflow-hidden rounded-[8px] bg-gradient-to-br from-brand-600 to-brand-300"
                >
                  {o.image && (
                    <Image
                      src={o.image}
                      alt={o.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover transition-transform duration-500 ease-smooth hover:scale-105"
                    />
                  )}
                </Link>

                <div className="flex flex-1 flex-col px-3 pt-4 pb-2">
                  <h3 className="text-[16px] font-semibold text-ink leading-snug m-0">{o.name}</h3>
                  <div className="text-[24px] font-bold text-brand-700 leading-tight mt-0.5">{o.highlight}</div>
                  <p className="text-[13px] text-ink-2 mt-1 mb-4">{o.subtitle}</p>

                  <div className="mt-auto flex items-center justify-between gap-3">
                    <Link
                      href={detailsHref}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-700 hover:text-brand-900"
                    >
                      View details <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      href={o.bookUrl || '#'}
                      className="inline-flex items-center rounded-full bg-sun px-7 py-1.5 text-[15px] font-semibold text-ink transition-shadow hover:shadow-cta"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}