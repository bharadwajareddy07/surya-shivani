module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$wedding$2d$experience$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/wedding-experience.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wedding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/wedding.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$countdown$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/countdown.ts [app-rsc] (ecmascript)");
;
;
;
;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Mana Pelli — Surya weds Shivani",
    description: "శ్రీరస్తు శుభమస్తు. The Telugu wedding of Surya and Shivani, with the muhurtham at 6:55 Pm.",
    startDate: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wedding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weddingDetails"].dateISO,
    endDate: "2026-12-13T21:55:00-05:00",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [
        `${siteUrl}/images/og-mana-pelli.jpg`
    ],
    url: siteUrl,
    location: {
        "@type": "Place",
        name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wedding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weddingDetails"].venue.name,
        address: {
            "@type": "PostalAddress",
            streetAddress: "Peruru Road",
            addressLocality: "Amalapuram",
            addressRegion: "Andhra Pradesh",
            postalCode: "533201",
            addressCountry: "IN"
        }
    },
    organizer: {
        "@type": "Organization",
        name: "Kandukuri & Duvvuri families",
        url: siteUrl
    }
};
function HomePage() {
    const initialCountdown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$countdown$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calculateCountdown"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$wedding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weddingDetails"].dateISO);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                type: "application/ld+json",
                dangerouslySetInnerHTML: {
                    __html: JSON.stringify(eventSchema)
                }
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$wedding$2d$experience$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WeddingExperience"], {
                initialCountdown: initialCountdown
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/components/wedding-experience.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WeddingExperience",
    ()=>WeddingExperience
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const WeddingExperience = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call WeddingExperience() from the server but WeddingExperience is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/wedding-experience.tsx", "WeddingExperience");
}),
"[project]/src/components/wedding-experience.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$wedding$2d$experience$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/wedding-experience.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$wedding$2d$experience$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/data/wedding.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "pageCopy",
    ()=>pageCopy,
    "weddingDetails",
    ()=>weddingDetails
]);
const weddingDetails = {
    dateISO: "2026-12-13T18:55:00-05:00",
    officialTimeZone: "America/New_York",
    date: {
        en: "December 13, 2026",
        te: "డిసెంబర్ 13, 2026"
    },
    dateShort: {
        en: "13 Dec 2026",
        te: "13 డిసెం 2026"
    },
    day: {
        en: "Sunday",
        te: "ఆదివారం"
    },
    muhurtham: {
        en: "6:55 PM",
        te: "సాయంకాలం 6:55"
    },
    muhurthamShort: {
        en: "6:55 PM",
        te: "6:55 PM"
    },
    venue: {
        name: "Whispering Oaks",
        address: "4572 old julian road,julian ,North Carolina 27283 (U.S.A)"
    },
    mapsUrl: "https://www.google.com/maps?mstk=AUtExfBokXQi-XsZEtnY3LlLYWjd1eUk2fSdbREmZ3xMTycezzCzbNhVugTLvw1NkMvCffcE78gLeFIw5YF6BB7OmtI8HsDZB2FYLXtpugGbQToqYd21cM9UxPbsEcJCPeTwJTmCNbVFZ8DO0k1EG6l_9HHsC5jufjO8YvB_fLhcY39k3RU&hl=te&pvq=Cg0vZy8xMWJfMnNxOHN0Sh53aGlzcGVyaW5nIG9ha3Mgbm9ydGggY2Fyb2xpbmGAAQGQAQE&fvr=1&vet=10CAAQoqAOahcKEwiQqriSwa-YAxUAAAAAHQAAAAAQBQ..i&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KWMH7wsQPFOIMVgvWMSHQX9W&daddr=4752+Old+Julian+Rd,+Julian,+NC+27283,+%E0%B0%AF%E0%B1%81%E0%B0%A8%E0%B1%88%E0%B0%9F%E0%B1%86%E0%B0%A1%E0%B1%8D+%E0%B0%B8%E0%B1%8D%E0%B0%9F%E0%B1%87%E0%B0%9F%E0%B1%8D%E0%B0%B8%E0%B1%8D",
    calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE" + "&text=" + encodeURIComponent("Venu weds Sravya · Mana Pelli") + "&dates=20261213T235500Z/20261214T025500Z" + "&details=" + encodeURIComponent("Muhurtham at 10:15 AM. Sri Venu Gopala Kobbarithota, Peruru Road, Amalapuram, Konaseema.") + "&location=" + encodeURIComponent("Sri Venu Gopala Kobbarithota, Amalapuram, Konaseema, Andhra Pradesh"),
    bride: {
        firstName: "Shivani",
        fullName: "Shivani Palley",
        parents: "D/O Sri Srinivasa Reddy & Smt. Shushma",
        parentsTe: "శ్రీ శ్రీనివాస రెడ్డి & శ్రీమతి. శుష్మా",
        photo: "/images/sravya-portrait.jpg"
    },
    groom: {
        firstName: "Surya",
        fullName: "Surya Kiran Reddy Vanukuri",
        parents: "S/O Sri Srinivasa Reddy & Smt.Naga Jyothi",
        parentsTe: "శ్రీ శ్రీనివాస రెడ్డి & శ్రీమతి నాగజ్యోతి",
        photo: "/images/surya-portrait.jpg"
    },
    tagline: "మన సంప్రదాయం.. మన పెళ్లి.. మన ఆనందం!"
};
const pageCopy = {
    en: {
        navStory: "Our story",
        navInvitation: "Invitation",
        navEvents: "Celebrations",
        navVenue: "The venue",
        navGallery: "Gallery",
        rsvp: "Kindly respond",
        heroEyebrow: "",
        heroCaption: "A little piece of our home, shared with you.",
        heroTelugu: "శ్రీరస్తు శుభమస్తు",
        heroNote: "With the blessings of our families, we invite you to celebrate the beginning of our forever.Live starts from 4:00 AM in IST(INDIA) and 5:00 PM in EST",
        countdownLabel: "Until we say ‘I do’",
        introEyebrow: "Two families, one beautiful beginning",
        introTitle: "Rooted in love.\nRaised by the river.",
        introText: "Some stories feel like home from the very first page. Ours began in the gentle shade of Konaseema’s coconut palms — and we cannot wait to begin the next chapter with you beside us.",
        brideLabel: "The bride",
        groomLabel: "The groom",
        invitationEyebrow: "A heartfelt invitation",
        invitationTitle: "Together with our families",
        invitationText: "With grateful hearts and the blessings of our elders, we invite you to join us as we begin a new life together.",
        invitationClosing: "Your presence is our most cherished gift.",
        eventsEyebrow: "The wedding day",
        eventsTitle: "A day woven with rituals",
        eventsText: "From the first turmeric blessing to the last handful of talambralu, every moment carries a story. We would love for you to be part of each one.",
        venueEyebrow: "Where the palms meet the river",
        venueTitle: "A wedding in our own kobbarithota",
        venueText: "Under a canopy of coconut leaves, beside a quiet Godavari canal, we are gathering where the land and our family stories have always belonged.",
        venueDirections: "Get directions",
        venueNoteTitle: "A few helpful notes",
        venueParking: "Guest parking is available .",
        venueArrival: "Venue is 20 minutes from GreensBoro...",
        traditionsEyebrow: "Our traditions",
        traditionsTitle: "Little rituals. A lifetime of meaning.",
        traditionsText: "Every gesture says something the heart already knows — about partnership, abundance, and the families who walk beside us.",
        foodEyebrow: "A table set with love",
        foodTitle: "Vindhu bhojanam",
        foodText: "A Konaseema wedding is never complete without a proper feast. Come hungry; leave with a full heart (and one more bobbatlu for the road).",
        menuTitle: "From our family kitchens",
        galleryEyebrow: "A few favourite moments",
        galleryTitle: "Gathered in the grove",
        galleryText: "A glimpse of the place, the rituals and the people who make this day ours.",
        galleryAll: "All moments",
        galleryPre: "Pre-wedding",
        galleryDecor: "Decorations",
        galleryCeremony: "Ceremony",
        galleryFamily: "Family",
        rsvpEyebrow: "Save us a place in your heart",
        rsvpTitle: "Will you join us?",
        rsvpText: "Your reply helps our families prepare a warm welcome and a beautiful banana-leaf meal just for you.",
        guestName: "Your name",
        phone: "Phone number",
        guests: "Number of guests",
        attending: "Will you be with us?",
        yes: "Joyfully accepting",
        no: "Regretfully declining",
        wishesLabel: "A note for the couple (optional)",
        sendRsvp: "Send my response",
        wishesTitle: "A little note of love",
        wishesText: "Leave a blessing for Surya & Sravya to read after the wedding.",
        wishName: "Your name",
        wishMessage: "Write a wish…",
        sendWish: "Share your wish",
        localNote: "Demo invitation · Your response stays on this device for this visit.",
        footerNote: "",
        backTop: "Back to top",
        musicOn: "Pause ambient music",
        musicOff: "Play gentle ambient music",
        navHome: "Home",
        navEventsShort: "Events",
        navVenueShort: "Venue",
        navGalleryShort: "Gallery",
        rsvpShort: "RSVP",
        menuIntro: "Where would you like to go?",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        switchToTelugu: "View this invitation in Telugu",
        switchToEnglish: "View this invitation in English",
        shareWhatsapp: "Share on WhatsApp",
        addToCalendar: "Add to calendar",
        viewInvitation: "Open the invitation",
        countdownToday: "The day is here — join us in the grove",
        theDay: "The day",
        muhurthamLabel: "Muhurtham",
        photoClose: "Close photo",
        photoPrev: "Previous photo",
        photoNext: "Next photo",
        swipeHint: "Swipe or use the arrows",
        foodGalleryTitle: "A few plates from our feast",
        formNameError: "Please enter your name.",
        formPhoneError: "Please enter a valid phone number.",
        formWishError: "Add your name and a little more to your message.",
        requiredField: "required"
    },
    te: {
        navStory: "మా పరిచయం",
        navInvitation: "ఆహ్వానం",
        navEvents: "వేడుకలు",
        navVenue: "వేదిక",
        navGallery: "చిత్రాలు",
        rsvp: "మీ రాక తెలపండి",
        heroEyebrow: "కోనసీమ కొబ్బరితోట పెళ్లి",
        heroCaption: "మా ఇంటి అందమైన క్షణం — మీతో పంచుకుంటున్నాం.",
        heroTelugu: "శ్రీరస్తు శుభమస్తు",
        heroNote: "ప్రత్యక్ష ప్రసారం (Live) భారత కాలమానం ప్రకారం (IST) తెల్లవారుజామున 4:00 గంటలకు మరియు EST కాలమానం ప్రకారం సాయంత్రం 5:00 గంటలకు ప్రారంభమవుతుంది.",
        countdownLabel: "మా పెళ్లికి ఇంకా",
        introEyebrow: "రెండు కుటుంబాలు, ఒక అందమైన ఆరంభం",
        introTitle: "ప్రేమలో వేరూని…\nగోదారి ఒడిలో పెరిగిన…",
        introText: "కొన్ని కథలు మొదటి పేజీ నుంచే మన ఇంటివిగా అనిపిస్తాయి. కోనసీమ కొబ్బరితోటల నీడలో మొదలైన మా పరిచయం, మీ అందరి మధ్య మరో అందమైన అధ్యాయంగా మారబోతోంది.",
        brideLabel: "వధువు",
        groomLabel: "వరుడు",
        invitationEyebrow: "మనస్ఫూర్తి ఆహ్వానం",
        invitationTitle: "మా కుటుంబాల తరఫున",
        invitationText: "పెద్దల ఆశీస్సులతో మా జీవితంలో నూతన అధ్యాయానికి శ్రీకారం చుట్టే ఈ శుభవేళకు మీరందరూ విచ్చేసి మమ్మల్ని ఆశీర్వదించవలసిందిగా కోరుకుంటున్నాం.",
        invitationClosing: "మీ రాకే మాకు అమూల్యమైన కానుక.",
        eventsEyebrow: "పెళ్లి వేడుకలు",
        eventsTitle: "సంప్రదాయాలతో నిండిన శుభదినం",
        eventsText: "పసుపు వేడుక నుంచి తలంబ్రాల వరకు ప్రతి ఘట్టానికీ ఒక అర్థం, ఒక జ్ఞాపకం ఉంది. ఆ ఆనంద క్షణాలన్నింటిలో మీరూ తోడుగా ఉండాలని మా కోరిక.",
        venueEyebrow: "కొబ్బరితోటల మధ్య… గోదారి ఒడిలో…",
        venueTitle: "మన కొబ్బరితోటలో పెళ్లి వేడుక",
        venueText: "కొబ్బరాకుల పందిరి కింద, గోదావరి కాలువ పక్కన, మా నేలతోనూ మా కుటుంబ జ్ఞాపకాలతోనూ ముడిపడిన చోట కలుసుకుందాం.",
        venueDirections: "దారి తెలుసుకోండి",
        venueNoteTitle: "మీ ప్రయాణానికి చిన్న సూచనలు",
        venueParking: "తూర్పు తోట ప్రవేశద్వారం వద్ద వాహనాల పార్కింగ్, అతిథుల దింపే సదుపాయం ఉన్నాయి.",
        venueArrival: "అమలాపురం పట్టణం నుంచి కొద్ది నిమిషాల ప్రయాణం. పేరూరు రోడ్డున మామిడి ఆకుల సూచికలను అనుసరించండి.",
        traditionsEyebrow: "మన సంప్రదాయాలు",
        traditionsTitle: "చిన్న ఆచారాలు. జీవితాంతం నిలిచే అర్థాలు.",
        traditionsText: "ప్రతి ఆచారమూ ప్రేమ, భాగస్వామ్యం, శుభసమృద్ధి గురించి మనసుకు తెలిసిన మాటనే చెబుతుంది.",
        foodEyebrow: "ఆప్యాయతతో వడ్డించే విందు",
        foodTitle: "విందు భోజనం",
        foodText: "కోనసీమ పెళ్లి అంటే రుచికరమైన విందు తప్పనిసరి. ఆకలితో రండి; నిండిన మనసుతో, దారిలోకి ఇంకో బొబ్బట్టుతో వెళ్లండి.",
        menuTitle: "మా ఇంటి వంటల నుంచి",
        galleryEyebrow: "మా మనసుకు దగ్గరైన క్షణాలు",
        galleryTitle: "తోటలోని జ్ఞాపకాలు",
        galleryText: "ఈ రోజును మనదిగా చేసే ప్రదేశం, ఆచారాలు, మనుషుల చిన్న చూపు.",
        galleryAll: "అన్నీ",
        galleryPre: "పెళ్లికి ముందు",
        galleryDecor: "అలంకరణలు",
        galleryCeremony: "వేడుక",
        galleryFamily: "కుటుంబం",
        rsvpEyebrow: "మీ రాక కోసం ఎదురుచూస్తున్నాం",
        rsvpTitle: "మాతో కలిసి వస్తారా?",
        rsvpText: "మీ సమాధానం మా కుటుంబాలు మీకు ఆప్యాయ స్వాగతం, రుచికరమైన అరటి ఆకు విందు సిద్ధం చేసుకోవడానికి తోడ్పడుతుంది.",
        guestName: "మీ పేరు",
        phone: "ఫోన్ నంబర్",
        guests: "వచ్చే వారి సంఖ్య",
        attending: "మీరు వేడుకకు వస్తున్నారా?",
        yes: "తప్పక వస్తాం",
        no: "రాలేకపోతున్నాం",
        wishesLabel: "వధూవరులకు ఒక సందేశం (ఐచ్ఛికం)",
        sendRsvp: "నా సమాధానం పంపండి",
        wishesTitle: "ప్రేమతో ఒక చిన్న సందేశం",
        wishesText: "పెళ్లి తర్వాత సూర్య & శ్రావ్య చదివేలా మీ ఆశీస్సులు రాయండి.",
        wishName: "మీ పేరు",
        wishMessage: "మీ శుభాకాంక్షలు రాయండి…",
        sendWish: "శుభాకాంక్షలు పంపండి",
        localNote: "డెమో ఆహ్వానం · ఈ సందర్శనలో మీ సమాధానం ఈ పరికరంలోనే ఉంటుంది.",
        footerNote: "గోదారి మా నవ్వుల్ని మోసుకెళ్లాలి; తాటి చెట్లు ఈ రోజును గుర్తుంచుకోవాలి.",
        backTop: "పైకి వెళ్లండి",
        musicOn: "సంగీతం ఆపండి",
        musicOff: "మృదువైన సంగీతం వినండి",
        navHome: "హోమ్",
        navEventsShort: "వేడుకలు",
        navVenueShort: "వేదిక",
        navGalleryShort: "చిత్రాలు",
        rsvpShort: "మీ రాక",
        menuIntro: "ఎక్కడికి వెళ్లాలనుకుంటున్నారు?",
        openMenu: "మెను తెరవండి",
        closeMenu: "మెను మూసివేయండి",
        switchToTelugu: "తెలుగులో చూడండి",
        switchToEnglish: "ఆంగ్లంలో చూడండి",
        shareWhatsapp: "వాట్సాప్‌లో పంచుకోండి",
        addToCalendar: "క్యాలెండర్‌కు జోడించండి",
        viewInvitation: "ఆహ్వానం చదవండి",
        countdownToday: "శుభదినం వచ్చేసింది — తోట్లో కలుద్దాం",
        theDay: "శుభదినం",
        muhurthamLabel: "ముహూర్తం",
        photoClose: "చిత్రం మూసివేయండి",
        photoPrev: "మునుపటి చిత్రం",
        photoNext: "తర్వాతి చిత్రం",
        swipeHint: "స్వైప్ చేయండి లేదా బాణాలు వాడండి",
        foodGalleryTitle: "మా విందులోని కొన్ని రుచులు",
        formNameError: "దయచేసి మీ పేరు నమోదు చేయండి.",
        formPhoneError: "దయచేసి సరైన ఫోన్ నంబర్ నమోదు చేయండి.",
        formWishError: "దయచేసి మీ పేరు, శుభాకాంక్షలను పూర్తి చేయండి.",
        requiredField: "అవసరం"
    }
};
}),
"[project]/src/lib/countdown.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateCountdown",
    ()=>calculateCountdown
]);
function calculateCountdown(targetDate, now = Date.now()) {
    const remaining = new Date(targetDate).getTime() - now;
    if (!Number.isFinite(remaining) || remaining <= 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            isPast: true
        };
    }
    return {
        days: Math.floor(remaining / 86_400_000),
        hours: Math.floor(remaining % 86_400_000 / 3_600_000),
        minutes: Math.floor(remaining % 3_600_000 / 60_000),
        seconds: Math.floor(remaining % 60_000 / 1_000),
        isPast: false
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0sxit4puupuu0._.js.map