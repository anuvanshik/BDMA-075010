# Corrections log

Changes made to the members' drafts while compiling the repository, so each member can check them.

| Draft | What the draft said | What was changed and why |
|---|---|---|
| Abhinav (couriers) | Los Angeles has the highest average rating, Seattle a comparatively lower one | The chart's bars run from highest to lowest and start with Seattle and end with Los Angeles, so the draft read the order backwards. The differences are only a few hundredths, so the write-up now says that cities are practically equal and drops the training recommendation for "lower-rated" cities |
| Abhinav | Fifth analysis question on the joining dates; chart 5 said "will show..." | No joining-date chart exists. Question 5 was changed to match the rating-band chart, the text was rewritten with the values read from the chart, and a joining-year pipeline was added as an extension |
| Abhinav | Recruit in cities with lower courier availability | Kept, but conditioned on demand per city, which the data does not contain |
| Group (food delivery) | Cancellation rate about 7.95% | 25,158 / 316,200 = 7.96% |
| Group | Average delivery time 49.52 minutes, with no definition | Defined as order placed to delivered; reconciled with the stage chart (4.5 + 17.5 + 27.5) and with Kinchit's 27.53 (pickup to delivered) |
| Group | City-wise restaurant rating shown as 4.34852941176 etc. | Rounded in the text; noted that the value is the stored `average_rating`, which differs from the review-based rating (4.20) |
| Harshita (restaurants) | Price category question listed, analysis "pending" | Marked as not answered; pipeline for the missing chart written; open item added |
| Harshita | "City wise Cuisine Distribution" | The chart adds all cities together; renaming recommended. Added that cuisine counts are restaurant-cuisine pairs (609 for 306 restaurants) |
| Harshita | Highly rated percentages without a definition | Added the missing threshold as an open item; noted that the percentages fit counts over the 288 **active** restaurants; added that 18 restaurants are inactive |
| Kinchit (orders) | "March data may be incomplete" | The dataset covers orders to 31 March 2026, so the lower February and March values need checking, not an assumption of incomplete data; February also has fewer days. The chart axis starts at 10,000, which exaggerates the growth |
| Kinchit (orders) | Some hours have higher cancellation rates | The hourly rate stays between about 6.5% and 8.6%; the extremes are in low-volume night hours, so the write-up says there is no clear time slot problem |
| Kinchit (orders) | Cancelled orders are spread across iOS, Android and web | A share of cancellations is not a rate; query F was added to compute the rate per platform before blaming a platform |
| Kinchit (orders) | Peak hours 7 PM to 8 PM | The chart shows a lunch peak at 12:00 and a larger peak at 18:00 to 19:00; hours come from UTC timestamps, so local time must be confirmed |
| Whole repository | Abhinav and Harshita folders were empty templates; no shared problem statement or setup guide | Filled in with write-ups, pipelines, scripts, cropped charts and indexes; shared statement, setup guide, presentation plan and open items added |
