import { notFound } from 'next/navigation';
import { getLocation } from '@/lib/locations';
import { getAllStrapiLocations } from '@/lib/strapi/getLocations';
import { getNavItems } from '@/lib/strapi/getNav';
import { Navbar } from '@/components/Navbar';
import { PageHero } from '@/components/PageHero';
import { Footer } from '@/components/Footer';
import { MobBook } from '@/components/MobBook';
import { TicketsGrid } from '@/components/tickets/TicketsGrid';
import { OffersGrid } from '@/components/tickets/OffersGrid';
import { BottomStrip } from '@/components/tickets/BottomStrip';
import { getTicketsPage } from '@/lib/data/ticketsPage';

const safe = (promise, fallback = null) => promise.catch(() => fallback);

export function generateMetadata({ params }) {
  const loc = getLocation(params.location);
  return {
    title: `Tickets & Offers — ${loc?.displayName}`,
    description: `Book tickets and save at ${loc?.displayName}.`,
  };
}

export default async function TicketsPage({ params }) {
  const location = getLocation(params.location);
  if (!location) notFound();

  const content = getTicketsPage(location.slug);
  if (!content) notFound();

  // Ticket, offer and help content is static for now, one block per location (lib/data/ticketsPage.js).
  // Only the shared navbar/footer data comes from Strapi.
  const [strapiLocations, navItems] = await Promise.all([
    safe(getAllStrapiLocations(), []),
    safe(getNavItems(location.slug), []),
  ]);

  return (
    <>
      <Navbar location={location} locations={strapiLocations} navItems={navItems} />

      {/* Image only: with no title/CTAs PageHero renders the banner at its own proportions.
          No image yet → blank band of the same height, so the floating navbar doesn't cover the content. */}
      {content.hero.bgImage ? (
        <PageHero bgImage={content.hero.bgImage} mobileImage={content.hero.mobileImage} fill="#ffffff" />
      ) : (
        <div aria-hidden="true" className="h-[120px] md:h-[160px] bg-surface-alt" />
      )}

      <TicketsGrid
        locationSlug={location.slug}
        data={content.tickets}
        section={content.ticketsSection}
        breadcrumbs={[
          { label: 'Home', href: `/${location.slug}` },
          { label: 'Tickets & Offers' },
        ]}
      />
      <OffersGrid locationSlug={location.slug} data={content.offers} section={content.offersSection} />
      <BottomStrip data={content.help} />

      <Footer location={location} navItems={navItems} locations={strapiLocations} />
      <MobBook location={location} />
    </>
  );
}