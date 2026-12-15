# Homepage promotions

The website reads the `HomepagePromotions` collection from the SAK Woodworks content site using its existing visitor connection. Items with **เปิดแสดง** enabled appear between the product showcase and customer projects while the current time is within their optional start and end dates. When none are active the section and announcement bar are hidden.

Each record can contain a title, description, HTTPS image URL, link URL, button label, original price, sale price, start and end date, and an option to show the announcement bar. Image URLs should point directly to an image. Relative website links and HTTP(S) URLs are supported. Dates are exact times, so set the end time to the desired closing time in the CMS. The first active record marked for announcement is used for the bar. Dismissal lasts for the current browser session.

The collection is empty initially. No example discounts or prices are shown to visitors.
