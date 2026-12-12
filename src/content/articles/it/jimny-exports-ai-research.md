---
title: "Reverse-Engineering the Suzuki Jimny’s Global Export Numbers (With a Little Help from AI)"
description: "A personal AI research experiment follows Jimny exports across public records—and discovers why registrations, shipments and plausible estimates need different labels."
publishedAt: "2026-12-12"
type: experiment
tags: [ai-research, data-analysis, automotive, supply-chain, curiosity, experiments]
draft: false
---

## The observation

On Indian roads, the five-door Suzuki Jimny still feels like a niche sight to me. That made its overseas story especially interesting: how could a vehicle that seemed relatively uncommon at home have such a large international footprint?

Maruti Suzuki’s January 2025 announcement identifies **Gurugram, Haryana, as the exclusive manufacturing location for the five-door Jimny**. Its October 2025 announcement says cumulative five-door exports had exceeded **100,000 units**, reaching more than 100 countries. Those are manufacturer-confirmed facts. [Maruti: Japan debut](https://www.marutisuzuki.com/corporate/media/press-releases/2025/january/made-in-india-jimny-5-door-debuts-in-japan), [Maruti: export milestone](https://www.marutisuzuki.com/corporate/media/press-releases/2025/october/maruti-suzuki-jimny-5-door-indias-top-4x4-suv-for-global-markets).

The milestone announcement also names Japan, Mexico, Australia, South Africa and Chile as the top five export countries. It lists them in that sequence, but does **not explicitly assign numbered ranks, provide country volumes, or identify that list as the final FY26 ranking**. I cannot safely turn the sequence into constraints such as “Mexico must have received more than Australia.”

## The question

My starting material came from Google AI. It included a striking figure: **72,209 Jimny exports in FY 2025–26**, with Japan supposedly accounting for nearly 58% of them.

I wanted to know two things:

1. How many Indian-built Jimnys went to Japan, and how was the rest distributed?
2. Could an AI assistant help triangulate an answer that was not available in a single company disclosure?

This became a small detective exercise. The useful result was a better understanding of both the export story and the limits of the calculation.

*Research checked on 12 December 2026. Here, FY26 means 1 April 2025–31 March 2026; calendar 2025 means 1 January–31 December 2025.*

## The prompt progression

These are the prompts preserved from my supplied research narrative. The explanations below reflect the subsequent fact-check, rather than treating every initial AI answer as established evidence.

> **Prompt 1:** “suzuki jimny export markets”

This established the overseas footprint and gave us a manufacturer announcement to anchor the investigation.

> **Prompt 2:** “Numbers for top 5 countries”

Here we reached the disclosure gap. Naming five leading destinations is useful, but it does not supply their individual volumes or shares. I also cannot infer that the figures are confidential simply because I did not find them published.

> **Prompt 3:** “That's what will give numbers. Local sales”

This changed the angle: examine destination-market records through JAIA in Japan, VFACTS in Australia, and potentially INEGI in Mexico, naamsa in South Africa and ANAC in Chile. Those are research leads. They become evidence for this particular question only when their records identify the five-door version and the relevant period.

> **Prompt 4:** “You can take japan and India export figures, japan and india production figures, their import figures and then get numbers”

The manufacturing constraint was helpful: the five-door is made in India. But my original draft took a further step that the constraint does not justify. **An Indian production origin does not make Japanese registrations an exact counter of Indian export dispatches in the same year.**

## Checking the FY26 anchor

The **72,209** figure is consistently reported in automotive and business coverage. The New Indian Express reports it as FY26 Jimny dispatches, while The Financial Express cites SIAM data and places Jimny second among India’s exported passenger-vehicle models, behind Fronx. [New Indian Express](https://www.newindianexpress.com/amp/story/business/2026/May/07/fronx-jimny-top-indias-car-exports-in-fy26-maruti-accounts-for-half-of-total-shipments), [Financial Express](https://www.financialexpress.com/auto/car-news/new-high-for-india-made-car-exports/4289263/lite/).

I did not locate a publicly accessible primary model-level table independently confirming that precise number. It therefore remains **reported FY26 Jimny exports**, rather than a primary-source-verified five-door total in this article. That distinction also avoids assuming that every dataset labelled simply “Jimny” necessarily isolates one body style.

Maruti’s own FY26 export announcement confirms over 4.47 lakh exports across its portfolio and names Fronx and Jimny among its leading exported models. It does not give the Jimny’s exact annual volume or a country breakdown. [Maruti: FY26 exports](https://www.marutisuzuki.com/corporate/media/press-releases/2026/april/maruti-suzuki-exports-surge-over-34-to-reach-an-all-time-high-of-4-47-lakh-vehicles-in-fy-2025-26).

## Japan: a useful lead, with a classification trap

The Japan timeline needs care. Suzuki announced the Nomade on **30 January 2025**, with its Japanese sales launch set for **3 April 2025**. January unveiling and April retail launch are different events. [Suzuki launch announcement](https://www.globalsuzuki.com/globalnews/2025/0130.html).

JAIA publishes **new registrations of imported vehicles**. Its “vehicle name” tables include brands; a row labelled Suzuki is not a Jimny-only row. JAIA’s public model-ranking series, meanwhile, is described as covering foreign manufacturers’ top 20 models. It cannot simply be cited as a published Nomade model count. [JAIA statistics catalogue](https://www.jaia-jp.org/ja/stats/).

There is a more interesting clue in the detailed monthly tables. In September 2025, Suzuki had **6,027** imported passenger-car registrations: **2,028 ordinary-class** and **3,999 small-class** vehicles. The original draft’s September figure of 3,999 matches that *class column*. It is not a row labelled Jimny Nomade. A model attribution would require checking which Suzuki imports qualify for that class, including any other or parallel imports. [JAIA September 2025, page 4](https://www.jaia-jp.org/cms/wp-content/uploads/202509NewCarNews.pdf).

The official FY report records **57,360 Suzuki imported passenger-car registrations** for April 2025–March 2026. That is a brand total. Maruti also supplies Fronx and e Vitara to Japan, so assigning the entire Suzuki total to Jimny would be wrong. [JAIA FY2025 report, page 4](https://www.jaia-jp.org/cms/wp-content/uploads/2025FY_NewCarNews.pdf), [Maruti: three-model Japan export portfolio](https://www.marutisuzuki.com/corporate/media/press-releases/2026/september/made-in-india-jimny-fronx-and-e-vitara-together-drive-1-lakh-exports-to-japan).

The supplied H1 figure of 12,783, Q3 estimate of about 13,000 and Q4 figure of 15,898 have **not been established here as model-specific Nomade registrations**. Consequently, their approximate 41,500 sum and the claimed 58% export share are not verified results.

Even a correctly isolated registration count would need an inventory bridge. Vehicles may leave India before the fiscal year begins and be registered during it, or leave before year-end and be registered afterward. Shipping, customs clearance and dealer stock all create timing differences. A booking is another separate measure; it cannot be counted as a delivered vehicle.

## Australia: the period and body style both matter

The draft’s **7,027 Jimny sales in calendar 2025** is corroborated by VFACTS-based industry reporting. That reporting places Jimny fourth in the light-SUV segment for the year; it is not a rank among Indian Jimny export destinations. I did not obtain the primary December 2025 model table, so I label this number as secondary corroboration. [VFACTS-based full-year report](https://drivingenthusiast.com.au/2026/01/vfacts-december-2025-new-car-sales-results-for-australia/).

A calendar-year Jimny total does not isolate the India-built five-door XL. I found no primary support for the draft’s assertion that XL represented 65–75% of the total. Applying that assumption and calling the result an FY26 export estimate would compound a body-style assumption, a period mismatch and an inventory mismatch.

VFACTS reports sales rather than Indian export dispatches. FCAI’s own terms caution that reported sales can include distributor or dealer purchases. Describing these unconditionally as end-customer registrations would overstate what the measure establishes. [FCAI reporting terms](https://www.fcai.com.au/wp-content/uploads/2024/04/vfacts_report_order_form_2024.pdf).

## What percentage breakdown can I defend?

**No numerical country-share estimate passed these checks.** The following table makes the missing evidence visible rather than filling it with plausible numbers. The denominator would need to be a verified, consistently scoped FY26 five-door dispatch total; each numerator would need destination dispatches on the same basis.

| Market named by Maruti in October 2025 | Defensible FY26 export-share estimate | Why a percentage is withheld |
| --- | --- | --- |
| Japan | Not established | Model attribution and dispatch-to-registration inventory bridge are missing |
| Mexico | Not established | No verified comparable five-door destination-dispatch series obtained |
| Australia | Not established | Calendar-year all-Jimny sales do not isolate FY26 five-door dispatches |
| South Africa | Not established | No verified comparable five-door destination-dispatch series obtained |
| Chile | Not established | No verified comparable five-door destination-dispatch series obtained |
| All other destinations | Not established | Cannot calculate a residual from unsupported country estimates |

There is deliberately no percentage chart: a pie or bar chart would give unsupported allocations visual authority. “Not established” does not mean zero.

For the same reason, I have withdrawn the original ranges for Mexico, South Africa, Chile and the remaining markets. Their uncertainty is not a measurable confidence interval; the inputs needed to justify the ranges are missing. I have also removed the implied production total of about 77,700. Exports plus domestic wholesales measure dispatches; production additionally depends on changes in manufacturer inventory. The rough domestic-sales average in the supplied draft is not an audited annual production input.

## What I learned from the experiment

The international manufacturing story survives scrutiny: Gurugram supplies a five-door model with a documented export footprint across more than 100 countries. That is a meaningful perspective beyond how often I happen to see one on Indian roads. It does not, by itself, establish plant profitability or economies of scale.

The AI lesson became more valuable when the neat answer fell apart. My prompts improved the search by introducing local records, manufacturing origin and accounting constraints. The next step was to challenge the joins between those records: brand versus model, three-door versus five-door, calendar versus fiscal year, and registration versus dispatch.

AI helped me formulate a research method. Verification determined which conclusions that method could actually support. To finish the country-share calculation, I would need destination-level five-door dispatch records, or model-specific registrations reconciled with opening stock, closing stock and vehicles in transit. Until then, the honest result is a documented export success with an unresolved country split.
