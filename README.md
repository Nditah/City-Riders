# City Riders — interactive mobile mockup

Clickable, mobile-first prototype of the City Riders app. It is a presentation tool for the internal team and the external client. It is **not** the production mobile app, and it does not include a backend, live maps, or real accounts.

Source brief: [`Telixia_Rider_Complete_Recommendations_and_Unique_Proposition.docx`](./Telixia_Rider_Complete_Recommendations_and_Unique_Proposition.docx)  
The brief still uses the earlier working name Telixia Rider. The product name in this mockup is **City Riders**.

## Why this exists

The December 2026 strategy review approved discovery and a clickable prototype. Full engineering spend is gated on evidence. This mockup lets stakeholders walk the proposed rider journey before any native build:

> Ride smarter. Discover more. Connect in person.

Working positioning: **the motorcycle companion for smarter journeys and real-world connections**, launched Birmingham-first.

The interface uses a British heritage touring look: warm parchment, British Racing Green, brass accents, logbook-style cards, and distances in miles.

## What the prototype demonstrates

The mockup follows the recommended MVP, not the full founding wish-list.

| Pillar | In this prototype | Purpose in a demo |
| --- | --- | --- |
| **Park** | Map and list of Birmingham motorcycle bays, free/paid filters, restrictions, charges, source, last-checked date, report a correction | Show verified local parking as the acquisition wedge |
| **Discover** | Rider-friendly cafés, services, scenic stops and venues, with provenance | Show curated destinations rather than a generic map |
| **Listings** | High-level directory of motorcycle parts vendors, repairers and merchandise sellers, reached from labelled advert cards | Show local supply and a path to advert income without building ecommerce |
| **Connect** | Organised rides, club listings, events, RSVP, organiser announcements | Show physical community without private chat |
| **Ride** | Destination → nearby motorcycle parking → third-party directions handoff | Show one connected journey, without claiming proprietary navigation |
| **Profile** | Guest browsing, mock rider profile, favourites, RSVPs, privacy notes | Show minimal personal data and saved places |

### Product rules encoded in the UI

These constraints come directly from the recommendations document and should stay visible in client conversations:

- Parking shows **restrictions, charges, source and last checked date**. It does **not** claim live occupancy.
- Information is labelled **council-sourced**, **partner-verified**, or **community-submitted**.
- Guests can explore parking, places and public events without an account.
- There is **no in-app chat**. Organisers can post announcements on an event.
- Navigation is a **handoff** to an established maps provider. The UI never claims a “safest route”.
- Location is requested with an explicit privacy explanation, and can be declined.
- Screens use large tap targets, strong contrast, and glanceable layouts suitable for daylight.
- Marketplace, repairers and merchandise appear only as a **listings directory**: vendor or repairer name, category, area, listed goods or services, hours, source and last checked date. Cards include a sample photo so the directory is easier to scan. Those photos are prototype illustrations, not live shop pictures. Riders can open directions or an external contact. There is no basket, checkout, booking, payment, shipping or buyer-seller messaging.
- There is no bottom-nav item for parts, repairers and kit. Labelled **advert cards** on Home, Park, Ride, Discover and Connect take riders to the listings home. This is the first-version advert income path.

### Intentionally out of scope

Do not treat these as missing bugs. They are deferred or excluded in the strategy:

- Native iOS/Android apps
- Proprietary turn-by-turn or scenic routing
- Motorcycle bus-lane overlays
- Dispatch / fleet tools
- Ecommerce, checkout, payments, fulfilment or in-app marketplace transactions
- Racing features
- Smart heated gloves
- Subscriptions and sponsored listing checkout
- Admin moderation dashboard
- Live council or occupancy feeds

## Quick start

Requirements: Node.js 20+ and npm.

```bash
cd /home/user/Documents/Projects/Rider
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

Other scripts:

```bash
npm run build    # production build
npm run preview  # preview the production build
```

## How to present

### Room setup

1. Start the dev server and open the app on a laptop.
2. Use **Presenter view** on a wide screen: notes sit beside a phone frame.
3. Switch to **Client view** to hide presenter chrome and show only the phone.
4. On a phone or narrow browser, the mockup fills the screen as a mobile-first web view.
5. Keep this README or the source `.docx` nearby if stakeholders ask what is in or out of the MVP.

### Suggested 8-minute walkthrough

Use this sequence for both internal review and the external client. Stay on the rider journey; avoid debating later-phase features unless asked.

1. **Welcome** — Read the promise: ride smarter, discover more, connect in person. Continue as a guest to show low-friction browsing.
2. **Location** — Show the privacy explanation. Allow location for the nearby-parking story, or decline to show that search still works.
3. **Home** — Point out nearby verified bays, an upcoming ride, a rider-friendly place, and the labelled parts advert. Tap the advert to open the parts, repairers and kit home.
4. **Park** — Search “New Street” or “Jewellery Quarter”. Toggle map/list. Filter free bays. Open **Snow Hill** to show that charges can differ from the general “free bay” story, then open a free council bay.
5. **Trust** — On a parking detail screen, call out source, last checked date, solo-motorcycle restriction, and **Report a correction**.
6. **Ride** — Plan a trip to a destination, pick motorcycle parking nearby, then use **Open directions** to show third-party handoff.
7. **Discover** — Open a café or the National Motorcycle Museum. Save it.
8. **Adverts and listings** — From Park, Ride, Discover or Connect, tap a labelled advert. On Discover, the Sabre motorcycle gloves advert opens that listing. Show a spare-parts vendor, a repairer and a merchandise seller. Make clear this is a directory: riders contact or visit the business; City Riders does not sell the goods or book the work.
9. **Connect** — Open an organised ride, read the meeting point, RSVP, and show the organiser announcement. Confirm there is no chat thread.
10. **Profile** — Show favourites and RSVPs. Mention that paid promotion and any future ecommerce remain later commercial tests.

### Questions this prototype is meant to support

- Can a Birmingham rider find legal motorcycle parking faster and with more confidence than today?
- Does destination → parking → directions → event feel like one product?
- Do riders trust provenance labels more than unverified pins?
- Is an offline-first community (RSVP, clubs, venues) credible without chat?
- Do labelled advert cards feel acceptable as the route into parts, repairer and merchandise listings?

Record task completion, trust comments, and intent to return. The February 2027 gate in the strategy document is 15+ usability sessions.

## Screens

| Route | Screen |
| --- | --- |
| `/` | Welcome and value proposition |
| `/home` | Nearby parking, next event, featured place |
| `/park` | Parking map and list |
| `/park/:id` | Parking detail, directions, save, report |
| `/discover` | Places by category |
| `/discover/:id` | Place detail |
| `/listings` | Parts, repairers and kit home, usually opened from an advert card |
| `/listings?category=parts` | Parts vendors filtered from an advert |
| `/listings?category=repairers` | Motorcycle repairers |
| `/listings?category=merchandise` | Merchandise sellers filtered from an advert |
| `/listings/sabre-gloves` | Sabre motorcycle gloves listing, opened from the Discover advert |
| `/listings/:id` | Vendor, repairer or seller listing detail |
| `/connect` | Events and organised rides |
| `/connect/:id` | Event detail, RSVP, announcements |
| `/ride` | Journey planner and parking near destination |
| `/saved` | Favourites and RSVPs |
| `/profile` | Rider profile, privacy, prototype notes |
| `/submit-event` | Organiser submission, held for moderation |
| `/report/:kind/:id` | Correction / issue report |

## Sample data

Parking names, postcodes and bay counts are drawn from the public [Birmingham City Council motorcycle parking directory](https://www.birmingham.gov.uk/directory/19/) for realism in a Birmingham demo. Places, events and vendor listings mix well-known local businesses with clearly fictional sample entries. Listing photos are generated sample images for the mockup, not photographs of the named businesses.

Treat every record as **prototype content**:

- Last-checked dates, some charges, opening hours and event details are illustrative.
- Council pages can go out of date; Temple Row, for example, has historically shown a suspension notice. The mockup uses a “confirm on arrival / last checked” pattern rather than claiming a live operational feed.
- No record is a substitute for the sign on the street.

## Technical notes

- React + TypeScript + Vite
- Client-side routing and in-memory / `localStorage` state
- Stylised Birmingham map canvas (no map API key required)
- Directions open the device or browser maps app
- Distances on the ride planner are shown in miles
- Responsive: phone frame on desktop, full-bleed on mobile

## Project status

| Item | Status |
| --- | --- |
| Strategy / recommendations | Complete as a planning draft (19 December 2026) |
| Clickable mockup | This repository |
| Native mobile app | Not started, by design |
| Production data operations | Not started |

Decision status from the source document: **discovery approved in principle; full build not yet justified**. First-version marketplace and merchandise scope is a listings directory only, with ecommerce kept out.
