import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { TICKET_TYPES, TICKETS_SECTION, formatINR } from '@/lib/data/ticketsPage';

// Cell borders: 2 columns below lg (divider between columns + between rows), 4 in a row on lg.
const cellBorder = (i) =>
  [
    i % 2 === 1 ? 'border-l' : '',
    i >= 2 ? 'border-t lg:border-t-0' : '',
    i > 0 ? 'lg:border-l' : '',
  ].join(' ');

export function TicketsGrid({ locationSlug, data, section, breadcrumbs = [] }) {
  const tickets = data?.length ? data : TICKET_TYPES;
  const s = { ...TICKETS_SECTION, ...(section || {}) };

  return (
    <section id="tickets" className="bg-white pt-6 pb-10 md:pb-12 scroll-mt-28">
      <div className="container-x">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-3 text-[12px] text-ink-2">
            {breadcrumbs.map((bc, i) => (
              <span key={bc.label}>
                {i > 0 && <span className="mx-1">/</span>}
                {bc.href ? (
                  <Link href={bc.href} className="hover:text-brand-700">{bc.label}</Link>
                ) : (
                  <span>{bc.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <Reveal className="flex items-end justify-between gap-4 mb-5">
          <h1 className="text-[26px] md:text-[30px] font-bold tracking-tight text-ink leading-tight">
            {s.heading}
          </h1>
          {s.priceNote && (
            <span className="text-[13px] text-ink-2 whitespace-nowrap pb-1">{s.priceNote}</span>
          )}
        </Reveal>

        <Reveal className="grid grid-cols-2 lg:grid-cols-4 rounded-rm border border-line bg-white shadow-s1 overflow-hidden">
          {tickets.map((t, i) => (
            <div key={t.slug || t.name} className={`border-line px-4 py-4 md:px-5 md:py-5 ${cellBorder(i)}`}>
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-[15px] md:text-base font-semibold text-ink m-0">{t.name}</h3>
                {t.badge && (
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-700 px-2.5 py-0.5 text-[11px] md:text-[12px] font-semibold text-white leading-snug">
                    {t.badge}
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-3 md:gap-8 flex-wrap mb-1.5">
                <span className="text-[24px] md:text-[30px] font-bold text-ink leading-none tracking-tight">
                  {formatINR(t.price)}*
                </span>
                {t.priceStrike ? (
                  <s className="text-[13px] text-ink-2/80">{formatINR(t.priceStrike)}</s>
                ) : null}
              </div>
              <p className="text-[12px] md:text-[13px] text-ink-2 m-0">{t.desc}</p>
            </div>
          ))}
        </Reveal>

        <div className="mt-3 flex flex-col-reverse items-start gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] text-ink-2 m-0 md:pl-1">
            {s.freeEntryNote}
            {s.termsLabel && (
              <>
                <span className="mx-2">|</span>
                <Link
                  href={`/${locationSlug}/${s.termsPath}`}
                  className="hover:text-brand-700 underline-offset-2 hover:underline"
                >
                  {s.termsLabel}
                </Link>
              </>
            )}
          </p>
          <Link
            href={s.ctaUrl}
            className="inline-flex items-center gap-2 rounded-full bg-sun px-10 py-2.5 text-[16px] font-semibold text-ink shadow-cta transition-shadow hover:shadow-cta-hover max-md:w-full max-md:justify-center"
          >
            {s.ctaLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
