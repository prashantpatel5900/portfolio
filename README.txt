PORTFOLIO WEBSITE - EASY EDIT VERSION

FOLDER STRUCTURE
portfolio/
  index.html        HOME page      (styles: css/common.css + css/home.css)
  about.html        ABOUT page     (styles: css/common.css + css/about.css)
  projects.html     PROJECTS page  (styles: css/common.css + css/projects.css)
  contact.html      CONTACT page   (styles: css/common.css + css/contact.css)
  css/
    common.css      colors, fonts, menu, buttons, cards, footer, Hire me popup (used on every page)
    home.css        only Home page styles
    about.css       only About page styles
    projects.css    only Projects page styles
    contact.css     only Contact page styles
  js/
    main.js         ONE script file for all pages. SETTINGS are at the top.
  images/           put your photo and project images here

WHAT TO EDIT WHERE
- Change text of a page ........ open that page's .html file (look for the "PAGE CONTENT" comment)
- Change colors of whole site .. css/common.css  -> first block ":root" (--a, --b, --c are the accent colors)
- Change look of one page ...... css/<pagename>.css
- Form key, WhatsApp number, photo path, live chat .... js/main.js (top, SETTINGS)

SETUP (5 minutes)
1. Install Node.js (nodejs.org, LTS version). Open this folder in VS Code, open the terminal (Ctrl + `) and run:
     npm install      (only the first time)
     npm run dev      (starts the site at http://localhost:5173 and opens the browser)
   Saving a file refreshes the browser automatically. Press Ctrl+C in the terminal to stop.
   (Without Node.js you can also just double-click index.html.)
2. Press Ctrl+Shift+H (Replace in Files) and replace these in ALL files at once:
   Your Name | youremail@example.com | +91 00000 00000 | +910000000000 | 910000000000 | yourusername | Your City
3. Put your photo in images/ (example: images/me.jpg) and set PHOTO_URL='images/me.jpg' in js/main.js.
4. For emails to reach you: get a free key at web3forms.com and fill FORM_ENDPOINT and FORM_KEY in js/main.js.
5. To put it online free: drag this whole folder to netlify.com/drop

NOTE
The menu, footer and Hire me popup are repeated in all 4 HTML files. If you change them,
change them in all 4 files (or use Ctrl+Shift+H to replace the same text everywhere).
