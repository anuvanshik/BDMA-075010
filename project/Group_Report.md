# Group Project Report: Food Delivery Analytics with MongoDB

**Members:** Abhinav Chabbra (075001), Anuvanshika Sugandh (075010), Harshita Gangwani (075026), Kinchit Kharb (075030), Sarthak Keshaw Nigam (075040)

## 1. Business context

A food delivery platform connects customers, restaurants and couriers. Its performance depends on four things that move together: whether **orders** are completed, whether **restaurants** supply a good and available menu, whether **delivery** is quick and the courier network is healthy, and whether **customers** are satisfied. The platform in this project works in six US cities (Austin, Chicago, Los Angeles, New York, San Francisco, Seattle) and handled 316,200 orders from January 2025 to March 2026.

## 2. Shared problem statement

> **How can a food delivery platform improve its overall business performance by optimising order management, restaurant operations, delivery efficiency and customer satisfaction?**

The question is too wide for one analysis, so each member took one part of it and answered it with MongoDB queries, checks and an Atlas Charts dashboard. The group then put the results together.

| Part of the shared question | Individual problem that answers it | Owner |
|---|---|---|
| Order management | Order completion and cancellations (Problem 3) | Kinchit |
| Restaurant operations | Restaurant market opportunities across cities | Harshita |
| Restaurant operations | Menu availability gaps and priority restaurants | Sarthak |
| Delivery efficiency | Courier distribution and performance by city | Abhinav |
| Delivery efficiency | Late deliveries by vehicle, city and courier (Problem 1) | Kinchit |
| Customer satisfaction | Customer dissatisfaction and complaints by restaurant | Anuvanshika |
| Customer satisfaction and sales | Restaurant rating against revenue (Problem 2) | Kinchit |

## 3. Dataset

Food Delivery NoSQL Database (Kaggle): 316,200 orders, 127,500 reviews, 7,344 menu items, 306 restaurants, 2,040 couriers and 59,160 customers, from January 2025 to March 2026. The source, data dictionary, relationships, cleaning log and the check that the data can answer each statement are in `../dataset/README.md`.

## 4. Team and problems

| Member | Roll No. | Problem | Collections |
|---|---|---|---|
| Abhinav Chabbra | 075001 | How are couriers distributed across cities, vehicle types, ratings and activity, and where can workforce planning improve? | Couriers |
| Anuvanshika Sugandh | 075010 | Which restaurants have the highest customer dissatisfaction, what are the major complaints and how should improvements be prioritised? | Reviews |
| Harshita Gangwani | 075026 | Where are the gaps in the restaurant market by city, cuisine, price level and quality? | Restaurants |
| Kinchit Kharb | 075030 | (1) Are some vehicle types, cities or couriers delivering late more often? (2) Does a restaurant's rating go with its sales? (3) How can order completion rise and cancellations fall? | Orders, Couriers, Reviews, Restaurants |
| Sarthak Keshaw Nigam | 075040 | How can the platform identify menu availability gaps and prioritise restaurant-level improvements? | Restaurants Menu |

## 5. Group dashboard (shared problem)

![Group dashboard](../dashboard/dashboard_group_food_delivery.png)

| Tile | What it shows | Value | Population and unit |
|---|---|---|---|
| Order Status | Delivered vs cancelled | 291,042 delivered, 25,158 cancelled (7.96% cancelled) | All 316,200 orders |
| Customer Satisfaction | Reviews per star rating | 5 stars about 70,000; 4 stars about 32,000; 3, 2 and 1 stars about 13,000, 6,500 and 6,300 | All 127,500 reviews |
| Courier Distribution | Share of car, scooter, bicycle | Car just over half, scooter about 28%, bicycle about 17% | All 2,040 couriers |
| Average Delivery Time | Minutes from order placed to delivered | 49.52 | Delivered orders |
| City-wise Average Restaurant Rating | Mean stored `average_rating` per city | Seattle 4.35, San Francisco 4.30, New York 4.28, Chicago 4.27, Los Angeles 4.26, Austin 4.23 | 306 restaurants, simple mean |

Reading notes:
- The delivery time is **placed to delivered** (4.5 minutes acceptance + about 17.5 minutes until pickup + about 27.5 minutes on the road). Problem 1 uses only **pickup to delivered** (27.53 minutes). Both are correct and they agree.
- The restaurant rating uses the **stored** `average_rating`, which differs from the rating computed from the 127,500 reviews (4.20 on average). The city values lie in a narrow range (4.23 to 4.35).
- The cancellation rate in the draft was written as 7.95%; the exact value is 25,158 / 316,200 = 7.96%.

The pipelines are in `../queries/group_dashboard_pipelines.js`; each tile is also saved as a separate image in `../dashboard/group_charts.pdf`.

## 6. Findings by member

### Abhinav Chabbra (075001): courier distribution and performance
- 2,040 couriers. New York (about 495) and Los Angeles (about 445) hold about 46% of them; Seattle has the fewest (about 196).
- A little over half of the couriers use a car; scooters (about 28%) and bicycles (about 17%) follow.
- Average ratings are almost identical across the six cities (all about 4.6), so the city differences are too small to act on.
- About 88% of couriers are active, so about one in eight is inactive.
- Recommendation: check demand per city before recruiting; treat inactive couriers as a re-activation pool; coach the small group rated below 4.0.

### Anuvanshika Sugandh (075010): customer dissatisfaction
- 127,500 reviews, average rating 4.20; 79.97% positive and 10.03% negative (12,789 reviews).
- Five priority restaurants (highest negative rate, at least 100 reviews): REST-1205 (16.75%), REST-1095, REST-1060, REST-1015, REST-1281. Together 173 negative of 1,166 reviews (14.84%).
- 137 written complaints there: order completeness 50, delivery and temperature 44, quality and value 43.
- Recommendation: audit the five partners, starting with packing checks for order completeness.

### Harshita Gangwani (075026): restaurant market opportunities
- New York has the most active restaurants (74), Seattle the fewest (31); New York and Los Angeles hold 46.9% of the 288 active restaurants (18 of 306 are inactive).
- Mexican (103), Italian (94) and American (93) are the most represented cuisines; Mediterranean (39), Thai (40) and Pizza (40) the least. A restaurant can list several cuisines, so the 609 pairs belong to 306 restaurants.
- Seattle has the highest share of highly rated restaurants (about 45%), Austin the lowest (about 23%).
- Recommendation: onboard with a quality screen in Austin, add partners carefully in Seattle, pilot thin cuisines where the heatmap is pale. The price-level question is still open (chart to build).

### Kinchit Kharb (075030): delivery, rating against revenue, and orders
- 16.82% of 291,042 delivered orders took 40 minutes or more (pickup to delivered, mean 27.53). The late rate differs by only 0.57 points across vehicle types and 0.43 points across cities; the best and worst couriers lie on both sides of the average. Recommendation: do not retrain couriers or change the vehicle mix on this evidence.
- Across 306 restaurants, rating and revenue are essentially uncorrelated (r = -0.05) and the top-rated quartile has the lowest average revenue. Recommendation: do not choose restaurants to promote by rating alone. The stored `average_rating` does not match the rating computed from reviews (only 8 of 306 within 0.01).
- 7.96% of orders are cancelled and the rate is flat across the hours (about 6.5% to 8.6%). The acceptance stage takes 4.5 minutes, accepted to pickup about 17.5 minutes. Orders tripled during 2025. iOS holds about half of the cancellations, which is a share and not a rate. Recommendation: record a cancellation reason, compare cancellation rates by platform, and look at the accepted-to-pickup stage.

### Sarthak Keshaw Nigam (075040): menu availability
- 7,344 menu items; 93.82% available (6.18% unavailable, 454 items).
- 250 of 306 restaurants (81.70%) have at least one unavailable item.
- Five priority restaurants (REST-1206, REST-1010, REST-1303, REST-1127, REST-1172) have 23 of 118 items unavailable (19.49%). Mozzarella Sticks (27) and Churros (25) are the most often unavailable items.
- Recommendation: audit the five restaurants and recurring items; monitor availability per restaurant.

## 7. Platform snapshot

| Area | Measure | Value | Source |
|---|---|---|---|
| Orders | Cancelled orders | 7.96% (25,158 of 316,200) | Group, Kinchit |
| Orders | Time from order to delivery | 49.52 minutes | Group, Kinchit |
| Delivery | Delivered orders taking 40 minutes or more (pickup to delivered) | 16.82% | Kinchit |
| Couriers | Active couriers | about 88% | Abhinav |
| Customer satisfaction | Average rating | 4.20 | Anuvanshika |
| Customer satisfaction | Negative reviews (1 to 2 stars) | 10.03% | Anuvanshika |
| Menu | Items unavailable | 6.18% | Sarthak |
| Menu | Restaurants with at least one unavailable item | 81.70% | Sarthak |
| Restaurants | Active restaurants | 288 of 306 | Harshita |
| Sales | Correlation between restaurant rating and revenue | -0.05 | Kinchit |

## 8. Combined view

**Restaurants that appear in more than one member's list**

| Restaurant | In which lists | Comment |
|---|---|---|
| REST-1205 (Kenji's Brasserie, Seattle) | Highest dissatisfaction rate (Anuvanshika); lowest average rating of all 306 (Kinchit, 3.98) | Both come from the same review ratings, so agreement is expected and is not independent evidence. REST-1205 is the clearest candidate for an audit |
| REST-1060 (The Sunny Kettle, Chicago) | Priority list (Anuvanshika); ten lowest-rated (Kinchit, 4.08) | Same review ratings |
| REST-1015 (The Lucky Lantern, New York) | Priority list and most written complaints, 42 (Anuvanshika); ten lowest-rated (Kinchit, 4.07) | Same review ratings |
| REST-1010 (Kenji's Canteen, Chicago) | Priority list for menu gaps, 5 of 24 items unavailable (Sarthak); ten lowest-rated (Kinchit, 4.07) | Menu gaps and rating come from different data, but with 306 restaurants an overlap of two short lists can happen by chance. No cause is claimed; it is worth checking |

The two priority lists from Anuvanshika and Sarthak share no restaurant.

**Patterns across the members' work**

1. **Seattle is a quality-high, supply-thin city.** It has the fewest active restaurants (31) and the fewest couriers (about 196), yet the highest stored restaurant rating (4.35) and the highest share of highly rated restaurants (about 45%). Its courier rating also tops the (almost flat) city ranking. Whether Seattle needs more supply depends on demand per city, which none of the analyses measured. A city average also hides single restaurants: REST-1205, the worst restaurant on the review measure, is in Seattle.
2. **Restaurant and courier supply move together.** New York and Los Angeles lead on both sides. Reading the charts, there are about 6 to 8 couriers per active restaurant in every city (Seattle about 6.3, Austin about 7.8), so no city looks short of couriers relative to restaurants (approximate, read from the charts, couriers include inactive ones).
3. **Time lost is in the middle of the order, not on the road or in the vehicle.** About 17.5 of the 49.5 minutes pass between acceptance and pickup, and 27.5 minutes between pickup and delivery. Problem 1 found no difference by vehicle type or city, so the lever is the system (kitchen waiting time, dispatch), not courier type.
4. **Averages hide the problem restaurants.** Both the review and the menu analyses find restaurants far from the platform average (14.84% negative vs 10.03%; 19.49% unavailable vs 6.18%).
5. **Two rating definitions exist.** Charts based on stored `average_rating` (group tile, Harshita) and charts based on reviews (Anuvanshika, Kinchit) differ, so the platform needs one agreed definition.

## 9. Group conclusion and recommendations

The platform delivers about 92% of its orders, customers rate it 4.20 out of 5 on average and most menu items and couriers are available and active. The largest losses are not spread evenly: they sit in a small number of restaurants, in the middle stages of an order, and in the 8% of orders that are cancelled for reasons the data does not record.

Recommended actions, in order of expected value:

1. **Cancellations.** Capture a cancellation reason and the cancelling party, then compare cancellation rates (not shares) by platform. This is the single largest block: 25,158 orders.
2. **Restaurant audits.** Audit the priority restaurants on each list, beginning with REST-1205, packing checks for order completeness and recurring unavailable items. Monitor quality and availability restaurant by restaurant, not by platform average.
3. **Order timeline.** Look at the accepted-to-pickup stage (about 17.5 minutes) through restaurant preparation and dispatch rules. Do not retrain couriers or change the vehicle mix on the current evidence.
4. **Supply planning.** Add restaurants with a quality screen in Austin; add carefully in Seattle; pilot thin cuisines (Thai, Mediterranean, Pizza). Before recruiting couriers anywhere, measure orders per city. Re-activate the inactive couriers (about 12%).
5. **Promotion.** Do not choose restaurants to promote by rating alone; use order volume and revenue first.
6. **Metrics.** Agree on one definition of "restaurant rating" and of "delivery time" and publish it on every dashboard.

Every member can speak to one part of this conclusion: see `Presentation_Plan.md`.

## 10. What the data cannot establish, and limitations

**Cannot establish**
- *Why* orders are cancelled, late or poorly rated (no reason fields); only where and when they happen.
- Whether a city or cuisine has unmet demand (no demand or search data; orders carry no city).
- Cause and effect between any two measures (all analyses are observational snapshots).
- Profit, cost, retention or customer lifetime value (not in the data).
- Local time of day, because timestamps are stored in UTC.

**Limitations**
- The data shows signs of being synthetic: delivery times spread almost evenly between 10 and 45 minutes, identical average delivery time for every vehicle type, stored restaurant ratings that do not match the reviews, and complaint comments that match only three exact sentences. The results therefore demonstrate the methods rather than real operations. **[Confirm against the Kaggle description.]**
- "Top five" rankings pick the extremes of 306 restaurants. With about 417 reviews or 24 menu items per restaurant, chance variation alone produces a spread of rates, so the lists are partly small-number variation (rough estimates, no formal tests; see the compilation notes in each member's README).
- Choices such as "late = 40 minutes or more", the 100-review minimum for ranked restaurants and the "highly rated" rating threshold are the analysts' own and are explained in the member write-ups.
- The results of Abhinav and Harshita were read from the dashboard charts and must be replaced by the exact output of their scripts before the final presentation.
- The review and menu pipelines in the query pack were reconstructed from the original data and screenshots, not exported from a live session; each member should re-run them and keep their own screenshots.

## 11. Contributions

| Member | Contribution |
|---|---|
| Abhinav Chabbra (075001) | Courier distribution and performance analysis, 5-chart courier dashboard, chart pipelines and checks |
| Anuvanshika Sugandh (075010) | Customer dissatisfaction analysis, review dashboard, one-pager, chart pipelines |
| Harshita Gangwani (075026) | Restaurant market analysis, restaurant dashboard (public link), chart pipelines and checks |
| Kinchit Kharb (075030) | Delivery, rating-versus-revenue and order-cancellation analyses, 7-chart delivery dashboard and 8-chart orders dashboard, data documentation, quality checks, 24 result screenshots |
| Sarthak Keshaw Nigam (075040) | Menu availability analysis, menu dashboard, one-pager, chart pipelines |
| All | Shared problem statement and the group dashboard, combined conclusion and presentation |
