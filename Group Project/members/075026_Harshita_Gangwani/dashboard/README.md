# Dashboard: Restaurant Market Opportunities Across Cities

Built in MongoDB Atlas Charts from the `Restaurants` collection.

Public link: https://charts.mongodb.com/charts-project-0-ufxnipo/public/dashboards/2798477e-ac70-4f2b-b000-5f3ffff03fa7

![Restaurant dashboard](dashboard_restaurants.png)

| Item | Question | Type | Fields |
|---|---|---|---|
| Total Restaurants, Cities Covered, Price Level | context | Number cards | count, distinct `city`, distinct `price_level` |
| Cuisine Availability Across Cities | Q3 | Heatmap | X `city`, Y `cuisine`, colour `sum(restaurant_count)` |
| Cuisine Distribution | Q2 | Column | X `cuisines`, Y `count(_id)` |
| Highly Rated Restaurants by City (%) | Q5 | Bar | Y `city`, X `mean(highly rated percentage)` |
| Active Restaurants by City | Q1 | Column | X `city`, Y `sum(restaurant_count)` |
| *(to build)* Price Level by City | Q4 | Stacked column | X `city`, Y `count(_id)`, series `price_level` |

Reading notes: the cuisine charts count restaurant-cuisine pairs (609 for 306 restaurants); the active and highly rated charts cover the 288 active restaurants.
