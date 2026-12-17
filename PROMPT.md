# OPTION 03: BLUEPRINT CONTRACTOR (Corporate engineering, contracting first)

Build a corporate, technical, animated website for KHARAL'S VENTURES (SMC-PRIVATE) LIMITED, a construction company and government contractor in Islamabad that also does real estate. This design direction is called "Blueprint Contractor". It must look like a serious, capable contractor (in the style of ZKB, FWO, NLC and Habib Rafiq) so it can help win government tenders and pass prequalification checks, while still offering real estate services.

## TECH STACK
- React + Vite (or Next.js) + Tailwind CSS
- GSAP + ScrollTrigger, CountUp.js for counters, Swiper, Lenis smooth scroll
- Projects and tenders stored in JSON (or a CMS) with fields: title, client/department, location, value (PKR), year, status, category, images

## BRAND (do not change)
- Navy #082B36 (dominant), darker navy #041A21 (stat bars), bronze #AA784E (buttons), light bronze #C99A6B (numbers and labels), ivory #F6F1E7 (text)
- Headings: Montserrat ExtraBold, UPPERCASE, tight letter-spacing. One key word in OUTLINED text (transparent fill, 1.5px bronze stroke). Body: Montserrat Regular.
- Background motif: a subtle blueprint grid (48px squares, bronze lines at 9% opacity) across dark sections.
- Small skewed bronze parallelogram icons before eyebrow labels (echoing the bronze slash in the logo).
- Use the uploaded logo exactly as it is (light version on navy).

## COMPANY DETAILS
- Phone: 0334-2222661 · Email: info@kharalsventures.com
- J Block, Gulberg Residencia, Islamabad | Main GT Road near Fresco Sweet, DHA-2, Islamabad
- SECP CUIN 0369729 | NTN K740698 | PEC category: [to be confirmed: leave a clearly marked placeholder]
- CEO: Rai Mehtab Hussain Kharal | Director: Bilal Pervaiz Chatta

## HOMEPAGE
1. Header (transparent over the hero, then solid): logo; uppercase nav: Home, Company, Services, Projects, Tenders, Real Estate, QHSE, Contact; bronze button "Request a Quote". The Company menu is a mega-menu: Vision & Mission, Leadership, History, Registrations & Certifications, Equipment.
2. HERO:
   - Left half: navy with the blueprint grid. Eyebrow "CONTRACTOR · DEVELOPER · REAL ESTATE". H1 (uppercase, about 64px): "BUILDING / PAKISTAN'S FUTURE / ON SOLID GROUND", with "FUTURE" in outlined bronze text.
   - Text: "From grey structure to turnkey delivery and public-sector works — Kharal's Ventures builds with engineering discipline and total transparency."
   - Buttons: "View Projects →" (bronze) and "Download Company Profile" (outline, PDF).
   - A row of outlined badges: "SECP CUIN 0369729", "NTN K740698", "PEC LICENSED*".
   - Right half: a construction-site photo or video (crane, building frame), cut with a diagonal clip-path (polygon 18% 0, 100% 0, 100% 100%, 0 100%) and a navy gradient fade on its left edge.
   - Full-width stats bar at the bottom of the hero (dark navy, bronze top border), 4 columns: "120+ Projects Delivered*", "2.5M Sq ft Constructed*", "35+ Public-Sector Works*", "350+ Workforce*". Numbers count up. (* placeholders for the client to replace)
3. Who We Are: an intro paragraph, Vision / Mission / Values in 3 cards, and a "Since 20XX" badge.
4. Services, numbered 01–04: Building Construction (residential, commercial, institutional) · Roads & Infrastructure (carpeting, PCC, culverts) · Water Supply & Sewerage · Real Estate & Housing Schemes. Each has a line icon in a bronze square outline and a large faint number in the corner.
5. PROJECTS & TENDERS (key section):
   - Left: a table with columns PROJECT | CLIENT/DEPARTMENT | STATUS. Status pills: ONGOING (bronze), COMPLETED (green #3FA37A), BID SUBMITTED (slate #6F8F9A). Sample rows: "Construction of Boys School Block, Rawalpindi — C&W Punjab — Ongoing"; "Road Carpeting 4.2 km, Tehsil Gujar Khan — LG&CD — Completed"; "Water Supply Scheme, Islamabad Rural — CDA — Bid Submitted"; "BHU Renovation & Boundary Wall, Attock — Health Dept. — Completed"; "Residential Block, Gulberg Residencia — Private — Ongoing". (All sample data, clearly marked.)
   - Under the table, a bronze CTA bar: "Live Tender Notices & Prequalification Documents — OPEN TENDERS →".
   - Right: a 2×2 grid of sector cards: Buildings, Roads & Streets, Water & Sewerage, Housing Schemes.
6. Featured projects: a filterable portfolio (All / Buildings / Roads / Water / Housing / Private). The filter animates (FLIP). Each card opens a detail page.
7. Equipment & Resources: animated counters for machinery (Excavators, Mixers & Batching, Rollers, Dumpers, Support Vehicles).
8. QHSE & Registrations: SECP, FBR/NTN, PEC, plus ISO 9001/14001/45001 marked "planned" if not held. Safety stats.
9. Real estate teaser: "Also from Kharal's Ventures: Property Sales & Investment", with 3 property cards.
10. Clients / departments logo marquee (placeholders), testimonials, then the footer.
- A floating WhatsApp button: https://wa.me/923342222661

## INNER PAGES
- Company (story, leadership cards, history timeline, registrations with downloadable certificates)
- Services (one page per service)
- Projects (filterable) and project detail pages (specs table: client, value, duration, scope; gallery; a progress bar for ongoing work)
- Tenders (a list of current notices with dates and PDF download; a prequalification documents pack; an enquiry form)
- Real Estate (listings), QHSE, Careers, Contact (form: name, organisation/department, project type, budget, message, file upload for BOQ/drawings)

## ANIMATIONS
- On load, the blueprint grid lines draw themselves (SVG stroke-dashoffset), then the site photo slides in from the right along the diagonal.
- Uppercase headings slide up word by word, and the outlined word fills with bronze on scroll.
- Counters count up from 0 when visible. Table rows and sector cards fade up in a stagger.
- The crane in the hero image (or a Lottie crane) gently swings its hook.
- A process timeline (Survey → Design → Approvals → Construction → Handover) draws a bronze line on scroll.
- Hover: sector cards get a bronze border and their icon rotates 90°.

## MOBILE
- The hero stacks: photo on top, headline, a 2×2 stats grid, then a full-width "Request a Quote" button. The table becomes stacked cards.

## QUALITY
- Fast, accessible, SEO (schema.org GeneralContractor + LocalBusiness), print-friendly tender pages, and downloadable PDFs.
