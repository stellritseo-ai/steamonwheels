# Steam On Wheels, LLC — Complete Technical, Local & AI Search SEO Documentation

> **Official Canonical Website**: [https://www.steamonwheelsnc.com/](https://www.steamonwheelsnc.com/)  
> **Legal Business Name**: Steam On Wheels, LLC  
> **Priority Target Markets**:  
> 1. Huntersville, NC (`/service-areas/huntersville-nc`)  
> 2. Davidson, NC (`/service-areas/davidson-nc`)  
> 3. Maiden, NC (`/service-areas/maiden-nc`)  
> 4. Lincoln County, NC (`/service-areas/lincoln-county-nc`)  
> **Retained Core Markets**: Mooresville, NC (`/service-areas/mooresville-nc`) • Lake Norman, NC (`/service-areas/lake-norman-nc`) • Denver, NC • Cornelius, NC • Sherrills Ford, NC • Troutman, NC • Statesville, NC • Lake Hickory, NC  
> **Headquarters / Dispatch**: 107 Kase Ct, Mooresville, NC 28115  
> **Phone**: (704) 516-9509  
> **Email**: [motivate71@yahoo.com](mailto:motivate71@yahoo.com)  
> **Verified Profiles**:  
> - Google Profile Share: `https://share.google/osHal5obvrAlqrysa`  
> - Facebook: `https://www.facebook.com/profile.php?id=100064479438290`  
> - Yelp: `https://www.yelp.com/biz/steam-on-wheels-maiden`  

---

## 1. Technical SEO Fixes Implemented (December 2026 Audit)

1. **Canonical Host Standardization (`www.steamonwheelsnc.com`)**:
   - **Finding**: Live apex domain `https://steamonwheelsnc.com/` returns `HTTP/2 308` redirecting to `https://www.steamonwheelsnc.com/`, while canonical tags, `og:url`, `robots.txt`, `sitemap.xml`, and JSON-LD `@id` references pointed to non-`www` URLs.
   - **Fix**: Standardized all canonical tags, `og:url` metadata, `BreadcrumbList`, `LocalBusiness`, `Organization`, `WebSite`, `WebPage`, `Service`, `Article`, `public/robots.txt`, and `public/sitemap.xml` to `https://www.steamonwheelsnc.com/`.
2. **New Priority Location Pages (`Maiden, NC` & `Lincoln County, NC`)**:
   - **Finding**: `/service-areas/maiden-nc` and `/service-areas/lincoln-county-nc` returned `404` on live production.
   - **Fix**: Created dedicated TanStack Router pages (`/service-areas/maiden-nc` and `/service-areas/lincoln-county-nc`), unique local content & FAQs in `src/lib/citiesData.ts`, added both to `Footer.tsx`, `ServiceArea.tsx`, `ServiceAreasHubPage.tsx`, `ServiceDetailPageTemplate.tsx`, `blogData.ts`, and `public/sitemap.xml`.
3. **Broken Subpage `#contact` Anchors Fixed**:
   - **Finding**: Eight standalone pages linked CTA buttons to `#contact`, which only exists on the homepage (`/`), creating non-functional clicks.
   - **Fix**: Updated `#contact` anchors across `AboutPage.tsx`, `ResidentialPage.tsx`, `CommercialPage.tsx`, `RoofWashingPage.tsx`, `SidingCleaningPage.tsx`, `DrivewayCleaningPage.tsx`, `ConcreteCleaningPage.tsx`, and `PaintingServicePage.tsx` to `/estimate`.
4. **Placeholder Social Links & `href="#"` Eliminated**:
   - **Finding**: `Nav.tsx` pointed to generic domain roots (`facebook.com`, `instagram.com`, `g.page`) and `Footer.tsx` used `href="#"`.
   - **Fix**: Wired verified Facebook, Google Business Profile share link, and Yelp Maiden listing into `Nav.tsx`, `Footer.tsx`, and root `Organization` JSON-LD `sameAs`.
5. **Structured Data & E-E-A-T Enhancements**:
   - **Fix**: Added explicit `Organization` + `LocalBusiness` (`HomeAndConstructionBusiness`) + `WebSite` graph in `src/routes/__root.tsx`, added `PageSeoSchema.tsx` (`WebPage` + `BreadcrumbList` + optional `Service`) to subpages, supported `AdministrativeArea` / `Place` `areaType` in `CityLandingPage.tsx` (so Lincoln County and Lake Norman/Lake Hickory aren't typed as `City`), and added real project photography strips & verified customer quotes to `CityLandingPage.tsx` and `ServiceDetailPageTemplate.tsx`.
6. **Accessibility & Media Loading**:
   - **Fix**: Added descriptive `title` to the Google Maps `<iframe>` in `ServiceArea.tsx`, added `poster={heroImg}` and `preload="metadata"` to the background `<video>` in `Hero.tsx`, and improved `alt` + `loading="lazy"` attributes in `Partners.tsx` and `FAQ.tsx`.

---

## 2. Expanded Local Keyword-to-URL Mapping (92 Keywords)

> **Data Integrity Notice**: Exact monthly search volume and Keyword Difficulty (KD) require authenticated access to Google Keyword Planner, Semrush, Ahrefs, or Google Search Console. Those columns are intentionally left unfabricated below until live tool telemetry is connected.

### A. Huntersville, NC (Priority 1 — 20 Keywords)

| Keyword | Location | Search Intent | Search Volume | Difficulty | Target URL | Priority | Status |
|---|---|---|---|---|---|---|---|
| Pressure Washing Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required (GKP/Semrush/Ahrefs) | Tool access required | `/service-areas/huntersville-nc` | P1 | Mapped & Optimized |
| Pressure Washing Company Huntersville NC | Huntersville, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/huntersville-nc` | P1 | Mapped & Optimized |
| House Washing Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/house-washing`) | P1 | Mapped & Optimized |
| Soft Washing Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/soft-washing`) | P1 | Mapped & Optimized |
| Roof Cleaning Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/roof-cleaning`) | P1 | Mapped & Optimized |
| Driveway Cleaning Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/driveway-cleaning`) | P1 | Mapped & Optimized |
| Concrete Cleaning Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/concrete-cleaning`) | P1 | Mapped & Optimized |
| Sidewalk Pressure Washing Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/concrete-cleaning`) | P1 | Mapped & Optimized |
| Patio Cleaning Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/concrete-cleaning`) | P1 | Mapped & Optimized |
| Deck Cleaning Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` | P1 | Mapped & Optimized |
| Commercial Pressure Washing Huntersville NC | Huntersville, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/commercial-pressure-washing`) | P1 | Mapped & Optimized |
| Residential Pressure Washing Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/residential`) | P1 | Mapped & Optimized |
| Exterior House Cleaning Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/siding-cleaning`) | P1 | Mapped & Optimized |
| Building Washing Huntersville NC | Huntersville, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/commercial-pressure-washing`) | P1 | Mapped & Optimized |
| Gutter Cleaning Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/house-washing`) | P1 | Mapped & Optimized |
| Fence Cleaning Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` | P1 | Mapped & Optimized |
| Brick Cleaning Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/pressure-washing`) | P1 | Mapped & Optimized |
| Pool Deck Cleaning Huntersville NC | Huntersville, NC | Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/services/concrete-cleaning`) | P1 | Mapped & Optimized |
| Power Washing Huntersville NC | Huntersville, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/huntersville-nc` | P1 | Mapped & Optimized |
| Affordable Pressure Washing Huntersville NC | Huntersville, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/huntersville-nc` (+ `/estimate`) | P1 | Mapped & Optimized |

### B. Davidson, NC (Priority 2 — 20 Keywords)

| Keyword | Location | Search Intent | Search Volume | Difficulty | Target URL | Priority | Status |
|---|---|---|---|---|---|---|---|
| Pressure Washing Davidson NC | Davidson, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P1 | Mapped & Optimized |
| Pressure Washing Company Davidson NC | Davidson, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/davidson-nc` | P1 | Mapped & Optimized |
| House Washing Davidson NC | Davidson, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/services/house-washing`) | P1 | Mapped & Optimized |
| Soft Washing Davidson NC | Davidson, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/services/soft-washing`) | P1 | Mapped & Optimized |
| Roof Cleaning Davidson NC | Davidson, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/services/roof-cleaning`) | P1 | Mapped & Optimized |
| Driveway Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/services/driveway-cleaning`) | P1 | Mapped & Optimized |
| Concrete Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/services/concrete-cleaning`) | P1 | Mapped & Optimized |
| Sidewalk Pressure Washing Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/services/concrete-cleaning`) | P2 | Mapped & Optimized |
| Patio Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Deck Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Commercial Pressure Washing Davidson NC | Davidson, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/services/commercial-pressure-washing`) | P1 | Mapped & Optimized |
| Residential Pressure Washing Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P1 | Mapped & Optimized |
| Exterior House Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Building Washing Davidson NC | Davidson, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Gutter Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Fence Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Brick Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Pool Deck Cleaning Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P2 | Mapped & Optimized |
| Power Washing Davidson NC | Davidson, NC | Transactional | Tool access required | Tool access required | `/service-areas/davidson-nc` | P1 | Mapped & Optimized |
| Affordable Pressure Washing Davidson NC | Davidson, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/davidson-nc` (+ `/estimate`) | P2 | Mapped & Optimized |

### C. Maiden, NC (Priority 3 — 20 Keywords)

| Keyword | Location | Search Intent | Search Volume | Difficulty | Target URL | Priority | Status |
|---|---|---|---|---|---|---|---|
| Pressure Washing Maiden NC | Maiden, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Pressure Washing Company Maiden NC | Maiden, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| House Washing Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Soft Washing Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Roof Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Driveway Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Concrete Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Sidewalk Pressure Washing Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Patio Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Deck Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Commercial Pressure Washing Maiden NC | Maiden, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Residential Pressure Washing Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Exterior House Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Building Washing Maiden NC | Maiden, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Gutter Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Fence Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Brick Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Pool Deck Cleaning Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |
| Power Washing Maiden NC | Maiden, NC | Transactional | Tool access required | Tool access required | `/service-areas/maiden-nc` | P1 | New Page Created |
| Affordable Pressure Washing Maiden NC | Maiden, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/maiden-nc` | P2 | New Page Created |

### D. Lincoln County, NC (Priority 4 — 20 Keywords)

| Keyword | Location | Search Intent | Search Volume | Difficulty | Target URL | Priority | Status |
|---|---|---|---|---|---|---|---|
| Pressure Washing Lincoln County NC | Lincoln County, NC | Commercial / Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Pressure Washing Company Lincoln County NC | Lincoln County, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| House Washing Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Soft Washing Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Roof Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Driveway Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Concrete Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Sidewalk Pressure Washing Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Patio Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Deck Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Commercial Pressure Washing Lincoln County NC | Lincoln County, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Residential Pressure Washing Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Exterior House Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Building Washing Lincoln County NC | Lincoln County, NC | B2B Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Gutter Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Fence Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Brick Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Pool Deck Cleaning Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |
| Power Washing Lincoln County NC | Lincoln County, NC | Transactional | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P1 | New Page Created |
| Affordable Pressure Washing Lincoln County NC | Lincoln County, NC | Commercial Investigation | Tool access required | Tool access required | `/service-areas/lincoln-county-nc` | P2 | New Page Created |

### E. Retained Core Markets & Additional Long-Tail Keywords (12 Long-Tail + Mooresville/Lake Norman)

| Keyword | Location | Search Intent | Search Volume | Difficulty | Target URL | Priority | Status |
|---|---|---|---|---|---|---|---|
| Pressure washing near me | Regional NC | Local Pack / Transactional | Tool access required | Tool access required | `/` + GBP | P1 | Mapped |
| Best pressure washing company near me | Regional NC | Commercial Investigation | Tool access required | Tool access required | `/reviews` & `/` | P1 | Mapped |
| Professional pressure washing services | Regional NC | Commercial / Transactional | Tool access required | Tool access required | `/services/pressure-washing` | P1 | Mapped |
| Residential pressure washing services | Regional NC | Commercial / Transactional | Tool access required | Tool access required | `/residential` & `/services` | P1 | Mapped |
| Commercial exterior cleaning services | Regional NC | B2B Transactional | Tool access required | Tool access required | `/services/commercial-pressure-washing` | P1 | Mapped |
| Local house washing company | Regional NC | Commercial Investigation | Tool access required | Tool access required | `/services/house-washing` | P1 | Mapped |
| Affordable driveway pressure washing | Regional NC | Transactional | Tool access required | Tool access required | `/services/driveway-cleaning` & `/driveway-cleaning` | P2 | Mapped |
| Professional roof soft washing | Regional NC | Commercial / Transactional | Tool access required | Tool access required | `/services/roof-cleaning` & `/roof-washing` | P1 | Mapped |
| How much does pressure washing cost? | Regional NC | Informational | Tool access required | Tool access required | `/blog/how-much-does-pressure-washing-cost-mooresville-nc` | P1 | Mapped |
| How often should a house be pressure washed? | Regional NC | Informational | Tool access required | Tool access required | `/blog/how-often-to-pressure-wash-house-nc` | P1 | Mapped |
| Pressure washing for commercial buildings | Regional NC | B2B Commercial | Tool access required | Tool access required | `/services/commercial-pressure-washing` | P1 | Mapped |
| Exterior cleaning for residential properties | Regional NC | Commercial / Transactional | Tool access required | Tool access required | `/residential` | P2 | Mapped |
| Pressure Washing Mooresville NC (Retained) | Mooresville, NC | Local Commercial | Tool access required | Tool access required | `/service-areas/mooresville-nc` | P1 | Maintained |
| Pressure Washing Lake Norman NC (Retained) | Lake Norman, NC | Local Commercial | Tool access required | Tool access required | `/service-areas/lake-norman-nc` | P1 | Maintained |

---

## 3. Canonical URLs in `public/sitemap.xml`

`public/sitemap.xml` includes **41 canonical `https://www.steamonwheelsnc.com/...` URLs** covering:
- **Core & Conversion Pages (9)**: `/`, `/about`, `/contact`, `/estimate`, `/reviews`, `/gallery`, `/painting-service`, `/privacy`, `/terms`
- **Service Hub & Service Silos (9)**: `/services`, `/services/pressure-washing`, `/services/house-washing`, `/services/soft-washing`, `/services/roof-cleaning`, `/services/concrete-cleaning`, `/services/driveway-cleaning`, `/services/commercial-pressure-washing`, `/services/emergency-service`
- **Service Areas Hub & 13 Location Pages (14)**: `/service-areas`, `/service-areas/huntersville-nc`, `/service-areas/davidson-nc`, `/service-areas/maiden-nc`, `/service-areas/lincoln-county-nc`, `/service-areas/mooresville-nc`, `/service-areas/lake-norman-nc`, `/service-areas/denver-nc`, `/service-areas/lake-hickory-nc`, `/service-areas/cornelius-nc`, `/service-areas/troutman-nc`, `/service-areas/statesville-nc`, `/service-areas/sherrills-ford-nc`, `/service-areas/mount-mourne-nc`
- **Blog Hub & Guides (9)**: `/blog` + all 8 local maintenance articles

*(Note: Alternate legacy landing routes `/roof-washing`, `/siding-cleaning`, `/driveway-cleaning`, `/concrete-cleaning`, and `/commercial` remain live to avoid broken links and point their `<link rel="canonical">` and `og:url` cleanly to the primary `/services/*` pages; `/residential` remains self-canonicalized.)*
