// Simple line icons for the offer page. Usage: <OfferIcon name="ticket" className="w-8 h-8" />
const PATHS = {
    waves: (
        <>
            <path d="M2 7c1.7-1.6 3.3-1.6 5 0s3.3 1.6 5 0 3.3-1.6 5 0 3.3 1.6 5 0" />
            <path d="M2 12c1.7-1.6 3.3-1.6 5 0s3.3 1.6 5 0 3.3-1.6 5 0 3.3 1.6 5 0" />
            <path d="M2 17c1.7-1.6 3.3-1.6 5 0s3.3 1.6 5 0 3.3-1.6 5 0 3.3 1.6 5 0" />
        </>
    ),
    kids: (
        <>
            <circle cx="7" cy="4.5" r="2" />
            <circle cx="17" cy="4.5" r="2" />
            <path d="M5 21v-6H3.5l1.5-6h4l1.5 6H9v6" />
            <path d="M15 21v-5h-1V9h6v7h-1v5" />
            <path d="M10 11.5h4" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
            <path d="M7.5 14h1M11.5 14h1M15.5 14h1M7.5 17.5h1M11.5 17.5h1" />
        </>
    ),
    ticket: (
        <>
            <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5V14a2 2 0 0 0 0-4z" />
            <path d="m12 9 .9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" />
        </>
    ),
    costume: (
        <>
            <path d="M7 3v3.5c0 1.5 1 2.5 2.5 3L12 11l2.5-1.5C16 9 17 8 17 6.5V3" />
            <path d="M7 6.5c1.5 1 3 1.2 5 .2 2 1 3.5.8 5-.2" />
            <path d="M5 14h14l-.8 6.2a1 1 0 0 1-1 .8H14l-2-3-2 3H6.8a1 1 0 0 1-1-.8z" />
        </>
    ),
    droplet: <path d="M12 3s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z" />,
    food: (
        <>
            <path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v5" />
            <path d="M17 21V12m0 0c-2 0-3-2.2-3-4.5S15 3 17 3s3 2.2 3 4.5-1 4.5-3 4.5z" />
        </>
    ),
};

export function OfferIcon({ name, className = 'w-6 h-6', strokeWidth = 1.8 }) {
    const content = PATHS[name];
    if (!content) return null;
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {content}
        </svg>
    );
}