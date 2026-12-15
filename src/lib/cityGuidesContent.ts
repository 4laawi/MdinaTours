// Hand-written city guides in English (cityGuidesEn) and French (cityGuidesFr). These replace the
// generic programmatic template for the cities listed here. Facts, fees and hours checked December 2026.

import type { ProgrammaticFAQ, ProgrammaticSection } from './programmaticSeo';

export interface CityGuideContent {
    title: string;
    seoTitle: string;
    seoDesc: string;
    date: string;
    sections: ProgrammaticSection[];
    faqs: ProgrammaticFAQ[];
    relatedSlugs: string[];
}

const facts = (rows: [string, string][]) =>
    `<ul class="guide-facts">${rows.map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('')}</ul>`;

export const cityGuidesEn: Record<string, CityGuideContent> = {
    rabat: {
        title: 'The Ultimate Rabat Travel Guide: What to See & Do',
        seoTitle: 'Rabat Travel Guide 2026: Things to Do & Fees | Mdina Tours',
        seoDesc: 'Rabat travel guide with 2026 entry fees, opening hours, a one-day itinerary and how to get around by train, tram or private driver.',
        date: 'December 15, 2026',
        relatedSlugs: ['marrakech-travel-guide', 'how-to-get-from-rabat-to-marrakech', 'rabat-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Rabat at a glance',
                content: `<p>Rabat is Morocco's capital, and it behaves like one: wide boulevards, clean tram lines, a royal palace and almost nobody trying to sell you a carpet. If Marrakech is the friend who talks too much at dinner, Rabat is the one who actually remembers your birthday. This Rabat travel guide lists the sights worth your time, what they cost in 2026, how long to stay and how to get between them.</p>`
                    + facts([
                        ['Best for', 'history without the crowds, a relaxed medina, ocean views'],
                        ['How long', '1 full day for the highlights, 2 days to slow down'],
                        ['UNESCO status', 'the old and colonial-era city were listed together as a World Heritage Site in 2012'],
                        ['Getting in', 'Rabat–Salé Airport is about 20–25 minutes from the centre; trains run to Tangier, Casablanca, Fes and Marrakech'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Rabat',
                content: `
<h3>Kasbah of the Udayas</h3>
<p>The Kasbah of the Udayas is the postcard. It's a 12th-century fortress on a rock above the mouth of the Bou Regreg river, and inside it's all blue-and-white lanes, cats asleep in doorways and flowers spilling over walls. Enter through the carved Bab Oudaia gate, wander down to the Andalusian Garden, then take a seat at Café Maure for mint tea and a view across the river to Salé.</p>
${facts([
    ['Time needed', '1–1.5 hours'],
    ['Cost', 'free'],
    ['Tip', 'men at the entrance may offer to "guide" you. You don\'t need one; the kasbah is small and every lane ends at the sea or back at the gate. A polite "la, shukran" (no, thank you) works.'],
])}
<h3>Hassan Tower</h3>
<p>The Hassan Tower is the most famous unfinished building in Morocco. Sultan Yaqub al-Mansur started it in 1195 as the minaret of what would have been one of the largest mosques in the world. He died in 1199, work stopped, and nobody has picked the trowel back up since. What's left is a 44-metre sandstone tower and a field of column stumps that look great in photos at golden hour.</p>
${facts([
    ['Time needed', '30–45 minutes (combined with the mausoleum)'],
    ['Cost', 'free'],
    ['Tip', 'come late afternoon, when the stone turns orange and the tour groups have gone.'],
])}
<h3>Mausoleum of Mohammed V</h3>
<p>Across the esplanade from the tower sits the white marble mausoleum of King Mohammed V, with his sons King Hassan II and Prince Moulay Abdallah. Mounted royal guards stand at the gates in full uniform and are very good at not blinking. Visitors of any faith can step inside to look down on the tombs from the gallery.</p>
${facts([
    ['Time needed', '20 minutes'],
    ['Cost', 'free'],
    ['Tip', 'cover shoulders and knees, and keep your voice down inside.'],
])}
<h3>Chellah</h3>
<p>Chellah is two ruins in one. Underneath are the remains of the Roman town of Sala Colonia; on top is a 14th-century Merinid royal necropolis, now half-swallowed by fig trees and gardens. Storks nest on every surviving minaret and wall, clacking their beaks like they own the place. Given they've been here longer than the ticket office, they might.</p>
${facts([
    ['Time needed', '1–1.5 hours'],
    ['Cost', 'about 70 MAD for foreign adults (cash)'],
    ['Hours', 'roughly 9:00–18:00 in winter, later in summer'],
    ['Tip', 'bring dirhams; card payment at the gate isn\'t reliable.'],
])}
<h3>Rabat Medina</h3>
<p>Rabat's medina is smaller and calmer than the ones in Fes or Marrakech, which makes it a good first medina if you're new to Morocco. Rue des Consuls is the main shopping street for rugs, leather and brass, and the lanes off Avenue Mohammed V are full of snack stalls and fresh juice. Prices start lower and the sales pitch is gentler.</p>
${facts([
    ['Time needed', '1–2 hours'],
    ['Cost', 'free to walk'],
    ['Tip', 'many shops close for a few hours around Friday midday prayers.'],
])}
<h3>Mohammed VI Museum of Modern and Contemporary Art</h3>
<p>Opened in 2014, this was the first major museum built in Morocco since independence. It shows Moroccan painters from the last century alongside visiting international exhibitions. It's air-conditioned, which in July counts as a feature.</p>
${facts([
    ['Time needed', '1 hour'],
    ['Cost', 'roughly 40–60 MAD for foreign adults'],
    ['Hours', '10:00–18:00, closed Tuesdays'],
])}
<h3>Oudayas Beach and the Bou Regreg riverfront</h3>
<p>Below the kasbah is a small city beach with surf schools, and along the river you can see the new face of Rabat: the Grand Theatre designed by Zaha Hadid, and on the Salé side the Mohammed VI Tower, the tallest building in Morocco. Small rowing boats still ferry people across to Salé for a few dirhams, which beats any bridge for the view.</p>`,
            },
            {
                id: 'fees',
                title: 'Entry fees and opening hours (checked December 2026)',
                content: `<p>Prices and hours change, and hours shorten during Ramadan. Check at the gate before you plan around them.</p>`,
                table: {
                    headers: ['Sight', 'Foreign adult ticket', 'Typical hours', 'Time needed'],
                    rows: [
                        ['Kasbah of the Udayas', 'Free', 'Open all day', '1–1.5 h'],
                        ['Hassan Tower', 'Free', 'Daytime', '30 min'],
                        ['Mausoleum of Mohammed V', 'Free', 'Daytime', '20 min'],
                        ['Chellah', '~70 MAD, cash', '~9:00–18:00 (winter)', '1–1.5 h'],
                        ['Mohammed VI Museum', '~40–60 MAD', '10:00–18:00, closed Tue', '1 h'],
                        ['Medina', 'Free', 'Shops ~10:00–20:00', '1–2 h'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Rabat?',
                content: `<p>One full day covers the main sights. Two days lets you add the museum, the beach and a slow lunch without watching the clock.</p>
<p><strong>A one-day Rabat itinerary:</strong></p>
<ol>
<li><strong>9:00</strong> Chellah, before the heat and the school groups</li>
<li><strong>11:00</strong> Hassan Tower and the Mausoleum of Mohammed V</li>
<li><strong>12:30</strong> Lunch in the Ville Nouvelle or the medina</li>
<li><strong>14:30</strong> Medina walk along Rue des Consuls</li>
<li><strong>16:30</strong> Kasbah of the Udayas, ending at Café Maure for sunset tea</li>
</ol>
<p>The sights are spread out, so walking between all of them adds up. Our <a href="/en/tours/rabat-city-tour">Rabat city tour</a> covers this route with a driver and leaves you more energy for the kasbah steps.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Getting to and around Rabat',
                content: `<p><strong>By train:</strong> Rabat Ville station is right in the centre. The Al Boraq high-speed train reaches Tangier in about 1 hour 20 minutes, and Casablanca is about an hour away. Fes is about 2 hours 15 minutes and Marrakech about 3 hours 25 minutes on regular trains.</p>
<p><strong>From the airport:</strong> Rabat–Salé Airport (RBA) is about 10 km from the city. There's no train link, so it's a taxi or a pre-booked <a href="/en/transfers/rabat-airport-transfer">Rabat airport transfer</a> with a fixed price.</p>
<p><strong>In the city:</strong> the Rabat–Salé tram is cheap and easy for the centre and Salé. Blue petit taxis are metered; ask the driver to switch it on. For a full day of sights, a <a href="/en/private-driver-rabat">private driver in Rabat</a> saves the taxi hunting between Chellah, the tower and the kasbah.</p>
<p><strong>Onward travel:</strong> heading south? See our <a href="/en/transfers/rabat-to-marrakech-transfer">Rabat to Marrakech transfer</a>, which can stop in Casablanca for the Hassan II Mosque on the way.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Rabat',
                content: `<p>Spring (March to May) and autumn (September to November) are the best months: warm days, cool evenings and fewer visitors. Rabat's Atlantic breeze keeps summer milder than inland cities like Fes and Marrakech, so it's also a good summer stop. Winter is mild but brings most of the year's rain.</p>`,
            },
            {
                id: 'tips',
                title: 'Practical tips for visiting Rabat',
                content: facts([
                    ['Dress', 'covering shoulders and knees at the mausoleum and in the medina is respectful and saves you a few long looks.'],
                    ['Cash', 'carry dirhams for Chellah, taxis and small cafés. ATMs are easy to find in the Ville Nouvelle.'],
                    ['Photos', 'don\'t photograph the royal guards up close or the Royal Palace gates without checking first.'],
                    ['Safety', 'Rabat is one of Morocco\'s calmest cities. Normal big-city care with phones and bags is enough.'],
                    ['Language', 'Arabic and French are everywhere; English is common in hotels and at the main sights.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Is Rabat worth visiting?', a: 'Yes, especially if you want Moroccan history without the crowds of Marrakech. The Kasbah of the Udayas, Chellah and the Hassan Tower are among Morocco\'s best historic sites, and only Chellah charges for entry.' },
            { q: 'How many days do you need in Rabat?', a: 'One full day is enough for the highlights. Two days lets you add the museum, the beach and a slower pace.' },
            { q: 'Is Rabat safe for tourists?', a: 'Rabat is one of the safest and most relaxed cities in Morocco. Hassle is low compared with Marrakech or Fes. Use normal care with valuables in crowded places.' },
            { q: 'How much does it cost to visit Chellah?', a: 'About 70 MAD for foreign adults in 2026, paid in cash at the gate. The Kasbah of the Udayas, Hassan Tower and Mausoleum of Mohammed V are free.' },
            { q: 'Can you do Rabat as a day trip from Casablanca?', a: 'Yes. The train takes about an hour each way, or a driver can take you door to door and handle the distances between sights.' },
            { q: 'What is the best time of year to visit Rabat?', a: 'March to May and September to November, when it\'s warm but not hot. Summer is milder than inland Morocco thanks to the ocean.' },
        ],
    },

    marrakech: {
        title: 'The Ultimate Marrakech Travel Guide: What to See & Do',
        seoTitle: 'Marrakech Travel Guide 2026: What to Do & Fees | Mdina Tours',
        seoDesc: 'Marrakech travel guide with 2026 ticket prices, a 2-day itinerary, day trips, scam tips and how to get around the medina and beyond.',
        date: 'December 15, 2026',
        relatedSlugs: ['best-day-trips-from-marrakech', 'rabat-travel-guide', 'marrakech-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Marrakech at a glance',
                content: `<p>Marrakech is loud, red, crowded and very hard to forget. Within ten minutes of arriving you'll have been offered a taxi, a tagine, a carpet and directions you didn't ask for. This Marrakech travel guide lists what's worth your time, the 2026 ticket prices and how long to stay, plus how to handle the medina without losing your patience or your wallet.</p>`
                    + facts([
                        ['Best for', 'palaces, gardens, souks, food, and day trips to the Atlas and the desert'],
                        ['How long', '2–3 days for the city, 4–5 with day trips'],
                        ['UNESCO status', 'the medina is a World Heritage Site, and Jemaa el-Fnaa\'s storytellers and performers were recognised by UNESCO in 2001'],
                        ['Getting in', 'Marrakech Menara Airport is about 15–20 minutes from the medina'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Marrakech',
                content: `
<h3>Jemaa el-Fnaa</h3>
<p>Jemaa el-Fnaa is the medina's main square, and everything in the old city seems to drain into it. By day it's orange-juice stalls, snake charmers and henna artists. From late afternoon, dozens of food stalls set up in rows and the square fills with grill smoke, drumming and waiters trying to steer you to their bench.</p>
${facts([
    ['Time needed', '1–2 hours, ideally around sunset'],
    ['Cost', 'free (dinner at a stall is cheap)'],
    ['Tip', 'if someone puts a monkey on your shoulder or a snake around your neck, the photo is not free. Same for henna "gifts". Keep your hands in your pockets and smile.'],
])}
<h3>Koutoubia Mosque</h3>
<p>The 12th-century Koutoubia minaret is about 77 metres tall and is the city's main landmark; if you're lost in the medina, look for it. Non-Muslims can't go inside the mosque, but the gardens around it are free and pleasant in the evening when the minaret is lit up.</p>
${facts([
    ['Time needed', '20–30 minutes'],
    ['Cost', 'free (gardens)'],
])}
<h3>Bahia Palace</h3>
<p>Bahia Palace was built in the late 19th century for the grand viziers of the sultan, and it was designed to impress: carved cedar ceilings, painted doors, zellige tiles and courtyards full of orange trees. The name means "brilliance", which is fair.</p>
${facts([
    ['Time needed', '1 hour'],
    ['Cost', '100 MAD for foreign adults'],
    ['Hours', 'about 9:00–17:00'],
    ['Tip', 'go right at opening. By late morning the tour groups move through in waves.'],
])}
<h3>Majorelle Garden and the YSL Museum</h3>
<p>The painter Jacques Majorelle spent decades building this garden from the 1920s, and Yves Saint Laurent and Pierre Bergé bought and saved it in 1980. The cobalt blue walls are so famous the colour is named after him. The Yves Saint Laurent Museum is next door.</p>
${facts([
    ['Time needed', '1 hour (plus 1 hour for the museum)'],
    ['Cost', 'about 170 MAD for the garden'],
    ['Tip', 'tickets are sold online only, for timed entry. Buy them on the official site (tickets.jardinmajorelle.com), not a lookalike reseller, and book the first slot of the day for photos without a hundred strangers in them.'],
])}
<h3>Saadian Tombs</h3>
<p>The tombs of the Saadian dynasty date from the 16th century and were sealed off and forgotten until 1917. The main chamber, with its carved plaster and marble columns, is one of the finest rooms in Morocco. It's also small, so the queue to peek in can be longer than the visit.</p>
${facts([
    ['Time needed', '30–45 minutes'],
    ['Cost', '100 MAD'],
    ['Tip', 'first thing in the morning or the last hour before closing.'],
])}
<h3>El Badi Palace</h3>
<p>Sultan Ahmad al-Mansur built El Badi in the late 16th century with gold, Italian marble and onyx. A century later Sultan Moulay Ismail stripped it bare to decorate his new capital at Meknes. What remains is a huge ruined courtyard with sunken gardens, and storks nesting on every wall. Climb the terrace for one of the best views over the medina.</p>
${facts([
    ['Time needed', '1 hour'],
    ['Cost', '100 MAD'],
])}
<h3>Ben Youssef Madrasa</h3>
<p>This 16th-century Quranic school was home to students for over 400 years and reopened after restoration in 2022. The central courtyard, with its pool and carved stucco, is the most photographed room in Marrakech after Majorelle.</p>
${facts([
    ['Time needed', '45 minutes'],
    ['Cost', '50 MAD'],
])}
<h3>The souks</h3>
<p>North of Jemaa el-Fnaa, the souks are a maze of lanes grouped by trade: leather, lanterns, spices, slippers, metalwork. Getting lost is part of it. Haggling is expected and is closer to a conversation than a fight: start well below the asking price, stay friendly, and be ready to walk away.</p>
${facts([
    ['Time needed', '2–3 hours'],
    ['Tip', 'if a stranger says the road ahead is closed, it almost certainly isn\'t. It\'s a classic way to lead visitors to a cousin\'s shop.'],
])}
<h3>A hammam</h3>
<p>After a day of dust and walking, book a hammam. Local public hammams are cheap and very local; spa hammams in riads and hotels are calmer and cost more. Either way, expect to be scrubbed harder than you thought skin allowed.</p>`,
            },
            {
                id: 'fees',
                title: 'Entry fees and opening hours (checked December 2026)',
                content: `<p>Prices and hours change, and hours are shorter during Ramadan. Confirm before you go.</p>`,
                table: {
                    headers: ['Sight', 'Foreign adult ticket', 'Typical hours', 'Time needed'],
                    rows: [
                        ['Jemaa el-Fnaa', 'Free', 'All day, busiest after 17:00', '1–2 h'],
                        ['Koutoubia gardens', 'Free', 'All day', '20–30 min'],
                        ['Bahia Palace', '100 MAD', '~9:00–17:00', '1 h'],
                        ['Majorelle Garden', '~170 MAD (online only)', 'From 8:00', '1 h'],
                        ['Saadian Tombs', '100 MAD', '~9:00–17:00', '30–45 min'],
                        ['El Badi Palace', '100 MAD', '~9:00–17:00', '1 h'],
                        ['Ben Youssef Madrasa', '50 MAD', '~9:00–19:00', '45 min'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Marrakech?',
                content: `<p>Two full days cover the main sights at a comfortable pace. Add a third day for a day trip, and four or five if you want the Atlas Mountains and the desert too.</p>
<ol>
<li><strong>Day 1:</strong> Majorelle at opening, Ben Youssef Madrasa, the souks, sunset dinner on Jemaa el-Fnaa.</li>
<li><strong>Day 2:</strong> Bahia Palace at opening, El Badi Palace, Saadian Tombs, an afternoon hammam.</li>
<li><strong>Day 3:</strong> a day trip (see below).</li>
</ol>`,
            },
            {
                id: 'day-trips',
                title: 'Day trips from Marrakech',
                content: `<ul>
<li><strong>Agafay Desert</strong> (about 45 minutes): a rocky desert with camel rides and dinner under the stars. See our <a href="/en/tours/agafay-desert-experience">Agafay desert experience</a>.</li>
<li><strong>Atlas Mountains and Imlil</strong> (about 1.5 hours): Berber villages, walnut trees and views of Toubkal, North Africa's highest peak. Our <a href="/en/tours/atlas-mountains-tour">Atlas Mountains tour</a> covers it.</li>
<li><strong>Essaouira</strong> (about 2 hours 45 minutes): a breezy fishing port on the Atlantic, with a <a href="/en/transfers/marrakech-to-essaouira-transfer">Marrakech to Essaouira transfer</a> if you want to stay.</li>
<li><strong>Ouzoud Falls</strong> (about 2.5–3 hours): Morocco's tallest waterfalls, with Barbary macaques on the path.</li>
<li><strong>The Sahara:</strong> Merzouga is too far for a day trip. Plan at least three days, like our <a href="/en/marrakech-to-merzouga-luxury-desert-trip">Marrakech to Merzouga desert trip</a>.</li>
</ul>
<p>More ideas in our guide to the <a href="/en/blog/best-day-trips-from-marrakech">best day trips from Marrakech</a>.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Getting to and around Marrakech',
                content: `<p><strong>From the airport:</strong> Marrakech Menara Airport (RAK) is about 6 km from the medina. Taxis wait outside, but agree the fare before you get in. A pre-booked <a href="/en/transfers/marrakech-airport-transfer">Marrakech airport transfer</a> costs a fixed price and the driver meets you at arrivals, which helps when your riad is down a lane no taxi can enter.</p>
<p><strong>By train:</strong> trains connect Marrakech with Casablanca in about 2 hours 40 minutes and Rabat in about 3 hours 25 minutes.</p>
<p><strong>In the city:</strong> the medina is best on foot. Beige petit taxis run between the medina, Gueliz and Majorelle; insist on the meter or agree the price first. For day trips and airport runs, a <a href="/en/private-driver-marrakech">private driver in Marrakech</a> is the easiest option.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Marrakech',
                content: `<p>March to May and October to November are the sweet spot: warm days and cool nights. Summer regularly passes 40°C, so plan sights for early morning and keep afternoons for the pool. Winter days are sunny and pleasant, but nights get cold and riads aren't always heated, so pack a layer.</p>`,
            },
            {
                id: 'tips',
                title: 'Practical tips for visiting Marrakech',
                content: facts([
                    ['Dress', 'light, loose clothes that cover shoulders and knees are comfortable and respectful.'],
                    ['Cash', 'carry small notes. Many stalls, taxis and some ticket offices don\'t take cards.'],
                    ['Directions', 'offline maps help, but the medina will still win sometimes. Ask shopkeepers, not people who approach you.'],
                    ['Scooters', 'the medina\'s lanes are shared with motorbikes. Keep to the side and listen.'],
                    ['Photos', 'ask before photographing people, and expect performers to ask for a tip.'],
                ]),
            },
        ],
        faqs: [
            { q: 'How many days do you need in Marrakech?', a: 'Two to three days covers the city. Add one or two more for day trips to the Atlas Mountains, Agafay or Essaouira.' },
            { q: 'Is Marrakech safe for tourists?', a: 'Yes, Marrakech is generally safe, but hassle is common in the medina. Most problems are touts, fake guides and overpricing rather than crime. Stay polite, firm and keep valuables close.' },
            { q: 'Do I need to book Majorelle Garden tickets in advance?', a: 'Yes. Tickets are sold online only with a timed entry slot. Buy them from the official site, as lookalike sites charge more.' },
            { q: 'Can non-Muslims visit the Koutoubia Mosque?', a: 'No, non-Muslims can\'t enter the mosque, but you can visit the gardens around it for free and see the minaret from outside.' },
            { q: 'What is the best time to visit Marrakech?', a: 'Spring (March to May) and autumn (October to November). Summer is very hot, often above 40°C.' },
            { q: 'How much are entry fees in Marrakech?', a: 'In 2026 most palaces and monuments cost 100 MAD for foreign adults, Ben Youssef Madrasa costs 50 MAD and Majorelle Garden about 170 MAD.' },
        ],
    },

    casablanca: {
        title: 'The Ultimate Casablanca Travel Guide: What to See & Do',
        seoTitle: 'Casablanca Travel Guide 2026: Things to Do & Fees | Mdina Tours',
        seoDesc: 'Casablanca travel guide with Hassan II Mosque tour times and prices, the best neighbourhoods, a one-day plan and how to get around by tram or train.',
        date: 'December 15, 2026',
        relatedSlugs: ['rabat-travel-guide', 'how-to-get-from-casablanca-to-marrakech', 'casablanca-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Casablanca at a glance',
                content: `<p>Casablanca is Morocco's biggest city and its business capital, which means traffic, office towers and a lot of people in a hurry. Most visitors give it one day, and that's usually right. That day should include a mosque whose 210-metre minaret stands over the Atlantic, a walk through the 1930s Art Deco centre and fresh fish on the Corniche. This Casablanca travel guide covers what's worth seeing, the 2026 prices, and how to fit it into a wider Morocco trip.</p>`
                    + facts([
                        ['Best for', 'the Hassan II Mosque, Art Deco architecture, ocean-front dining'],
                        ['How long', '1 day for the highlights, 2 if you like cities'],
                        ['Getting in', 'Mohammed V Airport (CMN) is Morocco\'s main international hub, about 30 km south of the city'],
                        ['Good to know', 'it\'s a working city, so hassle is low and prices are fixed in most shops'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Casablanca',
                content: `
<h3>Hassan II Mosque</h3>
<p>Finished in 1993, the Hassan II Mosque stands partly over the Atlantic, and its minaret rises about 210 metres, among the tallest in the world. Inside you'll find hand-carved cedar, marble, zellige tilework and a roof that slides open. It's one of the few mosques in Morocco that non-Muslims can enter, on a guided tour.</p>
${facts([
    ['Time needed', '1 hour for the tour, plus time on the esplanade'],
    ['Cost', 'about 140 MAD for foreign adults (guided tour)'],
    ['Tour times', 'Saturday to Thursday at 9:00, 10:00, 11:00, 12:00 and 15:00; Friday at 9:00, 10:00 and 15:00 (an extra 16:00 tour in summer)'],
    ['Tip', 'buy tickets at the office 30–45 minutes before your tour, ahead of the coach groups. Cover shoulders and knees.'],
])}
<h3>The Corniche and Ain Diab</h3>
<p>West of the mosque, the Corniche runs along the ocean past beach clubs, surf schools and seafood restaurants. It's where Casablanca goes to relax, especially on weekend evenings. Walk it at sunset, then eat grilled fish at one of the places facing the water.</p>
${facts([
    ['Time needed', '1–2 hours'],
    ['Cost', 'free to walk'],
])}
<h3>Art Deco downtown</h3>
<p>The streets around Boulevard Mohammed V and Place Mohammed V are packed with 1920s and 1930s buildings that mix Art Deco with Moroccan detail. The old Sacré-Cœur Cathedral, white and a little lost among the traffic, is now used for events and exhibitions. Look up as you walk; the good bits are above the shop signs.</p>
${facts([
    ['Time needed', '1–2 hours'],
    ['Cost', 'free'],
])}
<h3>Quartier Habous</h3>
<p>The Habous was built by the French in the 1930s as a "new medina", with arches, tidy lanes and none of the chaos of an older one. It's the best place in town for olives, Moroccan pastries, books and brassware, and nobody chases you down the street to sell them.</p>
${facts([
    ['Time needed', '1 hour'],
    ['Cost', 'free to walk'],
])}
<h3>Rick's Café</h3>
<p>The 1942 film <em>Casablanca</em> was shot entirely in California, so for sixty years the café everyone came looking for didn't exist. In 2004 a former American diplomat opened Rick's Café in an old mansion by the medina walls, with a piano, arches and the film on a loop. It's touristy and it knows it, but dinner here is fun.</p>
${facts([
    ['Cost', 'mid-range to pricey restaurant; book ahead for dinner'],
])}
<h3>Old Medina and the Central Market</h3>
<p>Casablanca's old medina is small and practical, closer to a busy shopping district than a sight. The Marché Central downtown is more fun: fish stalls, flower sellers, and small grills that will cook what you've just bought.</p>`,
            },
            {
                id: 'fees',
                title: 'Entry fees and opening hours (checked December 2026)',
                content: `<p>Mosque tour times change during Ramadan and on religious holidays. Check before you go.</p>`,
                table: {
                    headers: ['Sight', 'Foreign adult ticket', 'Typical hours', 'Time needed'],
                    rows: [
                        ['Hassan II Mosque (tour)', '~140 MAD', 'Tours from 9:00, see above', '1 h'],
                        ['Corniche', 'Free', 'All day', '1–2 h'],
                        ['Art Deco centre', 'Free', 'All day', '1–2 h'],
                        ['Quartier Habous', 'Free', 'Shops ~10:00–20:00', '1 h'],
                        ['Marché Central', 'Free', 'Mornings to mid-afternoon', '45 min'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Casablanca?',
                content: `<p>One day is enough for most people, and many travellers see Casablanca on the way to Rabat or Marrakech.</p>
<ol>
<li><strong>9:00</strong> Hassan II Mosque tour</li>
<li><strong>11:00</strong> Quartier Habous for pastries and olives</li>
<li><strong>13:00</strong> Lunch at the Marché Central</li>
<li><strong>14:30</strong> Art Deco walk around Boulevard Mohammed V</li>
<li><strong>17:00</strong> The Corniche at sunset, then dinner by the sea or at Rick's Café</li>
</ol>
<p>The mosque, the Habous and the Corniche are far apart. Our <a href="/en/tours/casablanca-city-tour">Casablanca city tour</a> links them with a driver so you don't spend half the day in taxis.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Getting to and around Casablanca',
                content: `<p><strong>From the airport:</strong> Mohammed V Airport has a train to Casa Voyageurs station (about 40 minutes), or you can book a <a href="/en/transfers/casablanca-airport-transfer">Casablanca airport transfer</a> straight to your hotel.</p>
<p><strong>By train:</strong> the Al Boraq high-speed train reaches Tangier in about 2 hours 10 minutes. Rabat is about an hour away, Marrakech about 2 hours 40 minutes and Fes about 3 hours 25 minutes.</p>
<p><strong>In the city:</strong> the tram covers the centre, the Corniche and the main stations. Red petit taxis are cheap; ask for the meter. A <a href="/en/private-driver-casablanca">private driver in Casablanca</a> is handy if you're short on time or arriving from a cruise ship (see our <a href="/en/blog/casablanca-shore-excursions">Casablanca shore excursions</a> guide).</p>
<p><strong>Onward travel:</strong> door-to-door options include the <a href="/en/transfers/casablanca-to-marrakech-transfer">Casablanca to Marrakech transfer</a> and the <a href="/en/transfers/casablanca-to-fes-transfer">Casablanca to Fes transfer</a>.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Casablanca',
                content: `<p>Casablanca is mild all year thanks to the ocean: rarely very hot in summer and rarely cold in winter. Spring and autumn are the most comfortable, and winter brings most of the rain. Summer is beach season, and the Corniche gets busy.</p>`,
            },
            {
                id: 'tips',
                title: 'Practical tips for visiting Casablanca',
                content: facts([
                    ['Dress', 'shoulders and knees covered for the mosque tour.'],
                    ['Traffic', 'rush hour is slow. Allow extra time to reach the airport or the station.'],
                    ['Cash', 'cards work in malls and restaurants; carry dirhams for taxis and the market.'],
                    ['Safety', 'it\'s a big city, so watch your phone in crowded places and at night near the port.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Is Casablanca worth visiting?', a: 'Yes, for a day. The Hassan II Mosque alone justifies the stop, and the Art Deco centre and the Corniche are worth a few hours. If you have limited time in Morocco, one day here is plenty.' },
            { q: 'Can non-Muslims visit the Hassan II Mosque?', a: 'Yes, on a guided tour. Tours cost about 140 MAD for foreign adults and run several times a day except during Friday midday prayers. Dress modestly.' },
            { q: 'How many days do you need in Casablanca?', a: 'One day covers the mosque, the Habous, the Art Deco centre and the Corniche. Two days is enough for a relaxed pace with time at the beach.' },
            { q: 'Is Rick\'s Café from the movie real?', a: 'Not originally. The 1942 film was shot in California. The current Rick\'s Café opened in 2004 as a recreation and is now a popular restaurant.' },
            { q: 'How do I get from Casablanca airport to the city?', a: 'Take the airport train to Casa Voyageurs station (about 40 minutes) or book a private transfer. The airport is about 30 km south of the city.' },
            { q: 'Is Casablanca safe for tourists?', a: 'Generally yes. It\'s a large city, so the main risks are pickpockets and traffic. Use normal big-city care, especially at night.' },
        ],
    },

    tangier: {
        title: 'The Ultimate Tangier Travel Guide: What to See & Do',
        seoTitle: 'Tangier Travel Guide 2026: Things to Do & Fees | Mdina Tours',
        seoDesc: 'Tangier travel guide with 2026 fees for the Caves of Hercules, the best things to do in the medina and Kasbah, day trips and how to get around.',
        date: 'December 15, 2026',
        relatedSlugs: ['chefchaouen-travel-guide', 'how-to-get-from-tangier-to-chefchaouen', 'tangier-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Tangier at a glance',
                content: `<p>Tangier sits on the Strait of Gibraltar, close enough to see Spain on a clear day. For decades it was an international zone that drew spies, smugglers, painters and writers, and the city still has a slightly mischievous air. This Tangier travel guide covers the medina, the Kasbah, the coast west of town and how to fit it all into one or two days.</p>`
                    + facts([
                        ['Best for', 'sea views, literary history, a lively medina, the Atlantic coast'],
                        ['How long', '1–2 days'],
                        ['Getting in', 'Ibn Battouta Airport is about 15 km from the centre; ferries from Tarifa take about an hour'],
                        ['Good to know', 'Tangier is the start of the Al Boraq high-speed line to Rabat and Casablanca'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Tangier',
                content: `
<h3>The Kasbah and Kasbah Museum</h3>
<p>The Kasbah sits at the top of the medina, with white walls, quiet lanes and a terrace looking straight across the Strait. The old sultan's palace, Dar el-Makhzen, now holds the Kasbah Museum, with Roman mosaics and a calm Andalusian garden.</p>
${facts([
    ['Time needed', '1–1.5 hours'],
    ['Cost', 'the Kasbah is free; the museum charges a small fee'],
    ['Tip', 'walk up through the medina and take a taxi down, not the other way round.'],
])}
<h3>The medina, Grand Socco and Petit Socco</h3>
<p>The Grand Socco is the busy square at the medina's edge. From there, lanes drop down to the Petit Socco, a tiny square of cafés where people have been drinking mint tea and watching each other since the international-zone days. The medina is compact, so you won't stay lost for long.</p>
${facts([
    ['Time needed', '1–2 hours'],
    ['Cost', 'free to walk'],
    ['Tip', 'polite firmness works with the self-appointed guides near the port gates.'],
])}
<h3>American Legation Museum</h3>
<p>The Sultan of Morocco gave this building to the United States in 1821, making it the first property the US owned abroad. Today it's a museum of maps, paintings and Tangier's expat history, with a room devoted to the writer Paul Bowles.</p>
${facts([
    ['Time needed', '1 hour'],
    ['Cost', 'small entry fee'],
])}
<h3>Café Hafa</h3>
<p>Open since 1921, Café Hafa is a set of plain terraces stepping down a cliff above the sea. The tea is ordinary and the chairs are plastic, but writers and musicians have been coming here for a hundred years for the view.</p>
${facts([
    ['Cost', 'a glass of mint tea costs a few dirhams'],
    ['Tip', 'go in the late afternoon and stay for sunset.'],
])}
<h3>Cap Spartel and the Caves of Hercules</h3>
<p>About 14 km west of town, Cap Spartel is the corner of Africa where the Atlantic meets the Mediterranean, marked by a lighthouse. A few minutes further south are the Caves of Hercules. Legend says the hero rested here; the sea opening is famous for its shape, which looks like a map of Africa. Achakar beach is next door if you want a walk on the sand.</p>
${facts([
    ['Time needed', '3–4 hours for the whole loop'],
    ['Cost', 'about 80 MAD for foreign adults at the caves (cash); Cap Spartel viewpoint is free'],
    ['Tip', 'taxis need a fare and waiting time agreed in advance. A driver makes this loop much simpler.'],
])}
<h3>Perdicaris Park</h3>
<p>On the road to Cap Spartel, Perdicaris Park (Rmilat) is a forest of pines and eucalyptus with paths down to the sea and the ruined villa of a 19th-century American who was famously kidnapped there in 1904. It's free and quiet on weekdays.</p>`,
            },
            {
                id: 'fees',
                title: 'Entry fees and opening hours (checked December 2026)',
                content: `<p>Published prices for Tangier's sights vary between sources. Bring cash and confirm at the gate.</p>`,
                table: {
                    headers: ['Sight', 'Foreign adult ticket', 'Typical hours', 'Time needed'],
                    rows: [
                        ['Kasbah', 'Free', 'All day', '1 h'],
                        ['Kasbah Museum', 'Small fee', 'Daytime', '45 min'],
                        ['American Legation', 'Small fee', 'Daytime', '1 h'],
                        ['Caves of Hercules', '~80 MAD, cash', '~9:00–18:00', '30–45 min'],
                        ['Cap Spartel', 'Free', 'All day', '30 min'],
                        ['Perdicaris Park', 'Free', 'Daytime', '1 h'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Tangier?',
                content: `<p>One full day covers the medina, the Kasbah and the coast. Two days gives you time for the museums and a day trip.</p>
<ol>
<li><strong>Morning:</strong> Grand Socco, the medina and the Kasbah</li>
<li><strong>Lunch:</strong> fish near the port or in the Kasbah</li>
<li><strong>Afternoon:</strong> Cap Spartel, the Caves of Hercules and Achakar beach</li>
<li><strong>Sunset:</strong> mint tea at Café Hafa</li>
</ol>`,
            },
            {
                id: 'day-trips',
                title: 'Day trips from Tangier',
                content: `<ul>
<li><strong>Chefchaouen</strong> (about 2 hours 15 minutes): the blue city of the Rif Mountains. Go by <a href="/en/transfers/tangier-to-chefchaouen-transfer">Tangier to Chefchaouen transfer</a> or read our <a href="/en/blog/chefchaouen-travel-guide">Chefchaouen travel guide</a>.</li>
<li><strong>Tetouan</strong> (about 1 hour): a UNESCO-listed medina with a strong Andalusian feel and far fewer visitors.</li>
<li><strong>Asilah</strong> (about 45 minutes): a whitewashed seaside town with murals on its walls.</li>
</ul>`,
            },
            {
                id: 'getting-around',
                title: 'Getting to and around Tangier',
                content: `<p><strong>From the airport:</strong> Ibn Battouta Airport is about 15 km from the centre. Taxis need a price agreed first, or book a <a href="/en/transfers/tangier-airport-transfer">Tangier airport transfer</a>.</p>
<p><strong>By ferry:</strong> fast ferries from Tarifa arrive at Tangier Ville port, right by the medina, in about an hour. Ferries from Algeciras usually use Tangier Med, about 45 km east, so check which port you're booked into. We also run <a href="/en/transfers/tangier-port-transfer">Tangier port transfers</a>, and cruise passengers can read our <a href="/en/blog/tangier-shore-excursions">Tangier shore excursions</a> guide.</p>
<p><strong>By train:</strong> Al Boraq reaches Rabat in about 1 hour 20 minutes and Casablanca in about 2 hours 10 minutes.</p>
<p><strong>In the city:</strong> the medina is walkable; blue petit taxis cover the rest. For Cap Spartel and day trips, a <a href="/en/private-driver-tangier">private driver in Tangier</a> saves arranging waiting times with taxis.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Tangier',
                content: `<p>May to October brings the warmest, driest weather, and summer is busy with Moroccan families on holiday. Spring and autumn are quieter. Winter is mild but wet and windy; the Strait has strong opinions about ferry timetables.</p>`,
            },
            {
                id: 'tips',
                title: 'Practical tips for visiting Tangier',
                content: facts([
                    ['Guides', 'only use licensed guides. Men who approach you near the port are usually not.'],
                    ['Cash', 'carry dirhams for the caves, taxis and small cafés.'],
                    ['Language', 'Spanish is widely spoken here, alongside Arabic and French.'],
                    ['Ferries', 'check whether your ferry uses Tangier Ville or Tangier Med; they are 45 km apart.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Is Tangier worth visiting?', a: 'Yes. It has a lively medina, a quiet Kasbah with sea views, a long history of resident writers and artists, and a wild stretch of coast at Cap Spartel. It\'s also the gateway to Chefchaouen and the fast train south.' },
            { q: 'How many days do you need in Tangier?', a: 'One full day covers the medina, the Kasbah, Cap Spartel and the Caves of Hercules. Two days lets you add the museums and a day trip to Chefchaouen, Tetouan or Asilah.' },
            { q: 'How much does it cost to visit the Caves of Hercules?', a: 'About 80 MAD for foreign adults in 2026, according to the Ministry of Culture rate, paid in cash. Some older sources list lower prices, so check at the gate.' },
            { q: 'Can you see Spain from Tangier?', a: 'Yes, on a clear day you can see the Spanish coast across the Strait of Gibraltar, especially from the Kasbah terraces and Café Hafa.' },
            { q: 'How long is the ferry from Tangier to Spain?', a: 'Fast ferries between Tangier Ville and Tarifa take about an hour. Crossings to Algeciras leave from Tangier Med and take longer.' },
            { q: 'Is Tangier safe for tourists?', a: 'Yes, Tangier is generally safe. Expect some hassle from unofficial guides near the port and medina; a firm, polite no works.' },
        ],
    },

    chefchaouen: {
        title: 'The Ultimate Chefchaouen Travel Guide: What to See & Do',
        seoTitle: 'Chefchaouen Travel Guide 2026: What to Do & Tips | Mdina Tours',
        seoDesc: 'Chefchaouen travel guide with the best things to do in the blue city, 2026 entry fees, the hike to the Spanish Mosque, Akchour and how to get there.',
        date: 'December 15, 2026',
        relatedSlugs: ['tangier-travel-guide', 'fes-travel-guide', 'how-to-get-from-fes-to-chefchaouen'],
        sections: [
            {
                id: 'intro',
                title: 'Chefchaouen at a glance',
                content: `<p>Chefchaouen is the blue city in the Rif Mountains: a small medina where the walls, steps and doors are painted every shade from sky to swimming pool. Ask five locals why it's blue and you'll get five answers (mosquitoes, heaven, Jewish tradition, tourism, "it's always been blue"). Nobody agrees, and the paint keeps flowing. This Chefchaouen travel guide covers what to see, how long to stay and how to get there, since there's no train.</p>`
                    + facts([
                        ['Best for', 'photography, slow wandering, mountain walks'],
                        ['How long', '1–2 nights; a day trip works but feels rushed'],
                        ['Founded', '1471, as a mountain fortress'],
                        ['Getting in', 'by road only: about 2 hours 15 minutes from Tangier and 3 hours 30 minutes from Fes'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Chefchaouen',
                content: `
<h3>Wander the blue medina</h3>
<p>The medina is the main sight, and it's small enough to cover in a morning without a map. Go early, before the day-trippers arrive around 11:00, and the lanes are empty except for cats and the occasional man repainting a step.</p>
${facts([
    ['Time needed', '2–3 hours'],
    ['Cost', 'free'],
    ['Tip', 'people live in these houses. Don\'t sit on doorsteps for photos, and ask before photographing anyone.'],
])}
<h3>Plaza Outa el-Hammam and the Kasbah</h3>
<p>The main square is lined with cafés facing the red-walled Kasbah and the octagonal minaret of the Grand Mosque. Inside the Kasbah are a shady garden, a small ethnographic museum and an old prison, and the tower gives a good view over the rooftops.</p>
${facts([
    ['Time needed', '45 minutes'],
    ['Cost', 'about 60 MAD for foreign visitors (prices vary; check at the door)'],
])}
<h3>Ras el-Maa</h3>
<p>At the top of the medina, a mountain spring runs out under a small bridge. Local women still do laundry in the stone basins, and the cafés beside the stream are a nice place to sit with your feet up.</p>
${facts([
    ['Time needed', '30 minutes'],
    ['Cost', 'free'],
])}
<h3>The Spanish Mosque at sunset</h3>
<p>A 30–45 minute uphill walk from Ras el-Maa takes you to a white mosque built by the Spanish in the 1920s and never really used. Come for the view: the whole blue town below you, turning gold at sunset.</p>
${facts([
    ['Time needed', '1.5 hours return'],
    ['Cost', 'free'],
    ['Tip', 'bring water and a torch for the walk down.'],
])}
<h3>Akchour waterfalls and God's Bridge</h3>
<p>About 45 minutes to an hour by road, Akchour in Talassemtane National Park has a river trail to waterfalls, pools and a natural rock arch known as God's Bridge. It's a full-day outing and the best escape from the crowds in town.</p>
${facts([
    ['Time needed', 'full day'],
    ['Cost', 'free entry; pay for transport and lunch'],
    ['Tip', 'wear shoes that can get wet; the trail crosses the river.'],
])}`,
            },
            {
                id: 'fees',
                title: 'Entry fees and opening hours (checked December 2026)',
                content: `<p>Almost everything in Chefchaouen is free. The Kasbah fee varies between sources, so check at the door.</p>`,
                table: {
                    headers: ['Sight', 'Foreign adult ticket', 'Typical hours', 'Time needed'],
                    rows: [
                        ['Blue medina', 'Free', 'All day', '2–3 h'],
                        ['Kasbah and museum', '~60 MAD', '~9:00–18:00', '45 min'],
                        ['Ras el-Maa', 'Free', 'All day', '30 min'],
                        ['Spanish Mosque viewpoint', 'Free', 'All day (best at sunset)', '1.5 h'],
                        ['Akchour waterfalls', 'Free', 'Daylight', 'Full day'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Chefchaouen?',
                content: `<p>One night is the minimum to see the medina empty in the early morning and from above at sunset. Two nights lets you add Akchour.</p>
<ol>
<li><strong>Day 1 afternoon:</strong> arrive, walk the medina, Ras el-Maa, sunset at the Spanish Mosque</li>
<li><strong>Day 2 morning:</strong> the medina again before 10:00 for photos, then the Kasbah</li>
<li><strong>Day 2 or 3:</strong> Akchour waterfalls</li>
</ol>
<p>Short on time? Our <a href="/en/tours/chefchaouen-day-trip">Chefchaouen day trip</a> covers the highlights with a driver.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Getting to Chefchaouen',
                content: `<p>Chefchaouen has no train station or airport. The nearest airports are Tangier and Fes.</p>
<p><strong>From Tangier:</strong> about 2 hours 15 minutes by road. Book a <a href="/en/transfers/tangier-to-chefchaouen-transfer">Tangier to Chefchaouen transfer</a> or take a CTM bus.</p>
<p><strong>From Fes:</strong> about 3 hours 30 minutes on mountain roads. See the <a href="/en/transfers/fes-to-chefchaouen-transfer">Fes to Chefchaouen transfer</a>.</p>
<p><strong>From Rabat:</strong> about 4 hours by road; there's no direct train.</p>
<p><strong>In town:</strong> the medina is car-free, so you'll walk everywhere. Riads are often up steep steps; pack a bag you can carry. A <a href="/en/private-driver-chefchaouen">private driver in Chefchaouen</a> can take you to Akchour and back.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Chefchaouen',
                content: `<p>April to June and September to October are the best months. Chefchaouen sits at about 600 metres in the mountains, so winters are cold and wet, with the odd snowfall, and riads aren't always heated. Summer is warm and busy with Moroccan holidaymakers.</p>`,
            },
            {
                id: 'tips',
                title: 'Practical tips for visiting Chefchaouen',
                content: facts([
                    ['Hashish', 'you will be offered it. Recreational cannabis is illegal in Morocco; a simple no is enough.'],
                    ['Photos', 'be respectful of residents\' homes and ask before photographing people.'],
                    ['Cash', 'ATMs are around the main square and Avenue Hassan II; small shops prefer cash.'],
                    ['Shoes', 'the lanes are steep and the painted steps get slippery when wet.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Why is Chefchaouen blue?', a: 'Nobody knows for sure. Common explanations include Jewish tradition, keeping mosquitoes away, symbolising the sky and heaven, and, more recently, tourism. Residents repaint regularly, which keeps the colour bright.' },
            { q: 'Is Chefchaouen worth visiting?', a: 'Yes, especially if you stay overnight. The medina is beautiful and calm in the early morning and evening, after the day-trip crowds leave.' },
            { q: 'How many days do you need in Chefchaouen?', a: 'One night is enough for the medina and the Spanish Mosque at sunset. Two nights lets you add a day at the Akchour waterfalls.' },
            { q: 'Can you visit Chefchaouen as a day trip?', a: 'Yes, from Tangier (about 2 hours 15 minutes each way) or Fes (about 3 hours 30 minutes each way), but it\'s a long day and you miss the quiet mornings.' },
            { q: 'Is there a train to Chefchaouen?', a: 'No. Chefchaouen is reached by road only: bus, shared taxi or private transfer from Tangier, Tetouan, Fes or Rabat.' },
            { q: 'What is the best time to visit Chefchaouen?', a: 'April to June and September to October. Winters are cold in the mountains, and summer is crowded.' },
        ],
    },

    fes: {
        title: 'The Ultimate Fes Travel Guide: What to See & Do',
        seoTitle: 'Fes Travel Guide 2026: Things to Do, Fees & Tips | Mdina Tours',
        seoDesc: 'Fes travel guide with 2026 entry fees for the madrasas, how to visit the tanneries, a 2-day medina plan, day trips and how to get to Fes.',
        date: 'December 15, 2026',
        relatedSlugs: ['merzouga-travel-guide', 'chefchaouen-travel-guide', 'how-to-get-from-fes-to-merzouga'],
        sections: [
            {
                id: 'intro',
                title: 'Fes at a glance',
                content: `<p>Fes is Morocco's oldest imperial city and its spiritual and craft capital. Its old medina, Fes el-Bali, is a UNESCO World Heritage Site and one of the largest car-free urban areas in the world. The traffic is mules, carts and men pushing wheelbarrows; when someone shouts "balak!", step aside. This Fes travel guide covers the sights worth finding in the maze, what they cost and how to see them without getting hopelessly lost (only a little lost, which is part of it).</p>`
                    + facts([
                        ['Best for', 'medieval medina, crafts, madrasas, food'],
                        ['How long', '2 full days; 3 with a day trip to Meknes and Volubilis'],
                        ['UNESCO status', 'the medina of Fes was listed in 1981'],
                        ['Getting in', 'Fes–Saïss Airport is about 15 km from the city; trains run to Rabat, Casablanca and Tangier'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Fes',
                content: `
<h3>Bab Boujloud, the Blue Gate</h3>
<p>Built in 1913, Bab Boujloud is the main gate into Fes el-Bali: blue tiles on the outside, green on the inside. Most medina walks start here, and the cafés just inside are good for watching the city wake up.</p>
${facts([
    ['Cost', 'free'],
])}
<h3>Bou Inania Madrasa</h3>
<p>This 14th-century Marinid school is the finest building in Fes that non-Muslims can enter. Its courtyard is covered in carved cedar, stucco and zellige, and the detail on the walls rewards a slow look.</p>
${facts([
    ['Time needed', '30–45 minutes'],
    ['Cost', 'about 20 MAD (check at the door)'],
    ['Tip', 'it closes to visitors during prayer times, so go mid-morning.'],
])}
<h3>Al-Attarine Madrasa</h3>
<p>Smaller than Bou Inania and built a few decades earlier, Al-Attarine sits next to the spice market and is just as beautifully decorated. Climb to the roof for a view toward the green roof tiles of the Qarawiyyin.</p>
${facts([
    ['Time needed', '30 minutes'],
    ['Cost', 'about 20 MAD'],
])}
<h3>Al-Qarawiyyin</h3>
<p>Founded in 859 by Fatima al-Fihri, the Qarawiyyin is often described as the oldest continuously operating university in the world. Non-Muslims can't go inside the mosque, but from the doorways you can see into its white courtyard and fountains.</p>
${facts([
    ['Cost', 'free to look from the doors'],
])}
<h3>Chouara Tannery</h3>
<p>The Chouara tannery has been dyeing hides in stone vats for centuries, and the view from the leather shops' terraces above it is one of the most famous in Morocco. So is the smell. You'll be handed a sprig of mint at the door; it helps a little.</p>
${facts([
    ['Time needed', '30 minutes'],
    ['Cost', 'free from the shop terraces; a tip is expected, or a look round the shop'],
    ['Tip', 'go in the morning, when the vats are busiest and the colours are brightest. There\'s no obligation to buy.'],
])}
<h3>The souks and craft quarters</h3>
<p>Fes el-Bali is organised by trade. Follow the hammering to Place Seffarine, where coppersmiths beat pots by hand, then find the weavers, the dyers' street and the Nejjarine fountain, with its small museum of woodwork above.</p>
${facts([
    ['Time needed', 'half a day, at least'],
    ['Tip', 'a licensed guide for the first morning saves hours of wrong turns, and they know which workshops are worth a visit.'],
])}
<h3>Royal Palace gates and the Mellah</h3>
<p>In Fes el-Jdid, the newer quarter (newer meaning 13th century), the Royal Palace has seven huge brass doors set in tiled walls. You can't go in, but the doors are the photo. Next door is the Mellah, the old Jewish quarter, with its wooden balconies and the Ibn Danan synagogue.</p>
<h3>Merinid Tombs viewpoint</h3>
<p>The ruined Merinid tombs on the hill north of the medina give the best view over Fes. Come at sunset, when the call to prayer rolls across hundreds of rooftops at once.</p>
${facts([
    ['Cost', 'free'],
    ['Tip', 'take a taxi up rather than walking from the medina in the dark.'],
])}`,
            },
            {
                id: 'fees',
                title: 'Entry fees and opening hours (checked December 2026)',
                content: `<p>Fes prices are listed inconsistently online. These are the most common 2026 figures; check at each door.</p>`,
                table: {
                    headers: ['Sight', 'Foreign adult ticket', 'Typical hours', 'Time needed'],
                    rows: [
                        ['Bou Inania Madrasa', '~20 MAD', '~9:00–18:00, closed at prayer times', '30–45 min'],
                        ['Al-Attarine Madrasa', '~20 MAD', '~9:00–18:00', '30 min'],
                        ['Chouara Tannery', 'Free (tip expected)', 'Daytime, best in the morning', '30 min'],
                        ['Royal Palace gates', 'Free (outside only)', 'All day', '15 min'],
                        ['Merinid Tombs', 'Free', 'All day, best at sunset', '45 min'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Fes?',
                content: `<p>Two full days is the right amount. One day feels like a sprint through the maze.</p>
<ol>
<li><strong>Day 1:</strong> Bab Boujloud, Bou Inania, the souks, Al-Attarine, a look into the Qarawiyyin, Chouara Tannery</li>
<li><strong>Day 2:</strong> Place Seffarine and the craft quarters in the morning, the Royal Palace gates and the Mellah after lunch, sunset at the Merinid Tombs</li>
<li><strong>Day 3 (optional):</strong> day trip to Meknes and Volubilis</li>
</ol>
<p>Our <a href="/en/tours/fes-guided-tour">Fes guided tour</a> pairs you with a local guide for the medina, which is the easiest way to spend day one.</p>`,
            },
            {
                id: 'day-trips',
                title: 'Day trips from Fes',
                content: `<ul>
<li><strong>Meknes and Volubilis</strong> (about 1 hour): the imperial city of Moulay Ismail and the best-preserved Roman ruins in Morocco, with mosaics still in place.</li>
<li><strong>Chefchaouen</strong> (about 3 hours 30 minutes): better as an overnight stop than a day trip. See our <a href="/en/blog/chefchaouen-travel-guide">Chefchaouen travel guide</a>.</li>
<li><strong>The Sahara:</strong> Merzouga is about 7 hours 30 minutes by road, so plan at least two nights. Our <a href="/en/tours/merzouga-desert-tour">Merzouga desert tour</a> and <a href="/en/transfers/fes-to-merzouga-transfer">Fes to Merzouga transfer</a> both start here.</li>
</ul>`,
            },
            {
                id: 'getting-around',
                title: 'Getting to and around Fes',
                content: `<p><strong>From the airport:</strong> Fes–Saïss Airport is about 15 km away, around 25 minutes by road. Book a <a href="/en/transfers/fes-airport-transfer">Fes airport transfer</a> to be met at arrivals and walked to your riad, which is often down a lane no car can enter.</p>
<p><strong>By train:</strong> Rabat is about 2 hours 15 minutes away and Casablanca about 3 hours 25 minutes.</p>
<p><strong>In the city:</strong> the medina is on foot only. Red petit taxis run between the gates, the train station and the Ville Nouvelle. For day trips, a <a href="/en/private-driver-fes">private driver in Fes</a> is the simplest option, and the <a href="/en/transfers/fes-to-chefchaouen-transfer">Fes to Chefchaouen transfer</a> covers the road north.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Fes',
                content: `<p>Spring (March to May) and autumn (September to November) are best. Summer often reaches 35–40°C, and the medina traps the heat. Winter is cool and rainy, and riads can be chilly at night.</p>`,
            },
            {
                id: 'tips',
                title: 'Practical tips for visiting Fes',
                content: facts([
                    ['Guides', 'use a licensed guide (they carry a badge). Unofficial guides tend to end every walk at a cousin\'s carpet shop.'],
                    ['Directions', 'if you get lost, head downhill to reach the river and the centre, or uphill to reach the gates.'],
                    ['Fridays', 'many shops close around midday prayers.'],
                    ['Cash', 'carry small notes for entry fees, tips and street food.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Is Fes worth visiting?', a: 'Yes. Fes el-Bali is one of the best-preserved medieval cities in the world, with working craft quarters, 14th-century madrasas you can walk into, and almost no cars.' },
            { q: 'How many days do you need in Fes?', a: 'Two full days covers the medina and Fes el-Jdid. Add a third day for Meknes and Volubilis.' },
            { q: 'Do I need a guide in Fes?', a: 'Not strictly, but a licensed guide for the first half day helps a lot. The medina has thousands of lanes and few signs.' },
            { q: 'Can you visit the Fes tanneries for free?', a: 'Yes. You view Chouara Tannery from the terraces of the surrounding leather shops. Entry is free, but a small tip or a look around the shop is expected.' },
            { q: 'Can non-Muslims enter the Qarawiyyin?', a: 'No, but you can look into the courtyard from the doors. Bou Inania Madrasa is open to non-Muslim visitors.' },
            { q: 'What is the best time to visit Fes?', a: 'March to May and September to November. Summers are very hot and winters are cold and wet.' },
        ],
    },

    merzouga: {
        title: 'The Ultimate Merzouga Travel Guide: What to See & Do',
        seoTitle: 'Merzouga Travel Guide 2026: Dunes, Camps & Tips | Mdina Tours',
        seoDesc: 'Merzouga travel guide covering the Erg Chebbi dunes, choosing a desert camp, camel treks, what to pack, the best season and how to get there.',
        date: 'December 15, 2026',
        relatedSlugs: ['fes-travel-guide', 'how-to-get-from-fes-to-merzouga', 'marrakech-travel-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Merzouga at a glance',
                content: `<p>Merzouga is a small village on the edge of Erg Chebbi, the sand sea most people picture when they think of the Sahara: orange dunes up to about 150 metres high, camels, and more stars than you've ever seen. You don't come for the village. You come for one or two nights in a desert camp. This Merzouga travel guide covers what to do, how to pick a camp, what to pack and how to get there, because it's far from everywhere.</p>`
                    + facts([
                        ['Best for', 'Sahara dunes, camel treks, stargazing, desert camps'],
                        ['How long', '1 night minimum, 2 nights to enjoy it'],
                        ['Distance', 'about 460 km from Fes and roughly 560 km from Marrakech'],
                        ['Nearest airport', 'Errachidia, about 2 hours away by road'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Merzouga',
                content: `
<h3>Camel trek into Erg Chebbi</h3>
<p>The classic way in is by camel, about 1 to 1.5 hours across the dunes to your camp, timed to arrive around sunset. Camels have opinions, mostly about you, but they are steady and surprisingly comfortable once you lean back going downhill.</p>
${facts([
    ['Time needed', '1–1.5 hours each way'],
    ['Tip', 'if you\'d rather skip the camel, most camps can bring you in by 4x4.'],
])}
<h3>Sunset and sunrise on the dunes</h3>
<p>Climb the nearest big dune for sunset, then set an alarm for sunrise. In about twenty minutes the dunes go from pale gold to deep orange, and no two evenings look quite the same. Climbing in soft sand is harder than it looks; go slowly and take water.</p>
<h3>A night in a desert camp</h3>
<p>Dinner is usually tagine, then drumming around a fire, then the stars. With no light pollution, the Milky Way is easy to see on a clear night.</p>
<h3>Sandboarding and 4x4 tours</h3>
<p>Most camps lend sandboards. A 4x4 tour around the dunes usually stops at a nomad family's tent, the seasonal lake of Dayet Srji (which sometimes has flamingos after rain) and old mining areas.</p>
<h3>Khamlia village</h3>
<p>A few kilometres south of Merzouga, Khamlia is home to Gnawa musicians whose families came from sub-Saharan Africa. Visitors are welcome to sit and listen over tea; a contribution is expected.</p>
<h3>Rissani</h3>
<p>Half an hour north, the market town of Rissani has a busy souk with livestock, dates and spices, and the mausoleum of Moulay Ali Cherif, ancestor of Morocco's ruling dynasty. Locals will tell you about the "Berber pizza" (flatbread stuffed with spiced meat, onions and eggs, baked in a wood oven); it's worth trying.</p>`,
            },
            {
                id: 'camps',
                title: 'Choosing a desert camp in Merzouga',
                content: `<p>Camps range from simple tents to something closer to a hotel. The biggest difference is the bathroom.</p>`,
                table: {
                    headers: ['', 'Standard camp', 'Comfort / luxury camp'],
                    rows: [
                        ['Tents', 'Simple, shared space or small private tents', 'Private tents with proper beds'],
                        ['Bathroom', 'Shared toilets and showers', 'Private bathroom in the tent'],
                        ['Power', 'Limited, sometimes solar only', 'Lights and charging points'],
                        ['Best for', 'Budget travellers who mostly want the dunes', 'Couples, families and first-timers'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Merzouga?',
                content: `<p>One night is enough for the camel trek, sunset, the camp and sunrise. Two nights lets you add a 4x4 tour, Khamlia and Rissani without rushing. Because of the long drive, most people combine Merzouga with a multi-day trip.</p>
<ol>
<li><strong>From Fes:</strong> leave in the morning, arrive late afternoon, camel to camp for sunset (about 7 hours 30 minutes on the road)</li>
<li><strong>From Marrakech:</strong> spread the drive over two days via the Dades or Todra Gorge, then a night in the desert</li>
</ol>`,
            },
            {
                id: 'getting-around',
                title: 'How to get to Merzouga',
                content: `<p><strong>From Fes:</strong> about 460 km and 7 hours 30 minutes by road, through the Middle Atlas cedar forests and the Ziz Valley. Book a <a href="/en/transfers/fes-to-merzouga-transfer">Fes to Merzouga transfer</a> or read our guide on <a href="/en/blog/how-to-get-from-fes-to-merzouga">how to get from Fes to Merzouga</a>.</p>
<p><strong>From Marrakech:</strong> roughly 9–10 hours of driving over the High Atlas, so it's almost always split over two or three days. Our <a href="/en/marrakech-to-merzouga-luxury-desert-trip">Marrakech to Merzouga desert trip</a> does exactly that.</p>
<p><strong>By bus or plane:</strong> overnight buses run from Fes and Marrakech, and Errachidia airport is about 2 hours away. Both still need a pickup at the other end.</p>
<p>Want it all arranged? Our <a href="/en/tours/merzouga-desert-tour">Merzouga desert tour</a> includes the drive, the camel trek and the camp.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Merzouga',
                content: `<p>October to April is the season. Days are warm and pleasant, but desert nights can drop close to freezing in December and January, so good camps provide heavy blankets. Summer regularly passes 45°C, which is hard work even for the camels. Spring can bring sandstorms.</p>`,
            },
            {
                id: 'tips',
                title: 'What to pack for Merzouga',
                content: facts([
                    ['Scarf', 'a cheche (desert scarf) for sun and blowing sand. You can buy one in the village and someone will show you how to tie it.'],
                    ['Warm layer', 'even after a hot day, nights in the desert are cold.'],
                    ['Small bag', 'leave big luggage in the car or hotel. You take a small bag on the camel.'],
                    ['Headlamp', 'for the walk to the toilet at night.'],
                    ['Cash', 'ATMs are limited around Merzouga. Bring dirhams from Fes, Rissani or Erfoud.'],
                    ['Sunglasses and sunscreen', 'the sand reflects the sun.'],
                ]),
            },
        ],
        faqs: [
            { q: 'How many nights should I spend in Merzouga?', a: 'One night covers the camel trek, sunset, the camp and sunrise. Two nights is better if you\'ve driven a long way and want time for a 4x4 tour or Khamlia.' },
            { q: 'How do I get to Merzouga?', a: 'By road. It\'s about 7 hours 30 minutes from Fes, or a two- to three-day trip from Marrakech. Overnight buses and flights to Errachidia also exist but need onward transport.' },
            { q: 'What is the best time to visit Merzouga?', a: 'October to April. Summer is extremely hot, often above 45°C, and winter nights can be close to freezing.' },
            { q: 'Is Merzouga the real Sahara?', a: 'Yes. Erg Chebbi is part of the Sahara, and its dunes reach about 150 metres. It\'s the most accessible large sand sea in Morocco.' },
            { q: 'Do I have to ride a camel to reach the camp?', a: 'No. Most camps can also take you in by 4x4, which is useful for people with back problems or heavy bags.' },
            { q: 'Is it cold at night in the desert?', a: 'Yes, especially from November to February, when nights can approach freezing. Pack a warm layer even if the day was hot.' },
        ],
    },

    agadir: {
        title: 'The Ultimate Agadir Travel Guide: What to See & Do',
        seoTitle: 'Agadir Travel Guide 2026: Things to Do & Fees | Mdina Tours',
        seoDesc: 'Agadir travel guide with the best things to do, cable car and kasbah prices, Souk El Had tips, Taghazout and Paradise Valley day trips and transport.',
        date: 'December 15, 2026',
        relatedSlugs: ['marrakech-travel-guide', 'how-to-get-from-marrakech-to-agadir', 'agadir-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Agadir at a glance',
                content: `<p>Agadir was almost completely destroyed by an earthquake in 1960 and rebuilt as a modern beach city, so don't expect an ancient medina. Do expect a long sandy bay, a seafront promenade, mild weather most of the year and easy trips to surf villages and mountain valleys. This Agadir travel guide covers what's worth doing beyond the sunbed, what it costs and how to get around.</p>`
                    + facts([
                        ['Best for', 'beach holidays, surfing nearby, winter sun'],
                        ['How long', '3–5 days, more if it\'s a beach holiday'],
                        ['Getting in', 'Al Massira Airport is about 25 km from the centre; there\'s no train'],
                        ['Good to know', 'Agadir is mild year-round, which makes it a popular winter escape'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Top things to do in Agadir',
                content: `
<h3>The beach and the promenade</h3>
<p>Agadir's bay is the main event: wide sand, calm-ish water by Atlantic standards and a promenade lined with cafés running from the marina south past the hotels. Walk it in the late afternoon, when the whole city seems to be out.</p>
${facts([
    ['Cost', 'free; sunbeds are rented by the day'],
])}
<h3>Agadir Oufella Kasbah and the cable car</h3>
<p>The ruined kasbah on the hill above the port survived the earthquake only as walls, but from the top you see the whole bay, the port and the city laid out below. The hillside below carries the words "God, Country, King" in Arabic, lit up at night. A cable car runs up from the city in about six minutes.</p>
${facts([
    ['Time needed', '1.5 hours'],
    ['Cost', 'cable car about 130 MAD return for non-residents; entry to the kasbah itself is a separate ticket'],
    ['Tip', 'go before sunset and ride down in the dark for the lights of the bay.'],
])}
<h3>Souk El Had</h3>
<p>One of the biggest markets in Morocco, with thousands of stalls behind its walls: spices, argan oil, fruit, leather, clothes and household goods. It's busier and more local than the souvenir shops on the seafront, and the prices are better.</p>
${facts([
    ['Time needed', '1–2 hours'],
    ['Cost', 'free'],
    ['Tip', 'closed on Mondays. Haggling is normal for crafts, less so for food.'],
])}
<h3>Agadir Marina</h3>
<p>The marina is the smart end of town, with yachts, seafood restaurants and boat trips. Next door, the working fishing port has a busy fish market where you can pick your fish and have it grilled on the spot.</p>
<h3>Medina Polizzi</h3>
<p>About 15 minutes south of the city, this "new medina" was built in the 1990s by an Italian architect using traditional methods. It's a recreation, not a real old town, but it's well made, peaceful, and full of craft workshops.</p>
<h3>Souss-Massa National Park</h3>
<p>South of Agadir, this coastal park is one of the last places in the world to see the endangered northern bald ibis, along with flamingos and other water birds at the river mouth. Go with a local guide for the best chance of sightings.</p>`,
            },
            {
                id: 'fees',
                title: 'Entry fees and opening hours (checked December 2026)',
                content: `<p>Prices vary by source and season. Confirm at the ticket office.</p>`,
                table: {
                    headers: ['Sight', 'Foreign adult ticket', 'Typical hours', 'Time needed'],
                    rows: [
                        ['Beach and promenade', 'Free', 'All day', 'As long as you like'],
                        ['Oufella cable car', '~130 MAD return', 'Daytime into the evening', '1.5 h with the kasbah'],
                        ['Oufella Kasbah', 'Separate ticket', '~10:00–19:00', '45 min'],
                        ['Souk El Had', 'Free', 'Tue–Sun, closed Monday', '1–2 h'],
                        ['Medina Polizzi', 'Small fee', 'Daytime', '1 h'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'How many days do you need in Agadir?',
                content: `<p>Two days covers the city itself. Most visitors stay longer for the beach and use Agadir as a base for day trips.</p>
<ol>
<li><strong>Day 1:</strong> beach in the morning, Souk El Had after lunch, cable car to the kasbah for sunset</li>
<li><strong>Day 2:</strong> marina and fishing port, Medina Polizzi in the afternoon</li>
<li><strong>Day 3:</strong> Taghazout for surfing or Paradise Valley</li>
</ol>`,
            },
            {
                id: 'day-trips',
                title: 'Day trips from Agadir',
                content: `<ul>
<li><strong>Taghazout</strong> (about 30 minutes north): a surf village with schools for every level and a laid-back café scene.</li>
<li><strong>Paradise Valley</strong> (about 1 hour): a palm-lined gorge in the Atlas foothills with natural rock pools for swimming.</li>
<li><strong>Taroudant</strong> (about 1.5 hours): a walled market town, sometimes called "little Marrakech", with far fewer tourists.</li>
<li><strong>Marrakech</strong> (about 3 hours): better as a stay than a day trip. See the <a href="/en/transfers/marrakech-to-agadir-transfer">Marrakech to Agadir transfer</a> and our <a href="/en/blog/marrakech-travel-guide">Marrakech travel guide</a>.</li>
</ul>`,
            },
            {
                id: 'getting-around',
                title: 'Getting to and around Agadir',
                content: `<p><strong>From the airport:</strong> Al Massira Airport is about 25 km from the centre, around 30 minutes by road. Book an <a href="/en/transfers/agadir-airport-transfer">Agadir airport transfer</a> or agree a taxi fare before you set off.</p>
<p><strong>By road:</strong> Agadir has no train station. Marrakech is about 3 hours by motorway, and buses run to most cities.</p>
<p><strong>In the city:</strong> orange petit taxis are cheap; ask for the meter. For Taghazout, Paradise Valley and Souss-Massa, a <a href="/en/private-driver-agadir">private driver in Agadir</a> saves arranging taxis both ways.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'When to visit Agadir',
                content: `<p>Agadir is a year-round destination. Winter is the most popular season with Europeans looking for sun, while summer is warm rather than scorching thanks to the ocean, though inland trips get very hot. Autumn and winter bring the best surf at Taghazout.</p>`,
            },
            {
                id: 'tips',
                title: 'Practical tips for visiting Agadir',
                content: facts([
                    ['Swimming', 'the Atlantic has strong currents. Swim near lifeguards and respect the flags.'],
                    ['Mondays', 'Souk El Had is closed, so plan your market visit for another day.'],
                    ['Dress', 'beachwear is fine on the beach; cover up a little in town and at the souk.'],
                    ['Argan oil', 'buy from cooperatives or reputable shops; cheap bottles are often diluted.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Is Agadir worth visiting?', a: 'Yes, for a beach holiday or winter sun. The city is modern because it was rebuilt after the 1960 earthquake, but the beach, the kasbah viewpoint, Souk El Had and nearby day trips make it a good base.' },
            { q: 'How many days do you need in Agadir?', a: 'Two days covers the city. Most people stay 4–7 days to enjoy the beach and take day trips to Taghazout and Paradise Valley.' },
            { q: 'Is Agadir good for surfing?', a: 'The surf is in Taghazout and the surrounding coast, about 30 minutes north, with schools for all levels. The best waves come in autumn and winter.' },
            { q: 'How much is the Agadir cable car?', a: 'About 130 MAD return for non-residents in 2026. Entry to the Oufella Kasbah at the top is a separate ticket.' },
            { q: 'Is Souk El Had open every day?', a: 'No. Souk El Had is closed on Mondays and open the rest of the week.' },
            { q: 'Is there a train to Agadir?', a: 'No. Agadir has no railway. Arrive by air, by bus, or by road from Marrakech in about 3 hours.' },
        ],
    },
};

// Guides de villes rédigés à la main (français). Adaptations des guides anglais :
// mêmes faits, mêmes tarifs, mêmes ancres de section. Vérifiés en décembre 2026.

const faits = (rows: [string, string][]) =>
    `<ul class="guide-facts">${rows.map(([k, v]) => `<li><strong>${k} :</strong> ${v}</li>`).join('')}</ul>`;

const enTetesTarifs = ['Site', 'Billet adulte étranger', 'Horaires habituels', 'Durée'];

export const cityGuidesFr: Record<string, CityGuideContent> = {
    rabat: {
        title: 'Visiter Rabat : que voir et que faire en 2026',
        seoTitle: 'Visiter Rabat en 2026 : que voir et tarifs | Mdina Tours',
        seoDesc: 'Visiter Rabat en 2026 : prix des sites, horaires, programme d’une journée et transports entre train, tram et chauffeur. Préparez votre visite.',
        date: 'December 15, 2026',
        relatedSlugs: ['marrakech-travel-guide', 'how-to-get-from-rabat-to-marrakech', 'rabat-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Rabat en bref',
                content: `<p>Visiter Rabat, c’est découvrir une capitale qui se comporte comme une capitale : larges boulevards, tramway impeccable, palais royal, et presque personne pour vous vendre un tapis. Si Marrakech est l’ami qui parle trop fort au dîner, Rabat est celui qui n’oublie jamais votre anniversaire. Ce guide de voyage liste les sites qui valent le détour, leur prix en 2026, le temps à prévoir et la façon de passer de l’un à l’autre.</p>`
                    + faits([
                        ['Idéal pour', 'l’histoire sans la foule, une médina tranquille, la vue sur l’océan'],
                        ['Combien de temps', '1 journée complète pour l’essentiel, 2 jours pour prendre son temps'],
                        ['Patrimoine UNESCO', 'la ville ancienne et la ville de l’époque coloniale sont inscrites ensemble au patrimoine mondial depuis 2012'],
                        ['Accès', 'l’aéroport de Rabat-Salé est à 20–25 minutes du centre ; des trains relient Tanger, Casablanca, Fès et Marrakech'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Rabat : les sites à voir',
                content: `
<h3>Kasbah des Oudayas</h3>
<p>La Kasbah des Oudayas, c’est la carte postale. Une forteresse du XIIe siècle perchée sur un rocher à l’embouchure du Bouregreg, avec à l’intérieur des ruelles bleues et blanches, des chats endormis sur les seuils et des fleurs qui débordent des murs. Entrez par la porte sculptée de Bab Oudaya, descendez jusqu’au jardin andalou, puis installez-vous au Café Maure pour un thé à la menthe face à Salé, de l’autre côté du fleuve.</p>
${faits([
    ['Durée', '1 h à 1 h 30'],
    ['Tarif', 'gratuit'],
    ['Conseil', 'des hommes à l’entrée proposeront de vous « guider ». Inutile : la kasbah est petite et chaque ruelle finit sur la mer ou ramène à la porte. Un « la, choukran » (non merci) poli suffit.'],
])}
<h3>Tour Hassan</h3>
<p>La Tour Hassan est le chantier inachevé le plus célèbre du Maroc. Le sultan Yacoub al-Mansour la lance en 1195 comme minaret de ce qui devait être l’une des plus grandes mosquées du monde. Il meurt en 1199, les travaux s’arrêtent, et personne n’a repris la truelle depuis. Il reste une tour de grès de 44 mètres et un champ de tronçons de colonnes très photogéniques à l’heure dorée.</p>
${faits([
    ['Durée', '30 à 45 minutes (avec le mausolée)'],
    ['Tarif', 'gratuit'],
    ['Conseil', 'venez en fin d’après-midi, quand la pierre vire à l’orange et que les groupes sont repartis.'],
])}
<h3>Mausolée Mohammed V</h3>
<p>De l’autre côté de l’esplanade se dresse le mausolée de marbre blanc du roi Mohammed V, où reposent aussi ses fils, le roi Hassan II et le prince Moulay Abdallah. Des gardes royaux à cheval, en grand uniforme, se tiennent aux portes et sont très doués pour ne pas cligner des yeux. Les visiteurs de toutes confessions peuvent entrer et regarder les tombeaux depuis la galerie.</p>
${faits([
    ['Durée', '20 minutes'],
    ['Tarif', 'gratuit'],
    ['Conseil', 'épaules et genoux couverts, et voix basse à l’intérieur.'],
])}
<h3>Chellah</h3>
<p>Le Chellah, ce sont deux ruines superposées. En dessous, les vestiges de la ville romaine de Sala Colonia ; au-dessus, une nécropole royale mérinide du XIVe siècle, à moitié avalée par les figuiers et les jardins. Des cigognes nichent sur chaque minaret et chaque pan de mur, et claquent du bec comme si elles étaient chez elles. Vu qu’elles étaient là avant le guichet, elles n’ont peut-être pas tort.</p>
${faits([
    ['Durée', '1 h à 1 h 30'],
    ['Tarif', 'environ 70 MAD pour un adulte étranger (en espèces)'],
    ['Horaires', 'environ 9 h–18 h en hiver, plus tard en été'],
    ['Conseil', 'prévoyez des dirhams : le paiement par carte à l’entrée n’est pas fiable.'],
])}
<h3>La médina de Rabat</h3>
<p>La médina de Rabat est plus petite et plus calme que celles de Fès ou de Marrakech, ce qui en fait une bonne première médina si vous découvrez le Maroc. La rue des Consuls est la grande rue commerçante pour les tapis, le cuir et le cuivre, et les ruelles qui partent de l’avenue Mohammed V sont pleines d’échoppes de snacks et de jus frais. Les prix de départ sont plus bas et le boniment plus doux.</p>
${faits([
    ['Durée', '1 à 2 heures'],
    ['Tarif', 'balade gratuite'],
    ['Conseil', 'beaucoup de boutiques ferment quelques heures autour de la prière du vendredi midi.'],
])}
<h3>Musée Mohammed VI d’art moderne et contemporain</h3>
<p>Ouvert en 2014, c’est le premier grand musée construit au Maroc depuis l’indépendance. On y voit des peintres marocains du siècle dernier et des expositions internationales temporaires. Il est climatisé, ce qui, en juillet, compte comme un argument.</p>
${faits([
    ['Durée', '1 heure'],
    ['Tarif', 'environ 40 à 60 MAD pour un adulte étranger'],
    ['Horaires', '10 h–18 h, fermé le mardi'],
])}
<h3>Plage des Oudayas et rives du Bouregreg</h3>
<p>Sous la kasbah, une petite plage urbaine accueille des écoles de surf, et le long du fleuve on découvre le nouveau visage de Rabat : le Grand Théâtre dessiné par Zaha Hadid et, côté Salé, la tour Mohammed VI, le plus haut bâtiment du Maroc. De petites barques à rames font encore traverser les gens jusqu’à Salé pour quelques dirhams, et la vue y est meilleure que depuis n’importe quel pont.</p>`,
            },
            {
                id: 'fees',
                title: 'Tarifs et horaires (vérifiés en décembre 2026)',
                content: `<p>Les prix et les horaires changent, et les horaires raccourcissent pendant le ramadan. Vérifiez sur place avant de bâtir votre programme dessus.</p>`,
                table: {
                    headers: enTetesTarifs,
                    rows: [
                        ['Kasbah des Oudayas', 'Gratuit', 'Toute la journée', '1–1,5 h'],
                        ['Tour Hassan', 'Gratuit', 'En journée', '30 min'],
                        ['Mausolée Mohammed V', 'Gratuit', 'En journée', '20 min'],
                        ['Chellah', '~70 MAD, en espèces', '~9 h–18 h (hiver)', '1–1,5 h'],
                        ['Musée Mohammed VI', '~40–60 MAD', '10 h–18 h, fermé le mardi', '1 h'],
                        ['Médina', 'Gratuit', 'Boutiques ~10 h–20 h', '1–2 h'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours pour visiter Rabat ?',
                content: `<p>Une journée complète suffit pour les principaux sites. Deux jours permettent d’ajouter le musée, la plage et un long déjeuner sans regarder sa montre.</p>
<p><strong>Rabat en une journée :</strong></p>
<ol>
<li><strong>9 h</strong> Chellah, avant la chaleur et les sorties scolaires</li>
<li><strong>11 h</strong> Tour Hassan et mausolée Mohammed V</li>
<li><strong>12 h 30</strong> Déjeuner en ville nouvelle ou dans la médina</li>
<li><strong>14 h 30</strong> Balade dans la médina par la rue des Consuls</li>
<li><strong>16 h 30</strong> Kasbah des Oudayas, puis thé au coucher du soleil au Café Maure</li>
</ol>
<p>Les sites sont éloignés les uns des autres, et la marche finit par peser. Notre <a href="/fr/tours/rabat-city-tour">visite de Rabat avec chauffeur</a> suit ce parcours et vous garde des forces pour les marches de la kasbah.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Venir à Rabat et s’y déplacer',
                content: `<p><strong>En train :</strong> la gare de Rabat-Ville est en plein centre. Le TGV Al Boraq rejoint Tanger en 1 h 20 environ, et Casablanca est à une heure. Comptez environ 2 h 15 pour Fès et 3 h 25 pour Marrakech en train classique.</p>
<p><strong>Depuis l’aéroport :</strong> l’aéroport de Rabat-Salé (RBA) est à une dizaine de kilomètres de la ville. Aucun train ne le dessert : c’est soit le taxi, soit un <a href="/fr/transfers/rabat-airport-transfer">transfert aéroport à Rabat</a> réservé à l’avance, à prix fixe.</p>
<p><strong>En ville :</strong> le tramway Rabat-Salé est bon marché et pratique pour le centre et Salé. Les petits taxis bleus ont un compteur ; demandez au chauffeur de l’allumer. Pour une journée de visites, un <a href="/fr/private-driver-rabat">chauffeur privé à Rabat</a> vous épargne la chasse au taxi entre le Chellah, la tour et la kasbah.</p>
<p><strong>Pour la suite du voyage :</strong> vous descendez vers le sud ? Notre <a href="/fr/transfers/rabat-to-marrakech-transfer">transfert Rabat–Marrakech</a> peut s’arrêter à Casablanca pour la mosquée Hassan II.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand visiter Rabat ?',
                content: `<p>Le printemps (mars à mai) et l’automne (septembre à novembre) sont les meilleures saisons : journées chaudes, soirées fraîches et moins de visiteurs. La brise atlantique rend l’été plus doux qu’à Fès ou Marrakech, donc Rabat reste une bonne étape estivale. L’hiver est doux mais concentre l’essentiel des pluies de l’année.</p>`,
            },
            {
                id: 'tips',
                title: 'Conseils pratiques pour visiter Rabat',
                content: faits([
                    ['Tenue', 'couvrir épaules et genoux au mausolée et dans la médina est une marque de respect, et vous évite quelques regards appuyés.'],
                    ['Espèces', 'prévoyez des dirhams pour le Chellah, les taxis et les petits cafés. Les distributeurs ne manquent pas en ville nouvelle.'],
                    ['Photos', 'ne photographiez pas les gardes royaux de près ni les portes du Palais royal sans demander.'],
                    ['Sécurité', 'Rabat est l’une des villes les plus calmes du Maroc. Les précautions habituelles d’une grande ville avec téléphone et sac suffisent.'],
                    ['Langues', 'l’arabe et le français sont partout ; l’anglais est courant dans les hôtels et sur les grands sites.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Rabat vaut-elle le détour ?', a: 'Oui, surtout si vous voulez l’histoire marocaine sans la foule de Marrakech. La Kasbah des Oudayas, le Chellah et la Tour Hassan comptent parmi les plus beaux sites historiques du pays, et seul le Chellah est payant.' },
            { q: 'Combien de jours faut-il pour visiter Rabat ?', a: 'Une journée complète suffit pour l’essentiel. Deux jours permettent d’ajouter le musée, la plage et un rythme plus lent.' },
            { q: 'Rabat est-elle une ville sûre pour les touristes ?', a: 'Rabat est l’une des villes les plus sûres et les plus détendues du Maroc. On y est beaucoup moins sollicité qu’à Marrakech ou à Fès. Gardez les précautions habituelles avec vos affaires dans la foule.' },
            { q: 'Combien coûte l’entrée du Chellah ?', a: 'Environ 70 MAD pour un adulte étranger en 2026, à payer en espèces à l’entrée. La Kasbah des Oudayas, la Tour Hassan et le mausolée Mohammed V sont gratuits.' },
            { q: 'Peut-on visiter Rabat dans la journée depuis Casablanca ?', a: 'Oui. Le train met environ une heure dans chaque sens, ou un chauffeur peut vous emmener de porte à porte et gérer les distances entre les sites.' },
            { q: 'Quelle est la meilleure période pour visiter Rabat ?', a: 'De mars à mai et de septembre à novembre, quand il fait chaud sans excès. Grâce à l’océan, l’été y est plus doux que dans l’intérieur du pays.' },
        ],
    },

    marrakech: {
        title: 'Visiter Marrakech : que voir et que faire en 2026',
        seoTitle: 'Visiter Marrakech en 2026 : que voir et tarifs | Mdina Tours',
        seoDesc: 'Que faire à Marrakech en 2026 : prix des palais et jardins, programme de 2 jours, excursions, pièges à éviter et transports. Préparez votre séjour.',
        date: 'December 15, 2026',
        relatedSlugs: ['best-day-trips-from-marrakech', 'rabat-travel-guide', 'marrakech-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Marrakech en bref',
                content: `<p>Marrakech est bruyante, rouge, bondée, et très difficile à oublier. Dix minutes après votre arrivée, on vous aura proposé un taxi, un tajine, un tapis et un chemin que vous n’aviez pas demandé. Pour visiter Marrakech sans y laisser votre patience ni votre portefeuille, ce guide liste ce qui mérite votre temps, les tarifs 2026, la durée de séjour à prévoir et la façon de s’en sortir dans la médina.</p>`
                    + faits([
                        ['Idéal pour', 'palais, jardins, souks, cuisine, et excursions vers l’Atlas et le désert'],
                        ['Combien de temps', '2 à 3 jours pour la ville, 4 à 5 avec des excursions'],
                        ['Patrimoine UNESCO', 'la médina est inscrite au patrimoine mondial, et les conteurs et artistes de Jemaa el-Fna ont été reconnus par l’UNESCO en 2001'],
                        ['Accès', 'l’aéroport de Marrakech-Ménara est à 15–20 minutes de la médina'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Marrakech : les sites à voir',
                content: `
<h3>Place Jemaa el-Fna</h3>
<p>Jemaa el-Fna est la grande place de la médina, et toute la vieille ville semble s’y déverser. Le jour, ce sont les stands de jus d’orange, les charmeurs de serpents et les tatoueuses au henné. À partir de la fin d’après-midi, des dizaines de stands de cuisine s’installent en rangées, et la place se remplit de fumée de grillades, de percussions et de serveurs qui essaient de vous attirer vers leur banc.</p>
${faits([
    ['Durée', '1 à 2 heures, idéalement au coucher du soleil'],
    ['Tarif', 'gratuit (dîner bon marché sur les stands)'],
    ['Conseil', 'si quelqu’un vous pose un singe sur l’épaule ou un serpent autour du cou, la photo n’est pas gratuite. Même chose pour le henné « offert ». Gardez les mains dans les poches et souriez.'],
])}
<h3>Mosquée de la Koutoubia</h3>
<p>Le minaret de la Koutoubia, construit au XIIe siècle, mesure environ 77 mètres et sert de repère à toute la ville : perdu dans la médina, cherchez-le du regard. Les non-musulmans ne peuvent pas entrer dans la mosquée, mais les jardins autour sont gratuits et agréables le soir, quand le minaret est illuminé.</p>
${faits([
    ['Durée', '20 à 30 minutes'],
    ['Tarif', 'gratuit (jardins)'],
])}
<h3>Palais Bahia</h3>
<p>Le palais Bahia a été construit à la fin du XIXe siècle pour les grands vizirs du sultan, avec un objectif clair : impressionner. Plafonds en cèdre sculpté, portes peintes, zelliges et cours plantées d’orangers. Son nom signifie « la brillante », et ce n’est pas usurpé.</p>
${faits([
    ['Durée', '1 heure'],
    ['Tarif', '100 MAD pour un adulte étranger'],
    ['Horaires', 'environ 9 h–17 h'],
    ['Conseil', 'arrivez à l’ouverture. Dès la fin de matinée, les groupes défilent par vagues.'],
])}
<h3>Jardin Majorelle et musée Yves Saint Laurent</h3>
<p>Le peintre Jacques Majorelle a passé des décennies à créer ce jardin à partir des années 1920, et Yves Saint Laurent et Pierre Bergé l’ont racheté et sauvé en 1980. Ses murs bleu cobalt sont si célèbres que la couleur porte son nom : le bleu Majorelle. Le musée Yves Saint Laurent est juste à côté.</p>
${faits([
    ['Durée', '1 heure (plus 1 heure pour le musée)'],
    ['Tarif', 'environ 170 MAD pour le jardin'],
    ['Conseil', 'les billets se vendent uniquement en ligne, avec un créneau horaire. Achetez-les sur le site officiel (tickets.jardinmajorelle.com) et non sur un revendeur qui l’imite, et réservez le premier créneau de la journée pour des photos sans cent inconnus dedans.'],
])}
<h3>Tombeaux saadiens</h3>
<p>Les tombeaux de la dynastie saadienne datent du XVIe siècle et sont restés murés et oubliés jusqu’en 1917. La salle principale, avec ses stucs sculptés et ses colonnes de marbre, est l’une des plus belles du Maroc. Elle est aussi minuscule, et la file d’attente pour y jeter un œil peut durer plus longtemps que la visite.</p>
${faits([
    ['Durée', '30 à 45 minutes'],
    ['Tarif', '100 MAD'],
    ['Conseil', 'tôt le matin ou dans la dernière heure avant la fermeture.'],
])}
<h3>Palais El Badi</h3>
<p>Le sultan Ahmed al-Mansour fit bâtir El Badi à la fin du XVIe siècle avec de l’or, du marbre italien et de l’onyx. Un siècle plus tard, le sultan Moulay Ismaïl le dépouilla entièrement pour décorer sa nouvelle capitale, Meknès. Il en reste une immense cour en ruine, des jardins en contrebas et des cigognes sur chaque mur. Montez sur la terrasse : la vue sur la médina est l’une des meilleures de la ville.</p>
${faits([
    ['Durée', '1 heure'],
    ['Tarif', '100 MAD'],
])}
<h3>Médersa Ben Youssef</h3>
<p>Cette école coranique du XVIe siècle a logé des étudiants pendant plus de 400 ans et a rouvert en 2022 après restauration. Sa cour centrale, avec son bassin et ses stucs sculptés, est la pièce la plus photographiée de Marrakech après Majorelle.</p>
${faits([
    ['Durée', '45 minutes'],
    ['Tarif', '50 MAD'],
])}
<h3>Les souks</h3>
<p>Au nord de Jemaa el-Fna, les souks forment un labyrinthe de ruelles regroupées par métier : cuir, lanternes, épices, babouches, dinanderie. Se perdre fait partie du programme. Le marchandage est attendu et tient plus de la conversation que du bras de fer : commencez bien en dessous du prix annoncé, restez aimable, et soyez prêt à partir.</p>
${faits([
    ['Durée', '2 à 3 heures'],
    ['Conseil', 'si un inconnu vous dit que la rue est fermée plus loin, elle ne l’est presque certainement pas. C’est un grand classique pour vous conduire à la boutique d’un cousin.'],
])}
<h3>Un hammam</h3>
<p>Après une journée de poussière et de marche, réservez un hammam. Les hammams publics de quartier sont bon marché et très locaux ; ceux des riads et des hôtels sont plus calmes et plus chers. Dans les deux cas, attendez-vous à être frotté plus fort que votre peau ne semblait pouvoir le supporter.</p>`,
            },
            {
                id: 'fees',
                title: 'Tarifs et horaires (vérifiés en décembre 2026)',
                content: `<p>Les prix et les horaires changent, et les horaires raccourcissent pendant le ramadan. Vérifiez avant d’y aller.</p>`,
                table: {
                    headers: enTetesTarifs,
                    rows: [
                        ['Place Jemaa el-Fna', 'Gratuit', 'Toute la journée, animée après 17 h', '1–2 h'],
                        ['Jardins de la Koutoubia', 'Gratuit', 'Toute la journée', '20–30 min'],
                        ['Palais Bahia', '100 MAD', '~9 h–17 h', '1 h'],
                        ['Jardin Majorelle', '~170 MAD (en ligne uniquement)', 'Dès 8 h', '1 h'],
                        ['Tombeaux saadiens', '100 MAD', '~9 h–17 h', '30–45 min'],
                        ['Palais El Badi', '100 MAD', '~9 h–17 h', '1 h'],
                        ['Médersa Ben Youssef', '50 MAD', '~9 h–19 h', '45 min'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours pour visiter Marrakech ?',
                content: `<p>Deux jours complets suffisent pour les principaux sites à un rythme confortable. Ajoutez un troisième jour pour une excursion, et comptez quatre ou cinq jours si vous voulez aussi l’Atlas et le désert.</p>
<ol>
<li><strong>Jour 1 :</strong> Majorelle à l’ouverture, médersa Ben Youssef, les souks, dîner sur Jemaa el-Fna au coucher du soleil.</li>
<li><strong>Jour 2 :</strong> palais Bahia à l’ouverture, palais El Badi, tombeaux saadiens, hammam dans l’après-midi.</li>
<li><strong>Jour 3 :</strong> une excursion (voir ci-dessous).</li>
</ol>`,
            },
            {
                id: 'day-trips',
                title: 'Excursions au départ de Marrakech',
                content: `<ul>
<li><strong>Désert d’Agafay</strong> (45 minutes environ) : un désert de pierres, balades à dos de dromadaire et dîner sous les étoiles. Voir notre <a href="/fr/tours/agafay-desert-experience">excursion dans le désert d’Agafay</a>.</li>
<li><strong>Atlas et Imlil</strong> (1 h 30 environ) : villages berbères, noyers et vue sur le Toubkal, le plus haut sommet d’Afrique du Nord. Notre <a href="/fr/tours/atlas-mountains-tour">excursion dans l’Atlas</a> s’en charge.</li>
<li><strong>Essaouira</strong> (2 h 45 environ) : un port de pêche venté sur l’Atlantique, avec un <a href="/fr/transfers/marrakech-to-essaouira-transfer">transfert Marrakech–Essaouira</a> si vous voulez y rester.</li>
<li><strong>Cascades d’Ouzoud</strong> (2 h 30 à 3 h environ) : les plus hautes chutes du Maroc, avec des macaques de Barbarie sur le sentier.</li>
<li><strong>Le Sahara :</strong> Merzouga est trop loin pour une journée. Prévoyez au moins trois jours, comme notre <a href="/fr/marrakech-to-merzouga-luxury-desert-trip">circuit de Marrakech à Merzouga dans le désert</a>.</li>
</ul>
<p>D’autres idées dans notre guide des <a href="/fr/blog/best-day-trips-from-marrakech">meilleures excursions depuis Marrakech</a>.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Venir à Marrakech et s’y déplacer',
                content: `<p><strong>Depuis l’aéroport :</strong> l’aéroport de Marrakech-Ménara (RAK) est à 6 km environ de la médina. Les taxis attendent à la sortie, mais fixez le prix avant de monter. Un <a href="/fr/transfers/marrakech-airport-transfer">transfert aéroport à Marrakech</a> réservé à l’avance coûte un prix fixe et le chauffeur vous attend dans le hall des arrivées, ce qui aide quand votre riad se trouve au fond d’une ruelle où aucun taxi ne passe.</p>
<p><strong>En train :</strong> les trains relient Marrakech à Casablanca en 2 h 40 environ et à Rabat en 3 h 25 environ.</p>
<p><strong>En ville :</strong> la médina se visite à pied. Les petits taxis beiges circulent entre la médina, Guéliz et Majorelle ; exigez le compteur ou fixez le prix d’abord. Pour les excursions et l’aéroport, un <a href="/fr/private-driver-marrakech">chauffeur privé à Marrakech</a> reste la solution la plus simple.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand visiter Marrakech ?',
                content: `<p>De mars à mai et d’octobre à novembre, c’est la bonne fenêtre : journées chaudes et nuits fraîches. L’été dépasse régulièrement 40 °C ; visitez tôt le matin et gardez l’après-midi pour la piscine. L’hiver est ensoleillé et agréable en journée, mais les nuits sont froides et les riads pas toujours chauffés, alors prévoyez un pull.</p>`,
            },
            {
                id: 'tips',
                title: 'Conseils pratiques pour visiter Marrakech',
                content: faits([
                    ['Tenue', 'des vêtements légers et amples qui couvrent épaules et genoux, à la fois confortables et respectueux.'],
                    ['Espèces', 'prévoyez des petites coupures. Beaucoup de stands, de taxis et certains guichets ne prennent pas la carte.'],
                    ['Orientation', 'une carte hors ligne aide, mais la médina aura parfois le dernier mot. Demandez votre chemin aux commerçants, pas aux gens qui vous abordent.'],
                    ['Scooters', 'les ruelles de la médina sont partagées avec les mobylettes. Restez sur le côté et tendez l’oreille.'],
                    ['Photos', 'demandez avant de photographier quelqu’un, et attendez-vous à ce que les artistes de rue réclament un pourboire.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Combien de jours faut-il pour visiter Marrakech ?', a: 'Deux à trois jours pour la ville. Ajoutez-en un ou deux pour des excursions dans l’Atlas, à Agafay ou à Essaouira.' },
            { q: 'Marrakech est-elle une ville sûre pour les touristes ?', a: 'Oui, Marrakech est globalement sûre, mais les sollicitations sont fréquentes dans la médina. La plupart des soucis viennent des rabatteurs, des faux guides et des prix gonflés plutôt que de la délinquance. Restez poli, ferme, et gardez vos affaires près de vous.' },
            { q: 'Faut-il réserver les billets du Jardin Majorelle à l’avance ?', a: 'Oui. Les billets se vendent uniquement en ligne avec un créneau horaire. Achetez-les sur le site officiel : les sites qui l’imitent facturent plus cher.' },
            { q: 'Les non-musulmans peuvent-ils visiter la Koutoubia ?', a: 'Non, les non-musulmans ne peuvent pas entrer dans la mosquée, mais vous pouvez visiter gratuitement les jardins qui l’entourent et voir le minaret de l’extérieur.' },
            { q: 'Quelle est la meilleure période pour visiter Marrakech ?', a: 'Le printemps (mars à mai) et l’automne (octobre à novembre). L’été est très chaud, souvent au-delà de 40 °C.' },
            { q: 'Combien coûtent les entrées des monuments à Marrakech ?', a: 'En 2026, la plupart des palais et monuments coûtent 100 MAD pour un adulte étranger, la médersa Ben Youssef 50 MAD et le Jardin Majorelle environ 170 MAD.' },
        ],
    },

    casablanca: {
        title: 'Visiter Casablanca : que voir et que faire en 2026',
        seoTitle: 'Visiter Casablanca : que voir et tarifs 2026 | Mdina Tours',
        seoDesc: 'Que faire à Casablanca en 2026 : visite et prix de la mosquée Hassan II, quartiers à voir, programme d’une journée. Organisez votre escale.',
        date: 'December 15, 2026',
        relatedSlugs: ['rabat-travel-guide', 'how-to-get-from-casablanca-to-marrakech', 'casablanca-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Casablanca en bref',
                content: `<p>Casablanca est la plus grande ville du Maroc et sa capitale économique : embouteillages, tours de bureaux et beaucoup de gens pressés. La plupart des voyageurs lui accordent une journée, et c’est souvent le bon choix. Cette journée doit inclure une mosquée dont le minaret de 210 mètres domine l’Atlantique, une balade dans le centre Art déco des années 1930 et du poisson frais sur la Corniche. Ce guide pour visiter Casablanca couvre ce qui vaut le détour, les prix 2026 et la façon de l’intégrer à un voyage plus large au Maroc.</p>`
                    + faits([
                        ['Idéal pour', 'la mosquée Hassan II, l’architecture Art déco, les restaurants face à l’océan'],
                        ['Combien de temps', '1 jour pour l’essentiel, 2 si vous aimez les grandes villes'],
                        ['Accès', 'l’aéroport Mohammed V (CMN), principal aéroport international du pays, est à 30 km environ au sud de la ville'],
                        ['Bon à savoir', 'c’est une ville qui travaille : peu de sollicitations et des prix fixes dans la plupart des boutiques'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Casablanca : les sites à voir',
                content: `
<h3>Mosquée Hassan II</h3>
<p>Achevée en 1993, la mosquée Hassan II est en partie construite au-dessus de l’Atlantique, et son minaret s’élève à environ 210 mètres, parmi les plus hauts du monde. À l’intérieur : cèdre sculpté à la main, marbre, zelliges et un toit qui s’ouvre en coulissant. C’est l’une des rares mosquées du Maroc où les non-musulmans peuvent entrer, lors d’une visite guidée.</p>
${faits([
    ['Durée', '1 heure de visite, plus du temps sur l’esplanade'],
    ['Tarif', 'environ 140 MAD pour un adulte étranger (visite guidée)'],
    ['Horaires des visites', 'du samedi au jeudi à 9 h, 10 h, 11 h, 12 h et 15 h ; le vendredi à 9 h, 10 h et 15 h (une visite en plus à 16 h en été)'],
    ['Conseil', 'achetez vos billets au guichet 30 à 45 minutes avant la visite, avant l’arrivée des cars. Épaules et genoux couverts.'],
])}
<h3>La Corniche et Aïn Diab</h3>
<p>À l’ouest de la mosquée, la Corniche longe l’océan entre clubs de plage, écoles de surf et restaurants de poisson. C’est là que Casablanca vient souffler, surtout le week-end en soirée. Marchez-y au coucher du soleil, puis mangez du poisson grillé dans une des adresses face à la mer.</p>
${faits([
    ['Durée', '1 à 2 heures'],
    ['Tarif', 'balade gratuite'],
])}
<h3>Le centre-ville Art déco</h3>
<p>Les rues autour du boulevard Mohammed V et de la place Mohammed V sont remplies d’immeubles des années 1920 et 1930 qui mêlent Art déco et détails marocains. L’ancienne cathédrale du Sacré-Cœur, blanche et un peu perdue au milieu de la circulation, accueille aujourd’hui des événements et des expositions. Levez les yeux en marchant : le plus beau se trouve au-dessus des enseignes.</p>
${faits([
    ['Durée', '1 à 2 heures'],
    ['Tarif', 'gratuit'],
])}
<h3>Le quartier des Habous</h3>
<p>Les Français ont construit les Habous dans les années 1930 comme une « nouvelle médina », avec des arcades, des ruelles bien droites et sans le chaos d’une vieille médina. C’est la meilleure adresse de la ville pour les olives, les pâtisseries marocaines, les livres et la dinanderie, et personne ne vous court après dans la rue pour vous les vendre.</p>
${faits([
    ['Durée', '1 heure'],
    ['Tarif', 'balade gratuite'],
])}
<h3>Rick’s Café</h3>
<p>Le film <em>Casablanca</em>, sorti en 1942, a été tourné entièrement en Californie : pendant soixante ans, le café que tout le monde venait chercher n’existait pas. En 2004, une ancienne diplomate américaine a ouvert le Rick’s Café dans une vieille demeure près des remparts de la médina, avec piano, arcades et le film en boucle. C’est touristique et ça l’assume, mais on y passe une bonne soirée.</p>
${faits([
    ['Tarif', 'restaurant de gamme moyenne à chère ; réservez pour le dîner'],
])}
<h3>L’ancienne médina et le Marché central</h3>
<p>L’ancienne médina de Casablanca est petite et pratique, plus proche d’un quartier commerçant animé que d’un site à visiter. Le Marché central, en centre-ville, est plus amusant : étals de poisson, fleuristes et petits grills qui cuisent sur place ce que vous venez d’acheter.</p>`,
            },
            {
                id: 'fees',
                title: 'Tarifs et horaires (vérifiés en décembre 2026)',
                content: `<p>Les horaires de visite de la mosquée changent pendant le ramadan et les fêtes religieuses. Vérifiez avant d’y aller.</p>`,
                table: {
                    headers: enTetesTarifs,
                    rows: [
                        ['Mosquée Hassan II (visite)', '~140 MAD', 'Visites dès 9 h, voir plus haut', '1 h'],
                        ['Corniche', 'Gratuit', 'Toute la journée', '1–2 h'],
                        ['Centre Art déco', 'Gratuit', 'Toute la journée', '1–2 h'],
                        ['Quartier des Habous', 'Gratuit', 'Boutiques ~10 h–20 h', '1 h'],
                        ['Marché central', 'Gratuit', 'Du matin au milieu d’après-midi', '45 min'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours pour visiter Casablanca ?',
                content: `<p>Une journée suffit à la plupart des voyageurs, et beaucoup voient Casablanca en route vers Rabat ou Marrakech.</p>
<ol>
<li><strong>9 h</strong> Visite de la mosquée Hassan II</li>
<li><strong>11 h</strong> Quartier des Habous pour les pâtisseries et les olives</li>
<li><strong>13 h</strong> Déjeuner au Marché central</li>
<li><strong>14 h 30</strong> Balade Art déco autour du boulevard Mohammed V</li>
<li><strong>17 h</strong> La Corniche au coucher du soleil, puis dîner face à la mer ou au Rick’s Café</li>
</ol>
<p>La mosquée, les Habous et la Corniche sont loin les uns des autres. Notre <a href="/fr/tours/casablanca-city-tour">visite de Casablanca avec chauffeur</a> les relie, pour ne pas passer la moitié de la journée en taxi.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Venir à Casablanca et s’y déplacer',
                content: `<p><strong>Depuis l’aéroport :</strong> l’aéroport Mohammed V est relié par train à la gare de Casa-Voyageurs (40 minutes environ), ou vous pouvez réserver un <a href="/fr/transfers/casablanca-airport-transfer">transfert aéroport à Casablanca</a> jusqu’à votre hôtel.</p>
<p><strong>En train :</strong> le TGV Al Boraq rejoint Tanger en 2 h 10 environ. Rabat est à une heure, Marrakech à 2 h 40 et Fès à 3 h 25 environ.</p>
<p><strong>En ville :</strong> le tramway dessert le centre, la Corniche et les principales gares. Les petits taxis rouges sont bon marché ; demandez le compteur. Un <a href="/fr/private-driver-casablanca">chauffeur privé à Casablanca</a> est pratique si vous avez peu de temps ou si vous arrivez en croisière (voir notre guide des <a href="/fr/blog/casablanca-shore-excursions">excursions en escale à Casablanca</a>).</p>
<p><strong>Pour la suite du voyage :</strong> pour un trajet de porte à porte, il y a le <a href="/fr/transfers/casablanca-to-marrakech-transfer">transfert Casablanca–Marrakech</a> et le <a href="/fr/transfers/casablanca-to-fes-transfer">transfert Casablanca–Fès</a>.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand visiter Casablanca ?',
                content: `<p>Grâce à l’océan, Casablanca est douce toute l’année : rarement très chaude en été, rarement froide en hiver. Le printemps et l’automne sont les saisons les plus agréables, et l’hiver apporte l’essentiel des pluies. L’été, c’est la saison des plages, et la Corniche est noire de monde.</p>`,
            },
            {
                id: 'tips',
                title: 'Conseils pratiques pour visiter Casablanca',
                content: faits([
                    ['Tenue', 'épaules et genoux couverts pour la visite de la mosquée.'],
                    ['Circulation', 'aux heures de pointe, ça roule au pas. Prévoyez de la marge pour l’aéroport ou la gare.'],
                    ['Espèces', 'la carte passe dans les centres commerciaux et les restaurants ; gardez des dirhams pour les taxis et le marché.'],
                    ['Sécurité', 'c’est une grande ville : surveillez votre téléphone dans la foule et la nuit près du port.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Casablanca vaut-elle le détour ?', a: 'Oui, pour une journée. La mosquée Hassan II justifie à elle seule l’arrêt, et le centre Art déco et la Corniche méritent quelques heures. Si votre temps au Maroc est compté, une journée suffit largement.' },
            { q: 'Les non-musulmans peuvent-ils visiter la mosquée Hassan II ?', a: 'Oui, lors d’une visite guidée. Elle coûte environ 140 MAD pour un adulte étranger et a lieu plusieurs fois par jour, sauf pendant la prière du vendredi midi. Une tenue couvrante est demandée.' },
            { q: 'Combien de jours faut-il pour visiter Casablanca ?', a: 'Une journée pour la mosquée, les Habous, le centre Art déco et la Corniche. Deux jours pour un rythme tranquille avec du temps à la plage.' },
            { q: 'Le Rick’s Café du film existe-t-il vraiment ?', a: 'Pas à l’origine. Le film de 1942 a été tourné en Californie. L’actuel Rick’s Café a ouvert en 2004 comme une reconstitution et c’est aujourd’hui un restaurant très fréquenté.' },
            { q: 'Comment aller de l’aéroport de Casablanca au centre-ville ?', a: 'Prenez le train de l’aéroport jusqu’à la gare de Casa-Voyageurs (40 minutes environ) ou réservez un transfert privé. L’aéroport est à environ 30 km au sud de la ville.' },
            { q: 'Casablanca est-elle sûre pour les touristes ?', a: 'Globalement oui. C’est une grande ville, donc les principaux risques sont les pickpockets et la circulation. Les précautions habituelles suffisent, surtout le soir.' },
        ],
    },

    tangier: {
        title: 'Visiter Tanger : que voir et que faire en 2026',
        seoTitle: 'Visiter Tanger en 2026 : que voir et tarifs | Mdina Tours',
        seoDesc: 'Que faire à Tanger en 2026 : prix des grottes d’Hercule, médina, kasbah, cap Spartel, excursions, ferry et train. Préparez votre visite.',
        date: 'December 15, 2026',
        relatedSlugs: ['chefchaouen-travel-guide', 'how-to-get-from-tangier-to-chefchaouen', 'tangier-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Tanger en bref',
                content: `<p>Tanger est posée sur le détroit de Gibraltar, assez près de l’Espagne pour l’apercevoir par temps clair. Pendant des décennies, elle a été une zone internationale qui attirait espions, contrebandiers, peintres et écrivains, et la ville en garde un petit air malicieux. Ce guide pour visiter Tanger couvre la médina, la kasbah, la côte à l’ouest de la ville et la façon de tout caser en un ou deux jours.</p>`
                    + faits([
                        ['Idéal pour', 'les vues sur la mer, l’histoire littéraire, une médina animée, la côte atlantique'],
                        ['Combien de temps', '1 à 2 jours'],
                        ['Accès', 'l’aéroport Ibn Battouta est à 15 km environ du centre ; les ferries depuis Tarifa mettent environ une heure'],
                        ['Bon à savoir', 'Tanger est le point de départ de la ligne à grande vitesse Al Boraq vers Rabat et Casablanca'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Tanger : les sites à voir',
                content: `
<h3>La kasbah et le musée de la Kasbah</h3>
<p>La kasbah coiffe le haut de la médina, avec ses murs blancs, ses ruelles calmes et une terrasse qui regarde droit vers le détroit. L’ancien palais du sultan, Dar el-Makhzen, abrite aujourd’hui le musée de la Kasbah, avec des mosaïques romaines et un paisible jardin andalou.</p>
${faits([
    ['Durée', '1 h à 1 h 30'],
    ['Tarif', 'la kasbah est gratuite ; le musée demande un petit droit d’entrée'],
    ['Conseil', 'montez à pied par la médina et redescendez en taxi, pas l’inverse.'],
])}
<h3>La médina, le Grand Socco et le Petit Socco</h3>
<p>Le Grand Socco est la place animée au bord de la médina. De là, les ruelles descendent vers le Petit Socco, une placette de cafés où l’on boit du thé à la menthe en regardant passer les autres depuis l’époque de la zone internationale. La médina est compacte, vous n’y resterez pas perdu longtemps.</p>
${faits([
    ['Durée', '1 à 2 heures'],
    ['Tarif', 'balade gratuite'],
    ['Conseil', 'une fermeté polie marche bien avec les guides autoproclamés près des portes du port.'],
])}
<h3>Musée de la Légation américaine</h3>
<p>Le sultan du Maroc a offert ce bâtiment aux États-Unis en 1821 : c’est la toute première propriété américaine à l’étranger. C’est aujourd’hui un musée de cartes, de peintures et d’histoire des expatriés de Tanger, avec une salle consacrée à l’écrivain Paul Bowles.</p>
${faits([
    ['Durée', '1 heure'],
    ['Tarif', 'petit droit d’entrée'],
])}
<h3>Café Hafa</h3>
<p>Ouvert depuis 1921, le Café Hafa est une suite de terrasses toutes simples qui descendent une falaise au-dessus de la mer. Le thé est ordinaire et les chaises en plastique, mais écrivains et musiciens y viennent depuis cent ans pour la vue.</p>
${faits([
    ['Tarif', 'un verre de thé à la menthe coûte quelques dirhams'],
    ['Conseil', 'venez en fin d’après-midi et restez pour le coucher du soleil.'],
])}
<h3>Cap Spartel et grottes d’Hercule</h3>
<p>À 14 km environ à l’ouest de la ville, le cap Spartel marque le coin de l’Afrique où l’Atlantique rencontre la Méditerranée, avec son phare. Quelques minutes plus au sud se trouvent les grottes d’Hercule. La légende veut que le héros s’y soit reposé ; l’ouverture sur la mer est célèbre pour sa forme, qui rappelle la carte de l’Afrique. La plage d’Achakar est juste à côté si vous voulez marcher sur le sable.</p>
${faits([
    ['Durée', '3 à 4 heures pour toute la boucle'],
    ['Tarif', 'environ 80 MAD pour un adulte étranger aux grottes (en espèces) ; le belvédère du cap Spartel est gratuit'],
    ['Conseil', 'en taxi, il faut négocier le prix et le temps d’attente à l’avance. Avec un chauffeur, la boucle est bien plus simple.'],
])}
<h3>Parc Perdicaris</h3>
<p>Sur la route du cap Spartel, le parc Perdicaris (Rmilat) est une forêt de pins et d’eucalyptus avec des sentiers qui descendent vers la mer et la villa en ruine d’un Américain du XIXe siècle, enlevé ici en 1904 dans une affaire restée célèbre. Il est gratuit et calme en semaine.</p>`,
            },
            {
                id: 'fees',
                title: 'Tarifs et horaires (vérifiés en décembre 2026)',
                content: `<p>Les prix publiés pour les sites de Tanger varient selon les sources. Prévoyez des espèces et vérifiez à l’entrée.</p>`,
                table: {
                    headers: enTetesTarifs,
                    rows: [
                        ['Kasbah', 'Gratuit', 'Toute la journée', '1 h'],
                        ['Musée de la Kasbah', 'Petit droit d’entrée', 'En journée', '45 min'],
                        ['Légation américaine', 'Petit droit d’entrée', 'En journée', '1 h'],
                        ['Grottes d’Hercule', '~80 MAD, en espèces', '~9 h–18 h', '30–45 min'],
                        ['Cap Spartel', 'Gratuit', 'Toute la journée', '30 min'],
                        ['Parc Perdicaris', 'Gratuit', 'En journée', '1 h'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours pour visiter Tanger ?',
                content: `<p>Une journée complète couvre la médina, la kasbah et la côte. Deux jours laissent le temps des musées et d’une excursion.</p>
<ol>
<li><strong>Matin :</strong> Grand Socco, la médina et la kasbah</li>
<li><strong>Déjeuner :</strong> poisson près du port ou dans la kasbah</li>
<li><strong>Après-midi :</strong> cap Spartel, grottes d’Hercule et plage d’Achakar</li>
<li><strong>Coucher du soleil :</strong> thé à la menthe au Café Hafa</li>
</ol>`,
            },
            {
                id: 'day-trips',
                title: 'Excursions au départ de Tanger',
                content: `<ul>
<li><strong>Chefchaouen</strong> (2 h 15 environ) : la ville bleue du Rif. Allez-y avec un <a href="/fr/transfers/tangier-to-chefchaouen-transfer">transfert Tanger–Chefchaouen</a> ou lisez notre <a href="/fr/blog/chefchaouen-travel-guide">guide de Chefchaouen</a>.</li>
<li><strong>Tétouan</strong> (1 heure environ) : une médina classée à l’UNESCO, très andalouse, avec bien moins de visiteurs.</li>
<li><strong>Asilah</strong> (45 minutes environ) : une petite ville blanche en bord de mer, aux murs couverts de fresques.</li>
</ul>`,
            },
            {
                id: 'getting-around',
                title: 'Venir à Tanger et s’y déplacer',
                content: `<p><strong>Depuis l’aéroport :</strong> l’aéroport Ibn Battouta est à 15 km du centre. Fixez le prix du taxi avant de partir, ou réservez un <a href="/fr/transfers/tangier-airport-transfer">transfert aéroport à Tanger</a>.</p>
<p><strong>En ferry :</strong> les ferries rapides depuis Tarifa arrivent au port de Tanger Ville, juste à côté de la médina, en une heure environ. Ceux d’Algésiras accostent généralement à Tanger Med, à 45 km à l’est : vérifiez bien votre port d’arrivée. Nous assurons aussi des <a href="/fr/transfers/tangier-port-transfer">transferts depuis le port de Tanger</a>, et les croisiéristes trouveront notre guide des <a href="/fr/blog/tangier-shore-excursions">excursions en escale à Tanger</a>.</p>
<p><strong>En train :</strong> Al Boraq rejoint Rabat en 1 h 20 environ et Casablanca en 2 h 10 environ.</p>
<p><strong>En ville :</strong> la médina se fait à pied ; les petits taxis bleus couvrent le reste. Pour le cap Spartel et les excursions, un <a href="/fr/private-driver-tangier">chauffeur privé à Tanger</a> vous évite de négocier les temps d’attente avec les taxis.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand visiter Tanger ?',
                content: `<p>De mai à octobre, le temps est le plus chaud et le plus sec, et l’été est animé par les familles marocaines en vacances. Le printemps et l’automne sont plus calmes. L’hiver est doux mais humide et venteux ; le détroit a des avis très tranchés sur les horaires des ferries.</p>`,
            },
            {
                id: 'tips',
                title: 'Conseils pratiques pour visiter Tanger',
                content: faits([
                    ['Guides', 'ne passez que par des guides officiels. Les hommes qui vous abordent près du port ne le sont généralement pas.'],
                    ['Espèces', 'prévoyez des dirhams pour les grottes, les taxis et les petits cafés.'],
                    ['Langues', 'l’espagnol est très parlé ici, en plus de l’arabe et du français.'],
                    ['Ferries', 'vérifiez si votre ferry part de Tanger Ville ou de Tanger Med : 45 km les séparent.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Tanger vaut-elle le détour ?', a: 'Oui. Elle a une médina animée, une kasbah calme avec vue sur la mer, une longue histoire d’écrivains et d’artistes installés sur place, et une côte sauvage au cap Spartel. C’est aussi la porte d’entrée vers Chefchaouen et le TGV vers le sud.' },
            { q: 'Combien de jours faut-il pour visiter Tanger ?', a: 'Une journée complète couvre la médina, la kasbah, le cap Spartel et les grottes d’Hercule. Deux jours permettent d’ajouter les musées et une excursion à Chefchaouen, Tétouan ou Asilah.' },
            { q: 'Combien coûte l’entrée des grottes d’Hercule ?', a: 'Environ 80 MAD pour un adulte étranger en 2026, selon le tarif du ministère de la Culture, à payer en espèces. Certaines sources plus anciennes donnent des prix plus bas, alors vérifiez sur place.' },
            { q: 'Peut-on voir l’Espagne depuis Tanger ?', a: 'Oui, par temps clair, on voit la côte espagnole de l’autre côté du détroit de Gibraltar, surtout depuis les terrasses de la kasbah et le Café Hafa.' },
            { q: 'Combien de temps dure le ferry entre Tanger et l’Espagne ?', a: 'Les ferries rapides entre Tanger Ville et Tarifa mettent environ une heure. Les traversées vers Algésiras partent de Tanger Med et sont plus longues.' },
            { q: 'Tanger est-elle sûre pour les touristes ?', a: 'Oui, Tanger est globalement sûre. Attendez-vous à être sollicité par des guides non officiels près du port et dans la médina ; un non ferme et poli suffit.' },
        ],
    },

    chefchaouen: {
        title: 'Visiter Chefchaouen : que voir et que faire en 2026',
        seoTitle: 'Visiter Chefchaouen en 2026 : que faire | Mdina Tours',
        seoDesc: 'Que faire à Chefchaouen en 2026 : médina bleue, prix de la kasbah, mosquée espagnole, cascades d’Akchour et accès. Organisez votre séjour.',
        date: 'December 15, 2026',
        relatedSlugs: ['tangier-travel-guide', 'fes-travel-guide', 'how-to-get-from-fes-to-chefchaouen'],
        sections: [
            {
                id: 'intro',
                title: 'Chefchaouen en bref',
                content: `<p>Chefchaouen, c’est la ville bleue du Rif : une petite médina où murs, escaliers et portes sont peints dans toutes les nuances, du bleu ciel au bleu piscine. Demandez à cinq habitants pourquoi elle est bleue et vous aurez cinq réponses (les moustiques, le ciel, la tradition juive, le tourisme, « ça a toujours été bleu »). Personne n’est d’accord, et la peinture continue de couler. Ce guide pour visiter Chefchaouen couvre ce qu’il faut voir, combien de temps rester et comment y aller, puisqu’il n’y a pas de train.</p>`
                    + faits([
                        ['Idéal pour', 'la photo, la flânerie, les balades en montagne'],
                        ['Combien de temps', '1 à 2 nuits ; l’aller-retour dans la journée est possible mais court'],
                        ['Fondation', '1471, comme forteresse de montagne'],
                        ['Accès', 'par la route uniquement : environ 2 h 15 depuis Tanger et 3 h 30 depuis Fès'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Chefchaouen : les sites à voir',
                content: `
<h3>Flâner dans la médina bleue</h3>
<p>La médina est le site principal, et elle est assez petite pour s’explorer en une matinée sans carte. Allez-y tôt, avant l’arrivée des excursionnistes vers 11 h : les ruelles sont vides, à part les chats et, de temps en temps, un homme qui repeint une marche.</p>
${faits([
    ['Durée', '2 à 3 heures'],
    ['Tarif', 'gratuit'],
    ['Conseil', 'des gens vivent dans ces maisons. Ne vous asseyez pas sur les seuils pour la photo, et demandez avant de photographier quelqu’un.'],
])}
<h3>Place Outa el-Hammam et la kasbah</h3>
<p>La grande place est bordée de cafés tournés vers la kasbah aux murs rouges et vers le minaret octogonal de la Grande Mosquée. Dans la kasbah, on trouve un jardin ombragé, un petit musée ethnographique et une ancienne prison, et la tour offre une belle vue sur les toits.</p>
${faits([
    ['Durée', '45 minutes'],
    ['Tarif', 'environ 60 MAD pour les visiteurs étrangers (les prix varient, à vérifier sur place)'],
])}
<h3>Ras el-Maa</h3>
<p>En haut de la médina, une source de montagne s’écoule sous un petit pont. Des femmes du quartier lavent encore leur linge dans les bassins de pierre, et les cafés au bord du ruisseau sont un bon endroit pour s’asseoir et reposer ses jambes.</p>
${faits([
    ['Durée', '30 minutes'],
    ['Tarif', 'gratuit'],
])}
<h3>La mosquée espagnole au coucher du soleil</h3>
<p>Depuis Ras el-Maa, 30 à 45 minutes de montée mènent à une mosquée blanche construite par les Espagnols dans les années 1920 et jamais vraiment utilisée. On y vient pour la vue : toute la ville bleue à vos pieds, qui vire à l’or au coucher du soleil.</p>
${faits([
    ['Durée', '1 h 30 aller-retour'],
    ['Tarif', 'gratuit'],
    ['Conseil', 'emportez de l’eau et une lampe pour la descente.'],
])}
<h3>Les cascades d’Akchour et le pont de Dieu</h3>
<p>À 45 minutes ou une heure de route, Akchour, dans le parc national de Talassemtane, propose un sentier le long de la rivière vers des cascades, des vasques et une arche rocheuse naturelle appelée le pont de Dieu. C’est une sortie d’une journée, et la meilleure façon d’échapper à la foule de la ville.</p>
${faits([
    ['Durée', 'journée complète'],
    ['Tarif', 'entrée gratuite ; comptez le transport et le déjeuner'],
    ['Conseil', 'portez des chaussures qui ne craignent pas l’eau : le sentier traverse la rivière.'],
])}`,
            },
            {
                id: 'fees',
                title: 'Tarifs et horaires (vérifiés en décembre 2026)',
                content: `<p>Presque tout est gratuit à Chefchaouen. Le prix de la kasbah varie selon les sources, vérifiez à l’entrée.</p>`,
                table: {
                    headers: enTetesTarifs,
                    rows: [
                        ['Médina bleue', 'Gratuit', 'Toute la journée', '2–3 h'],
                        ['Kasbah et musée', '~60 MAD', '~9 h–18 h', '45 min'],
                        ['Ras el-Maa', 'Gratuit', 'Toute la journée', '30 min'],
                        ['Belvédère de la mosquée espagnole', 'Gratuit', 'Toute la journée (idéal au coucher du soleil)', '1,5 h'],
                        ['Cascades d’Akchour', 'Gratuit', 'En journée', 'Journée complète'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours pour visiter Chefchaouen ?',
                content: `<p>Une nuit est le minimum pour voir la médina vide au petit matin et d’en haut au coucher du soleil. Deux nuits permettent d’ajouter Akchour.</p>
<ol>
<li><strong>Jour 1, après-midi :</strong> arrivée, balade dans la médina, Ras el-Maa, coucher du soleil à la mosquée espagnole</li>
<li><strong>Jour 2, matin :</strong> retour dans la médina avant 10 h pour les photos, puis la kasbah</li>
<li><strong>Jour 2 ou 3 :</strong> cascades d’Akchour</li>
</ol>
<p>Peu de temps ? Notre <a href="/fr/tours/chefchaouen-day-trip">excursion à Chefchaouen</a> couvre l’essentiel avec chauffeur.</p>`,
            },
            {
                id: 'getting-around',
                title: 'Comment aller à Chefchaouen',
                content: `<p>Chefchaouen n’a ni gare ni aéroport. Les aéroports les plus proches sont ceux de Tanger et de Fès.</p>
<p><strong>Depuis Tanger :</strong> environ 2 h 15 de route. Réservez un <a href="/fr/transfers/tangier-to-chefchaouen-transfer">transfert Tanger–Chefchaouen</a> ou prenez un bus CTM.</p>
<p><strong>Depuis Fès :</strong> environ 3 h 30 sur des routes de montagne. Voir le <a href="/fr/transfers/fes-to-chefchaouen-transfer">transfert Fès–Chefchaouen</a>.</p>
<p><strong>Depuis Rabat :</strong> environ 4 heures de route ; il n’y a pas de train direct.</p>
<p><strong>Sur place :</strong> la médina est piétonne, vous marcherez partout. Les riads sont souvent en haut de marches raides ; prenez un sac que vous pouvez porter. Un <a href="/fr/private-driver-chefchaouen">chauffeur privé à Chefchaouen</a> peut vous emmener à Akchour et vous ramener.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand visiter Chefchaouen ?',
                content: `<p>D’avril à juin et de septembre à octobre. Chefchaouen est à environ 600 mètres d’altitude, donc les hivers sont froids et humides, avec parfois un peu de neige, et les riads ne sont pas toujours chauffés. L’été est chaud et très fréquenté par les vacanciers marocains.</p>`,
            },
            {
                id: 'tips',
                title: 'Conseils pratiques pour visiter Chefchaouen',
                content: faits([
                    ['Haschich', 'on vous en proposera. Le cannabis récréatif est illégal au Maroc ; un simple non suffit.'],
                    ['Photos', 'respectez les maisons des habitants et demandez avant de photographier quelqu’un.'],
                    ['Espèces', 'les distributeurs sont autour de la grande place et de l’avenue Hassan II ; les petites boutiques préfèrent les espèces.'],
                    ['Chaussures', 'les ruelles sont raides et les marches peintes glissent quand elles sont mouillées.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Pourquoi Chefchaouen est-elle bleue ?', a: 'Personne ne le sait avec certitude. Les explications les plus courantes : la tradition juive, éloigner les moustiques, symboliser le ciel et le paradis, et plus récemment le tourisme. Les habitants repeignent régulièrement, ce qui garde la couleur vive.' },
            { q: 'Chefchaouen vaut-elle le détour ?', a: 'Oui, surtout si vous y dormez. La médina est belle et calme tôt le matin et le soir, une fois les excursionnistes partis.' },
            { q: 'Combien de jours faut-il pour visiter Chefchaouen ?', a: 'Une nuit suffit pour la médina et la mosquée espagnole au coucher du soleil. Deux nuits permettent d’ajouter une journée aux cascades d’Akchour.' },
            { q: 'Peut-on visiter Chefchaouen dans la journée ?', a: 'Oui, depuis Tanger (environ 2 h 15 par trajet) ou Fès (environ 3 h 30 par trajet), mais la journée est longue et vous ratez le calme du matin.' },
            { q: 'Y a-t-il un train pour Chefchaouen ?', a: 'Non. On rejoint Chefchaouen uniquement par la route : bus, grand taxi ou transfert privé depuis Tanger, Tétouan, Fès ou Rabat.' },
            { q: 'Quelle est la meilleure période pour visiter Chefchaouen ?', a: 'D’avril à juin et de septembre à octobre. Les hivers sont froids en montagne et l’été est bondé.' },
        ],
    },

    fes: {
        title: 'Visiter Fès : que voir et que faire en 2026',
        seoTitle: 'Visiter Fès en 2026 : que voir et tarifs | Mdina Tours',
        seoDesc: 'Que faire à Fès en 2026 : prix des médersas, tanneries, programme de 2 jours dans la médina, excursions et accès. Préparez votre séjour.',
        date: 'December 15, 2026',
        relatedSlugs: ['merzouga-travel-guide', 'chefchaouen-travel-guide', 'how-to-get-from-fes-to-merzouga'],
        sections: [
            {
                id: 'intro',
                title: 'Fès en bref',
                content: `<p>Fès est la plus ancienne des villes impériales du Maroc, et sa capitale spirituelle et artisanale. Sa vieille médina, Fès el-Bali, est inscrite au patrimoine mondial de l’UNESCO et compte parmi les plus grandes zones urbaines sans voitures au monde. Ici, la circulation, ce sont des mules, des charrettes et des hommes qui poussent des brouettes ; quand quelqu’un crie « balak ! », poussez-vous. Ce guide pour visiter Fès présente les sites qui valent la peine d’être trouvés dans le labyrinthe, leur prix et la façon de les voir sans vous perdre complètement (un peu, ça fait partie du jeu).</p>`
                    + faits([
                        ['Idéal pour', 'la médina médiévale, l’artisanat, les médersas, la cuisine'],
                        ['Combien de temps', '2 jours complets ; 3 avec une excursion à Meknès et Volubilis'],
                        ['Patrimoine UNESCO', 'la médina de Fès est inscrite depuis 1981'],
                        ['Accès', 'l’aéroport de Fès-Saïss est à 15 km environ de la ville ; des trains relient Rabat, Casablanca et Tanger'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Fès : les sites à voir',
                content: `
<h3>Bab Boujloud, la porte bleue</h3>
<p>Construite en 1913, Bab Boujloud est la principale porte de Fès el-Bali : zelliges bleus côté extérieur, verts côté intérieur. La plupart des balades dans la médina commencent ici, et les cafés juste derrière la porte sont parfaits pour regarder la ville se réveiller.</p>
${faits([
    ['Tarif', 'gratuit'],
])}
<h3>Médersa Bou Inania</h3>
<p>Cette école mérinide du XIVe siècle est le plus beau bâtiment de Fès ouvert aux non-musulmans. Sa cour est couverte de cèdre sculpté, de stuc et de zelliges, et les détails des murs méritent qu’on prenne son temps.</p>
${faits([
    ['Durée', '30 à 45 minutes'],
    ['Tarif', 'environ 20 MAD (à vérifier sur place)'],
    ['Conseil', 'elle ferme aux visiteurs pendant les heures de prière : allez-y en milieu de matinée.'],
])}
<h3>Médersa Al-Attarine</h3>
<p>Plus petite que Bou Inania et construite quelques décennies plus tôt, Al-Attarine jouxte le souk des épices et n’a rien à lui envier côté décor. Montez sur le toit pour voir les tuiles vertes de la Qaraouiyine.</p>
${faits([
    ['Durée', '30 minutes'],
    ['Tarif', 'environ 20 MAD'],
])}
<h3>La Qaraouiyine</h3>
<p>Fondée en 859 par Fatima al-Fihriya, la Qaraouiyine est souvent présentée comme la plus ancienne université au monde encore en activité. Les non-musulmans ne peuvent pas entrer dans la mosquée, mais depuis les portes on aperçoit sa cour blanche et ses fontaines.</p>
${faits([
    ['Tarif', 'gratuit, depuis les portes'],
])}
<h3>Tannerie Chouara</h3>
<p>La tannerie Chouara teint des peaux dans des cuves de pierre depuis des siècles, et la vue depuis les terrasses des maroquineries qui la surplombent est l’une des plus célèbres du Maroc. L’odeur aussi. On vous tendra un brin de menthe à l’entrée ; ça aide un peu.</p>
${faits([
    ['Durée', '30 minutes'],
    ['Tarif', 'gratuit depuis les terrasses des boutiques ; un pourboire est attendu, ou un tour dans la boutique'],
    ['Conseil', 'venez le matin, quand les cuves tournent à plein et que les couleurs sont les plus vives. Rien ne vous oblige à acheter.'],
])}
<h3>Les souks et les quartiers d’artisans</h3>
<p>Fès el-Bali est organisée par métiers. Suivez le bruit des marteaux jusqu’à la place Seffarine, où les dinandiers martèlent les marmites à la main, puis cherchez les tisserands, la rue des teinturiers et la fontaine Nejjarine, avec son petit musée du bois à l’étage.</p>
${faits([
    ['Durée', 'une demi-journée au moins'],
    ['Conseil', 'un guide officiel le premier matin vous épargne des heures de mauvais virages, et il sait quels ateliers valent la visite.'],
])}
<h3>Les portes du Palais royal et le Mellah</h3>
<p>À Fès el-Jdid, le quartier « neuf » (neuf voulant dire XIIIe siècle), le Palais royal présente sept immenses portes en laiton serties dans des murs de zelliges. On n’entre pas, mais ce sont les portes qu’on vient photographier. Juste à côté se trouve le Mellah, l’ancien quartier juif, avec ses balcons en bois et la synagogue Ibn Danan.</p>
<h3>Le belvédère des tombeaux mérinides</h3>
<p>Les tombeaux mérinides en ruine, sur la colline au nord de la médina, offrent la plus belle vue sur Fès. Venez au coucher du soleil, quand l’appel à la prière roule sur des centaines de toits en même temps.</p>
${faits([
    ['Tarif', 'gratuit'],
    ['Conseil', 'montez en taxi plutôt qu’à pied depuis la médina, car vous redescendrez à la nuit tombée.'],
])}`,
            },
            {
                id: 'fees',
                title: 'Tarifs et horaires (vérifiés en décembre 2026)',
                content: `<p>Les prix de Fès sont affichés de façon incohérente en ligne. Voici les chiffres 2026 les plus courants ; vérifiez à chaque entrée.</p>`,
                table: {
                    headers: enTetesTarifs,
                    rows: [
                        ['Médersa Bou Inania', '~20 MAD', '~9 h–18 h, fermée aux heures de prière', '30–45 min'],
                        ['Médersa Al-Attarine', '~20 MAD', '~9 h–18 h', '30 min'],
                        ['Tannerie Chouara', 'Gratuit (pourboire attendu)', 'En journée, idéal le matin', '30 min'],
                        ['Portes du Palais royal', 'Gratuit (extérieur uniquement)', 'Toute la journée', '15 min'],
                        ['Tombeaux mérinides', 'Gratuit', 'Toute la journée, idéal au coucher du soleil', '45 min'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours pour visiter Fès ?',
                content: `<p>Deux jours complets, c’est la bonne mesure. En une journée, la visite tourne au sprint dans le labyrinthe.</p>
<ol>
<li><strong>Jour 1 :</strong> Bab Boujloud, Bou Inania, les souks, Al-Attarine, un coup d’œil à la Qaraouiyine, tannerie Chouara</li>
<li><strong>Jour 2 :</strong> place Seffarine et quartiers d’artisans le matin, portes du Palais royal et Mellah après le déjeuner, coucher du soleil aux tombeaux mérinides</li>
<li><strong>Jour 3 (facultatif) :</strong> excursion à Meknès et Volubilis</li>
</ol>
<p>Notre <a href="/fr/tours/fes-guided-tour">visite guidée de Fès</a> vous fait découvrir la médina avec un guide local, la façon la plus simple de passer le premier jour.</p>`,
            },
            {
                id: 'day-trips',
                title: 'Excursions au départ de Fès',
                content: `<ul>
<li><strong>Meknès et Volubilis</strong> (1 heure environ) : la ville impériale de Moulay Ismaïl et les ruines romaines les mieux conservées du Maroc, avec des mosaïques encore en place.</li>
<li><strong>Chefchaouen</strong> (3 h 30 environ) : mieux en étape d’une nuit qu’en aller-retour. Voir notre <a href="/fr/blog/chefchaouen-travel-guide">guide de Chefchaouen</a>.</li>
<li><strong>Le Sahara :</strong> Merzouga est à 7 h 30 de route environ, prévoyez donc au moins deux nuits. Notre <a href="/fr/tours/merzouga-desert-tour">circuit dans le désert de Merzouga</a> et le <a href="/fr/transfers/fes-to-merzouga-transfer">transfert Fès–Merzouga</a> partent tous deux d’ici.</li>
</ul>`,
            },
            {
                id: 'getting-around',
                title: 'Venir à Fès et s’y déplacer',
                content: `<p><strong>Depuis l’aéroport :</strong> l’aéroport de Fès-Saïss est à 15 km, environ 25 minutes de route. Réservez un <a href="/fr/transfers/fes-airport-transfer">transfert aéroport à Fès</a> pour être accueilli à l’arrivée et accompagné à pied jusqu’à votre riad, souvent au bout d’une ruelle où aucune voiture ne passe.</p>
<p><strong>En train :</strong> Rabat est à 2 h 15 environ et Casablanca à 3 h 25 environ.</p>
<p><strong>En ville :</strong> la médina se visite uniquement à pied. Les petits taxis rouges circulent entre les portes, la gare et la ville nouvelle. Pour les excursions, un <a href="/fr/private-driver-fes">chauffeur privé à Fès</a> est la solution la plus simple, et le <a href="/fr/transfers/fes-to-chefchaouen-transfer">transfert Fès–Chefchaouen</a> couvre la route du nord.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand visiter Fès ?',
                content: `<p>Le printemps (mars à mai) et l’automne (septembre à novembre) sont idéaux. L’été atteint souvent 35 à 40 °C, et la médina garde la chaleur. L’hiver est frais et pluvieux, et les riads peuvent être froids la nuit.</p>`,
            },
            {
                id: 'tips',
                title: 'Conseils pratiques pour visiter Fès',
                content: faits([
                    ['Guides', 'passez par un guide officiel (il porte un badge). Les guides non officiels terminent souvent la balade dans la boutique de tapis d’un cousin.'],
                    ['Orientation', 'perdu ? Descendez pour rejoindre la rivière et le centre, ou montez pour retrouver les portes.'],
                    ['Vendredi', 'beaucoup de boutiques ferment autour de la prière de midi.'],
                    ['Espèces', 'prévoyez des petites coupures pour les entrées, les pourboires et la cuisine de rue.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Fès vaut-elle le détour ?', a: 'Oui. Fès el-Bali est l’une des villes médiévales les mieux conservées au monde, avec des quartiers d’artisans en activité, des médersas du XIVe siècle ouvertes à la visite et presque aucune voiture.' },
            { q: 'Combien de jours faut-il pour visiter Fès ?', a: 'Deux jours complets couvrent la médina et Fès el-Jdid. Ajoutez un troisième jour pour Meknès et Volubilis.' },
            { q: 'Faut-il un guide à Fès ?', a: 'Ce n’est pas obligatoire, mais un guide officiel pour la première demi-journée aide beaucoup. La médina compte des milliers de ruelles et peu de panneaux.' },
            { q: 'Peut-on visiter les tanneries de Fès gratuitement ?', a: 'Oui. On regarde la tannerie Chouara depuis les terrasses des maroquineries qui l’entourent. L’accès est gratuit, mais un petit pourboire ou un tour dans la boutique est attendu.' },
            { q: 'Les non-musulmans peuvent-ils entrer dans la Qaraouiyine ?', a: 'Non, mais on peut regarder la cour depuis les portes. La médersa Bou Inania est ouverte aux visiteurs non musulmans.' },
            { q: 'Quelle est la meilleure période pour visiter Fès ?', a: 'De mars à mai et de septembre à novembre. Les étés sont très chauds et les hivers froids et humides.' },
        ],
    },

    merzouga: {
        title: 'Visiter Merzouga : dunes, bivouacs et conseils pour 2026',
        seoTitle: 'Merzouga en 2026 : dunes, bivouacs et conseils | Mdina Tours',
        seoDesc: 'Visiter Merzouga en 2026 : dunes de l’Erg Chebbi, choix du bivouac, dromadaire, quoi emporter, saison et accès. Préparez votre nuit au désert.',
        date: 'December 15, 2026',
        relatedSlugs: ['fes-travel-guide', 'how-to-get-from-fes-to-merzouga', 'marrakech-travel-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Merzouga en bref',
                content: `<p>Merzouga est un petit village au bord de l’Erg Chebbi, la mer de sable que l’on imagine en pensant au Sahara : des dunes orange qui montent jusqu’à 150 mètres environ, des dromadaires, et plus d’étoiles que vous n’en avez jamais vu. On ne vient pas pour le village. On vient pour une ou deux nuits dans un bivouac. Ce guide pour visiter Merzouga explique quoi faire, comment choisir son campement, quoi emporter et comment y aller, car c’est loin de tout.</p>`
                    + faits([
                        ['Idéal pour', 'les dunes du Sahara, les balades à dromadaire, les étoiles, les bivouacs'],
                        ['Combien de temps', '1 nuit minimum, 2 nuits pour en profiter'],
                        ['Distance', 'environ 460 km depuis Fès et 560 km depuis Marrakech'],
                        ['Aéroport le plus proche', 'Errachidia, à 2 heures de route environ'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Merzouga',
                content: `
<h3>Balade à dromadaire dans l’Erg Chebbi</h3>
<p>L’arrivée classique se fait à dos de dromadaire : 1 h à 1 h 30 à travers les dunes jusqu’au campement, avec une arrivée calée sur le coucher du soleil. Les dromadaires ont leur avis sur tout, surtout sur vous, mais ils ont le pied sûr et deviennent étonnamment confortables une fois qu’on a appris à se pencher en arrière dans les descentes.</p>
${faits([
    ['Durée', '1 h à 1 h 30 dans chaque sens'],
    ['Conseil', 'si le dromadaire ne vous tente pas, la plupart des campements peuvent vous amener en 4x4.'],
])}
<h3>Coucher et lever du soleil sur les dunes</h3>
<p>Montez sur la grande dune la plus proche pour le coucher du soleil, puis mettez un réveil pour le lever. En vingt minutes environ, les dunes passent de l’or pâle à l’orange profond, et deux soirées ne se ressemblent jamais tout à fait. Grimper dans le sable mou est plus dur qu’il n’y paraît : allez-y doucement et prenez de l’eau.</p>
<h3>Une nuit en bivouac</h3>
<p>Le dîner est en général un tajine, suivi de percussions autour du feu, puis des étoiles. Sans pollution lumineuse, la Voie lactée se voit facilement par nuit claire.</p>
<h3>Sandboard et tours en 4x4</h3>
<p>La plupart des campements prêtent des planches de sandboard. Un tour en 4x4 autour des dunes s’arrête souvent chez une famille nomade, au lac saisonnier de Dayet Srji (où l’on voit parfois des flamants roses après la pluie) et dans d’anciennes zones minières.</p>
<h3>Le village de Khamlia</h3>
<p>À quelques kilomètres au sud de Merzouga, Khamlia abrite des musiciens gnaouas dont les familles venaient d’Afrique subsaharienne. Les visiteurs sont invités à s’asseoir et à écouter autour d’un thé ; une contribution est attendue.</p>
<h3>Rissani</h3>
<p>À une demi-heure au nord, le bourg de Rissani a un souk animé (bétail, dattes, épices) et le mausolée de Moulay Ali Chérif, ancêtre de la dynastie régnante. Les habitants vous parleront de la « pizza berbère », une galette farcie de viande épicée, d’oignons et d’œufs, cuite au feu de bois ; elle mérite d’être goûtée.</p>`,
            },
            {
                id: 'camps',
                title: 'Choisir son bivouac à Merzouga',
                content: `<p>Les campements vont de la tente simple à quelque chose de proche de l’hôtel. La plus grande différence, c’est la salle de bain.</p>`,
                table: {
                    headers: ['', 'Bivouac standard', 'Bivouac confort / luxe'],
                    rows: [
                        ['Tentes', 'Simples, espace partagé ou petites tentes privées', 'Tentes privées avec de vrais lits'],
                        ['Salle de bain', 'Toilettes et douches partagées', 'Salle de bain privée dans la tente'],
                        ['Électricité', 'Limitée, parfois uniquement solaire', 'Éclairage et prises pour recharger'],
                        ['Idéal pour', 'Petits budgets qui viennent surtout pour les dunes', 'Couples, familles et premier séjour dans le désert'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours à Merzouga ?',
                content: `<p>Une nuit suffit pour la balade à dromadaire, le coucher du soleil, le bivouac et le lever du soleil. Deux nuits permettent d’ajouter un tour en 4x4, Khamlia et Rissani sans courir. La route étant longue, la plupart des voyageurs combinent Merzouga avec un circuit de plusieurs jours.</p>
<ol>
<li><strong>Depuis Fès :</strong> départ le matin, arrivée en fin d’après-midi, dromadaire jusqu’au campement pour le coucher du soleil (environ 7 h 30 de route)</li>
<li><strong>Depuis Marrakech :</strong> étalez la route sur deux jours par les gorges du Dadès ou du Todra, puis une nuit dans le désert</li>
</ol>`,
            },
            {
                id: 'getting-around',
                title: 'Comment aller à Merzouga',
                content: `<p><strong>Depuis Fès :</strong> environ 460 km et 7 h 30 de route, à travers les forêts de cèdres du Moyen Atlas et la vallée du Ziz. Réservez un <a href="/fr/transfers/fes-to-merzouga-transfer">transfert Fès–Merzouga</a> ou lisez notre guide <a href="/fr/blog/how-to-get-from-fes-to-merzouga">pour aller de Fès à Merzouga</a>.</p>
<p><strong>Depuis Marrakech :</strong> 9 à 10 heures de conduite environ par le Haut Atlas, presque toujours réparties sur deux ou trois jours. Notre <a href="/fr/marrakech-to-merzouga-luxury-desert-trip">circuit de Marrakech à Merzouga dans le désert</a> fait exactement cela.</p>
<p><strong>En bus ou en avion :</strong> des bus de nuit partent de Fès et de Marrakech, et l’aéroport d’Errachidia est à 2 heures environ. Dans les deux cas, il faut quelqu’un pour vous récupérer à l’arrivée.</p>
<p>Vous préférez que tout soit organisé ? Notre <a href="/fr/tours/merzouga-desert-tour">circuit dans le désert de Merzouga</a> comprend la route, la balade à dromadaire et le bivouac.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand aller à Merzouga ?',
                content: `<p>La saison va d’octobre à avril. Les journées sont chaudes et agréables, mais les nuits peuvent approcher zéro degré en décembre et en janvier ; les bons campements fournissent d’épaisses couvertures. L’été dépasse régulièrement 45 °C, ce qui est rude même pour les dromadaires. Le printemps peut amener des tempêtes de sable.</p>`,
            },
            {
                id: 'tips',
                title: 'Que mettre dans son sac pour Merzouga',
                content: faits([
                    ['Chèche', 'un chèche contre le soleil et le sable. Vous en trouverez au village, et quelqu’un vous montrera comment le nouer.'],
                    ['Couche chaude', 'même après une journée brûlante, les nuits sont froides dans le désert.'],
                    ['Petit sac', 'laissez les grosses valises dans la voiture ou à l’hôtel : seul un petit sac monte sur le dromadaire.'],
                    ['Lampe frontale', 'pour aller aux toilettes la nuit.'],
                    ['Espèces', 'les distributeurs sont rares autour de Merzouga. Retirez des dirhams à Fès, Rissani ou Erfoud.'],
                    ['Lunettes de soleil et crème solaire', 'le sable réverbère le soleil.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Combien de nuits passer à Merzouga ?', a: 'Une nuit couvre la balade à dromadaire, le coucher du soleil, le bivouac et le lever du soleil. Deux nuits valent mieux si vous avez fait une longue route et voulez du temps pour un tour en 4x4 ou Khamlia.' },
            { q: 'Comment aller à Merzouga ?', a: 'Par la route. Comptez environ 7 h 30 depuis Fès, ou un voyage de deux à trois jours depuis Marrakech. Il existe aussi des bus de nuit et des vols vers Errachidia, mais il faut ensuite un transport.' },
            { q: 'Quelle est la meilleure période pour aller à Merzouga ?', a: 'D’octobre à avril. L’été est extrêmement chaud, souvent plus de 45 °C, et les nuits d’hiver peuvent frôler le zéro.' },
            { q: 'Merzouga, est-ce le vrai Sahara ?', a: 'Oui. L’Erg Chebbi fait partie du Sahara, et ses dunes atteignent environ 150 mètres. C’est la grande mer de sable la plus accessible du Maroc.' },
            { q: 'Faut-il monter à dromadaire pour rejoindre le campement ?', a: 'Non. La plupart des campements peuvent aussi vous emmener en 4x4, ce qui est pratique en cas de mal de dos ou de bagages lourds.' },
            { q: 'Fait-il froid la nuit dans le désert ?', a: 'Oui, surtout de novembre à février, quand les nuits peuvent approcher zéro degré. Prévoyez une couche chaude même si la journée a été brûlante.' },
        ],
    },

    agadir: {
        title: 'Que faire à Agadir : guide de voyage 2026',
        seoTitle: 'Que faire à Agadir en 2026 : sites et tarifs | Mdina Tours',
        seoDesc: 'Que faire à Agadir en 2026 : téléphérique et kasbah, souk El Had, excursions à Taghazout et Paradise Valley, transports. Préparez votre séjour.',
        date: 'December 15, 2026',
        relatedSlugs: ['marrakech-travel-guide', 'how-to-get-from-marrakech-to-agadir', 'agadir-airport-transfer-guide'],
        sections: [
            {
                id: 'intro',
                title: 'Agadir en bref',
                content: `<p>Agadir a été presque entièrement détruite par un tremblement de terre en 1960, puis reconstruite en station balnéaire moderne : n’y cherchez pas de médina ancienne. Attendez-vous plutôt à une longue baie de sable, une promenade en bord de mer, un temps doux presque toute l’année et des excursions faciles vers des villages de surf et des vallées de montagne. Que faire à Agadir une fois levé du transat ? Ce guide de voyage répond avec les sites, les prix et les moyens de se déplacer.</p>`
                    + faits([
                        ['Idéal pour', 'vacances à la plage, surf à proximité, soleil d’hiver'],
                        ['Combien de temps', '3 à 5 jours, davantage pour des vacances balnéaires'],
                        ['Accès', 'l’aéroport Al Massira est à 25 km environ du centre ; pas de train'],
                        ['Bon à savoir', 'Agadir est douce toute l’année, ce qui en fait une destination prisée pour fuir l’hiver'],
                    ]),
            },
            {
                id: 'things-to-do',
                title: 'Que faire à Agadir : les sites à voir',
                content: `
<h3>La plage et la promenade</h3>
<p>La baie d’Agadir est l’attraction principale : une large plage de sable, une mer plutôt calme pour l’Atlantique et une promenade bordée de cafés qui file de la marina vers le sud, le long des hôtels. Marchez-y en fin d’après-midi, quand toute la ville semble dehors.</p>
${faits([
    ['Tarif', 'gratuit ; transats loués à la journée'],
])}
<h3>La kasbah d’Agadir Oufella et le téléphérique</h3>
<p>Sur la colline au-dessus du port, la kasbah n’a survécu au séisme qu’à l’état de remparts, mais du sommet on voit toute la baie, le port et la ville. Sur le flanc, en dessous, les mots « Dieu, la Patrie, le Roi » sont inscrits en arabe et illuminés la nuit. Un téléphérique monte depuis la ville en six minutes environ.</p>
${faits([
    ['Durée', '1 h 30'],
    ['Tarif', 'téléphérique environ 130 MAD aller-retour pour les non-résidents ; l’entrée de la kasbah est un billet séparé'],
    ['Conseil', 'montez avant le coucher du soleil et redescendez de nuit pour les lumières de la baie.'],
])}
<h3>Souk El Had</h3>
<p>C’est l’un des plus grands marchés du Maroc, avec des milliers d’étals derrière ses murs : épices, huile d’argan, fruits, cuir, vêtements et articles ménagers. Il est plus animé et plus local que les boutiques de souvenirs du front de mer, et les prix sont meilleurs.</p>
${faits([
    ['Durée', '1 à 2 heures'],
    ['Tarif', 'gratuit'],
    ['Conseil', 'fermé le lundi. On marchande pour l’artisanat, moins pour l’alimentation.'],
])}
<h3>La marina d’Agadir</h3>
<p>La marina est le quartier chic de la ville, avec ses yachts, ses restaurants de poisson et ses sorties en bateau. Juste à côté, le port de pêche en activité a un marché au poisson animé où l’on choisit son poisson et le fait griller sur place.</p>
<h3>Médina Polizzi</h3>
<p>À 15 minutes au sud de la ville, cette « nouvelle médina » a été construite dans les années 1990 par un architecte italien selon des techniques traditionnelles. C’est une reconstitution, pas une vraie vieille ville, mais elle est bien faite, paisible et remplie d’ateliers d’artisans.</p>
<h3>Parc national de Souss-Massa</h3>
<p>Au sud d’Agadir, ce parc côtier est l’un des derniers endroits au monde où voir l’ibis chauve, une espèce menacée, ainsi que des flamants roses et d’autres oiseaux d’eau à l’embouchure de l’oued. Partez avec un guide local pour mettre les chances de votre côté.</p>`,
            },
            {
                id: 'fees',
                title: 'Tarifs et horaires (vérifiés en décembre 2026)',
                content: `<p>Les prix varient selon les sources et la saison. Vérifiez au guichet.</p>`,
                table: {
                    headers: enTetesTarifs,
                    rows: [
                        ['Plage et promenade', 'Gratuit', 'Toute la journée', 'À volonté'],
                        ['Téléphérique d’Oufella', '~130 MAD aller-retour', 'De la journée jusqu’en soirée', '1,5 h avec la kasbah'],
                        ['Kasbah d’Oufella', 'Billet séparé', '~10 h–19 h', '45 min'],
                        ['Souk El Had', 'Gratuit', 'Du mardi au dimanche, fermé le lundi', '1–2 h'],
                        ['Médina Polizzi', 'Petit droit d’entrée', 'En journée', '1 h'],
                    ],
                },
            },
            {
                id: 'itinerary',
                title: 'Combien de jours à Agadir ?',
                content: `<p>Deux jours suffisent pour la ville. La plupart des visiteurs restent plus longtemps pour la plage et se servent d’Agadir comme base pour des excursions.</p>
<ol>
<li><strong>Jour 1 :</strong> plage le matin, souk El Had après le déjeuner, téléphérique vers la kasbah au coucher du soleil</li>
<li><strong>Jour 2 :</strong> marina et port de pêche, médina Polizzi l’après-midi</li>
<li><strong>Jour 3 :</strong> Taghazout pour le surf, ou Paradise Valley</li>
</ol>`,
            },
            {
                id: 'day-trips',
                title: 'Excursions au départ d’Agadir',
                content: `<ul>
<li><strong>Taghazout</strong> (30 minutes environ au nord) : un village de surf avec des écoles pour tous les niveaux et des cafés décontractés.</li>
<li><strong>Paradise Valley</strong> (1 heure environ) : une gorge bordée de palmiers dans les contreforts de l’Atlas, avec des vasques naturelles pour se baigner.</li>
<li><strong>Taroudant</strong> (1 h 30 environ) : une ville de marché entourée de remparts, parfois surnommée « la petite Marrakech », avec bien moins de touristes.</li>
<li><strong>Marrakech</strong> (3 heures environ) : mieux en séjour qu’en aller-retour. Voir le <a href="/fr/transfers/marrakech-to-agadir-transfer">transfert Marrakech–Agadir</a> et notre <a href="/fr/blog/marrakech-travel-guide">guide de Marrakech</a>.</li>
</ul>`,
            },
            {
                id: 'getting-around',
                title: 'Venir à Agadir et s’y déplacer',
                content: `<p><strong>Depuis l’aéroport :</strong> l’aéroport Al Massira est à 25 km du centre, à 30 minutes de route environ. Réservez un <a href="/fr/transfers/agadir-airport-transfer">transfert aéroport à Agadir</a> ou fixez le prix du taxi avant de partir.</p>
<p><strong>Par la route :</strong> Agadir n’a pas de gare. Marrakech est à 3 heures environ par l’autoroute, et des bus desservent la plupart des villes.</p>
<p><strong>En ville :</strong> les petits taxis orange sont bon marché ; demandez le compteur. Pour Taghazout, Paradise Valley et Souss-Massa, un <a href="/fr/private-driver-agadir">chauffeur privé à Agadir</a> vous évite de chercher des taxis à l’aller comme au retour.</p>`,
            },
            {
                id: 'when-to-visit',
                title: 'Quand visiter Agadir ?',
                content: `<p>Agadir se visite toute l’année. L’hiver est la saison la plus prisée par les Européens en quête de soleil, et l’été reste chaud sans être écrasant grâce à l’océan, même si les excursions dans l’intérieur deviennent très chaudes. L’automne et l’hiver apportent les meilleures vagues à Taghazout.</p>`,
            },
            {
                id: 'tips',
                title: 'Conseils pratiques pour visiter Agadir',
                content: faits([
                    ['Baignade', 'l’Atlantique a de forts courants. Baignez-vous près des maîtres-nageurs et respectez les drapeaux.'],
                    ['Lundi', 'le souk El Had est fermé : prévoyez le marché un autre jour.'],
                    ['Tenue', 'le maillot de bain va très bien sur la plage ; couvrez-vous un peu en ville et au souk.'],
                    ['Huile d’argan', 'achetez-la en coopérative ou dans une boutique sérieuse ; les flacons bon marché sont souvent coupés.'],
                ]),
            },
        ],
        faqs: [
            { q: 'Agadir vaut-elle le détour ?', a: 'Oui, pour des vacances à la plage ou du soleil en hiver. La ville est moderne puisqu’elle a été reconstruite après le séisme de 1960, mais la plage, le belvédère de la kasbah, le souk El Had et les excursions alentour en font une bonne base.' },
            { q: 'Combien de jours faut-il à Agadir ?', a: 'Deux jours pour la ville. La plupart des gens restent 4 à 7 jours pour profiter de la plage et faire des excursions à Taghazout et Paradise Valley.' },
            { q: 'Peut-on surfer à Agadir ?', a: 'Les vagues sont à Taghazout et sur la côte voisine, à 30 minutes environ au nord, avec des écoles pour tous les niveaux. Les meilleures vagues arrivent en automne et en hiver.' },
            { q: 'Combien coûte le téléphérique d’Agadir ?', a: 'Environ 130 MAD aller-retour pour les non-résidents en 2026. L’entrée de la kasbah d’Oufella, au sommet, est un billet séparé.' },
            { q: 'Le souk El Had est-il ouvert tous les jours ?', a: 'Non. Le souk El Had est fermé le lundi et ouvert le reste de la semaine.' },
            { q: 'Y a-t-il un train pour Agadir ?', a: 'Non. Agadir n’a pas de voie ferrée. On y arrive en avion, en bus ou par la route depuis Marrakech en 3 heures environ.' },
        ],
    },
};
