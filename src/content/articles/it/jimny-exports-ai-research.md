---
title: "Reverse-Engineering the Suzuki Jimny’s Global Export Numbers (With a Little Help from AI)"
description: "An AI-assisted experiment estimates Japan near half of FY26 Jimny exports, then models the other markets with explicit assumptions and uncertainty."
publishedAt: "2026-12-12"
updatedAt: "2026-12-27"
type: experiment
tags: [ai-research, data-analysis, automotive, supply-chain, curiosity, experiments]
draft: false
cover: "/images/articles/jimny-exports-ai-research/jimny-five-door.webp"
coverAlt: "Blue five-door Suzuki Jimny viewed from the front, with both side doors visible."
---

*Five-door Suzuki Jimny photographed by Ethan Llamas, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Suzuki_Jimny_JC74_1.5_GLX_AllGrip_5dr_Celestial_Blue_Pearl_Metallic_01.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized and converted to WebP.*

## The observation

On Indian roads, the five-door Suzuki Jimny still feels like a niche sight to me. Its overseas story made me curious: how could a vehicle that seemed relatively uncommon at home have such a large international footprint?

Maruti Suzuki identifies **Gurugram, Haryana, as the exclusive manufacturing location for the five-door Jimny**. By October 2025, cumulative five-door exports had exceeded **100,000 units**, reaching more than 100 countries. [Maruti: Japan debut](https://www.marutisuzuki.com/corporate/media/press-releases/2025/january/made-in-india-jimny-5-door-debuts-in-japan), [Maruti: export milestone](https://www.marutisuzuki.com/corporate/media/press-releases/2025/october/maruti-suzuki-jimny-5-door-indias-top-4x4-suv-for-global-markets).

My starting material came from a Google AI conversation. I wanted an **approximate answer with an explainable method**, even if exact country dispatch figures were unavailable.

The revised calculation points to **about 39,400 Japanese registrations attributable to the five-door as a working proxy**. Against reported FY26 Jimny exports of 72,209, that is equivalent to **about 55%**. With an illustrative allowance for shipment timing, my Japan dispatch scenario is **roughly 36,400–42,400 vehicles, or 50–59%**. This is conditional on the assumptions below, not an official country export total.

The other markets require stronger assumptions. I show their approximate allocations separately so the numerical answer remains useful without presenting every number as equally well established.

*Research checked on 12 December 2026. FY26 means 1 April 2025–31 March 2026; calendar 2025 means 1 January–31 December 2025.*

## The question and the prompt progression

I wanted to know how many Indian-built Jimnys went to Japan, how the remaining exports might be distributed, and whether AI could help reconstruct an answer from scattered records.

These are the four prompts preserved from my research conversation:

> **Prompt 1:** “suzuki jimny export markets”

This established the international footprint and located the manufacturer's export milestone.

> **Prompt 2:** “Numbers for top 5 countries”

Maruti names Japan, Mexico, Australia, South Africa and Chile as five leading Jimny export countries in its October 2025 announcement. It does not supply individual volumes or explicitly number their ranks. I use these as five important markets without forcing their FY26 estimates into that sequence.

> **Prompt 3:** “That's what will give numbers. Local sales”

This changed the search from what left India to what destination markets recorded: JAIA in Japan, VFACTS in Australia, INEGI in Mexico, naamsa-related reporting in South Africa and ANAC in Chile.

> **Prompt 4:** “You can take japan and India export figures, japan and india production figures, their import figures and then get numbers”

The manufacturing constraint helped: Japan does not manufacture the five-door. The next task was to identify a reasonable model proxy and allow for the gap between exports and registrations. That produces a working estimate; it does not make the two records identical.

## Anchor the global total

Business and automotive reporting gives **72,209 Jimny export dispatches in FY26**, placing it second among India's exported passenger-vehicle models behind Fronx. I use that reported figure as the denominator. I have not independently obtained the primary model-level dispatch table, so this is not a separately audited five-door-only total. [New Indian Express](https://www.newindianexpress.com/amp/story/business/2026/May/07/fronx-jimny-top-indias-car-exports-in-fy26-maruti-accounts-for-half-of-total-shipments), [Financial Express](https://www.financialexpress.com/auto/car-news/new-high-for-india-made-car-exports/4289263/lite/).

Maruti's own FY26 announcement confirms over 4.47 lakh exports across its portfolio and includes Jimny among its leading exported models, but does not publish its destination split. [Maruti: FY26 exports](https://www.marutisuzuki.com/corporate/media/press-releases/2026/april/maruti-suzuki-exports-surge-over-34-to-reach-an-all-time-high-of-4-47-lakh-vehicles-in-fy-2025-26).

## What Suzuki calls the Jimny in each market

The India-built five-door is sold under different names. These are the names Suzuki and its distributors use in the five markets covered here.

| Market | Three-door | Five-door |
| --- | --- | --- |
| [Japan](https://www.suzuki.co.jp/release/a/2025/0130/pdf/press_information.pdf#page=14) | Jimny (660 cc kei) and Jimny Sierra (1.5 L) | Jimny Nomade |
| [Mexico](https://www.suzukislp.com.mx/) | Jimny 3-Door | Jimny 5-Door |
| [Australia](https://www.suzuki.com.au/vehicles/4x4/jimny/specifications/) | Jimny and Jimny Lite | Jimny XL |
| [South Africa](https://www.suzukiauto.co.za/cars/jimny-5-door) | Jimny / Jimny 3-door | Jimny 5 Door |
| [Chile](https://www.suzuki.cl/media/3obetpmf/suzuki_nueva-jimny-3pplus5p_ficha-tecnica_web.pdf) | Jimny 3 Puertas | Jimny 5 Puertas |

One naming trap: **XL** means the five-door in Australia, but in [Japan](https://www.suzuki.co.jp/release/a/2025/1015/) it is a trim of the three-door kei Jimny. For the export estimate, I use door count and manufacturing origin wherever the records provide them. A sales row that just says “Jimny” may combine variants.

## Japan: a classification clue becomes an estimate

Suzuki sells three Jimny variants in Japan. Which one a report counts matters for the export estimate.

| Variant sold in Japan | Engine | Doors | Built in |
| --- | --- | ---: | --- |
| Jimny (kei) | 660 cc turbo | 3 | Kosai, Japan |
| Jimny Sierra | 1.5 L | 3 | Kosai, Japan |
| Jimny Nomade | 1.5 L | 5 | Gurugram, India |

[Suzuki: specifications for Jimny and Sierra](https://www.suzuki.co.jp/release/a/2025/1015/), [Suzuki: Nomade specifications and production origins](https://www.suzuki.co.jp/release/a/2025/0130/pdf/press_information.pdf#page=14).

The [Japan Automobile Dealers Association](https://www.jada.or.jp/files/libs/7919/202612031035378284.pdf) groups the Sierra and Nomade under one “Jimny” nameplate and excludes kei cars. A [separate kei sales series](https://www.zenkeijikyo.or.jp/statistics/tushokaku-12926) counts the 660 cc Jimny. Only the Nomade belongs in this estimate of India's five-door exports, so the combined Sierra–Nomade figure cannot be used on its own.

Suzuki announced the Nomade on **30 January 2025**, with Japanese sales launching on **3 April 2025**. The distinction matters when selecting the reporting period. [Suzuki launch announcement](https://www.globalsuzuki.com/globalnews/2025/0130.html).

JAIA's monthly reports divide Suzuki imported passenger-car registrations into **ordinary** and **small** vehicle classes. These are class totals, not rows explicitly named Jimny Nomade. However, there is a reason to investigate the small-car column as a proxy:

- Nomade is 1,645 mm wide, whereas Fronx is 1,765 mm wide and e Vitara is 1,800 mm wide. The latter two exceed the small-car class's 1,700 mm width limit. [Nomade specifications](https://www.suzuki.co.jp/car/accessory/webbook/jimny_nomade/data/all_page.pdf), [Fronx specifications](https://www.suzuki.co.jp/car/fronx/asset/pdf/detail/detail.pdf), [e Vitara specifications](https://www.suzuki.co.jp/suzuki_digital_library/1_auto/evitara.html), [vehicle classifications](https://www.airia.or.jp/info/system/02.html).
- Japanese automotive publication Best Car explicitly attributes September's 3,999, October's 4,240 and January–March's 5,254, 5,256 and 5,388 registrations to Nomade. These match JAIA's Suzuki small-car column, corroborating the attribution for those months. [Best Car, 7 May 2026](https://bestcarweb.jp/feature/column/1507948).

My **working assumption** is that this column predominantly represents Nomade throughout FY26. Other or parallel Suzuki small-car imports could contaminate it; a model-level record would resolve that uncertainty. I do not assign Suzuki's entire imported-car total to Jimny.

I checked all twelve monthly JAIA reports:

| Period | Monthly Suzuki small-class registrations used as the Nomade proxy | Subtotal |
| --- | --- | ---: |
| Apr–Sep 2025 | 2,524 + 1,779 + 2,787 + 1,622 + 72 + 3,999 | 12,783 |
| Oct–Dec 2025 | 4,240 + 3,049 + 3,462 | 10,751 |
| Jan–Mar 2026 | 5,254 + 5,256 + 5,388 | 15,898 |
| **FY26** | **Sum of the twelve class figures** | **39,432** |

Primary monthly reports, page 4: [Apr](https://www.jaia-jp.org/cms/wp-content/uploads/202504NewCarNews.pdf), [May](https://www.jaia-jp.org/cms/wp-content/uploads/202505NewCarNews.pdf), [Jun](https://www.jaia-jp.org/cms/wp-content/uploads/202506NewCarNews.pdf), [Jul](https://www.jaia-jp.org/cms/wp-content/uploads/202507NewCarNews.pdf), [Aug](https://www.jaia-jp.org/cms/wp-content/uploads/202508NewCarNews.pdf), [Sep](https://www.jaia-jp.org/cms/wp-content/uploads/202509NewCarNews.pdf), [Oct](https://www.jaia-jp.org/cms/wp-content/uploads/202510NewCarNews.pdf), [Nov](https://www.jaia-jp.org/cms/wp-content/uploads/202511NewCarNews.pdf), [Dec](https://www.jaia-jp.org/cms/wp-content/uploads/202512NewCarNews.pdf), [Jan](https://www.jaia-jp.org/cms/wp-content/uploads/202601NewCarNews.pdf), [Feb](https://www.jaia-jp.org/cms/wp-content/uploads/202602NewCarNews.pdf), [Mar](https://www.jaia-jp.org/cms/wp-content/uploads/202603NewCarNews.pdf).

This corrects a shortcut in the Google AI draft: October–December was estimated at about 13,000. The reports give **10,751**, bringing the annual proxy to **39,432**, rather than about 41,500.

### From registrations to approximate shipments

The baseline calculation is **39,432 ÷ 72,209 = 54.6%**. It compares a registration proxy with a dispatch total. It becomes a shipment-share estimate only if the model attribution holds and the net change in Japanese stock and vehicles in transit is small.

To show sensitivity, I allow an **illustrative net stock-and-transit adjustment of ±3,000 vehicles**, close to one month at the annual average registration pace. This gives **36,432–42,432 vehicles**, or **50.5–58.8%**. The adjustment is an assumption, not measured inventory data or a statistical confidence bound. Larger stock changes or material numbers of other models in the proxy could put the result outside this range.

The useful approximate conclusion is: **Japan appears to account for roughly half of FY26 Jimny exports, with a working centre near 55%.** The corresponding rest-of-world pool is about **32,800 vehicles** at the baseline, or **29,800–35,800** under that timing assumption.

![Japan's registration-based estimate is equivalent to 54.6% of reported FY26 exports, with a conditional timing range of 50.5–58.8%; the rest of the world is the residual.](/images/articles/jimny-exports-ai-research/japan-export-estimate.svg)

*This is a conditional registration-based shipment scenario, not an official destination breakdown. The range assumes the class-to-Nomade attribution and a ±3,000 timing adjustment. The rest-of-world range moves in the opposite direction.*

## Australia: classify the three-door and five-door first

Australia needs a different filter from Japan. Both Jimny body styles are imported, but **only the India-built five-door Jimny XL belongs in this five-door export estimate**.

| Australian version | Doors | Wheelbase | Manufacturing origin for the Australian versions discussed | Treatment in this estimate |
| --- | ---: | ---: | --- | --- |
| Jimny / Jimny Lite and three-door editions | 3 | 2,250 mm | Japan | Exclude from Indian five-door volume |
| Jimny XL | 5 | 2,590 mm | India | Include as the relevant five-door version |

Suzuki Australia's own specification table distinguishes the three-door versions from the five-door XL and gives the wheelbases above. Both are 1,645 mm wide, so **the width-based classification clue used in Japan does not separate Australia's two body styles**. The useful distinction here is doors and manufacturing origin. [Suzuki Australia specifications](https://www.suzuki.com.au/vehicles/4x4/jimny/specifications/), [Australian-market manufacturing origins](https://www.carexpert.com.au/car-reviews/2024-suzuki-jimny-xl-review).

The reported **7,027 Australian Jimny sales in calendar 2025 combines the nameplate**; it does not give a verified XL-only split.

**The roughly 50:50 mix has support from Suzuki Australia commentary reported in 2024, as well as independent analysis.** In a **4 June 2024 CarExpert interview**, Michael Pachota, general manager of Suzuki Australia's automotive division, described the Jimny and Jimny XL mix as around 50:50. This is direct reporting of a named company representative's commentary, rather than an anonymous assumption. [CarExpert interview](https://www.carexpert.com.au/car-news/the-latest-on-suzuki-jimny-wait-times-in-australia-2).

The **5 December 2024 Team-BHP post #26** also relays a report attributing approximately equal demand for the Japanese three-door and Indian five-door to Suzuki Australia. It provided a useful lead for tracing the claim. [Team-BHP Australia thread](https://www.team-bhp.com/forum/international-automotive-scene/262795-made-india-maruti-jimny-fronx-headed-australia-2.html).

Separately, Team Ghetto Racing estimates a similar mix from VIN and registration data. This is enthusiast analysis and offers corroboration. **Neither the 2024 company commentary nor that independent analysis establishes an audited calendar-2025 or FY26 split**: demand, orders, registrations and export dispatches can differ. [Australian Jimny history: sales figures](https://teamghettoracing.com/vehicles/cars/2019-jimny-jb74w/history/gen4/), [VIN-data methodology](https://teamghettoracing.com/vehicles/cars/2019-jimny-jb74w/buying/vins/).

I therefore use **50% as Australia's working five-door share**, informed by the company commentary and independent analysis. The stronger input is now BITRE's **4,964 type-approval Jimny entries for April 2025–March 2026**, matching India's FY26 period. This is the **“Last 12 months”** figure in the March 2026 report, not its 1,914 calendar-year-to-date figure. [BITRE March 2026, Table 12, PDF page 25](https://www.bitre.gov.au/sites/default/files/documents/BITRE-RVSA-Statistics-Mar-2026.pdf#page=25).

Applying the approximate mix gives **4,964 × 50% = 2,482**, rounded to **about 2,500 India-built five-door Jimnys**, equivalent to **3.4% of reported Indian FY26 Jimny exports**. This replaces the earlier ~3,500 baseline based on calendar-2025 sales. The period now matches, while the measurement remains regulatory entries rather than Indian dispatches.

| Assumed five-door XL share | Approximate XL component of 4,964 FY26 regulatory entries |
| --- | ---: |
| 40% — lower-share sensitivity | ~2,000 |
| **50% — working assumption informed by company commentary and independent analysis** | **~2,500** |
| 60% — higher-share sensitivity | ~3,000 |

The **40–60% mix range is an illustrative assumption, not a measured FY26 split or confidence interval**. Its ~2,000–3,000 span excludes any additional dispatch-to-entry timing adjustment. Vehicles can leave India in one fiscal year and enter the Australian register in another, so actual Indian FY26 shipments could fall outside this span. The 2024 demand commentary also need not describe FY26 regulatory entries exactly.

Two supply interruptions also complicate the mix: the three-door model's 2025 safety-rule transition left existing stock available for sale, while the XL had a separate stop-sale in July–August 2025. Neither event establishes the annual body-style split on its own. [Model-supply context](https://www.carexpert.com.au/car-news/suzuki-jimny-stop-sale-lifted-australian-deliveries-resume).

I also checked whether Japan's three-door exports could isolate the Australian mix. Suzuki's public export release gives an all-model total, while the JAMA export selector separates vehicle categories rather than identifying Jimny. Neither checked source supplied the Jimny-specific Japan-to-Australia dispatch series needed for that subtraction. [Suzuki export release](https://www.globalsuzuki.com/globalnews/2026/0129.html), [JAMA export categories](https://jamaserv.jama.or.jp/newdb/exp4/exp4TpMkEntry.html).

Using FY26 regulatory entries removes the previous calendar-year mismatch for Australia. It does not remove uncertainty about body-style mix, manufacturing attribution or dispatch-to-entry timing. The estimate is a conditional India-built allocation proxy, not a verified customs import or country dispatch count.

### A second Australian clue: regulatory entries versus sales

Following the initial research, I found another useful series: Australia's government records of vehicles entered on the **Register of Approved Vehicles (RAV)**. This gives me a supply-side indicator alongside sales, even though it cannot separate the Indian five-door from the Japanese three-door.

| Australian Jimny measure | Jan–Nov 2025 | Jan–Nov 2026 | Change |
| --- | ---: | ---: | ---: |
| Type-approval RAV entries | 6,627 | 6,973 | **+5.2%** |
| New-vehicle sales, combined nameplate | 6,731 | 6,530 | **−3.0%** |

The regulatory figures come from BITRE's model tables: [November 2025, PDF page 26](https://www.bitre.gov.au/sites/default/files/documents/BITRE-RVSA-Statistics-Nov-2025.pdf#page=26) and [November 2026, PDF page 29](https://www.bitre.gov.au/sites/default/files/documents/Road%20vehicle%20entry%20and%20recall%20statistics-Nov.pdf#page=29). Sales are from the [CarExpert Atlas, using VFACTS data supplied by FCAI](https://atlas.carexpert.com.au/make/suzuki/jimny). The changes use the same January–November window in both years.

For full calendar 2025, BITRE records **7,116 entries**, alongside the **7,027 sales** used above. In November alone, entries increased from **126 to 386** year on year—just over threefold. [BITRE December 2025, PDF page 26](https://www.bitre.gov.au/sites/default/files/documents/bitre-rvsa-statistics-dec-2025.pdf#page=26).

More Jimnys were entered on the regulatory register through November 2026 despite slightly lower reported sales. **These are regulatory entries, not customs imports, export dispatches or an India/Japan split.** BITRE says RAV entry does not establish whether or when a vehicle will be sold; the model tables cover type approvals and exclude concessional approvals and second-stage manufacture. The difference between entries and sales therefore cannot be treated as a measured inventory change.

This later calendar-period comparison provides context; the refined FY26 allocation above uses the separate April 2025–March 2026 regulatory-entry total. Neither series independently verifies the working 50:50 body-style assumption. The November 2026 BITRE release was added after the initial research; the [release index](https://www.bitre.gov.au/resource/roads-vehicles/road-vehicle-entry-and-recall-statistics) lists it as 23 December 2026.

## Approximate allocations for the other markets

Local nameplate totals provide scale, even when they combine three- and five-door vehicles. For calendar 2025:

| Market | All-Jimny local sales | Source and limitation |
| --- | ---: | --- |
| Mexico | 7,994 | [INEGI-derived compilation](https://cuantocostaba.com/suzuki/jimny/2025/); secondary source, no reliable five-door split |
| Australia | 7,027 | [VFACTS-based full-year reporting](https://drivingenthusiast.com.au/2026/01/vfacts-december-2025-new-car-sales-results-for-australia/); combined nameplate |
| South Africa | 3,526 | [Cars.co.za annual model-sales reporting](https://www.cars.co.za/motoring-news/south-africas-best-selling-ladder-frame-suvs-in-2025/332861/); explicitly both body styles |
| Chile | 3,011 | [ANAC December 2025 model ranking, page 15](https://www.anac.cl/wp-content/uploads/2026/01/12-ANAC-Mercado-Automotor-Diciembre-2025.pdf); nameplate, not verified five-door-only sales |

These are **calendar-year sales inputs**, not FY26 export measurements. I found no evidence establishing the earlier draft's “65–75% five-door share” as an industry statistic. Australia also sold existing three-door stock during its model transition, so a supply pause does not establish a clean body-style split. [Australia supply context](https://www.carexpert.com.au/car-news/suzuki-jimny-stop-sale-lifted-australian-deliveries-resume).

### Chile: align the registrations, then estimate the body-style mix

ANAC's Registro Civil-based model tables give **3,011 Jimny registrations in calendar 2025**, **716 in January–March 2025**, and **692 in January–March 2026**. The April 2025–March 2026 total is therefore **3,011 − 716 + 692 = 2,987**, combining both body styles. The nameplate input now matches FY26. [ANAC December 2025](https://www.anac.cl/wp-content/uploads/2026/01/12-ANAC-Mercado-Automotor-Diciembre-2025.pdf#page=15), [ANAC March 2025](https://www.anac.cl/wp-content/uploads/2025/04/03-ANAC-Mercado-Automotor-Marzo-2025.pdf#page=15), [ANAC March 2026](https://www.anac.cl/wp-content/uploads/2026/04/03-ANAC-Mercado-Automotor-Marzo-2026.pdf#page=15).

A July 2026 Autocosmos report says cumulative five-door sales over its commercial life were nearly three times those of the three-door. I use this as a reason for a **working 75% five-door share**, replacing the generic 65% assumption. The report is secondary evidence covering a longer period, including months after FY26; it is not a measured FY26 split. [Autocosmos, 10 July 2026](https://noticias.autocosmos.cl/2026/07/10/suzuki-ajusta-su-oferta-de-modelos-en-chile-en-virtud-de-la-normativa-de-emisiones).

The calculation becomes **2,987 × 75% = 2,240.25**, or **about 2,200 India-built five-doors, equivalent to 3.1% of reported Indian FY26 exports**. An illustrative **65–80%** mix gives roughly **1,900–2,400**. This span varies the mix only: it excludes unmeasured shipment-to-registration timing and stock changes. The same reporting also describes an emissions-related pre-registration deadline in January 2026, a further reason registrations may not track customer deliveries or Indian dispatches month by month.

### South Africa: better evidence for the share, with the period gap still open

In a **30 January 2025** review, Double Apex reports **3,613 five-doors versus 901 three-doors since the five-door's introduction**, explicitly attributing the figures to Suzuki Auto South Africa. That is **3,613 ÷ 4,514 ≈ 80%**. This company-supplied historical split is a stronger basis than my previous generic 65%, but it predates FY26 and does not establish its actual mix. [Double Apex: Suzuki Jimny GLX Five-Door Manual Driven](https://doubleapex.co.za/suzuki-jimny-glx-five-door-manual-driven/).

I apply **80% to the existing 3,526 calendar-2025 nameplate sales**, giving **2,820.8**, or **about 2,800 five-doors and 3.9% of the reported Indian export total**. This is still a calendar-sales-based allocation scenario: I have not verified the complete April 2025–March 2026 Jimny total. It must not be described as an observed FY26 South African import count.

For sensitivity, I choose a **70–90%** five-door share and retain the illustrative **0.85–1.15** period-and-stock multiplier. This produces roughly **2,100–3,600 vehicles**. Neither range is measured inventory data or a confidence interval; the historical mix and the target-year period can both differ.

### A transparent allocation scenario

**Only Japan has a model-attribution argument tied to monthly import registrations. The four allocations below are illustrative scenarios, not independently established country export estimates.** They answer “what would the split look like under these assumptions?”

The central scenario uses **50% of 4,964 FY26 regulatory entries for Australia**, **75% of 2,987 FY26 registrations for Chile**, **80% of 3,526 calendar-2025 sales for South Africa**, and an illustrative **65% of 7,994 calendar-2025 sales for Mexico**. Australia and Chile now match the FY26 reporting period; Mexico and South Africa retain calendar-year inputs. The latter two allocations therefore still assume unchanged scale between the periods.

**Formula:** country central scenario = the stated all-Jimny input × the assumed five-door share. Japan uses the separate JAIA method. The period-and-stock multiplier is 1.0 at the centre. Sensitivity uses Mexico's 50–80% share and 0.85–1.15 multiplier; South Africa's 70–90% share and 0.85–1.15 multiplier; Australia's 40–60% share only; and Chile's 65–80% share only. These assumptions are not verified target-year body-style shares or measured timing adjustments. Other destinations are the residual against 72,209.

| Destination | Central scenario, vehicles (rounded) | Share of reported total | Sensitivity span, vehicles (rounded) | Basis |
| --- | ---: | ---: | ---: | --- |
| Japan | **39,400** | **54.6%** | **36,400–42,400** | Registration proxy and assumed timing adjustment |
| Mexico | ~5,200 | 7.2% | ~3,400–7,400 | Sales × assumed body-style and timing factors |
| Australia | **~2,500** | **3.4%** | ~2,000–3,000 | FY26 regulatory entries × 50%; sensitivity varies mix only |
| South Africa | **~2,800** | **3.9%** | ~2,100–3,600 | Calendar-2025 sales × historical 80% mix; period and stock assumptions |
| Chile | **~2,200** | **3.1%** | ~1,900–2,400 | FY26 registrations × assumed 75% mix; sensitivity varies mix only |
| All other destinations | **~20,000** | **27.7%** | ~13,400–26,400 | Residual, not independently measured |

The revised central residual is **72,209 − 39,432 − 5,196.10 − 2,482 − 2,820.80 − 2,240.25 = 20,037.85**, or **about 20,000 vehicles and 27.7%**. The higher Chile and South Africa allocations reduce the residual. Japan's estimate and the Japan-versus-rest chart are unchanged.

*Australia's and Chile's sensitivity spans cover assumed body-style mix only; their unmeasured dispatch-to-entry or registration timing uncertainty also carries into the residual. Percentages use unrounded calculations; rounded vehicle figures need not add exactly to 72,209. Sensitivity endpoints are calculated before rounding. These are conditional spans, not confidence intervals, and do not prove a rank order. The residual's minimum uses all five named markets at their maximum assumptions, and vice versa; the ranges cannot be added independently.*

This gives a reproducible numerical picture while exposing its weakest inputs. Japan's conclusion is better supported than the four assumed body-style allocations. Changing those assumptions can materially move the residual without changing the evidence for Japan. I have therefore charted only Japan versus the rest, rather than giving the speculative four-country split the appearance of a measured pie chart.

## What I learned

The useful result is more than “we could find nothing.” **A registration-based reconstruction puts Japan near 39,400 vehicles, equivalent to about 55% of reported FY26 exports.** A conditional shipment scenario of roughly 36,400–42,400 makes timing uncertainty visible. The remaining countries can be explored through an explicit allocation model, with lower confidence.

The manufacturing story also remains compelling: a five-door model made in Gurugram serves more than 100 countries. Exports plus domestic wholesales measure dispatches; they do not independently establish production without a manufacturer-stock adjustment. I did not need an invented plant-output total to calculate the export residual.

For me, this is the value of iterative prompting. The questions moved the investigation from corporate disclosures to local records, then to manufacturing boundaries and vehicle classifications. Checking the monthly figures improved the approximation; spelling out the assumptions made it usable without pretending to have Maruti's internal destination ledger.

*Revision note: Australia uses FY26 regulatory entries × an assumed 50% share (~2,500; 3.4%). Chile now uses FY26 registrations × an assumed 75% share (~2,200; 3.1%). South Africa uses calendar-2025 sales × a historically supported 80% share (~2,800; 3.9%); its FY26 period total remains unverified. The residual and sensitivity endpoints have been recalculated. All allocations retain the stated proxy, body-style and dispatch-timing uncertainties.*

## Sources and methodology

Sources were checked on 12 December 2026. Manufacturer and association records supply the published inputs; the allocation formulas, inventory allowances and sensitivity spans are this article's modelling choices. Secondary sources are identified below and should not be read as official destination-dispatch data.

### Manufacturer, association and classification sources

- [Maruti: Japan debut](https://www.marutisuzuki.com/corporate/media/press-releases/2025/january/made-in-india-jimny-5-door-debuts-in-japan)
- [Maruti: export milestone](https://www.marutisuzuki.com/corporate/media/press-releases/2025/october/maruti-suzuki-jimny-5-door-indias-top-4x4-suv-for-global-markets)
- [Maruti: FY26 exports](https://www.marutisuzuki.com/corporate/media/press-releases/2026/april/maruti-suzuki-exports-surge-over-34-to-reach-an-all-time-high-of-4-47-lakh-vehicles-in-fy-2025-26)
- [Suzuki launch announcement](https://www.globalsuzuki.com/globalnews/2025/0130.html)
- [Nomade specifications](https://www.suzuki.co.jp/car/accessory/webbook/jimny_nomade/data/all_page.pdf)
- [Fronx specifications](https://www.suzuki.co.jp/car/fronx/asset/pdf/detail/detail.pdf)
- [e Vitara specifications](https://www.suzuki.co.jp/suzuki_digital_library/1_auto/evitara.html)
- [vehicle classifications](https://www.airia.or.jp/info/system/02.html)
- [Suzuki Australia specifications](https://www.suzuki.com.au/vehicles/4x4/jimny/specifications/)
- [Suzuki export release](https://www.globalsuzuki.com/globalnews/2026/0129.html)
- [JAMA export categories](https://jamaserv.jama.or.jp/newdb/exp4/exp4TpMkEntry.html)
- [ANAC December 2025 model ranking, page 15](https://www.anac.cl/wp-content/uploads/2026/01/12-ANAC-Mercado-Automotor-Diciembre-2025.pdf)

### JAIA monthly registration reports

Each linked report's Japanese-manufacturer passenger-car table on page 4 supplies the Suzuki small-class figure used in the Japan proxy. The columns classify registrations, rather than publishing a Jimny-only shipment count.

- [Apr](https://www.jaia-jp.org/cms/wp-content/uploads/202504NewCarNews.pdf)
- [May](https://www.jaia-jp.org/cms/wp-content/uploads/202505NewCarNews.pdf)
- [Jun](https://www.jaia-jp.org/cms/wp-content/uploads/202506NewCarNews.pdf)
- [Jul](https://www.jaia-jp.org/cms/wp-content/uploads/202507NewCarNews.pdf)
- [Aug](https://www.jaia-jp.org/cms/wp-content/uploads/202508NewCarNews.pdf)
- [Sep](https://www.jaia-jp.org/cms/wp-content/uploads/202509NewCarNews.pdf)
- [Oct](https://www.jaia-jp.org/cms/wp-content/uploads/202510NewCarNews.pdf)
- [Nov](https://www.jaia-jp.org/cms/wp-content/uploads/202511NewCarNews.pdf)
- [Dec](https://www.jaia-jp.org/cms/wp-content/uploads/202512NewCarNews.pdf)
- [Jan](https://www.jaia-jp.org/cms/wp-content/uploads/202601NewCarNews.pdf)
- [Feb](https://www.jaia-jp.org/cms/wp-content/uploads/202602NewCarNews.pdf)
- [Mar](https://www.jaia-jp.org/cms/wp-content/uploads/202603NewCarNews.pdf)

### Industry reporting and independent analysis

CarExpert's June 2024 interview directly reports a named Suzuki Australia representative's approximate mix. The Team-BHP post is a secondary lead to related reporting. Team Ghetto Racing provides separate enthusiast analysis and VIN methodology. These support the working 50:50 assumption, but do not establish an audited FY26 export split.

- [New Indian Express](https://www.newindianexpress.com/amp/story/business/2026/May/07/fronx-jimny-top-indias-car-exports-in-fy26-maruti-accounts-for-half-of-total-shipments)
- [Financial Express](https://www.financialexpress.com/auto/car-news/new-high-for-india-made-car-exports/4289263/lite/)
- [Best Car, 7 May 2026](https://bestcarweb.jp/feature/column/1507948)
- [Australian-market manufacturing origins](https://www.carexpert.com.au/car-reviews/2024-suzuki-jimny-xl-review)
- [CarExpert interview with Michael Pachota, 4 June 2024](https://www.carexpert.com.au/car-news/the-latest-on-suzuki-jimny-wait-times-in-australia-2)
- [Team-BHP Australia thread, 5 December 2024 post #26](https://www.team-bhp.com/forum/international-automotive-scene/262795-made-india-maruti-jimny-fronx-headed-australia-2.html)
- [Australian Jimny history: sales figures](https://teamghettoracing.com/vehicles/cars/2019-jimny-jb74w/history/gen4/)
- [VIN-data methodology](https://teamghettoracing.com/vehicles/cars/2019-jimny-jb74w/buying/vins/)
- [Model-supply context](https://www.carexpert.com.au/car-news/suzuki-jimny-stop-sale-lifted-australian-deliveries-resume)
- [INEGI-derived compilation](https://cuantocostaba.com/suzuki/jimny/2025/)
- [VFACTS-based full-year reporting](https://drivingenthusiast.com.au/2026/01/vfacts-december-2025-new-car-sales-results-for-australia/)
- [Cars.co.za annual model-sales reporting](https://www.cars.co.za/motoring-news/south-africas-best-selling-ladder-frame-suvs-in-2025/332861/)

### Additional Australia regulatory and sales sources

- [BITRE March 2026, Table 12, PDF page 25: 4,964 Jimny entries over the last 12 months](https://www.bitre.gov.au/sites/default/files/documents/BITRE-RVSA-Statistics-Mar-2026.pdf#page=25)

This follow-up was checked on 27 December 2026, after the initial research date above. The 2025 January–November sales comparison uses 7,027 full-year sales less 296 December sales, giving 6,731; the monthly series is also available in the linked Team Ghetto Racing sales history.

- [BITRE release index and reporting scope](https://www.bitre.gov.au/resource/roads-vehicles/road-vehicle-entry-and-recall-statistics)
- [BITRE November 2025 model entries, PDF page 26](https://www.bitre.gov.au/sites/default/files/documents/BITRE-RVSA-Statistics-Nov-2025.pdf#page=26)
- [BITRE December 2025 model entries, PDF page 26](https://www.bitre.gov.au/sites/default/files/documents/bitre-rvsa-statistics-dec-2025.pdf#page=26)
- [BITRE November 2026 model entries, PDF page 29](https://www.bitre.gov.au/sites/default/files/documents/Road%20vehicle%20entry%20and%20recall%20statistics-Nov.pdf#page=29)
- [CarExpert Atlas: Suzuki Jimny sales, latest dataset November 2026](https://atlas.carexpert.com.au/make/suzuki/jimny)

### Chile and South Africa refinement sources

These follow-up calculations were checked on 27 December 2026. ANAC supplies the registration inputs; Autocosmos provides the longer-period Chilean mix clue. Double Apex directly attributes its historical South African split to Suzuki Auto SA. Applying either mix to the target period remains this article's assumption.

- [ANAC December 2025, model ranking, PDF page 15](https://www.anac.cl/wp-content/uploads/2026/01/12-ANAC-Mercado-Automotor-Diciembre-2025.pdf#page=15)
- [ANAC March 2025, model ranking, PDF page 15](https://www.anac.cl/wp-content/uploads/2025/04/03-ANAC-Mercado-Automotor-Marzo-2025.pdf#page=15)
- [ANAC March 2026, model ranking, PDF page 15](https://www.anac.cl/wp-content/uploads/2026/04/03-ANAC-Mercado-Automotor-Marzo-2026.pdf#page=15)
- [Autocosmos: Suzuki's Chilean model changes and cumulative Jimny body-style comparison, 10 July 2026](https://noticias.autocosmos.cl/2026/07/10/suzuki-ajusta-su-oferta-de-modelos-en-chile-en-virtud-de-la-normativa-de-emisiones)
- [Double Apex: company-supplied historical South African body-style sales, 30 January 2025](https://doubleapex.co.za/suzuki-jimny-glx-five-door-manual-driven/)

### Photograph and licence

- [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Suzuki_Jimny_JC74_1.5_GLX_AllGrip_5dr_Celestial_Blue_Pearl_Metallic_01.jpg)
- [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
