# Food Delivery Analytics with MongoDB: Group Project

A team project on one food delivery dataset (Kaggle) stored in **MongoDB Atlas**. Each member turned one business question into MongoDB queries and aggregation pipelines, checked the results against the source data, showed them in a **MongoDB Atlas Charts** dashboard and wrote down what the result means, what to do about it and what the data cannot show.

## Team

| Member | Roll No. | Individual problem | Folder |
|---|---|---|---|
| Abhinav Chabbra | 075001 | Courier distribution and operational performance across cities | `members/075001_Abhinav_Chabbra/` |
| Anuvanshika Sugandh | 075010 | Customer dissatisfaction and service improvement (reviews) | `members/075010_Anuvanshika_Sugandh/` |
| Harshita Gangwani | 075026 | Restaurant market opportunities across cities | `members/075026_Harshita_Gangwani/` |
| Kinchit Kharb | 075030 | Courier delivery, restaurant rating against revenue, order completion and cancellations | `members/075030_Kinchit_Kharb/` |
| Sarthak Keshaw Nigam | 075040 | Menu availability and restaurant operations | `members/075040_Sarthak_Keshaw_Nigam/` |

## 1. Project overview

### Business context
A food delivery platform connects customers, restaurants and couriers. It works in six US cities (Austin, Chicago, Los Angeles, New York, San Francisco, Seattle) and handled **316,200 orders** between January 2025 and March 2026. Its results depend on four connected areas: order management, restaurant operations, delivery efficiency and customer satisfaction.

### Shared problem statement

> **How can a food delivery platform improve its overall business performance by optimising order management, restaurant operations, delivery efficiency and customer satisfaction?**

### How the individual problems answer it

| Area | Individual problem | Owner | Question asked |
|---|---|---|---|
| Order management | Order completion and cancellations | Kinchit | When, where and at which stage do orders get cancelled or slow? |
| Restaurant operations | Restaurant market opportunities | Harshita | Which cities, cuisines and price levels are thinly served? |
| Restaurant operations | Menu availability | Sarthak | Which restaurants and items are often unavailable? |
| Delivery efficiency | Courier distribution and performance | Abhinav | Where are couriers, on which vehicles, how active and how rated? |
| Delivery efficiency | Late deliveries | Kinchit | Do vehicle type, city or courier explain late deliveries? |
| Customer satisfaction | Customer dissatisfaction | Anuvanshika | Which restaurants disappoint most and why? |
| Customer satisfaction and sales | Rating vs revenue | Kinchit | Do better-rated restaurants sell more? |

### Dataset
Food Delivery NoSQL Database (Kaggle) with six collections: Orders 316,200, Customers 59,160, Reviews 127,500, Couriers 2,040, Restaurants 306, Restaurants Menu 7,344. Source, licence, data dictionary, relationships and the cleaning log are in [`dataset/README.md`](dataset/README.md).

### Method
1. Import the six collections into MongoDB Atlas.
2. Validate the data (counts, missing values, orphan keys, date types). All checks found 0 issues, so nothing was removed.
3. Each member defines a problem (stakeholder, decision, population, metric, fields), writes filters, groupings and multi-stage aggregation pipelines, and **reconciles** the group totals to the source totals.
4. Each member builds an Atlas Charts dashboard whose charts map to the problem's questions.
5. Each member interprets the result: finding, business meaning, recommendation, limitations. The group combines them in the [group report](documentation/Group_Report.md).

## 2. Results at a glance

| Area | Headline finding | Owner |
|---|---|---|
| Orders | 7.96% of 316,200 orders are cancelled; the rate is flat across hours (about 6.5% to 8.6%). Order to delivery takes 49.52 minutes: 4.5 acceptance, about 17.5 until pickup, about 27.5 on the road | Kinchit, group |
| Delivery | 16.82% of delivered orders take 40+ minutes from pickup, spread evenly across vehicles and cities | Kinchit |
| Couriers | About 88% active; New York and Los Angeles hold about 46% of couriers; ratings are almost identical across cities | Abhinav |
| Customers | 10.03% of 127,500 reviews are negative; five restaurants average 14.84%; order completeness is the biggest complaint | Anuvanshika |
| Restaurants | 288 of 306 restaurants are active; Seattle (31) and Austin (39) are thinnest; Austin has the lowest share of highly rated restaurants (about 23%) | Harshita |
| Menu | 93.82% of items are available, but 250 of 306 restaurants (81.70%) have at least one unavailable item | Sarthak |
| Sales | Restaurant rating and revenue are essentially uncorrelated (r = -0.05) | Kinchit |

**Group conclusion:** the platform completes about 92% of orders and customers are mostly satisfied. The largest losses sit in a few restaurants, in the middle of the order timeline and in cancellations whose reason is not recorded. Recommended actions and what the data cannot establish are in [`documentation/Group_Report.md`](documentation/Group_Report.md).

## 3. Dashboards

| Dashboard | Owner | Screenshot |
|---|---|---|
| Group dashboard (shared problem) | Group | [`dashboard/dashboard_group_food_delivery.png`](dashboard/dashboard_group_food_delivery.png) |
| Courier workforce | Abhinav | [`members/075001_Abhinav_Chabbra/dashboard/`](members/075001_Abhinav_Chabbra/dashboard/) |
| Customer reviews | Anuvanshika | [`members/075010_Anuvanshika_Sugandh/dashboard/dashboard_reviews.png`](members/075010_Anuvanshika_Sugandh/dashboard/dashboard_reviews.png) |
| Restaurant market | Harshita | [`members/075026_Harshita_Gangwani/dashboard/`](members/075026_Harshita_Gangwani/dashboard/) and [public link](https://charts.mongodb.com/charts-project-0-ufxnipo/public/dashboards/2798477e-ac70-4f2b-b000-5f3ffff03fa7) |
| Delivery and ratings, orders | Kinchit | [`members/075030_Kinchit_Kharb/dashboard/dashboard_fooddelivery.png`](members/075030_Kinchit_Kharb/dashboard/dashboard_fooddelivery.png), [`members/075030_Kinchit_Kharb/dashboard/dashboard_orders.png`](members/075030_Kinchit_Kharb/dashboard/dashboard_orders.png) |
| Menu availability | Sarthak | [`members/075040_Sarthak_Keshaw_Nigam/dashboard/dashboard_menu.png`](members/075040_Sarthak_Keshaw_Nigam/dashboard/dashboard_menu.png) |

Every dashboard chart is mapped to a question, with its unit, population and filter, in the member's `dashboard/README.md` and write-up. See [`dashboard/README.md`](dashboard/README.md).

## 4. Repository structure

| Folder / file | Contents |
|---|---|
| `README.md` | This overview |
| `SETUP.md` | How to import the data, run every script and rebuild the dashboards |
| `dataset/` | Source, licence, data dictionary, relationships, cleaning log and the fit-for-purpose check |
| `documentation/` | `Group_Report.md` (combined report), `Presentation_Plan.md` (12-minute talk and Q&A), `Open_Items.md`, `Corrections_Log.md` and the original member drafts |
| `queries/` | Index of all queries and the group dashboard pipelines |
| `output/` | Index of result screenshots |
| `dashboard/` | Dashboards of all members and the group dashboard charts |
| `members/` | One folder per member with the full write-up, queries, screenshots, dashboard and documents |

## 5. Requirement checklist

| Deliverable | Where |
|---|---|
| Problem statements and owners (one per student plus one shared) | This README, `documentation/Group_Report.md` section 2 and 4 |
| Validated dataset and model: source, dictionary, relationships, cleaning log, evidence | `dataset/README.md` |
| Reproducible analysis: runnable queries, outputs, reconciliation checks | `queries/`, each member's `queries/` and `output/`, `SETUP.md` |
| Working dashboard mapped to the problems, with units, filters, populations, denominators | `dashboard/`, each member's `dashboard/README.md` |
| Inferences and recommendations, including what the data cannot establish | Each member's README, `documentation/Group_Report.md` sections 6, 9 and 10 |
| Presentation and submission: dashboard access, analysis artefacts, setup instructions, individual contributions | `SETUP.md`, `documentation/Presentation_Plan.md`, `documentation/Group_Report.md` section 11 |

## 6. Tools

MongoDB Atlas, MongoDB Compass, mongosh (aggregation pipelines), MongoDB Atlas Charts.

## 7. Notes on honesty of the results

- The dataset shows signs of being **synthetic**, so the findings demonstrate the method and are not claims about a real company.
- Where a chart-based number is approximate, the write-up says so and gives the script that produces the exact value.
- Remaining to-dos before the final submission are in [`documentation/Open_Items.md`](documentation/Open_Items.md).
