Path Consulting website

View it:   double-click index.html.
Edit text: open the page's index.html in a text editor, save, and refresh.
Colors:    the ":root" line near the top of styles.css.
Photos:    replace a file in assets/ with one of the same name and shape.
           If the shape changes, update width and height on its <img> tag.
           share.jpg (1200 x 630) is the preview shown when a link is shared.

PAGES
index.html            Home
projects/index.html   Projects
about/index.html      About Us
clients/index.html    For Clients
students/index.html   For Students
The work, people, culture and join folders only forward old links.

IMPORTANT WHEN UPDATING
Browsers keep old copies of files for a while. After changing styles.css or
site.js, raise the number in "styles.css?v=5" and "site.js?v=5" on all five
pages, so visitors get the new file at once. After replacing a photo under the
same name, do the same where the photo is used, for example "asher.jpg?v=2".

The header and footer are repeated in all five pages, so change them in each.
The findings slider on Home and the photo slider on For Students count their
own slides. To add one, copy one <li>...</li> line inside the slider list.
Charts on the Projects page repeat numbers from the text above them. If a
number changes, change both the text and the chart. The small drawings on Home
and For Clients are plain SVG inside each page.
Motion (page transitions, menu pill, menu panel, buttons, photo fade-in) is at
the end of styles.css and in site.js. It switches off for visitors whose device
is set to reduce motion, and browsers without page transitions just load pages
normally.
Client names on Home and For Clients link to their project. A new client needs
a matching id="case-..." in projects/index.html.
Client logos are in assets/logos. To add one, get the client's written OK, save
the logo there, and copy the <span class="logo"> line from another client on
both pages. Claremont, Glendora, Claremont Unified School District and
Rails-to-Trails do not allow use of their logo without permission. Ontario asks
to be contacted.

Booking calendar: For Clients shows Asher's Google Calendar booking page. Change
open hours and meeting length in Google Calendar, not here. To use a different
booking page, search for "BOOKING" in clients/index.html and replace the address
in both places. Use the long calendar.google.com/calendar/appointments address:
the short calendar.app.google link will not show inside the page.

Client feedback: search for "CLIENT FEEDBACK" in index.html and
clients/index.html to add more.
The share preview expects the site at www.cmcpath.com. If the address changes,
update the og:image line in all five pages.
