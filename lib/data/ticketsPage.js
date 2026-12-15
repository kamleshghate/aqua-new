// Static content for the Tickets & Offers page.
// Temporary: this will move to Strapi later. Components read from here when no `data` prop is passed.

// Replace with the real booking engine URL.
export const BOOK_URL = '#';

// Hero banner (image only). Left blank for now — the page shows an empty band.
// When adding one, use a wide image (e.g. 1920×440) so the band stays short like the design.
export const TICKETS_HERO = {
    bgImage: '/0BA0023.jpg',
    mobileImage: null,
};

export const TICKETS_SECTION = {
    heading: 'Choose your tickets',
    priceNote: 'Prices per person*',
    freeEntryNote: "Free entry for children below 3'3\".",
    termsLabel: 'View ticket eligibility & terms',
    termsPath: 'terms-and-conditions', // relative to /{location}/
    ctaLabel: 'Book Tickets',
    ctaUrl: BOOK_URL,
};

// price / priceStrike are numbers in rupees; priceStrike is optional.
export const TICKET_TYPES = [
    { slug: 'adult', name: 'Adult', price: 699, priceStrike: 999, desc: "Height above 4'6\"" },
    { slug: 'child', name: 'Child', price: 559, priceStrike: 799, desc: "Above 3'3\" to 4'6\"" },
    { slug: 'college', name: 'College', price: 599, priceStrike: null, desc: 'Junior college / undergraduate' },
    { slug: 'senior', name: 'Senior Citizen', price: 559, priceStrike: 799, desc: 'Above 60 years' },
];

export const OFFERS_SECTION = {
    eyebrow: 'Exclusive offers',
    heading: 'More fun. Better deals.',
    subtitle: 'Pick the offer that works for you.',
};

// detailsPath is relative to /{location}/. Images go in /public/offers/.
export const OFFER_CARDS = [
    {
        slug: 'happier-birthday',
        name: 'Happier Birthday',
        highlight: 'FREE entry*',
        subtitle: 'For the birthday person',
        image: '/offers/happier-birthday.jpg',
        detailsPath: 'tickets-and-offers/happier-birthday',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'wat-a-wednesday',
        name: 'WAT-a-Wednesday',
        highlight: 'From ₹599*',
        subtitle: 'Regular water park ticket',
        image: '/offers/wat-a-wednesday.jpg',
        detailsPath: 'tickets-and-offers/wat-a-wednesday',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'college-special',
        name: 'College Special',
        highlight: '₹599*',
        subtitle: 'Valid student photo ID required',
        image: '/offers/college-special.jpg',
        detailsPath: 'tickets-and-offers/college-special',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'group-booking',
        name: 'Group Booking',
        highlight: 'Up to 10% extra off',
        subtitle: 'Book 5 or more tickets',
        image: '/offers/group-booking.jpg',
        detailsPath: 'groups',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'ticket-rental-costume',
        name: 'Ticket + Rental Costume',
        highlight: 'Save up to 35%',
        subtitle: 'Regular ticket with rental costume',
        image: '/offers/ticket-rental-costume.jpg',
        detailsPath: 'tickets-and-offers/ticket-rental-costume',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'multi-park-offer',
        name: 'Multi-Park Offer',
        highlight: '₹2,499*',
        subtitle: '4 visits across 8 parks',
        image: '/offers/multi-park-offer.jpg',
        detailsPath: 'tickets-and-offers/multi-park-offer',
        bookUrl: BOOK_URL,
    },
];

export const KNOW_BEFORE = {
    heading: 'Know before you go',
    // `path` is relative to /{location}/; `href` is used as-is (tel:, mailto:, external).
    items: [
        { title: 'Park timings', label: 'Park timings : 10:00 AM to 05:30 PM Ride timings : 10:30 AM to 05:30 PM', path: '' },
        { title: 'Directions', label: 'Plot no- 619-623, Near Lemon City, Village - Paliya Haidar, Tehsil - Hatod District, Indore, Madhya Pradesh', path: '' },
        { title: 'Ride restrictions', label: 'Each ride has specific height requirements and safety guidelines that guests must follow to ensure a safe experience.', path: '' },
        { title: 'Contact us', label: '022-69660000 · contact.indore@aquaimagicaa.com', href: 'tel:02269660000' },
    ],
};

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;