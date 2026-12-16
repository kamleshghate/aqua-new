import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getLocation } from '@/lib/locations';
import { getAllStrapiLocations } from '@/lib/strapi/getLocations';
import { getNavItems } from '@/lib/strapi/getNav';
import { getOfferDetail } from '@/lib/data/offerDetails';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobBook } from '@/components/MobBook';
import { WaveDivider } from '@/components/WaveDivider';
import { OfferPricing } from '@/components/offer/OfferPricing';
import { FunGallery } from '@/components/offer/FunGallery';
import { OfferFaqCard, OfferTermsCard } from '@/components/offer/OfferInfoCards';

const safe = (promise, fallback = null) => promise.catch(() => fallback);

export function generateMetadata({ params }) {
  const loc = getLocation(params.location);
  const detail = getOfferDetail(params.slug);
  return {
    title: `${detail?.name || params.slug} — ${loc?.displayName}`,
    description: detail?.metaDescription || `Offer detail at ${loc?.displayName}`,
  };
}

export default async function OfferDetailPage({ params }) {
  const location = getLocation(params.location);
  if (!location) notFound();

  // Offer content is static for now (lib/data/offerDetails.js).
  const detail = getOfferDetail(params.slug);
  if (!detail) notFound();

  const [strapiLocations, navItems] = await Promise.all([
    safe(getAllStrapiLocations(), []),
    safe(getNavItems(location.slug), []),
  ]);

  return (
    <>
      <Navbar location={location} locations={strapiLocations} navItems={navItems} />

      {/* ===== HERO: image only, same size as before ===== */}
      <header className="relative overflow-hidden min-h-[520px] md:min-h-[680px]">
        {detail.heroImage ? (
          <>
            <Image
              fill
              priority
              sizes="100vw"
              className="hidden md:block object-cover z-0"
              src={detail.heroImage}
              alt={detail.name}
            />
            <Image
              fill
              priority
              sizes="100vw"
              className="block md:hidden object-cover z-0"
              src={detail.heroImageMobile || detail.heroImage}
              alt={detail.name}
            />
          </>
        ) : (
          <div
            className="absolute inset-0 z-0"
            style={{ background: 'linear-gradient(135deg, #0A5566 0%, #00A5C8 60%, #5FDDEA 100%)' }}
          />
        )}
        <WaveDivider fill="#ffffff" />
      </header>

      {/* ===== TITLE, PRICE CARDS, FEATURES + BOOK ===== */}
      <OfferPricing detail={detail} />

      {/* ===== DIVE INTO THE FUN ===== */}
      <FunGallery gallery={detail.gallery} />

      {/* ===== FAQ + TERMS ===== */}
      {(detail.faqs?.length > 0 || detail.terms?.length > 0) && (
        <section className="bg-white py-10 md:py-12">
          <div className="container-x grid gap-6 lg:grid-cols-2 lg:items-start">
            <OfferFaqCard faqs={detail.faqs} />
            <OfferTermsCard terms={detail.terms} />
          </div>
        </section>
      )}

      <Footer location={location} navItems={navItems} locations={strapiLocations} />
      <MobBook location={location} />
    </>
  );
}