# Dashboards (MongoDB Atlas Charts)

Each member built a dashboard in Atlas Charts for their own problem, and the group built one for the shared problem. Details of every chart are in the member folders.

## Group dashboard: shared problem
![Group dashboard](dashboard_group_food_delivery.png)

Five tiles for the question "How can a food delivery platform improve overall business performance?": order status (delivered vs cancelled), rating distribution of reviews, courier distribution by vehicle type, average delivery time (49.52 minutes, placed to delivered) and city-wise average restaurant rating (stored `average_rating`). Each tile is saved separately in `group_charts/`. Pipelines: `../queries/group_dashboard_pipelines.js`.

## Couriers: Abhinav Chabbra (075001)
![Courier dashboard](../members/075001_Abhinav_Chabbra/dashboard/dashboard_couriers.png)

Five charts: couriers per city, vehicle type share, average rating by city, active vs inactive couriers and rating bands. Details: `../members/075001_Abhinav_Chabbra/README.md`.

## Customer reviews: Anuvanshika Sugandh (075010)
![Reviews dashboard](../members/075010_Anuvanshika_Sugandh/dashboard/dashboard_reviews.png)

Six number cards and four charts: satisfaction by star rating, the five restaurants with the highest dissatisfaction rate, major complaint categories and complaints per restaurant. Details: `../members/075010_Anuvanshika_Sugandh/README.md`.

## Restaurant market: Harshita Gangwani (075026)
![Restaurant dashboard](../members/075026_Harshita_Gangwani/dashboard/dashboard_restaurants.png)

Three number cards and four charts: cuisine by city heatmap, cuisine distribution, highly rated restaurants by city and active restaurants by city. Public link: https://charts.mongodb.com/charts-project-0-ufxnipo/public/dashboards/2798477e-ac70-4f2b-b000-5f3ffff03fa7. Details: `../members/075026_Harshita_Gangwani/README.md`.

## Menu availability: Sarthak Keshaw Nigam (075040)
![Menu dashboard](../members/075040_Sarthak_Keshaw_Nigam/dashboard/dashboard_menu.png)

Six number cards and four visuals: restaurants by number of unavailable items, items per category, most unavailable items and the priority restaurants table. Details: `../members/075040_Sarthak_Keshaw_Nigam/README.md`.

## Courier delivery and restaurant ratings: Kinchit Kharb (075030)
![Delivery and ratings dashboard](../members/075030_Kinchit_Kharb/dashboard/dashboard_fooddelivery.png)

Seven charts: late-delivery rate by vehicle type and by city, delivery-time distribution (column and donut), average revenue by rating quartile, rating against revenue (scatter) and a city by vehicle heatmap. Details: `../members/075030_Kinchit_Kharb/dashboard/README.md`.

## Orders and cancellations: Kinchit Kharb (075030)
![Orders dashboard](../members/075030_Kinchit_Kharb/dashboard/dashboard_orders.png)

Eight charts: order status, monthly volume, peak hours, acceptance time, delivery lifecycle, cancellations by platform, hour-wise cancellation rate and a day-by-hour heatmap. Details: `../members/075030_Kinchit_Kharb/documentation/03_Problem3_Orders_Cancellation.md`.
