# Dashboard: Courier Workforce Distribution and Performance Analysis

Built in MongoDB Atlas Charts from the `Couriers` collection.

![Courier dashboard](dashboard_couriers.png)

| Chart | Question | Type | Fields |
|---|---|---|---|
| City Wise Courier Workforce | Q1 | Column | X `city`, Y `count(_id)` |
| Vehicle Type Distribution | Q2 | Donut | Label `vehicle_type`, Arc `count(_id)` |
| Average Courier Rating by City | Q3 | Column | X `city`, Y `mean(rating)` |
| Active vs Inactive Couriers | Q4 | Donut | Label `is_active`, Arc `count(_id)` |
| Courier Rating Distribution | Q5 | Column | X `rating` (bins of 0.5), Y `count(_id)` |

Dashboard link: **[add the Atlas Charts public link here]**

Reading notes: all charts use all 2,040 couriers with no filter. The rating chart's axis runs from 0 to 5, so the small differences between cities are not visible; read exact values from the chart tooltips.
