// Static content for the Tickets & Offers page, one block per location.
// Temporary: this will move to Strapi later.
//
// To change a park's hero, prices, offers or help cards, edit that park's block only.
// Wording that is the same at every park lives in the *_SECTION constants below.

// Used by the offer detail pages (lib/data/OfferDetails.js), which are not split by location yet.
export const BOOK_URL = '#';

const bookingUrl = (locationId) =>
    `https://www.aquaimagicaa.com/book-now?theme=aquaimagicaa&location_id=${locationId}`;

const SURAT_BOOK_URL = bookingUrl(6);
const INDORE_BOOK_URL = bookingUrl(7);
const MEHSANA_BOOK_URL = bookingUrl(8);

const TICKETS_SECTION = {
    heading: 'Choose your tickets',
    priceNote: 'Prices per person*',
    freeEntryNote: "Free entry for children below 3'3\".",
    termsLabel: 'View ticket eligibility & terms',
    termsPath: 'terms-and-conditions', // relative to /{location}/
    ctaLabel: 'Book Tickets',
};

const OFFERS_SECTION = {
    eyebrow: 'Exclusive offers',
    heading: 'More fun. Better deals.',
    subtitle: 'Pick the offer that works for you.',
};

// Field notes
// hero: image only. Use a wide image so the band stays short. bgImage: null shows an empty band.
// tickets: price / priceStrike are numbers in rupees; priceStrike and badge are optional.
// offers: detailsPath is relative to /{location}/. Use detailsUrl instead for a full URL.
//         Keep slugs unchanged so existing detail-page URLs keep working.
// help.items: each card shows either `lines` or plain `desc`.
//         Line icons: 'clock' | 'ride' | 'phone' | 'mail' | 'pin'. Optional `href` makes the line a link.
// Order in each list is the order on the page.

// CONFIRM: hero, ticket prices and offers are copied from the old shared content.
// Address, phone and email come from lib/data/contact.js.
const SURAT = {
    hero: {
        bgImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924907/Offer_Banner_Desktop_3840x1600_1_frpwah.jpg',
        mobileImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924906/Offer_Banner_Mobile_1080x1920_p8hzh1.jpg',
    },
    ticketsSection: { ...TICKETS_SECTION, ctaUrl: SURAT_BOOK_URL },
    tickets: [
        { slug: 'adult', name: 'Adult', price: 1199, priceStrike: 999, badge: 'Save 30%', desc: "Height above 4'6\"" },
        { slug: 'child', name: 'Child', price: 699, priceStrike: 799, badge: 'Save 30%', desc: "Above 3'3\" to 4'6\"" },
        { slug: 'senior', name: 'Sr. Citizen', price: 699, priceStrike: 799, badge: 'Save 30%', desc: 'Above 60 years' },
        { slug: 'college', name: 'College', price: 599, priceStrike: null, desc: 'Junior college / undergraduate' },
    ],
    offersSection: OFFERS_SECTION,
    offers: [
        {
            slug: 'ticket-rental-costume',
            name: 'Ticket + Rental Costume',
            highlight: 'Save up to 35%',
            subtitle: 'Regular ticket with rental costume',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595052/Winter_Creative_desktop_copy_jbiqvj.jpg',
            detailsPath: 'tickets-and-offers/ticket-rental-costume',
            bookUrl: SURAT_BOOK_URL,
        },
        {
            slug: 'wat-a-wednesday',
            name: 'WAT-a-Wednesday',
            highlight: 'From ₹599*',
            subtitle: 'Regular water park ticket',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797849203/what_a_wednesday-card_image_t08v3e.jpg',
            detailsPath: 'tickets-and-offers/wat-a-wednesday',
            bookUrl: SURAT_BOOK_URL,
        },
        {
            slug: 'college-special',
            name: 'College Special',
            highlight: '₹599*',
            subtitle: 'Valid student photo ID required',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
            detailsUrl: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
            bookUrl: SURAT_BOOK_URL,
        },
        {
            slug: 'happier-birthday',
            name: 'Happier Birthday',
            highlight: 'FREE entry*',
            subtitle: 'For the birthday person',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595056/Happier_birthday_Desktop_uuorld.jpg',
            detailsPath: 'tickets-and-offers/happier-birthday',
            bookUrl: SURAT_BOOK_URL,
        },
        {
            slug: 'group-booking',
            name: 'Group Offer',
            highlight: 'Up to 10% extra off',
            subtitle: 'Book 5 or more tickets',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595060/Group_offer_Desktop_copy_baxy7n.jpg',
            detailsPath: 'groups',
            bookUrl: SURAT_BOOK_URL,
        },
        {
            slug: 'multi-park-offer',
            name: 'Magic Pass',
            highlight: '₹2,499*',
            subtitle: '4 visits across 8 parks',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797926299/Magic_pass_card_image_0aa976bc98_afmuj6.webp',
            detailsPath: 'tickets-and-offers/multi-park-offer',
            bookUrl: SURAT_BOOK_URL,
        },
    ],
    help: {
        heading: 'Everything you need to know',
        items: [
            {
                icon: '📅',
                title: 'Park Timing',
                lines: [
                    { icon: 'clock', text: 'Park timings: 10:00 AM to 05:30 PM' },
                    { icon: 'ride', text: 'Ride timings: 10:30 AM to 05:30 PM' },
                ],
            },
            {
                icon: '🚗',
                title: 'Directions',
                desc: 'Opp. Dumbal Transport Godown Canal Road, Parvat Patiya, Magob, Surat, Gujarat 395010',
            },
            {
                icon: '❓',
                title: 'Ride restrictions',
                desc: 'Each ride has specific height requirements and safety guidelines that guests must follow to ensure a safe experience.',
            },
            {
                icon: '💬',
                title: 'Contact us',
                lines: [
                    { icon: 'phone', text: '022-69660000', href: 'tel:+912269660000' },
                    { icon: 'mail', text: 'contact@aquaimagicaa.com', href: 'mailto:contact@aquaimagicaa.com' },
                ],
            },
        ],
    },
};

const INDORE = {
    hero: {
        bgImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924907/Offer_Banner_Desktop_3840x1600_1_frpwah.jpg',
        mobileImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924906/Offer_Banner_Mobile_1080x1920_p8hzh1.jpg',
    },
    ticketsSection: { ...TICKETS_SECTION, ctaUrl: INDORE_BOOK_URL },
    tickets: [
        { slug: 'adult', name: 'Adult', price: 699, priceStrike: 999, badge: 'Save 30%', desc: "Height above 4'6\"" },
        { slug: 'child', name: 'Child', price: 559, priceStrike: 799, badge: 'Save 30%', desc: "Above 3'3\" to 4'6\"" },
        { slug: 'senior', name: 'Sr. Citizen', price: 559, priceStrike: 799, badge: 'Save 30%', desc: 'Above 60 years' },
        { slug: 'college', name: 'College', price: 599, priceStrike: null, desc: 'Junior college / undergraduate' },
    ],
    offersSection: OFFERS_SECTION,
    offers: [
        {
            slug: 'ticket-rental-costume',
            name: 'Ticket + Rental Costume',
            highlight: 'Save up to 35%',
            subtitle: 'Regular ticket with rental costume',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595052/Winter_Creative_desktop_copy_jbiqvj.jpg',
            detailsPath: 'tickets-and-offers/ticket-rental-costume',
            bookUrl: INDORE_BOOK_URL,
        },
        {
            slug: 'wat-a-wednesday',
            name: 'WAT-a-Wednesday',
            highlight: 'From ₹599*',
            subtitle: 'Regular water park ticket',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797849203/what_a_wednesday-card_image_t08v3e.jpg',
            detailsPath: 'tickets-and-offers/wat-a-wednesday',
            bookUrl: INDORE_BOOK_URL,
        },
        {
            slug: 'college-special',
            name: 'College Special',
            highlight: '₹599*',
            subtitle: 'Valid student photo ID required',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
            detailsUrl: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
            bookUrl: INDORE_BOOK_URL,
        },
        {
            slug: 'happier-birthday',
            name: 'Happier Birthday',
            highlight: 'FREE entry*',
            subtitle: 'For the birthday person',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595056/Happier_birthday_Desktop_uuorld.jpg',
            detailsPath: 'tickets-and-offers/happier-birthday',
            bookUrl: INDORE_BOOK_URL,
        },
        {
            slug: 'group-booking',
            name: 'Group Offer',
            highlight: 'Up to 10% extra off',
            subtitle: 'Book 5 or more tickets',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595060/Group_offer_Desktop_copy_baxy7n.jpg',
            detailsPath: 'groups',
            bookUrl: INDORE_BOOK_URL,
        },
        {
            slug: 'multi-park-offer',
            name: 'Magic Pass',
            highlight: '₹2,499*',
            subtitle: '4 visits across 8 parks',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797926299/Magic_pass_card_image_0aa976bc98_afmuj6.webp',
            detailsPath: 'tickets-and-offers/multi-park-offer',
            bookUrl: INDORE_BOOK_URL,
        },
    ],
    help: {
        heading: 'Everything you need to know',
        items: [
            {
                icon: '📅',
                title: 'Park Timing',
                lines: [
                    { icon: 'clock', text: 'Park timings: 10:00 AM to 05:30 PM' },
                    { icon: 'ride', text: 'Ride timings: 10:30 AM to 05:30 PM' },
                ],
            },
            {
                icon: '🚗',
                title: 'Directions',
                desc: 'Plot no- 619-623, Near Lemon City, Village - Paliya Haidar, Tehsil - Hatod District, Indore, Madhya Pradesh',
            },
            {
                icon: '❓',
                title: 'Ride restrictions',
                desc: 'Each ride has specific height requirements and safety guidelines that guests must follow to ensure a safe experience.',
            },
            {
                icon: '💬',
                title: 'Contact us',
                lines: [
                    { icon: 'phone', text: '022-69660000', href: 'tel:+912269660000' },
                    { icon: 'mail', text: 'contact.indore@aquaimagicaa.com', href: 'mailto:contact.indore@aquaimagicaa.com' },
                ],
            },
        ],
    },
};

// CONFIRM: hero, ticket prices, offers and park timings are copied from the old shared content.
// Address, phone and email come from lib/locations/mehsana.js.
const MEHSANA = {
    hero: {
        bgImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924907/Offer_Banner_Desktop_3840x1600_1_frpwah.jpg',
        mobileImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924906/Offer_Banner_Mobile_1080x1920_p8hzh1.jpg',
    },
    ticketsSection: { ...TICKETS_SECTION, ctaUrl: MEHSANA_BOOK_URL },
    tickets: [
        { slug: 'adult', name: 'Adult', price: 699, priceStrike: 999, badge: 'Save 30%', desc: "Height above 4'6\"" },
        { slug: 'child', name: 'Child', price: 559, priceStrike: 799, badge: 'Save 30%', desc: "Above 3'3\" to 4'6\"" },
        { slug: 'senior', name: 'Sr. Citizen', price: 559, priceStrike: 799, badge: 'Save 30%', desc: 'Above 60 years' },
        { slug: 'college', name: 'College', price: 599, priceStrike: null, desc: 'Junior college / undergraduate' },
    ],
    offersSection: OFFERS_SECTION,
    offers: [
        {
            slug: 'ticket-rental-costume',
            name: 'Ticket + Rental Costume',
            highlight: 'Save up to 35%',
            subtitle: 'Regular ticket with rental costume',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595052/Winter_Creative_desktop_copy_jbiqvj.jpg',
            detailsPath: 'tickets-and-offers/ticket-rental-costume',
            bookUrl: MEHSANA_BOOK_URL,
        },
        {
            slug: 'wat-a-wednesday',
            name: 'WAT-a-Wednesday',
            highlight: 'From ₹599*',
            subtitle: 'Regular water park ticket',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797849203/what_a_wednesday-card_image_t08v3e.jpg',
            detailsPath: 'tickets-and-offers/wat-a-wednesday',
            bookUrl: MEHSANA_BOOK_URL,
        },
        {
            slug: 'college-special',
            name: 'College Special',
            highlight: '₹599*',
            subtitle: 'Valid student photo ID required',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
            detailsUrl: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
            bookUrl: MEHSANA_BOOK_URL,
        },
        {
            slug: 'happier-birthday',
            name: 'Happier Birthday',
            highlight: 'FREE entry*',
            subtitle: 'For the birthday person',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595056/Happier_birthday_Desktop_uuorld.jpg',
            detailsPath: 'tickets-and-offers/happier-birthday',
            bookUrl: MEHSANA_BOOK_URL,
        },
        {
            slug: 'group-booking',
            name: 'Group Offer',
            highlight: 'Up to 10% extra off',
            subtitle: 'Book 5 or more tickets',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595060/Group_offer_Desktop_copy_baxy7n.jpg',
            detailsPath: 'groups',
            bookUrl: MEHSANA_BOOK_URL,
        },
        {
            slug: 'multi-park-offer',
            name: 'Magic Pass',
            highlight: '₹2,499*',
            subtitle: '4 visits across 8 parks',
            image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797926299/Magic_pass_card_image_0aa976bc98_afmuj6.webp',
            detailsPath: 'tickets-and-offers/multi-park-offer',
            bookUrl: MEHSANA_BOOK_URL,
        },
    ],
    help: {
        heading: 'Everything you need to know',
        items: [
            {
                icon: '📅',
                title: 'Park Timing',
                lines: [
                    { icon: 'clock', text: 'Park timings: 10:00 AM to 05:30 PM' },
                    { icon: 'ride', text: 'Ride timings: 10:30 AM to 05:30 PM' },
                ],
            },
            {
                icon: '🚗',
                title: 'Directions',
                desc: 'Amipur, Ahmedabad-Mehsana Highway, Mehsana, Gujarat, 384435',
            },
            {
                icon: '❓',
                title: 'Ride restrictions',
                desc: 'Each ride has specific height requirements and safety guidelines that guests must follow to ensure a safe experience.',
            },
            {
                icon: '💬',
                title: 'Contact us',
                lines: [
                    { icon: 'phone', text: '9099080024', href: 'tel:+919099080024' },
                    { icon: 'mail', text: 'contact@aquaimagicaa.com', href: 'mailto:contact@aquaimagicaa.com' },
                ],
            },
        ],
    },
};

const TICKETS_PAGE = { surat: SURAT, indore: INDORE, mehsana: MEHSANA };

// No fallback to another park: a location without a block returns null, so one park's
// prices can never show up on another park's page.
export const getTicketsPage = (locationSlug) => TICKETS_PAGE[locationSlug] ?? null;

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
