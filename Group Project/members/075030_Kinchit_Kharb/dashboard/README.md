# MongoDB Atlas Dashboard: Food Delivery Analysis

![Food Delivery Dashboard](dashboard_fooddelivery.png)

## 1. Introduction

A MongoDB Atlas Charts dashboard, `Food Delivery Dashboard`, was created to show visually the results of the two problems analysed in this assignment: late deliveries (Problem 1) and restaurant rating versus revenue (Problem 2). It presents how late-delivery rates compare across vehicle types, cities and delivery-time bands, and how restaurant ratings relate to sales.

## 2. Dashboard Components

The dashboard contains 7 charts:

| # | Chart | Type | Source collection | Fields | Problem |
|---|---|---|---|---|---|
| 1 | Late Delivery Rate By Vehicle Type (%) | Column | `LateByVehicle` | X `vehicle_type`, Y `late_rate_pct` | 1 |
| 2 | Delivered orders by delivery time | Column | `DeliveryTimeBands` | X `band`, Y `orders` | 1 |
| 3 | Late Delivery Rate By City (%) | Column | `LateByCity` | X `city`, Y `late_rate_pct` | 1 |
| 4 | Average Revenue by Rating Quartile | Bar | `RatingQuartiles` | Category `rating_band`, value `avg_revenue` | 2 |
| 5 | Share of Delivered Orders By Delivery Time | Donut | `DeliveryTimeBands` | Label `band`, arc `orders` | 1 |
| 6 | Restaurant Rating Vs Revenue | Scatter | `RestaurantSummary` | X `avg_rating`, Y `revenue` | 2 |
| 7 | Late Delivery Rate by City and Vehicle (%) | Heatmap | `LateByCityVehicle` | X `city`, Y `vehicle_type`, colour `late_rate_pct` | 1 |

In the late-rate charts each group has a single document, so the `sum (late_rate_pct)` on the axis equals the group's own rate.

### What each chart shows

**1. Late rate by vehicle type.** Three columns of almost equal height: bicycle 17.22%, car 16.78%, scooter 16.65% (values from the query, S08). The axis starts at 0, so the chart shows the true size of the gap, which is only 0.57 points. *Inference:* vehicle type does not noticeably change how often deliveries are late.

**2. Delivered orders by delivery time.** Three bands of about 80,000 orders each (10 to under 20 minutes: 80,664; 20 to under 30: 80,653; 30 to under 40: 80,785) and a shorter band of 48,940 for 40 to under 50 minutes. Delivery times end at 45 minutes, so the last band is shorter. *Inference:* delivery times are spread almost perfectly evenly, which is unusual for real deliveries and supports the view that the data is synthetic. The 40-minute "late" threshold was chosen from this chart.

**3. Late rate by city.** Six columns of nearly the same height, from San Francisco 17.06% to Chicago 16.63%, axis starting at 0 (S11, S12). *Inference:* no city has a late-delivery problem that stands out.

**4. Average revenue by rating quartile.** Average revenue per restaurant is highest in the third quartile (rating 4.20 to 4.24) at about 59,700, then about 54,800 (4.16 to 4.20), about 42,500 (3.98 to 4.16), and lowest at about 31,000 in the top-rated quartile (4.24 to 4.38). The bars are in value order, not rating order, because Charts sorted them by value. *Inference:* revenue does not rise with rating, and the top-rated quartile has the lowest average revenue.

**5. Share of delivered orders by delivery time.** The same four bands as chart 2, shown as shares: about 27.7% each for the three bands under 40 minutes and 16.8% (48,940 of 291,042) for 40 minutes and over. *Inference:* about one delivery in six is "late" by the 40-minute definition.

**6. Restaurant rating versus revenue.** Each dot is one of the 306 restaurants. Most dots sit at low revenue (mostly under about 100,000) across the whole rating range from 3.98 to 4.38, and a small number are much higher (roughly 200,000 to about 570,000, read from the axis). There is no visible upward or downward trend. *Inference:* this agrees with the correlation of -0.05 (S21): rating does not predict revenue. A few very large restaurants can pull group averages (as in chart 4) upwards.

**7. Late rate by city and vehicle type.** A grid of 6 cities by 3 vehicle types (18 cells), coloured by late rate. The colour legend runs only from about 16.5% to 18%, so the cells differ by at most about 1.5 points. The bicycle row tends to be darker (higher) and the scooter row lighter, in line with chart 1. *Inference:* even when city and vehicle are combined, no cell stands out. Each cell holds a few thousand orders, and differences of this size are the kind that random variation can produce (a rough judgement, no formal test).

## 3. Tool Used

- MongoDB Atlas
- MongoDB Atlas Charts
- Database: `FoodDelivery`
- Collections used by the charts: `LateByVehicle`, `LateByCity`, `DeliveryTimeBands`, `LateByCityVehicle`, `RatingQuartiles` (small result collections created by `../queries/05_dashboard_collections.js`) and `RestaurantSummary` (created by `../queries/04_problem2_restaurant_rating_revenue.js`)
- Source collections: `Orders`, `Couriers`, `Restaurants`, `Reviews` (never modified)

No query is typed inside Charts; every number can be checked in mongosh.

## 4. Purpose of the Dashboard

The dashboard gives a visual summary of the analysis. It lets a manager see at a glance whether lateness depends on vehicle or city, how deliveries are spread over time bands, and whether restaurant ratings relate to revenue.

## 5. Screenshots

The full dashboard is `dashboard_fooddelivery.png` in this folder. Each chart is also saved on its own in `../output/dashboard_charts.pdf`.

## 6. Conclusion

The dashboard makes the results of the analysis easier to understand. It supports the two findings of the project: lateness is spread almost evenly across vehicle types and cities (about 16.8% of deliveries take 40 minutes or more), and a restaurant's rating does not explain how much it sells.

## 7. Limitations

- The heatmap's colour scale starts near 16.5, not 0, so the colour contrast makes a small spread look large. Read the legend, not just the colours.
- Charts 2 and 5 show the same data in two forms, and charts 4 and 6 use the same restaurants, so the dashboard adds no new data beyond `../documentation/02_Problems_and_Analysis.md`.
- Scatter values above 200,000 are read from the axis, not from a query. `../queries/05_dashboard_collections.js` has an optional query that lists the five largest restaurants by revenue.
- All charts use delivered orders only and the 40-minute threshold, with the same limits as Problems 1 and 2. The data appears synthetic, so the charts show the method, not real operations.

## 8. How the dashboard was built

1. Run `../queries/05_dashboard_collections.js` in mongosh so the result collections exist.
2. In Atlas open **Charts**, create a dashboard named `Food Delivery Dashboard`, and press **Add Chart**.
3. For each row of the table in section 2: choose the listed collection as the data source, choose the chart type, drag the listed fields onto the axes and set the title. Leave the query bar empty.
4. In the two late-rate column charts keep the Y axis starting at 0.

---

## Problem 3 dashboard: Orders (order completion and cancellations)

![Orders dashboard](dashboard_orders.png)

Eight charts built from the `Orders` collection: order status, monthly volume, peak hours, average acceptance time, delivery lifecycle stages, cancelled orders by platform, hour-wise cancellation rate and a day-by-hour cancellation heatmap. What each shows, the definitions and the interpretation are in `../documentation/03_Problem3_Orders_Cancellation.md`; every chart is also saved on its own in `../output/orders_charts/`.
