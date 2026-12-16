// Static content for offer detail pages (/[location]/tickets-and-offers/[slug]).
// Temporary: this will move to Strapi later. Add one entry per offer slug.
import { BOOK_URL } from '@/lib/data/ticketsPage';

export const OFFER_DETAILS = {
    'seasonal-special': {
        name: 'Seasonal Special Offer',
        metaDescription: 'Save up to 36% on water park tickets and ticket + rental costume combos.',

        // Hero is image only. Put files in /public/offers/seasonal-special/ and set the paths;
        // null shows a gradient until then.
        heroImage: null, // e.g. '/offers/seasonal-special/hero.jpg'
        heroImageMobile: null,

        // variant: 'blue' | 'yellow'. icon: 'costume' | 'ticket'.
        // save is worked out from price/strike (rounded down); set `save` to override.
        priceCards: [
            {
                variant: 'blue',
                icon: 'costume',
                label: 'Regular Ticket + Rental Costume',
                prices: [
                    { label: 'Adult', price: 751, strike: 1149 },
                    { label: 'Child / Senior Citizen', price: 599, strike: 949 },
                ],
            },
            {
                variant: 'yellow',
                icon: 'ticket',
                label: 'Only Ticket',
                prices: [
                    { label: 'Adult', price: 699, strike: 999 },
                    { label: 'Child / Senior Citizen', price: 559, strike: 799 },
                ],
            },
        ],

        // icon: 'waves' | 'kids' | 'calendar'
        features: [
            { icon: 'waves', text: 'Rain Dance, Wave Pool & Thrill Slides' },
            { icon: 'kids', text: 'Free entry for kids under 3\'3"' },
            { icon: 'calendar', text: 'Valid all days except Wednesday' },
        ],
        bookLabel: 'Book Now',
        bookUrl: BOOK_URL,

        gallery: {
            heading: ['Dive Into', 'The Fun'],
            // icon: 'waves' | 'droplet' | 'food'. image: null shows a gradient.
            items: [
                { label: 'Thrill Slides', icon: 'waves', image: null },
                { label: 'Wave Pool', icon: 'waves', image: null },
                { label: 'Rain Dance', icon: 'droplet', image: null },
                { label: 'Food & More', icon: 'food', image: null },
            ],
        },

        faqs: [
            {
                q: 'What is the Seasonal Special Offer?',
                a: 'A limited-period discount on water park entry, available as an Only Ticket or as a Regular Ticket + Rental Costume combo.',
            },
            {
                q: 'What is included in the ticket price?',
                a: 'Unlimited ride access with a Regular Access Ticket. The combo also includes a rental costume.',
            },
            {
                q: 'Is the offer valid on all days?',
                a: 'The offer is valid on all days except Wednesday.',
            },
            {
                q: 'How can I avail this offer?',
                a: 'Book online or at the park counter and select your preferred visit date while booking.',
            },
            {
                q: 'Is entry free for children below 3\'3"?',
                a: 'Yes, entry is complimentary for children below 3\'3".',
            },
        ],

        // The first 5 show by default; the rest appear under "Read More".
        terms: [
            'Unlimited ride access with a Regular Access Ticket.',
            'Applicable online and at the park counter.',
            'Select your preferred visit date when booking.',
            'Complimentary entry for children below 3\'3".',
            'Offer exclusions and restrictions apply.',
        ],
    },
};

export const getOfferDetail = (slug) => OFFER_DETAILS[slug] || null;

export const savePercent = (price, strike) =>
    strike && strike > price ? Math.floor(((strike - price) / strike) * 100) : null;