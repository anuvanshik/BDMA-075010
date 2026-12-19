# Problem 3: Order completion and cancellations

Name: Kinchit Kharb | Roll No.: 075030 | Collection: `Orders` (316,200 orders)

## 1. Problem statement

| Item | Details |
|---|---|
| Business problem | How can the platform raise its order completion rate and cut cancellations by looking at order status, order timing and the stages of an order? |
| Stakeholder | Operations / order-management lead |
| Decision supported | Which time slots, platforms and delivery stages to look at first when reducing cancellations and delivery time |
| Population | All 316,200 orders placed 2025-01-01 to 2026-03-31 (291,042 delivered, 25,158 cancelled) |
| Metrics | Cancellation rate = cancelled orders / all orders; orders per month and per hour; average minutes per stage (acceptance, accepted to pickup, pickup to delivered, total) |
| Fields used | `status`, `placed_at`, `accepted_at`, `picked_up_at`, `delivered_at`, `platform` |

**Questions answered by the dashboard**

| # | Question | Chart |
|---|---|---|
| Q1 | What share of orders is cancelled? | 1. Order status distribution |
| Q2 | How does order volume change over the months? | 2. Monthly order volume |
| Q3 | At which hours are most orders placed? | 3. Peak order placement hours |
| Q4 | How long do restaurants take to accept an order? | 4. Average order acceptance time |
| Q5 | Which stage of the delivery takes longest? | 5. Average delivery lifecycle time |
| Q6 | Which platforms do cancelled orders come from? | 6. Cancelled orders by platform |
| Q7 | Does the cancellation rate change with the hour? | 7. Hour-wise cancellation rate |
| Q8 | Are there days and hours with a higher cancellation rate? | 8. Weekly cancellation heatmap |

**Where this fits in the group problem:** *Order management* of the shared question (see `../../documentation/Group_Report.md`). It also supplies the delivery-time stages that link to Problem 1.

## 2. Definitions and method

| Item | Definition |
|---|---|
| Cancellation rate | cancelled orders / all orders x 100 |
| Hour and day | Taken from `placed_at` (stored as ISO text ending in `Z`, which means UTC). Day 1 to 7 follows MongoDB `$dayOfWeek` (1 = Sunday). **Confirm the day numbering and time zone used in the dashboard** |
| Acceptance time | `accepted_at` minus `placed_at`, in minutes |
| Accepted to pickup | `picked_up_at` minus `accepted_at` |
| Pickup to delivered | `delivered_at` minus `picked_up_at` (the "delivery time" used in Problem 1, mean 27.53 minutes) |
| Total delivery time | `delivered_at` minus `placed_at`, delivered orders only |

The queries are in `../queries/06_problem3_orders_cancellation.js`.

## 3. Results (read from the dashboard)

| Measure | Value |
|---|---|
| Orders | 316,200: 291,042 delivered and 25,158 cancelled |
| Cancellation rate | 25,158 / 316,200 = **7.96%** (completion rate 92.04%) |
| Average acceptance time | **4.5 minutes** |
| Accepted to pickup | about 17.5 minutes |
| Pickup to delivered | about 27.5 minutes (Problem 1: 27.53) |
| Total delivery time | about 49.5 minutes (group dashboard: 49.52) |
| Cancelled orders by platform | iOS about 49%, Android about 36%, web about 15% (read from the donut) |
| Monthly volume | about 11,000 in January 2025, rising to about 30,500 around December 2025 and January 2026, then lower in February and March 2026 |
| Peak hours | Two peaks: lunch around 12:00 (about 27,000 orders over the period) and a larger evening peak at 18:00 to 19:00 (about 28,500 to 30,000). The lowest hours are 02:00 to 05:00 (about 1,000 to 2,000) |
| Hourly cancellation rate | Between about 6.5% and 8.6% in every hour; the lowest is at 04:00, the highest at 05:00 |

## 4. Verification

- 291,042 + 25,158 = 316,200 (status counts add up to all orders).
- The three stages 4.5 + 17.5 + 27.5 add up to about 49.5, which matches the total delivery time of 49.52 minutes. The group dashboard's 49.52 is therefore the **time from order placed to delivered**, while Problem 1 uses only pickup to delivered (27.53).
- The platform donut shows shares of cancelled orders; the platform rate itself is checked in query F of the script.

## 5. Dashboard

![Orders dashboard](../dashboard/dashboard_orders.png)

Each chart is also stored separately in `../output/orders_charts.pdf` (one page per chart).

## 6. Interpretation

**Finding 1, about 8% of orders are cancelled.** Out of every 100 orders, about 92 are completed. Each point of cancellation rate is worth about 3,160 orders over the 15 months.

**Finding 2, the cancellation rate is flat across the hours.** All hours lie between about 6.5% and 8.6% around the overall 7.96%. The tallest and shortest points are in the low-volume night hours (04:00 and 05:00), where few orders make the rate jump around. There is no time slot that clearly stands out.

**Finding 3, the heatmap's dark cells are mostly small numbers.** In the heatmap the darkest and palest cells sit in the hours 01:00 to 05:00. Each cell there holds only about 150 to 500 orders, so a rate swings by two points or more by chance alone (rough estimate, no formal test). The busy hours are all about the same shade.

**Finding 4, the order does not wait long for a restaurant but waits for pickup and the ride.** Acceptance takes 4.5 minutes, then about 17.5 minutes until pickup and about 27.5 minutes until delivery. Together the two later stages take about 91% of the total time.

**Finding 5, demand grew strongly through 2025.** Monthly volume roughly tripled between January 2025 and the end of 2025. The February and March 2026 values are lower; February has fewer days, and the dataset runs to 31 March 2026, so March may be complete and the fall may be real. Check this before presenting it as a decline. The chart axis starts at 10,000, which makes the growth look steeper than the figures alone.

**Finding 6, iOS accounts for about half of the cancelled orders.** This is a share of cancellations, not a rate. It would mean iOS has a problem only if iOS has a higher cancellation rate than the other platforms, which needs the platform's share of all orders (query F).

**Recommendations**
1. Treat cancellations as a platform-wide level (about 8%) rather than a time-of-day problem. Find the reasons: the data has no cancellation reason, so add one to the order record.
2. Compare the cancellation **rate** by platform (query F) before sending engineering effort to iOS.
3. Focus delivery-time work on the accepted-to-pickup stage (about 17.5 minutes), which restaurants and dispatch influence, and on the pickup-to-delivered stage together with the findings in Problem 1.
4. Plan restaurant and courier capacity for the two peaks (12:00 and 18:00 to 19:00).

**Limitations**
- No cancellation reason, no cancelling party (customer, restaurant or courier) and no cancellation timestamp, so the data cannot say why orders were cancelled.
- Hours and days are in the stored timestamps' time zone (UTC), not necessarily local time, so "evening" in the charts may not be the local evening. Confirm this before telling the peak-hour story.
- Platform shares are shares of cancellations, not rates.
- The day numbering in the heatmap (1 to 7) is not labelled on the chart.
- Whether cancelled orders carry an `accepted_at` value is not known from the dashboard; the average acceptance time depends on which orders were included.
- The dataset shows signs of being synthetic (see `../../../documentation/Group_Report.md`), so the results show the method rather than real operations.
