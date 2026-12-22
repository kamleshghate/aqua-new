// Static content for the Tickets & Offers page.
// Temporary: this will move to Strapi later. Components read from here when no `data` prop is passed.

// Replace with the real booking engine URL.
export const BOOK_URL = '#';

// Hero banner (image only). Left blank for now — the page shows an empty band.
// When adding one, use a wide image (e.g. 1920×440) so the band stays short like the design.
export const TICKETS_HERO = {
    bgImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924907/Offer_Banner_Desktop_3840x1600_1_frpwah.jpg', // check the file name and extension in /public
    mobileImage: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797924906/Offer_Banner_Mobile_1080x1920_p8hzh1.jpg',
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
// badge is optional: a short tag shown in the top-right of the ticket box.
// Order here is the order on the page.
export const TICKET_TYPES = [
    { slug: 'adult', name: 'Adult', price: 699, priceStrike: 999, badge: 'Save 30%', desc: "Height above 4'6\"" },
    { slug: 'child', name: 'Child', price: 559, priceStrike: 799, badge: 'Save 30%', desc: "Above 3'3\" to 4'6\"" },
    { slug: 'senior', name: 'Sr. Citizen', price: 559, priceStrike: 799, badge: 'Save 30%', desc: 'Above 60 years' },
    { slug: 'college', name: 'College', price: 599, priceStrike: null, desc: 'Junior college / undergraduate' },
];

export const OFFERS_SECTION = {
    eyebrow: 'Exclusive offers',
    heading: 'More fun. Better deals.',
    subtitle: 'Pick the offer that works for you.',
};

// detailsPath is relative to /{location}/. Images go in /public/offers/.
// Order here is the order on the page.
// Slugs are left unchanged on renamed offers so existing detail-page URLs/lookups keep working.
export const OFFER_CARDS = [
    {
        slug: 'ticket-rental-costume',
        name: 'Ticket + Rental Costume',
        highlight: 'Save up to 35%',
        subtitle: 'Regular ticket with rental costume',
        image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595052/Winter_Creative_desktop_copy_jbiqvj.jpg',
        detailsPath: 'tickets-and-offers/ticket-rental-costume',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'wat-a-wednesday',
        name: 'WAT-a-Wednesday',
        highlight: 'From ₹599*',
        subtitle: 'Regular water park ticket',
        image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797849203/what_a_wednesday-card_image_t08v3e.jpg',
        detailsPath: 'tickets-and-offers/wat-a-wednesday',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'college-special',
        name: 'College Special',
        highlight: '₹599*',
        subtitle: 'Valid student photo ID required',
        image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
        detailsPath: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797594888/college_offer_Mobile_copy_povpcd.jpg',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'happier-birthday',
        name: 'Happier Birthday',
        highlight: 'FREE entry*',
        subtitle: 'For the birthday person',
        image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595056/Happier_birthday_Desktop_uuorld.jpg',
        detailsPath: 'tickets-and-offers/happier-birthday',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'group-booking',
        name: 'Group Offer', // was "Group Booking"
        highlight: 'Up to 10% extra off',
        subtitle: 'Book 5 or more tickets',
        image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797595060/Group_offer_Desktop_copy_baxy7n.jpg',
        detailsPath: 'groups',
        bookUrl: BOOK_URL,
    },
    {
        slug: 'multi-park-offer',
        name: 'Magic Pass', // was "Multi-Park Offer"
        highlight: '₹2,499*',
        subtitle: '4 visits across 8 parks',
        image: 'https://res.cloudinary.com/dmjaisk94/image/upload/v1797926299/Magic_pass_card_image_0aa976bc98_afmuj6.webp',
        detailsPath: 'tickets-and-offers/multi-park-offer',
        bookUrl: BOOK_URL,
    },
];

// Each card shows either `lines` (one row per entry, with a small icon in front) or plain `desc`.
// Line icons: 'clock' | 'ride' | 'phone' | 'mail' | 'pin'. Optional `href` makes the line a link.
export const HELP_SECTION = {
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
};

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
