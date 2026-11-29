# Verify Report: Marrakech to Merzouga Luxury Desert Trip

Page route: `/en/marrakech-to-merzouga-luxury-desert-trip` (and `/fr/marrakech-to-merzouga-luxury-desert-trip`)

## 1. Distances & Drive Times to Check on Google Maps

The page displays the values below as `"About ..."` ranges without any `VERIFY` labels on the page. Please verify each leg on Google Maps for your preferred route and seasonal traffic:

| Route Leg | Distance Shown on Page | Drive Time Shown on Page | Check Notes |
|---|---|---|---|
| Marrakech → Aït Benhaddou | About 180–190 km | About 3.5–4 hours | Confirm via Tizi n'Tichka (N9) and typical stop timing |
| Aït Benhaddou → Skoura | About 70–80 km | About 1–1.5 hours | Confirm via Ouarzazate to Riad Aman Skoura / Skoura oasis |
| Skoura → Dadès Gorges | About 70–90 km | About 1–1.5 hours | Confirm exact photo-stop viewpoint distance into Dadès Gorges |
| Dadès Gorges → Merzouga (Erg Chebbi) | About 250–270 km | About 4–4.5 hours | Confirm whether you take N10 via Tinghir/Erfoud and update exact driving range |

## 2. Omitted Facts (Removed from Page Instead of Guessing)

The following details were intentionally left off the page rather than invented:

1. **Merzouga 4x4 Handoff Specifics**
   - Exact stop point / meeting spot in Merzouga where our `Mercedes Vito` parks.
   - Ride length (distance and minutes) of the camp's `4x4 Toyota Prado` transfer into Erg Chebbi.
   - Luggage handling policy (whether guests take an overnight bag in the `4x4 Toyota Prado` while main suitcases remain locked in our `Mercedes Vito`, or whether all bags transfer to camp / stay at camp parking).
2. **Trip Duration & Return / Onward Leg**
   - Total number of days/nights (omitted because the site's existing `/tours/merzouga-desert-tour` sleeps in Dadès Valley rather than Skoura, so no matching duration exists on the site for this exact route).
   - Return leg to Marrakech or onward drop-off (e.g. Fes) and whether an overnight stop is used on the return road.
3. **Marrakech Pickup Window**
   - Typical morning departure time from Marrakech hotels/riads.
4. **Pricing & Package Boundaries**
   - Exact price (omitted; page uses `"Send us your dates on WhatsApp for a fixed quote"`).
   - Whether `Skoura` hotel stays (such as `Riad Aman Skoura`) and `Erg Chebbi` camp stays (such as `Imperial Glory Lodges`) are quoted together as a full package or quoted separately from private driver transport, and whether a deposit is required when accommodations are included (sitewide transport-only policy states pay after each travel day with zero upfront deposit).
5. **Other Fleet Vehicles**
   - The page states `"Mercedes Vito for most groups, other vehicles on request."` without listing or committing specific alternative models/prices for this route.
6. **Gallery Photos (`src/components/DesertTripGallery.tsx`)**
   - Wired real photos for:
     - `ait-benhaddou`: `/img/Ait Benhaddou.jpg`
     - `dades-gorges`: `/a-mdiinatours/Dades Gorges.webp`
     - `erg-chebbi-handoff`: `/a-mdiinatours/camp/Prado handoff le désert au coucher du soleil.webp`
     - `camp-courtyard`: `/a-mdiinatours/camp/camp7.jpg`
     - `imperial-glory-tent`: `/a-mdiinatours/camp/camp-011.jpg`
     - `camp-suite`: `/a-mdiinatours/camp/CAMP_RROOM.webp`
     - `camp-bathroom`: `/a-mdiinatours/camp/CAMP-tent-toilet.webp`
   - Remaining empty placeholder slot:
     - `skoura-overnight`: Skoura overnight / `Riad Aman Skoura` (add image path in `src/components/DesertTripGallery.tsx` when ready).
   - Skipped `public/a-mdiinatours/camp/camp_tent01.jpg` because the wooden sign in the photo reads `BARA DJIBOUTI`.
7. **Spanish Localization (`/es`)**
   - Currently built for `en` and `fr` (matching `/private-driver-marrakech` and `/chauffeur-dispo-morocco`); `/es` returns 404 and is excluded from `APPROVED_ES_PATHS` in `src/lib/seo.ts`.
