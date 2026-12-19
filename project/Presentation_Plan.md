# Presentation plan: 12 minutes + 5 minutes Q&A

Rule from the brief: every student explains **their own statement** and the **shared group conclusion**. The speaking order below is a suggestion; swap the names if you prefer.

## Timeline

| Time | Who | Content | Slide / screen |
|---|---|---|---|
| 0:00 to 1:30 | Kinchit | Business context, the shared question, the dataset (six collections, 316,200 orders), data validation (0 issues), how the five problems fit together | Title; shared question; data model |
| 1:30 to 3:00 | Abhinav | Courier distribution: where couriers are, which vehicles, how many are active, how they rate | Courier dashboard |
| 3:00 to 4:30 | Harshita | Restaurant market gaps: active restaurants by city, cuisines, highly rated share | Restaurant dashboard (live link) |
| 4:30 to 6:00 | Sarthak | Menu availability: 93.82% available, but 81.70% of restaurants have a gap; five priority restaurants | Menu dashboard |
| 6:00 to 7:30 | Anuvanshika | Customer dissatisfaction: 10.03% negative, five priority restaurants, order completeness is the top complaint | Reviews dashboard |
| 7:30 to 9:30 | Kinchit | Three results: late deliveries are not about vehicle or city; rating does not predict revenue; 7.96% cancellations and the order timeline | Delivery and Orders dashboards |
| 9:30 to 11:00 | Whole group (one speaker, others add) | Group dashboard and the combined view: Seattle, the order timeline, averages hide problem restaurants, two rating definitions | Group dashboard; combined view slide |
| 11:00 to 12:00 | Whole group | Recommendations in priority order and what the data cannot establish | Recommendations; limitations |

## Slide list (about 10 slides)

1. Title, team names and roll numbers
2. Business context and the shared question
3. Dataset and data model (collections, keys, validation result)
4. Individual problems mapped to the shared question (the table from the README)
5. Courier dashboard (Abhinav)
6. Restaurant dashboard (Harshita)
7. Menu dashboard (Sarthak)
8. Reviews dashboard (Anuvanshika)
9. Delivery, rating and orders dashboards (Kinchit)
10. Group dashboard and combined view
11. Recommendations and limits

## Talking points per member (finding, meaning, action, limit)

| Member | Finding | Meaning | Action | What the data cannot say |
|---|---|---|---|---|
| Abhinav | New York and Los Angeles hold about 46% of couriers; about 88% are active; city ratings are all about 4.6 | Capacity is concentrated and the usable workforce is smaller than the headcount; cities are equal in quality | Check demand per city before recruiting; re-activate inactive couriers; coach the few couriers below 4.0 | Whether a city is short of couriers (no demand or order data per courier) |
| Harshita | 288 active of 306; Seattle 31 and Austin 39 are thinnest; Austin has about 23% highly rated, Seattle about 45% | Supply and quality differ by city; Mexican, Italian and American dominate | Onboard with a quality screen in Austin; pilot Thai, Mediterranean, Pizza | Unmet demand; price-level gaps (chart not yet built) |
| Sarthak | 6.18% of items unavailable; 250 of 306 restaurants have at least one; five restaurants at 19.49% | Menu gaps are widespread but small; a few restaurants are far worse | Audit the five restaurants and the recurring items | Why items are unavailable |
| Anuvanshika | 10.03% negative reviews; five restaurants at 14.84%; order completeness 50 of 137 complaints | Dissatisfaction is concentrated | Audit the five partners; packing checks first | Causes; comments look templated |
| Kinchit | 16.82% late (40+ minutes), same for all vehicles and cities; r = -0.05 between rating and revenue; 7.96% cancelled | Courier type is not the lever; rating does not predict sales; cancellations are the biggest block | Do not retrain by vehicle; do not promote by rating alone; record cancellation reasons | Why orders are cancelled; local time of day |

## Likely questions and short answers

| Question | Answer |
|---|---|
| Why does the average delivery time say 49.52 on the group dashboard and 27.53 in Problem 1? | They measure different intervals: 49.52 is order placed to delivered (4.5 + 17.5 + 27.5), 27.53 is pickup to delivered. The stage chart in the orders dashboard shows both fit together |
| Why is "late" 40 minutes? | The delivery-time distribution is flat between 10 and 45 minutes, so 40 is the analyst's choice; a sensitivity check at 35 minutes is in Kinchit's queries |
| iOS has half the cancellations. Is iOS the problem? | Not necessarily: that is a share of cancellations. The rate per platform needs each platform's share of all orders (query F) |
| Why can the cuisine bars add up to more than 306 restaurants? | A restaurant can list more than one cuisine; the chart counts 609 restaurant-cuisine pairs |
| Why are 288 and 306 both used for restaurants? | 306 is every restaurant; 288 are active. The cuisine charts use all 306, the city charts the active ones |
| Are the "top five" restaurants really the worst? | They are the audit candidates. With about 417 reviews per restaurant, some of the spread is chance (rough estimate); REST-1205 stands out most |
| Why do Seattle's ratings look best, yet one restaurant there is the worst? | City averages hide individual restaurants; this is why the recommendation is to monitor restaurant by restaurant |
| Why is the stored restaurant rating different from the review rating? | The stored `average_rating` is not computed from the reviews in this dataset (8 of 306 within 0.01). Charts say which one they use |
| Is the data real? | It shows signs of being synthetic (flat delivery times, templated comments), so the results demonstrate the method |
| How can we reproduce it? | `SETUP.md`: import the six collections, run the scripts (each prints OK/FAIL checks), rebuild the charts from the listed pipelines |

## Before the presentation

- Open each dashboard link once; make sure public access is on.
- Replace the approximate numbers of Abhinav and Harshita with the exact output of their `run_all.js`.
- Each member practises their own 90 seconds and the group's conclusion sentence: *"Most orders succeed; the losses sit in a few restaurants, in the middle of the order timeline and in cancellations whose cause we do not record."*
