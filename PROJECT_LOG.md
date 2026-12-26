# Live Love Planners: 2027 Online Planner, project log

**Read this first at the start of every task on this project.** Update it at the end of every task: tick off what was finished, add anything new to the to-do list, and note any decision Christina made.

Last updated: 26 Dec 2026, v179 live (index = beta); dream edition v16 demo at /dream; vision board demo at /demo/vision
Launch date: **Monday 30 November 2026**

---

## Where everything lives

| What | Where |
|---|---|
| Live planner | https://app.liveloveplanners.com (live 28 Nov). https://llp-planner-app.vercel.app still works too. |
| Try-it preview (no login, saves in the browser only) | https://app.liveloveplanners.com/?demo#builder-1 |
| Sample-filled preview for photos and videos (Emma, blush, a full week) | https://app.liveloveplanners.com/?demo&sample |
| Quick start guide (real screenshots, phone section) | https://app.liveloveplanners.com/guide (`app/guide/`, images in `app/guide/img/`) |
| Code | GitHub `LLHW-glitch/llp-planner`. The app is one file, `app/index.html`, plus `app/api/ics.js` (Apple Calendar event file). Vercel deploys `main` automatically. |
| Working copy of the app | `dash-app/index.html` in the Claude scratchpad, versioned `index-vNN.html`. Deploy = first 4 lines of `vercel-app/index.html` (Supabase config) + `dash-app/index.html` + `</body></html>`, copied to `app/index.html` and `tests/app-source.html`. |
| Vercel | Team "Live Love Planners", project `llp-planner-app` (the Vercel connector can't see this project, so use the dashboard in Chrome) |
| Database and sign in | Supabase project "LLP Planner", ref `hanqpldjcegadyrrxzvw` (London, free plan). Only touch this project. |
| Shop | Shopify store "Live Love Planners", admin `admin.shopify.com/store/uxu71y-mr`. Reach it in Chrome via liveloveplanners.com/admin. The Shopify connector here is linked to Her Sunday Society, not this store. |
| Email sending | Resend account `liveloveplanners21`, sending domain `updates.liveloveplanners.com` (verified) |
| Domain DNS | Hostinger (nameservers dns-parking.com). Christina logs in herself. CNAME `app` → `01597a70a22763d5.vercel-dns-017.com` added 28 Nov. |
| Business email | hello@liveloveplanners.com forwards to liveloveplanners21@gmail.com through ImprovMX. Replies to planner emails go here, which is what she wants. |
| PDF planner (separate product, parked) | `pdf/` folder, see `pdf/STATUS.md` |

## How buying works (live since 27 Nov)

1. Customer buys a product with **"Online Planner"** in its title on liveloveplanners.com.
2. They get **one email**: Shopify's order confirmation. For planner orders it's replaced with a pretty planner email (subject "Your 2027 planner is ready") showing their access code(s), an "Open my planner" button and three steps. Template source: `shopify/order-confirmation-planner.liquid`. It wraps Shopify's standard template, so every other order still gets the normal email.
3. The code is worked out inside that email: `LLP27-` + first 12 hex characters of HMAC-SHA256(key = order confirmation number, message = "`<order id>-<n>`"), in groups of 4. One code per planner bought.
4. Shopify webhook **Order payment** → Supabase edge function `shopify-order` works out the same codes and saves them to `access_codes`. It checks Shopify's signature (`SHOPIFY_WEBHOOK_SECRET`) and is safe if Shopify sends the same order twice. It no longer sends its own email (only if the secret `SEND_CODE_EMAIL=1` is set).
5. The customer opens the planner, signs in with an emailed link (Supabase auth emails go through Resend SMTP with Christina's designs), enters the code, sets a password and goes through the setup builder.

Tested end to end on 27 Nov with a £0 test order (#1010, archived). That test used the old two-email setup. The one-email version is checked in Shopify's preview and the codes match the server, but no live order has run through it yet.

## Done

### Online planner app
- Full planner: dashboard, year at a glance, quarters, months, weeks (list or schedule), days (Productivity or Balanced layout), journal with a log of entries, vision boards, add-ons (meals, recipes, budget, habits with monthly ring overview, workout, wellness), bonus templates, notes pages (lined, dot, grid, Cornell, blank), custom sections with covers, stickers including "upload your own image", undo, search.
- December 2026 included (reached from the year page). Today opens Mon 30 Nov until the year starts.
- 13 colourways including Afterdark and Rainbow (each month and section its own colour, on white).
- Six-step setup builder on first login (name, colour, week start and calendar, daily page, weekly page, done) with real page previews. Settings page holds everything else.
- Sign in: password, emailed link, access codes; set a password after first sign in; sign out goes back to the sign in screen.
- "Download my planner" gives an .html copy that works offline, and "Bring a copy back" uploads it into the account.
- Preview mode with `?demo`.
- No green flash on refresh (colour remembered on the device).

### Mobile pass (v56, 28 Nov)
- Apple Calendar buttons run the new "LLP Planner Calendar" shortcut (v57): opens Calendar at that date and time, no Goodnotes. Install link goes in `APPLE_SC_URL` in the app once Christina shares it. (`app/api/ics.js` is left in place, unused.)
- Setup builder page previews no longer jumble on phones.
- Month, budget, vision board and reflection headers: icons sit on the title line. Day names are 3 letters on phones.
- Year page: two neat mini calendars per row on phones; "December 2026 ›" button on the title line.
- Vision boards (year and month) are one big board. "+ Add photos" (several at once) and "Stickers and words" put movable images on it. The dashboard collage uses these photos. Old photo tiles are no longer shown.
- Add-ons menu is two columns: Add-ons, and that month's pages.
- Manifestation "It happened!" sets off confetti.
- Content planner stacks on phones, recipes are centred, book review redesigned for phones (and its progress bar fixed on desktop), routines lost "Clear ticks for next time".
- Wide tables (habits, measurements, subscriptions, wellness) scroll sideways on phones instead of spilling off the page.

### v58 (28 Nov)
- Notes box on the Week list layout.
- Add-ons menu no longer lists Journal, Custom sections, Meal planner or Recipes. Meal planner and My recipes are in Bonus templates under Health & fitness. Journal and Custom sections already have their own cards on the Bonus templates page, and are reachable from day and week pages.

### v60 (28 Nov)
- Written schedule slots fill like a highlighter, ticks pop, "x of 3 done" ring on top priorities. Schedule tick box kept square and centred (it stretched in Safari).
- Tried a "Seasons" colourway (each month its own palette): Christina didn't like it, removed.

### v63 (28 Nov)
- Apple Calendar on iPhone/iPad: the button is a `calshow:` link (seconds since 1 Jan 2001), which opens Calendar at that exact day and time with nothing to install. The shortcut didn't open the date on her iPhone. On Mac the button still runs the "LLP Planner Calendar" shortcut, and settings show "add the free shortcut" for Mac only.

### v64 (28 Nov)
- Apple Calendar tested on her iPhone: links (calshow, shortcut "Open in Calendar") only reach the month, never the day. So the planner sends `YYYY-MM-DDTHH:MM:00` to the "LLP Planner Calendar" shortcut on every device. That shortcut is a copy of her original LiveLovePlanners shortcut without the Goodnotes step: Get dates, then if the text contains T, add a new event (start + 60 min) for her to title; otherwise a reminder. calshow removed.

### v66 (28 Nov)
- Apple Calendar: the button opens the event file (`/api/ics`) titled with what's written in the slot, straight to "Add to Calendar". No shortcut, nothing to install (Christina tested on iPhone and prefers it: no typing twice). The shortcut link and `APPLE_SC_URL` are no longer shown.
- Schedule hint: "Write your plan, then tap its calendar…". Calendar icon is faded on empty slots; tapping one shows a small "Write what's on first" bubble and puts the cursor in the slot.

### v67 (28 Nov)
- Settings page: both columns scroll. On smaller laptop screens the bottom of the left column (Add events to, My planner on this device, Currency) was cut off with no way to reach it.

### v68 (28 Nov)
- Settings page redesigned as section cards with icons: You and your colours, Your week and day, Page layouts, Calendar, Money, Daily extras, Add-ons, Habits, My planner on this device, Account (change password and sign out moved here from the header).

### v69 (28 Nov)
- Weekly pages restyled to match the month page. Week list: days in a framed grid with a tinted label column (big date, small day name) and lined writing space. Priorities, To do, Notes, Habit tracker, Reminders and the mini calendar are framed panels with a tinted header bar. Week schedule: framed grid, tinted day headers and time column. On Rainbow each day gets its own colour.
- Phones: week schedule scrolls sideways with wide day columns and the times pinned on the left. Reminder day and time pickers widened.

### v70 (28 Nov)
- Week schedule: every grid line the same weight and colour. The "Top 3" label box was rotated, which flipped its borders; now only the words are rotated. Top 3 rows no longer tinted.

### v71 (28 Nov)
- Apple Calendar by device: on a Mac the button runs the "LLP Planner Calendar" shortcut with `YYYY-MM-DDTHH:MM:00` (no download; the shortcut makes a new event, you type the name). iPhone, iPad and other computers keep the event file named from the slot. Shortcut link (her working copy of LiveLovePlanners without Goodnotes): https://www.icloud.com/shortcuts/64f8695ef6994e4994d89596f3733018, in `APPLE_SC_URL`, shown in settings for Mac users. If she edits the shortcut she must share it again and send the new link.

### v72 (28 Nov)
- Day page: schedule hint moved under the Schedule heading on its own line: "Type your event, then tap the calendar icon to add it" (one line on desktop and phone).

### v73 (28 Nov)
- Framed panels with a tinted heading bar everywhere: dashboard cards, daily page, quarter (focus panels, goal cards, month cards), month side column, review, add-on pages, and the settings cards. On Rainbow the settings and quarter cards take turns through the rainbow colours. Quarter goals stack on phones.

### v74 (28 Nov)
- One type scale: page title (unchanged), section headings 15px, body text and writing lines 14.5px, helper notes 12.5px.
- Tick boxes bigger (17px; 16px in schedules and habit grids).
- Week list: each day's ruled lines are worked out to divide the day evenly, so every row looks the same.
- Year at a glance: bigger numbers and taller rows, especially on phones.
- Meal planner on phones: one card per day (Breakfast, Lunch, Dinner, Snacks) instead of 7 squeezed columns.

### v75 (28 Nov)
- Habit tracker icon (week page and dashboard) is a white round button with an outline, so it stands out on the tinted heading bars.

### v76 (28 Nov)
- "Larger text" setting removed; larger text is now standard. Phones: body text and all writing fields 16px (also stops iPhone zooming in when you tap a field), section headings 16.5px, tick boxes 21px, habit grids bigger with names wrapping instead of cut off. Desktop: tick boxes 18px, habit grids 14.5px. Checked that nothing new gets cut off on laptop screens.

### v77 (28 Nov)
- Mac shortcut link changed to https://www.icloud.com/shortcuts/085790ceaf8c4e9b8b7ab77354b55252 (her original-style shortcut: date and time only, you type the name). Tried sending the event name to the shortcut too: didn't work in her edits, dropped.

### v78 (28 Nov) full check
- Swept all 70 pages at 1440x860, 1280x720 and phone (390 wide): no errors, nothing spilling off the side.
- Shorter laptop screens: pages and template columns now scroll instead of cutting off the bottom (month Notes, bonus templates hub, fitness goals, water, Cornell, wedding, travel, series, before and after).
- Phones: heading hints drop under the heading, habits hero stacks and the empty ring is visible, debt thermometer smaller, Cornell cue column wider, table day names don't wrap. Schedule hint shortened to "Type your event, then tap the calendar to add it".
- QA script: scratchpad `t44/qa.js` (run before each deploy).

### v79 (28 Nov)
- Year at a glance: calendars fill their space evenly with small gaps; 3 columns on narrower windows.
- Side rail: flag (My goals) icon removed, just home.
- Redo button next to undo (Ctrl/Cmd + Shift + Z or Ctrl + Y).
- Templates: "← Back to templates" (was "‹ All templates"); also on My recipes and My sections.
- Paycheck budget: "Whose pay is this?" name field, which also names the tab.
- Movie and series cards: poster spacing fixed (settings cards now use their own class `.stcard`).
- Contacts: tap the heart circle to add a photo.
- Christmas planner: tidier layout in framed panels, snowflake countdown, gifts bought count, small icons on each heading.
- Section covers: 5 designs (Botanical, Arch, Stripes, Polka dot, Waves) in the theme colours, picked under the cover.
- Scroll bars hidden inside the planner (pages still scroll). Template pages use the framed panel style too.

### v80 (28 Nov)
- Weekly review: Accomplished tick box no longer cut off, star rating stretched across, productivity bar full width.
- Day page nudge: "Type event first". Today tab removed (Day does the same).
- New bonus templates: Project planner (Organisation: tabs per project, tasks with progress, milestones with dates, budget, notes, countdown) and Goal planner (Wellness: big goal, deadline countdown, why, steps with progress, habits, obstacles, reward).
- Dashboard habits: one list (no more duplicate pills + grid). Each habit is a row with a big tick for today, streak badge and tappable week dots; summary ring at the top. Habits card now runs the full height of the middle column; Upcoming deadlines moved under Today's agenda.
- Year at a glance: moderate gaps between months.
- Opens like an app: web app manifest, home screen icon ("my 2027"), full screen from the home screen. Instructions in Settings > My planner on this device. Note: emailed sign-in links open in the browser, not the home screen app (password sign-in works in the app).

### v81 and launch extras (29 Nov)
- Goal planner moved to Organisation; goal and countdown in a full-width banner, three panels below.
- `?demo&sample` fills the preview with sample data (Emma, blush): day, week, habits with streaks, month, year goals, Q1 goals, December budget, meal plan. Nothing saved. Built by `seedSample()` in the app.
- Quick start guide at /guide: getting in (email, sign in, link, code, password), setup builder, finding your way (top buttons explained), planning pages, bonus templates and stickers, phone section with home screen steps for iPhone and Android, good to know. Screenshots use a made-up code (LLP27-AB12-CD34-EF56).
- Planner order email redesigned and saved in Shopify 29 Nov: pink header with laptop and phone image, code box, Open my planner button, link to the guide, 4 numbered steps, three phone screenshots, home screen tip, order summary. Images served from app.liveloveplanners.com/guide/img/. Source `shopify/order-confirmation-planner.liquid`.

### Guide extras and 24-hour preview (29 Nov, v82)
- Guide: back-to-top button, a "Send it to your calendar" section (steps plus close-up of the calendar icon), a stickers section (tray and a decorated page), and a help section at the bottom ("Email me for help" to hello@liveloveplanners.com, "Practise in the preview").
- `?try` = 24-hour subscriber preview: opens at the setup builder, pink pill at the bottom with a countdown and "Get my planner" (links to /products/2027-online-planner). Nothing saved (no Supabase connection), download, restore and printing blocked. Ends Tue 1 Dec 9am UK (`TRIAL_END` in the app), then a "Your free preview has ended" card covers the planner. Link: https://app.liveloveplanners.com/?try
- Screenshots can't be blocked in any web page. Nothing she types is kept, which is the real protection.

### v83 (29 Nov)
- Water on the balanced day page and the wellness tracker is now teardrops you fill in.
- Dark mode is darker: panels #131313, background #0a0a0a.
- Habits can be added again. The settings page scrolls, so the "page is full" check was hiding every + Add button there. Scrolling pages are now skipped by that check.
- Phone: the balanced day Meals box no longer runs off the edge.
- Preview pill: "Get my planner" is pink so it shows in dark mode.
- Guide: small icon next to every button it mentions (picture, settings, calendar, +, undo, share, menu), Mac shortcut linked directly (iCloud link 085790ce...), and a little drawing on each "The little things" card.

### v84 (29 Nov)
- Dark mode text softened from bright white to soft grey (#d2d2d2) so it's easier on the eyes; lines and accents dimmed to match.

### v85 and guide walkthrough (29 Nov)
- App: "Add a copy to my planner" files the copy in January if it's made before 2027 (it was going into November 2027 because of today's date), and in December if made after 2027.
- Guide: new Bonus templates walkthrough (find them, use one straight away, save a copy to a month, find copies in the + menu, Organise my pages), a Notes section (papers, Cornell explained) and a Custom sections section (name, cover, paper, page tabs). Close-ups with "Tap here" pointers. Screenshots in `app/guide/img/tpl-*.jpg`.
- Guide: contents now sit in a fixed side menu on desktop (1180px and wider), highlighting where you are, with an Open my planner button. Phones and tablets keep the sticky row at the top.

### v86 tablet view (29 Nov)
- Portrait tablets (740px+ wide, 900px+ tall, portrait) now get the framed desktop-style layout: full height, month tabs down the side. Before, iPads under 980px wide got the stacked phone layout with tabs at the bottom. Landscape small windows and phones are unchanged.
- Tablet-only tweaks: year (3 month columns, goals/word/quarters/vision in a 2x2 grid below), day (2 columns, bottom row: mini calendar, notes, reminders), dashboard (2 columns, 3 rows), templates list (4 columns), content planner (profile strip on top, calendar full width), workout plan (4 per row), cleaning (3 per row), movie/series (2 per row), habit and self-care tables fit all 31 days.
- Desktop and tablet: notes pages fill the full length (each page a full sheet), water tracker rows stretch to full length.
- Meal planner has a "Back to templates" button.
- QA sweep now includes a tablet size (834x1100).

### v87 (29 Nov)
- Book library: in dark mode the bookshelf spines are neon (pink, violet, cyan, lime, orange, yellow, mint, coral) with a soft glow and dark titles. Light colourways keep their soft spines.
- Book review re-laid out: cover, stars and book summary on the left; details, progress and favourite quote on the right; book review and notes side by side along the bottom; "Remove this book" at the very bottom. Phones: cover, stars, details, summary, review, notes.
- Notes pages in dark mode: dark text on the white page, much lighter lines, grid and dots.

### v88 (29 Nov)
- Goal planner: "My motivation" box under My reward, and a Notes box filling the third column under "What might get in the way".

### v89 (29 Nov)
- Content planner on tablet: Instagram-style profile card on top (gradient avatar ring, handle, name, bio) with a 3x3 post grid on the right (reels grid narrower, 9 visible), calendar full width below.
- Cleaning schedule on tablet: Every day table full width on top, then the days and monthly jobs 4 across.
- Before and after (all sizes): comparison name on top, before and after photos side by side, then How I feel now and What made the difference side by side (stacked on phones).
- Goal planner: My motivation is now a picture box (tap to add a photo), tall on tablet and phone, shorter on desktop so it fits.

### v90 (29 Nov)
- Wedding planner mood board: photo boxes are square (4 across on desktop, 3 on tablet, 2 on phones).

### v91 (29 Nov)
- Book review: stars centred under the cover; Format on its own row so Book, eBook and Audiobook all fit; book review moved up under the progress bar (beside the summary); favourite quote and notes side by side along the bottom, filling the space.
- Monthly page on tablet: calendar full width across the top; underneath, focus, priorities and goals on the left, important dates and notes on the right.

### v92 (29 Nov)
- Daily page (all sizes): reminders box removed; a bell button next to Journal opens reminders in a small card. Mood of the day sits in the header as five emoji (phones keep the mood box).
- Productivity day on tablet: focus and top 3 side by side, big schedule on the left, personal to do / work to do / reading on the right, notes full width at the bottom (mini calendar hidden on tablet).
- Monthly reflection: intentions moved to the left column under highlights. Tablet: highlights and intentions left, challenges and lessons top right, life wheel below.
- Tablet: the whole page scrolls with your finger instead of little scroll boxes inside sections. Month page: key no longer cut off, tidier spacing.
- Budget (all sizes): financial goal banner under the totals, new Debt payments table (counted in the totals as "Bills and debt") and Notes. Tablet: income / spending, bills / debt, savings / notes.
- Before and after can no longer be dragged sideways on tablet.

### v93 (29 Nov)
- Daily page on tablet: mood tracker sits above a one-line Today's focus, together lined up with Top 3 priorities (header mood hidden on tablet). Balanced day on tablet keeps its mood box; desktop keeps mood in the header.

### v94 (29 Nov)
- Tablet: side month tabs keep a fixed size and stay in view while the page scrolls (they were stretching on long pages). Dashboard rows size to their content, no dead space; deadlines and vision board row capped at 300px.

### v95 (29 Nov)
- Month tabs the same size on every page at every size. Phones: all 13 tabs (2027 + months) fit across the screen with no sideways scrolling and stay pinned to the bottom while you scroll. Tablet: fixed size and stays in view. Desktop unchanged (fits the screen).

### v96 (29 Nov)
- Tablet weekly review: two columns (rating | productivity, focus | accomplishments, how was my week | challenges, learnt | improve, main priorities full width), boxes fill the screen.
- Tablet week list: days on the left, priorities / to do / notes on the right, habit tracker and reminders side by side along the bottom (mini calendar hidden on tablet).

### v97 (29 Nov)
- Dark mode: habit cards, memories polaroids and the setup builder previews no longer show white boxes (notes paper stays white on purpose).
- Tablet wellness tracker: one continuous table instead of two squashed side by side.
- Reviewed every main page at tablet size after the layout changes.

### v98 (29 Nov)
- Reminders live only behind the bell button at the top of the day, week list and week schedule pages (all devices). The week list reminders box is gone. The card closes when you change page.

### v99 (29 Nov)
- Book review: book summary and book review side by side in one row with more lines that line up exactly; favourite quote and notes boxes half the height.

### v100 (29 Nov)
- Christmas planner on tablet: countdown and totals across the top, gift list full width, then to do / menu and cards / traditions in two columns.
- Sticker jumping found and fixed: stickers keep separate positions per device (desktop x/y, phone mx/my). v86 made portrait tablets use the desktop positions, so stickers placed on the iPad earlier moved, and moving one on the iPad moved it on the computer too. Tablets now have their own positions (tx/ty/tw), falling back to the old iPad (phone) positions so earlier placements come back. Tap-to-add on tablet drops the sticker in view.

### v101 (29 Nov)
- Notes pages in dark mode are now dark (lined, dot grid, grid, Cornell, blank, sections): soft grey text, faint white lines. Replaces the white paper from v87.

### v102 (29 Nov)
- Dashboard: a pink "now" line with the current time runs through today's schedule and moves every 30 seconds; past times fade slightly.
- Supabase: unused `app_config` table deleted (Christina approved 29 Nov; it only held an old code secret no longer used).

### v103 (29 Nov)
- Sign-in screen rebuilt for new buyers (Christina found the password-first screen confusing): "Welcome to your 2027 planner" with a 3-step tracker (Sign in, Enter your code, Make it yours), one email box and an "Email me my sign-in link" button; password sign-in is the second option. After sending, a "Check your email" screen. Devices that have used a password before open on the password screen. Code screen now "Enter your access code" (step 2), password screen step 3.

### v104 (29 Nov): no second email for new buyers
- New first screen: email + access code + choose a password, "Open my planner". Edge function `claim-code` (supabase/functions/claim-code) checks the code is real and unused, creates the account (email confirmed, password set), claims the code and unlocks 2027, then the app signs in with that password. The order email is the only email a buyer gets.
- If the email already has an account, they're sent to password sign-in, then the existing code screen.
- Emailed sign-in links are now only for forgotten passwords (and no longer create accounts). Resend is only used for those.
- Step tracker: Unlock your planner, Make it yours.
- Christina nearly upgraded Resend because the old design needed a sign-in email for every buyer; this removes that.

### v106 (29 Nov, 23:50): free preview is per person
- `?try` preview now gives each person 24 hours from their first click (start time saved in their browser, key `llp-trial-start`), instead of everyone ending Tue 1 Dec 9am. Clearing browser data would restart it; accepted.
- Order email: fits small phones (code 22px, 19px under 480px, tighter padding via a <style> media query), code is select-all on press, line "Press and hold the code to copy it". Real copy buttons aren't possible in email (no scripts). Saved in Shopify 23:46.
- Launch email redesigned 23:50 after Christina's feedback (KDigitalStudio-style impact): friendly opening, hero with "FREE for 24 hours" sticker under the intro, dark "24 hours" banner (email-banner-24h2.jpg, "your 24 hours start when you click"), "The two bits I'm most proud of" cards (calendar email-feat-calendar.jpg, stickers email-feat-stickers.jpg), dark "Buy it once. Use it everywhere." strip (pay once, no app, phone/tablet/laptop, all of 2027) with £17/£37 and button, P.S. Previous version kept as `shopify/launch-email-everyone-v2.html`. Test sent to hoyte_20 and liveloveplanners21.

### v105 (29 Nov, late): small phones + matching email and guide
- Sign-in card no longer runs off the right edge on 360-390px phones (`.gcard{min-width:0}`).
- Order confirmation in Shopify now has 3 steps: Tap Open my planner; Type your email and access code, then choose a password; Make it yours. Saved 29 Nov 23:20.
- Guide "Getting in" rewritten for the new flow: 1 find email, 2 open planner and pop in email + code + password, 3 next time just sign in. New screenshots unlock.jpg, signin.jpg, phone-signin.jpg.

### Behind the scenes
- Supabase: tables, row level security, `apply_patch`, `redeem_code`, history table, storage for images, PDF job queue (for the parked PDF product).
- Resend set up (API key `LLP Planner`, sending only). Supabase auth emails use custom SMTP through Resend, 30 emails an hour.
- Auth email templates ("Open your 2027 planner", "Your 2027 planner is waiting") in her design. Source in `supabase/email-templates/`.
- Shopify webhook and the `shopify-order` function, tested.
- Pretty planner order confirmation in Shopify, saved 27 Nov.

## To do before launch (30 Nov)

- [x] **Online Planner product listing is LIVE** (29 Nov 18:30): 6 images, £17 (compare-at £37, shows Sale), "12 colours" fixed in the description. Images also at app.liveloveplanners.com/listing/. Saved in Shopify 27 Nov: £19.99, not a physical product, inventory not tracked, type Digital Planner, full description. Christina is dragging in the 6 images (`/mnt/user-data/outputs/online-planner-listing/`, also sent in chat). Then set it to Active. The description's "Have a play with it first" link points to app.liveloveplanners.com/?demo, so it only works once the domain is live.
- [x] **app.liveloveplanners.com** live (28 Nov): DNS added, Vercel valid, Supabase Site URL switched, "Open my planner" in the Shopify email switched. (`shopify-order` only mentions the URL in its switched-off email; repo updated, not redeployed.)
- [x] "LLP Planner Calendar" shortcut made (on her iPhone; her Mac's iCloud sync for Shortcuts is off). Shortcut receives Text from Share Sheet (it was "Nowhere", so dates were dropped). Current share link https://www.icloud.com/shortcuts/18b6c1bf58ad4eea8e5317c3667a4db4 is in `APPLE_SC_URL` (v62). If she edits the shortcut, she must share it again and the new link goes in. v62 sends the date as e.g. "January 4, 2027 at 9:00 AM": "Add the shortcut" shows in Settings and in the setup builder when Apple Calendar is picked.
- [ ] Christina to check the v56 mobile fixes on her phone.
- [ ] Optional: one more £0 test order to see the new email design in a real inbox.
- [x] Supabase upgraded to Pro (confirmed 29 Nov: org plan "pro").
- [~] Final test: £0 order placed on the live shop 29 Nov 18:33 with code LLPLAUNCHTEST (one use) for hoyte_20@yahoo.co.uk. Webhook saved the code in `access_codes` (order 14450393579860). That email already had a planner account (from 24 Nov testing). Email arrived for hoyte (not spam). Second £0 test 29 Nov 23:00 as a brand-new customer: liveloveplanners21+launchtest@gmail.com (order 14451957203284), code saved. LLPLAUNCHTEST now allows 3 uses (all used). Third £0 test 29 Nov 23:33 as liveloveplanners21+order3@gmail.com, code saved. Test orders #1011, #1012, #1013 archived 29 Nov 23:52 (Christina asked). Their codes still work in the app. LLPLAUNCHTEST discount still active (all 3 uses spent); delete when Christina says.
- [ ] **Subscriber email** for the 24-hour preview, sent from Shopify Messaging on Mon 30 Nov (draft in chat 29 Nov). Christina sends it herself.
- [x] Unused `app_config` table removed (29 Nov).
- [x] Vercel upgraded to Pro by Christina (29 Nov).
- [x] Supabase sign-in email limit raised from 30 to 200 an hour (29 Nov, Christina approved). Resend stays on Free for now (Christina's choice): 100 a day, upgrade when daily sends get near 100. Original note: Supabase auth emails capped at 30 an hour (SMTP rate limit); Resend's free plan allows 100 a day / 3,000 a month. Raise the Supabase limit and check the Resend plan before launch day.
- [ ] Optional: turn on leaked password protection in Supabase Auth (available now on Pro).
- [ ] Optional: refresh the guide's daily page screenshot (it still shows the old reminders box) and fix two tiny tablet overflows (meal planner + button, travel accommodation table).

## Launch email
- Draft "My 2027 planner is here (try it free today)" saved in Shopify Messaging (Code your own). Restyled 29 Nov 23:30 to match the pink order email (Christina prefers that look): pink frame, no headline (a "planner is ready" heading confused non-buyers, removed), hero with a "try it FREE for 24 hours" sticker (email-hero-free2.jpg, says "FREE for 24 hours"), love-list card, 3 phones, dashed "Try it free" box, £17/£37 line, signature. Source `shopify/launch-email-everyone.html` (old plain version kept as `launch-email-everyone-plain.html`). Test sent to hoyte_20@yahoo.co.uk 29 Nov 23:30. Not scheduled; no segment chosen. Thank-you version for feedback repliers still to build.


- 30 Nov: launch email moved to Canva for design (design DAHcYcS_y_c, "2027 Online Planner launch email (full length)"). Christina edited the top half herself. Bottom half redesigned twice; v4 is in Canva: hero "Your whole 2027 in one place" (iPad + phone, Rainbow), original calendar and sticker cards, 16:9 "Make it yours" banner, price block with week page + pink £17 heart, dark feature bands, buttons "Get my planner" / "Try it free first". Images in app/guide/img/em4-*.jpg (em3-* is the superseded version). Shopify HTML still needs rebuilding from the approved Canva design before sending.

- 30 Nov 11:05: Shopify Messaging draft (editor 82279091) updated to v5 = Christina's Canva design rebuilt as HTML (`shopify/launch-email-everyone.html`, v3 kept as `-v3.html`). All images 2x in app/guide/img/em5-*.jpg; buttons and feature bands are real HTML. Test sent to hoyte_20 and liveloveplanners21. Still not scheduled, no segment. Subject changed 30 Nov to "I made something for you (and it's free to try)".

### v107 (30 Nov)
- Default colour is now Linen instead of Breeze (green): sign-in, setup and any planner without a chosen colour. Only one account had no colour set.

- 30 Nov 11:15: launch email v6 (em6-top: "free" centred; em6-banner: portrait iPad with a filled, decorated week schedule instead of the "starts when you click" circle; em6-hero: arrow moved off the text). Draft updated, test sent to both addresses.
- Idea from feedback (Belinda), not built: on the Balanced day page, let people swap the food/water block for an exercise log or daily spending, rolling up into monthly/yearly totals (spending into the Budget page).

### v108 (30 Nov)
- Balanced day: one box people choose with a switch above it: Food & water (as before), Exercise (what + mins; shows this month's and this year's sessions and minutes), Spending (what + amount; shows today and this month). Choice is saved in settings (`d2box`) and also in Settings > Page layouts.
- Daily spending is added to that month's budget "Spending" (money(m) includes daySpend). The budget page shows "£X logged on your daily pages, included in your total".
- Search opens with "Pick up where you left off": the last 5 pages opened on this device (localStorage `llp27-recent`).
- Guide: new "Track what matters to you each day" and "Pick up where you left off" sections with screenshots (box-food/exercise/spending, budget-daily, search-recent).
- Launch email v7 images (em7-*.jpg): everything rendered at 3x with zoomed-in planner crops, real sticker book in the sticker card. HTML in shopify/launch-email-everyone.html points to em7. Pasted into the Shopify draft 30 Nov 11:45 and test sent to both addresses.

- 30 Nov 11:55: email banner now uses Christina's own iPad week-schedule mockup, filled with a sample week and stickers (em8-banner.jpg, source scratch em3/usched.html); price block tablet shows her week-list screenshot (em8-price.jpg). Draft updated, test sent.

### v109 (30 Nov)
- Rainbow theme, week schedule: any cell with something typed in (time slots and top 3) fills with a faint left-to-right gradient of that day's colour, live as you type.

### v110 (30 Nov)
- Changed v109 per Christina: the fade runs down each day's whole column (top stronger, bottom faint), so a filled slot takes its shade from where it sits in the day. Top 3 boxes use the top shade. Empty slots stay white.

### v111 (30 Nov)
- Rainbow week schedule fade, final version per Christina's screenshot: each run of back-to-back filled slots in a day is one block that fades from almost white at the top to the day colour (same as the day heading) at the bottom. A single slot fades within itself. Blocks rejoin after you leave a slot. Top 3 filled boxes use a soft day colour.

## Tomorrow morning (30 Nov)
- [ ] Launch email: ON HOLD, Christina says it needs more work; sort together on 30 Nov before sending. Draft in Shopify Messaging is the v106 redesign.
- [x] Local currencies (30 Nov): International market set to local currencies with price rounding. New 'United States' market + catalog with fixed price $17 (compare-at $37) for the Online Planner. Checked: US $17, CA $33, AU $35, EU €20.95 (EU had its own EUR setting already), UK £17.
- [x] Product page badges (30 Nov): snippets/llp-product-tabs.liquid, icons list wrapped in `unless product.handle == '2027-online-planner'`. Other products still show them.
- (old note) Local currencies: 30 Nov 08:30 check: not started. The Shopify connector is signed in to a different store (Her Sunday Society), not Live Love Planners (uxu71y-mr), and Chrome wasn't connected. Nothing was changed. Do it via the admin in Chrome, or switch the connector's store.
- [x] Order #1013's code was redeemed at 23:40 on 29 Nov, so the sign-up-with-code flow works end to end. LLPLAUNCHTEST deleted 30 Nov 09:40.
- [x] (done 30 Nov) Product page badges under Add to cart say "Instant download / Fully hyperlinked / Goodnotes, Notability & more" (PDF planner features). Change or hide them for the Online Planner.

- Decided 29 Nov: no code in the email link; customers copy and paste the code. 29 Nov test: email arrived (not spam) with code; the button goes to sign-in first, by design. Test code not redeemed yet because her account already had a planner.
- Email setup recommended 29 Nov: keep Shopify Messaging for newsletters (10,000 free a month, then $1 per 1,000) and Resend for planner sign-in emails (upgrade to Pro $20/month for launch, 100 a day on Free). Flodesk Email plan ($46/month, $38 annual, unlimited) worth a look in January for freebie funnels. Not SMTP2GO (switching the day before launch, smaller free tier).

## Later

- Nightly backup to outside storage (GitHub Action with `pg_dump`). Needs the database connection string added as a GitHub secret by Christina.
- Staging copy of the database (after Supabase Pro).
- Renewal prompt for 2028 from 1 Dec 2027.
- PDF planner product (parked, see `pdf/STATUS.md`).
- Update `CODEX_BRIEF.md` to match this log.

## Decisions Christina has made

- Online planner and PDF planner are separate products. The online planner has no PDF download.
- One email per order, with the code in it, and it must look pretty.
- Replies go to hello@liveloveplanners.com (forwards to her Gmail).
- Online planner price £19.99.
- Use app.liveloveplanners.com.
- Mobile has to look as good as desktop: it's a main selling point.
- Larger text for everyone, not a setting.
- Vision boards are one big board you add photos to, not fixed photo boxes.
- The add-ons menu stays short: things reachable elsewhere (journal, sections, meals, recipes) live in Bonus templates instead.
- Apple Calendar: event file on iPhone/iPad (titled from the slot), shortcut on Mac (Chrome downloads event files on computers). Never the Live Love Planners shortcut (opens Goodnotes).
- Launch 30 Nov 2026. She'll upgrade Supabase herself before then.
- Rainbow: white background, colour in the tabs and sections, headers stay black.
- Emails to subscribers go through Shopify Messaging (her list is there). No new email provider.
- Subscriber preview: 24 hours from launch, nothing saved, no downloads.
- The setup builder only asks the few things that matter. Everything else is preset and lives in settings.

- v112 (30 Nov): Rainbow week schedule. Only typed slots are coloured, in that day's colour. The shade follows the time of day: faint at 6am, strongest at 8pm. Empty slots stay white. Replaces the v109 to v111 attempts.
- v113 (30 Nov): Week schedule colours now stop at the day's header colour at 8pm, so they never go darker than it. v112 went too dark.
- 30 Nov: Personal version of the launch email for people who replied to her (shopify/launch-email-replied.html). Same as the main email, with a personal note at the top. Plan to avoid double sends: tag repliers 'planner-replied'; send this email to that tag; main launch segment excludes it. Waiting on her list of who replied.
- 30 Nov 12:2x: Test of the personal version sent to her two addresses. The Shopify Messaging draft 82279091 now holds the personal version (subject 'I wanted you to see this'). The main launch email is saved in shopify/launch-email-everyone.html and needs pasting into a new draft before the main send.
- v114 (30 Nov): The daily swap box (Food & water / Exercise / Spending) is now on both daily layouts. On Productivity day it sits above Notes. The Settings label is now 'Daily swap box' and the guide is updated. Default colour is now Rainbow instead of Linen. Existing users keep the colour they chose.
- 30 Nov 12:4x: Launch emails set up, not sent. Personal email 'I wanted you to see this' (draft 82279091) goes to segment 'Planner launch - replied to me' (tag planner-replied, 15 people). Main email 'I made something for you (and it's free to try)' (draft 82328985) goes to 'Planner launch - everyone except replied' (2,534). The two lists don't overlap. A duplicate segment 'Planner launch - replied to me (2)' was created by mistake and can be deleted. Christina sends both herself.
- v115 (30 Nov): New Q4 '26 quarter page (#quarter-0) for December 2026. It has a focus, a 2026 review, 'what I'm taking into 2027', 3 goals, and December cards for the month, finances (budget totals) and vision board, with links to the calendar, reflection, habits and wellness. It's reachable from the Q4 '26 pill on December 2026 pages, the Year page, the Quarter tab while in December, and Q1's back arrow.
- v116 (30 Nov): Visitor tracking for ?try and ?demo. Supabase table public.trial_events (insert-only for anon, nothing readable from the browser) logs visitor (random id per browser, localStorage llp-vid), cid (Shopify customer id from the email link ?c=, kept in llp-cid), src (try/demo plus utm source and campaign), event (open, page, buy = clicked a link to the product page), page (hash) and device (phone, tablet or desktop). Normal buyer mode logs nothing. One test row has visitor 'claude-test-0001' and event 'test'; leave it out of reports.
- 30 Nov 12:50: BOTH LAUNCH EMAILS SENT (Christina said go). The personal one went to 15 people, the main one to 2,535 (Shopify smart delivery is on). The try links now carry &amp;c={{ customer.id }} so each trial can be matched to a subscriber.
- v117 (30 Nov): Saved-copy loophole closed. The free preview (?try/?demo) only runs on app.liveloveplanners.com, *.vercel.app or localhost; a saved copy (file://) shows 'This preview only works online'. If the planner can't reach Supabase it shows a 'Can't connect' screen with Try again, instead of falling back to a usable local planner. The old 'saved in this browser only' fallback is gone. Buyers' downloaded offline copies (LLP_OFFLINE) still work. Note: someone who edits the code could still get round it; this stops casual saving.
- v117: Guide link added. Settings has a 'How to use my planner' pill, and the dashboard shows a 'New here? See how everything works' note until it's closed (settings.guideSeen).
- Testing note: file:// tests of ?demo now show the block screen. Test by routing https://app.liveloveplanners.com/** to the local file in Playwright (see em3/t117.js).
- Follow-up email for people who tried but didn't buy: text drafted in shopify/followup-tried.txt. A scheduled task runs 1 Dec 12:00 London to tag trialists from trial_events (cid), leave out buyers, build the segment and the email (LLP plain letter), and send at about 13:00 if she approved the text.
- 1 Dec: trial follow-up set up. 51 trialists in trial_events; left out Laura, Den (buyers) and Christina; tagged 48 'planner-tried-nobuy'. Segment 'Planner follow-up - tried, not bought' (47 subscribed). Draft 'Did you get a chance to have a play?' in Messaging (LLP plain letter), text updated for sending a day later (shopify/followup-tried.html). Test sent to her two addresses. NOT sent to customers yet, waiting for her OK. Third sale overnight: monicawatkins13 (not a trialist).
- 1 Dec: Christina approved the follow-up; sent to 47 at 14:59.
- 1 Dec: freebie popup switched off (layout/theme.liquid line 388 wrapped in a Liquid comment; delete the wrapper to bring it back). FREEBIE50 discount left active on purpose; it's still in the welcome series and two scheduled emails (Ready for 2027? 29 Dec, Digital or paper? 13 Jan).
- 1 Dec: Etsy connected (etsy_auth has tokens; etsy-claim tested, reaches the shop). Etsy listing '2027 Online Planner...' saved as a DRAFT: 6 Shopify photos, delivery PDF, title, description and 13 tags from etsy/listing.md, £17, qty 999, digital. Christina to review and publish. 'How is this digital content created?' left for her to answer. PDF also hosted at app.liveloveplanners.com/etsy/files/ (CORS for etsy.com) so it can be re-uploaded.
- 2 Dec (v118): brain dump items can have a note (brain.list[i].n). Add it on the Brain dump page or straight on the day; it shows under the item in Personal/Work to do on both daily layouts. Auto-growing text box, wraps on phone. ROLLED BACK same day: not what Christina meant; live is v117 again.
- 2 Dec (v119, built on v117): FIX brain dump items dated in December 2026 didn't show on that day's to do (dates saved as 'Dec 2' were read as 2027). Date picker now saves the year when it isn't 2027 ('Dec 2 2026'), parseMD reads an optional year, old year-less December brain dump dates count as Dec 2026 while it's still 2026, and the picker opens on the current month in Dec 2026.
- 3 Dec (v120): FIX uploaded PNG stickers/photos got a black background (everything was saved as JPEG). resizeImage now checks for transparency: transparent images save as WebP (PNG if the browser can't make WebP), others stay JPEG. Storage upload uses the real type/extension (imgExt). Stickers uploaded before this stay black; re-upload them.
- 3 Dec: NEW guide 'Every page explained' at app.liveloveplanners.com/guide/pages/ (every bonus template, notes page, monthly page and tool, with a screenshot and what each part does). Source: guide-src/content.py + gen.py (python3 gen.py writes app/guide/pages/index.html); screenshots in app/guide/pages/img/ (taken from ?demo&sample). Anchors are #p-<template id>.
- 3 Dec (later): every screenshot in 'Every page explained' now has numbered pink labels matching the numbered notes underneath; screenshots retaken at 2x (crystal clear), full width (not clickable, Christina asked). Each page has 'Back to <section>' and 'Back to the top' links plus a floating Top button. To redo screenshots: guide-src/lab.js (Playwright, labels placed via hints.json: text or css: selector per numbered note), then gen.py.
- 3 Dec: 'Where it shows up' note on every page of Every page explained (WHERE dict in guide-src/content.py, traced from the app code: monthEntries, deadlines(), vDash, money(), day Food & water box). Main guide has a new section 'Write it once, see it everywhere' (#links) with a table of every cross-page link (stacks into cards on phones). Pages not listed stay on their own page (searchable). Neither guide has clickable images.
- 3 Dec: main guide contents links fixed (they landed mid-section because lazy images above loaded during the scroll). Now: scroll-margin for the sticky bar + a click handler that loads the images above first and corrects the position. Same fix on the new page. Main guide links to the new page from the hero, side menu, mobile contents bar, Bonus templates section and card. Previous guide kept in git history.
- 3 Dec (v121): 'How it works' pill on every bonus template (opens its section of the new guide), meal planner and recipes; 'Every page explained' on the Bonus templates page; guide links on the sign-in screens.
- 3 Dec (v122): NEW 7-day calendar on the dashboard, above Habits (weekCard/dayItems): week strip with dots, tap a day to see its top 3, schedule, recurring, reminders and dated brain dump items, tick them off there, arrows for other weeks, 'Open day'. FIX deadlines + month calendar in Dec 2026: they read the Dec 2027 budget/month docs and year-less dates as 2027 (pmd() + mIdx). FIX times saved as 1900 now read as 7pm. Sample preview (demo&sample) is Rainbow and fuller: dated bills, important dates, reminders across the week, a savings goal.
- 3 Dec (v123): Sample vision boards (December + 2027) use Christina's 5 photos, hosted at app/sample/vision/ (car logos blurred). Dashboard collage shows transparent PNG/WebP with contain, not cropped (cfit). Deadlines show reminder times as 7pm, not 1900 (t12). Etsy main image redone: laptop + phone bigger and centred, small Google Calendar widget, no kicker line, bar = 50+ BONUS PAGES / NO APP TO DOWNLOAD / PAY ONCE / EVERY DEVICE (etsy/images/hero.html, old layout hero-v1.html).
- 3 Dec: v123 also sets phone positions (mx/my/mw) for the sample vision photos. Etsy image 2 'Plan it once, see it everywhere' (features: backed up automatically, every device in sync, calendar, pay once, real app not a PDF) at etsy/images/02-2027-online-planner-why.jpg, source why.html. Decision: don't claim 'encrypted, only you can read it' or 'no account' like competitors; our data is in Supabase, encrypted but not end-to-end.
- 4 Dec (v124): Brain dump rows have an × to delete an item completely (undo works). Etsy image 2 redone in own style: rainbow background, laptop with 4 numbered callouts, feature chips (why.html; old split-panel version why-v1.html). Decision: no stock photo strips in the app (too like competitor); proposed using the customer's own month vision board photos as page banners instead, waiting on Christina.
- 4 Dec (v125): Brain dump and focus timer split. #brain is now a sticky-note board (big 'What's on your mind?' box, All/Personal/Work filters, tilted pastel notes with tape: warm colours personal, cool colours work; each note has add-to-day, Personal/Work, done tick, delete). New #focus page with the timer plus a 'Thought popped up?' box that saves to the brain dump. Side menu has both links.
- 4 Dec (v126): Brain dump note text is editable (textarea bound to list.i.t). Date picker now opens on a single click for any read-only date field that already has a date (before it needed a double click on desktop).
- 4 Dec (v127): Brain dump notes with a day show an → button that opens that day's page.
- 4 Dec (v128): Day page water drops spread across the full width of the Water box, slightly bigger.
- 4 Dec (v129): Dated brain dump items now show on the month calendar, Upcoming deadlines (kind 'To do'), the dashboard 7-day widget, week list (chip on that day) and the dots on mini calendars (hasDay/bdOn helpers). Month calendar and 7-day widget also now include the day's Personal and Work to dos. Reminder times on the month calendar show as 7pm.
- 4 Dec (v130): Dashboard 7-day calendar header uses the same font as the other card titles (no small caps), and is purple in the Rainbow theme.
- 4 Dec (v131): Photo cropping. Every upload (vision boards, stickers, recipe photos, photo slots) opens a 'Crop your photo' box first (cropDialog in resizeImage): Free / Square / Portrait / Landscape, drag to move, corners to resize; buttons Cancel, Use whole photo, Crop and use. Cancel stops the upload quietly. Transparent PNGs keep transparency.
- 4 Dec (v132): Vision board previews (vbPreview) show the board exactly as arranged, with photos, stickers and words in place: dashboard card (with the month's vision notes underneath), 2027 at a glance (from the 2027 board, was only reading old vb-year photo slots) and the Q4 '26 December card. Falls back to the old photo grid for boards that only use old photo slots.
- 4 Dec (v133): Month-type pages (month, budget, vision, reflection, habits, wellness, workout) now show the ‹ › month arrows on phones too (they were hidden under 760px); icons and arrows sit on a second row under the title.
- 4 Dec (v134): Audit round 1. More space above the planner name (desktop and phone). Vision previews now use the layout for the device you're on (phone, tablet or laptop positions) and remember the real board size per device (localStorage llp-vbg). Dates typed on bonus pages (subscriptions renew, project milestones, travel check in/out, actions 'by', paycheck dates, events etc, via tplDates) now show on the month calendar ('From your pages' colour), Upcoming deadlines and the 7-day widget. Day pages get an 'On this day' row (bills, important dates, workouts, savings goals, content, bonus page dates). Week list shows chips for everything on each day. Time picker no longer breaks if a time was saved as a number. Rule from Christina: customers are using the planner, so changes must be additive, nothing drastic.
- 4 Dec (v135): Day page on phones: Top 3 priorities now sits above Schedule (order: focus, top 3, schedule, then the rest). Laptop and tablet unchanged.
- 4 Dec (v136): Phone day page in Rainbow: blocks get their own colours in order (focus pink, top 3 orange, schedule yellow, personal green, work blue) so neighbours never match after the reorder. 2027 at a glance vision preview: label sits above the preview instead of on top of it; on phones the preview is full width and as tall as the board needs.
- 4 Dec (v137): Phone month-type headers back on one row: month name, year, icons and arrows (smaller circles, bigger arrows). Title shrinks a little on narrow phones so September fits at 360px wide.
- 4 Dec (v138): FIX v137 bug: long phone titles (e.g. 'September vision board') pushed the page wider than the screen. Titles now wrap onto two lines; icons and arrows stay on the right. 2027 at a glance on laptop: vision box stays the same size and shows a zoomed-in view of the 2027 board (top row of photos, cropped to where the photos are); goals list scrolls on short laptop screens so the vision box is never pushed off.
- 4 Dec (v139): Vision previews (dashboard, 2027 at a glance, Q4 '26) made loud: no notes text on the dashboard any more; preview zooms to fit the collage (measured after images load, fitVB) so photos fill the box; photos get a lifted pop-out shadow on a soft board background. Laptop dashboard card (tall) uses the phone arrangement of the board; laptop 2027 at a glance shows a zoomed-in crop.
- 4 Dec (v140): Tablet portrait fixes. Day page: mood (if on) runs full width on top; Today's focus and Top 3 sit side by side at equal height; schedule beside personal/work/reading; Notes bottom left with the Food/Exercise/Spending switcher and its content together bottom right (d2box now wrapped in .d2wrap with hidden spacer elements so desktop/phone colours are unchanged); each box a different rainbow colour. Removed the stray line under the last schedule row (all devices). Quarter page on tablet: focus full width, 3 goals, 3 months, then review and change side by side. Dashboard: 'You have X things left' and 'New here?' removed; small bell pill '3 things left today' beside the greeting (taps to today). Dashboard cards scroll (with sticky headers) when content doesn't fit, e.g. habits and the 7-day calendar on iPad. Desktop and phone pixel-checked unchanged apart from the schedule line.
- 4 Dec (v141): Tablet portrait: bonus template headers are one slim row (smaller icon, title on one line, buttons shortened to '+ Add to my planner' / '← Templates' via .bnlong spans hidden on tablet). Book review on tablet: cover + stars on the left, details/progress then a short 4-line summary on the right, cover stretches so its bottom lines up with the end of the summary; Book review full width underneath; quote and notes at the bottom. Desktop/phone unchanged except the back button now reads 'Back to Templates'.
- 4 Dec (v142): Mood tracker now shows on December 2026 day pages (was hidden because the year wasn't 2027; mood/water saved to wellness-0 via mIdx, water falls back to old wellness12 saves). Bookshelf spines: Rainbow theme cycles through the rainbow colours; other themes use light-to-dark shades of the theme colour; After dark keeps neon. Covers view without a photo gets a soft tint the same way.
- 4 Dec (v143): Book spines are flat solid colours (no gradient on each book): Rainbow = a different pastel per book (pink, peach, yellow, mint, blue, lilac...); other themes = pale to darker shades of the theme colour, one shade per book. Covers view back to plain (no tint).
- 4 Dec (v144): Day page schedule (today only) has the moving pink 'now' line with the time, updates every 30s; earlier slots fade. Goal progress bars (x of y done, %) on 2027 goals (Year page) and every month's 'Goals this month' (quarter goals already had them). New celebrations: confetti + message for every 7-day habit streak, all month goals done, savings goal reached (existing: Top 3 done, quarter/year goal ticks, 30-day challenge). Decisions: no month sticker covers and no vision photo banners for now; shelf stays as is.
- 4 Dec (v145): FIX 'days to go' blank on Goal planner, Project planner and Product launch: countdown() only understood the old 20270129 date format, but the date picker saves 'Jan 29'. countdown() now reads both (and Dec dates as 2026); Events and Wedding use the same function. Favicon added to all app pages (favicon.ico, favicon-32.png).
- 4 Dec (v146): Goal planner redesigned (approved mockup): slim banner (about 150px) with the goal in script, date, days to go and % ring; the existing motivation photo now fills the banner (soft rainbow wash if none). Steps shown as a colourful path (tap circle to tick, each step can have a 'by' date, reward as a gift at the end); Next step card with Mark done and Add to my day (adds to today's personal to do); Why it matters in handwriting; Habits; What might get in the way; Progress notes. Same saved fields as before, nothing lost. Confetti on each step and a message when all done. Phone: path stacks vertically.
- 4 Dec (v147): Christina's 115 digital stickers (Desktop/Digital Stickers incl. scenes) added as a new 'Lifestyle' tab in the sticker tray (opens first, searchable). Hosted as trimmed 520px WebP files in app/stickers/life/ (3.3MB total), listed in IMGSTK with ids life-<name>.
- 4 Dec (v148): Sticker tray thumbnails now fit whole (pencils no longer cropped/huge); tall stickers drop at a sensible size. Copy/paste stickers: selected sticker shows a ⧉ duplicate button (copies it too); 'Paste copied sticker' button in the tray pastes onto any page; keyboard Cmd/Ctrl+C, V, D.
- 4 Dec (v149): press and hold to drag tasks. Works on day page (top 3, schedule, personal/work to do), week page (priorities, to do, schedule, day boxes) and any checklist. Reorders within a list, moves between lists, into a schedule slot or a week day box; schedule/top 3 swap if the target is full. Undo-aware. Mouse and touch.
- 4 Dec (v150): Project planner redesigned in the goal planner style (slim rainbow banner with name, start, due, who, countdown and ring; milestones as a path ending in a due-date flag; Next up card with mark done and add to my day; tasks card; budget card with spent bar and amount left; notes). Same saved fields, nothing lost. Goal and project tabs get a × delete on the selected tab (click once to arm "Delete project?", again to delete; undo brings it back). Long goal/project names wrap on phone.
- 4 Dec (v151): sticker drag on iPad fixed (stickers snapped back when iPad cancelled the gesture; now pointercancel keeps the new spot; touch on stickers no longer scrolls). Apple Pencil Scribble: page fields are made read-only while the sticker tray is open so Scribble can't take over, back to normal on Done. Rainbow theme: labels, icons, widgets and sticky-note style stickers get rainbow colours (each type its own colour, same in tray and on the page); washi tape and quotes are pink instead of green.
- 4 Dec (v152): bonus pages reorganised into 11 sections (Household, Organisation, Finance, Fitness, Nutrition, Wellness, Family, Hobbies, Travel and events, Business, Seasonal). Existing pages only moved section, data untouched (keys are tpl-<id>). 52 new pages: zone cleaning, chore chart, laundry, deep clean, home maintenance, declutter challenge, home inventory, emergency info, pet care, plant care, to do lists, gift tracker, renewals, 100 envelope, net worth, yearly expenses, gift budget, class schedule (weekly or one-off on a calendar), step tracker, running log, meal prep, pantry and freezer, grocery budget, food diary, recipes to try, sleep, cycle, medication, affirmations, digital detox, kids info, school info, birthdays, family appointments, kids reward chart, pocket money, babysitter info, hobby projects, garden, learning, bucket list, places, gaming, packing list, holiday budget, party planner, invoices, time tracker, product ideas, social media growth, birthday party, baby planner, New Year reset. Built on a config engine (GEN + vGen) plus custom views (NEWV). Guide pages not yet written for the new pages.
- 4 Dec (v153): new yearly budget overview at #budget-year (opened from a "2027 overview" pill on every monthly budget): year totals, month-by-month bar chart, where the money went donut, savings by goal donut, bills paid ring, month rows linking to each month. Reads the existing money1-12 docs, nothing new to fill in. Etsy images 05-08 revised again (etsy/images/v4).
- 4 Dec (v154): visual upgrades to new bonus pages: plant care cards with plant line art or photo and "water in X days"; chore chart weekly calendar with colour key per person (tap a job to mark done); emergency info redesigned; gift budget as person cards with budget rings; grocery budget with category shopping list, spend by category and donut; kids reward chart with big gold stars and progress to reward; places to visit as polaroid postcards with a BEEN stamp; product ideas as a sticky-note brainstorm board (Ideas, Maybe, Making it, Live); social media growth tiles with totals and sparklines; New Year reset memory photos; photo upload on pet care, kids info and hobby projects.
- 4 Dec (v155): fix overflowing fields on plant care cards (inputs now shrink to fit, labels never wrap, example text only on the first card and paler). Same input fix applies to every page using the .gf field style.
- 4 Dec (v156): gift budget cards rebuilt (gift icon instead of "?" until a name is typed, spent of budget with a bar, gift rows with tick, cost and remove; no cramped table). All placeholder text paler across the planner. Device pass on all 54 bonus pages at desktop, iPad portrait and iPhone: multi-column pages drop to 2 columns on tablet and 1 on phone; grocery categories, emergency, birthdays, brainstorm, chore calendar, food diary, reward chart and step chart adjusted for small screens.
- 4 Dec (v157): reward chart stars now centred under their day; cycle tracker days centred too. Wellness page shows one full-month table on iPad and phone (the second half had lost its header). Product ideas: each note has stage pills (Ideas, Maybe, Making, Live) to move it, plus drag a note to another column on desktop. New check: tests/align-check.js compares column headers against cells for every grid and table at desktop, iPad and phone; run it after layout changes.
- 4 Dec (v158): Rainbow theme accents on new pages were grey (rainbow --line is grey); step bars, 100 envelopes, declutter, class calendar today and year budget bars now use pink/green. Etsy full set (13 images) built as a layered PowerPoint for Canva: etsy/framework.
- 5 Dec (v159): budget that talks to you. Speech-bubble card (moneyTalk/talkCard) on each monthly budget and the dashboard budget card, arrows to flip through: money left a day until payday (new Payday picker on the budget page, settings.payday), bill heads-up for unpaid bills due within 7 days and whether there is enough to cover them, spending pace vs days gone, wins vs last month (less spent, more saved, all bills paid), subscriptions total from the Subscriptions page. Month wrap-up card (moneyWrap) shows last month in the first 7 days of a new month. Uses numbers already entered, nothing new to fill in.
- 4 Dec: content videos (stickers re-recorded as stickers-rainbow.mp4 after v151 colours, placed only in empty space). december-fast-cut.mp4 (45s, jump cuts between month, day and week, includes drag and mixed stickers) and stickers-week-and-day.mp4 (48s: lifestyle, everyday, labels, icon search, washi, quote, widget). Saved to Desktop/content. Scripts in content/ (lib.js, dec.js, stickers.js) so new videos can be made by editing the steps.
- 4 Dec: new-chat starter prompts written for two more online systems: READING_SYSTEM_PROMPT.md (reading.liveloveplanners.com) and MONTHLY_SYSTEM_PROMPT.md (monthly.liveloveplanners.com), with Etsy research included.
- 4 Dec: Content video 'December planned' (92s, 1440x900) made with Playwright in demo mode as 'Chrissy', Rainbow: typing focus/priorities/goals/dates, dropping Lifestyle stickers on days, filling a day page, then the full month. Saved to her Desktop/content/december-planned-online-planner.mp4; script in content/december-recording.js (re-run for other months). Note: bills/workouts only reach the calendar in demo if their page was opened first (demo loads docs lazily).
- 4 Dec: Mockups for new bonus pages in mockups/new-bonus-pages/ (Hobbies, Nutrition, Household hub, plus suggested Family hub and Health & appointments). Waiting on Christina's approval before building.
- 3 Dec: order confirmation email: guide is now a clear outlined button 'Read the step by step guide' + 'every page explained' link (shopify/order-confirmation-planner.liquid; old copy -v1). NOT yet pasted into Shopify: Christina to paste (Settings > Notifications > Order confirmation). Etsy claim page: guide is now a button too.
- 2 Dec: site popup back on as an ongoing offer. New code PLANNER20 (20% off 2027 Online Planner, no end date, duplicated from BLACKFRIDAY20). Popup snippet llp-bf-popup.liquid now says 'Special offer', no countdown or end date, pill '20% off my 2027 planner', close key llp-p20-closed. Black Friday version kept as shopify/theme/llp-bf-popup-v2-blackfriday.liquid. Freebie popup stays off.
- 2 Dec (later): popup changed to 20% off EVERYTHING. New code SAVE20 (Amount off order, 20%, no end date, doesn't combine). PLANNER20 left active (used once). Slideshow = 8 best sellers as fixed CDN image links (Online Planner, 2027 Planner, Budget Planner, ADHD 2026, Fitness Journal, Sheets Task Tracker, 2027 Printable, Shadow Work Journal). Must NOT use all_products in this snippet: the home page hits Shopify's 20-lookup limit and the popup silently disappears. Button goes to /discount/SAVE20?redirect=/collections/all. Shows to everyone except cart/account pages. Previous version: shopify/theme/llp-bf-popup-v3-planner20.liquid.
- 30 Nov: deleted the duplicate segment 'Planner launch - replied to me (2)' (Christina said yes).
- 30 Nov 15:50: Shopify Settings > General > Order processing changed to 'Automatically fulfill the order's line items' (Christina approved). 'Notify customers of their shipment' is OFF, so no shipping email goes out. High-risk orders still wait to be fulfilled by hand. Auto-archive stays on. First real sale was #1014 (Laura Ogden, £17, 15:10); her code was claimed at 15:11.
- 30 Nov 18:20: Black Friday 20% off, today only. Discount code BLACKFRIDAY20 (20% off the 2027 Online Planner only, ends 30 Nov 23:59 GMT). Live theme 207821701460 now has snippets/llp-bf-popup.liquid (copy in shopify/theme/), rendered on every page from layout/theme.liquid just before the freebie popup. It shows after 2.5s with real product images, the price in the shopper's currency (e.g. $17 to $13.60), a countdown and a 'Get 20% off now' button to /discount/BLACKFRIDAY20?redirect=/products/2027-online-planner (the code applies itself at checkout). When closed it becomes a small pill at the bottom left (localStorage llp-bf20-closed). It removes itself at 23:59 GMT. The freebie popup snippet got one line (139) that skips it while window.LLP_BF_UNTIL is in the future, so it comes back after midnight on its own. Both lines can be removed later. Note: Dawn hides empty divs, so the backdrop div holds a space.
- BF popup tweaks (30 Nov evening): header changed to 'Start the new year organised' with her text; tighter sticker; centred on mobile with the full image and centred text; bigger header; hidden for signed-in customers who already bought the planner, and on cart and account pages.
- 30 Nov 18:50: After-sales check-in email drafted as a Shopify Flow automation: order paid, then wait 3 days, then 'How are you getting on?' (LLP plain letter template; covers any product, with tips for digital planners, printables and the online planner guide). It's a DRAFT, not active. Test sent to Christina's two addresses. Shopify only sends it to customers subscribed to email marketing.
- 30 Nov 18:45: After-sales check-in workflow TURNED ON (Christina said 'turn it on'). Flow name: 'Send marketing email 3 days after order is paid'.
- 30 Nov 19:00: Etsy listing in progress. Christina chose the claim page. Edge functions etsy-auth (one-time OAuth, tokens in private table public.etsy_auth) and etsy-claim (checks the Etsy receipt includes the Online Planner, matches the buyer email when Etsy provides it, codes = LLP27 + HMAC(ETSY_SHARED_SECRET, 'etsy-<receipt>-<n>'), saved in access_codes with shopify_order_id 'etsy:<receipt>'). Claim page at app.liveloveplanners.com/etsy. Delivery PDF and listing copy in etsy/. WAITING ON: Christina to create an Etsy app (redirect URI https://hanqpldjcegadyrrxzvw.supabase.co/functions/v1/etsy-auth) and paste ETSY_KEYSTRING and ETSY_SHARED_SECRET into Supabase Edge Function secrets, then open .../etsy-auth?start=1 to connect.
- 30 Nov 20:00: Etsy work PARKED by Christina part way through creating the Etsy developer app (form filled: Seller Tools, just myself, not commercial, read sales data). Next: approval, callback URL, secrets, connect, test, draft listing.
- 30 Nov 20:00: Christina's next project is an online Budget Planner system (first of a range of online systems, aimed to take off in January), to be built in a new chat. Handover written: BUDGET_SYSTEM_HANDOVER.md, starter prompt BUDGET_SYSTEM_PROMPT.md, screenshots in design-reference/.

- 5 Dec 2026: "4 things you didn't know you needed" email built in Shopify Messaging as a "Code your own" draft (images hosted at app.liveloveplanners.com/email/4-things/). Test sent to skydynamixco@gmail.com. Not sent to customers yet; audience still to pick.
- 5 Dec 2026: "4 things" email rewritten to sell (price £17 was £37, what you get list, 2 CTAs); v4 images (readable budget bubble, bigger drag + sticker shots) hosted as *-v4.jpg. Second test sent.
- 5 Dec 2026: "4 things" email scheduled for 5 Dec 08:30 GMT to new segment "4 things email - subscribed, never purchased" (2,797). Cost $1.34 (free limit used; resets each calendar month).

- 5 Dec 2026 v160: linked yearly pages. New Year spread (#year-spread: 12 months x 31 days, type straight into any day, notes also show on month calendars, dots show what is already planned) and Important dates (#year-dates: one card per month, edits the same list as each month page, plus dates from bonus pages). A row of links (At a glance, Year spread, Important dates, Finances = #budget-year, Vision board, Year reset = tpl-newyear) sits on all six pages.
- 5 Dec 2026 v161 (Christina: pills too text heavy, dates page boring, integrate better): yearly links are now an icon row like the month page icons (glance, spread, dates, finances, vision, reset). Important dates redesigned: quick "Add a date" box with type icons (birthday, anniversary, holiday, appointment, celebration, other) that files the date into the right month, a "Coming up" countdown list, and colour-coded month cards. Year at a glance mini calendars show a pink dot on important dates. Month page Important dates has an "All 2027 ›" link. New Year reset now reads "Goodbye 2026, hello 2027" with 2026/2027 in every heading.
- 5 Dec 2026 v162: Year reset is now a yearly page (#year-reset, old #tpl-newyear link redirects there, same saved data) with the same header as the other yearly pages, and is hidden from Bonus templates. "2026 in one word" replaces "My word for 2027". Its icon is champagne glasses, and the template art is now celebration glasses instead of a Christmas tree.
- 5 Dec 2026 v163: 32 Christmas stickers (Christina's, from Downloads/Christmas Sticker Collection) added as a "Christmas" tab in the sticker tray (app/stickers/xmas/*.webp). Free download zip at app.liveloveplanners.com/freebies/live-love-planners-christmas-stickers.zip for the freebie email.
- 5 Dec 2026: Christmas stickers added to the Freebie Library/Vault (metaobject freebie "christmas-stickers", card image app/freebies/christmas-stickers-card.jpg). Christmas sticker + December wallpaper email built in Shopify Messaging as a draft ("I made you some cosy Christmas stickers"), test sent. Not scheduled yet.
- 5 Dec 2026: Christmas sticker email v2: pink snowflake hero with paper-tape title and "free!" badge, pink snowflake sticker grid, December wallpaper preview, pink button. Freebie card swapped to the pink version. Test sent; still a draft.
- 5 Dec 2026: Christmas email v8: table layout so images run full width on phones, square hero (v7), tablet image is Christina's own screenshot filling the frame (planner-v3). Test sent; still a draft. Always use new image filenames when an email image changes (mail apps cache).
- 5 Dec 2026: Christmas sticker email scheduled for 6 Dec 12:12 GMT (Shopify suggested time) to "Email subscribers" (2,825), subject "A little Christmas freebie from me to you 🎄", Christina's own copy. Fix for Shopify "Syntax isn't valid": escape & in link URLs as &amp;, no Liquid filters, no <style> block.
- 6 Dec (v164): Dashboard budget card fixed: the money message no longer overlaps the donut. On the dashboard the message is compact with a small '1/2 ›' button inline; the donut shrinks to fit the card. Sample demo (?demo&sample) now fills today's Spending (Coffee with Sophie 4.20, Food shop 46.80, Wrapping paper 6).
- 6 Dec (v165): Month page: only the date number in each day box opens the day (the rest of the box is no longer a link, so it doesn't get in the way of stickers and taps). Sticker drop-on-a-day still works (cells now .cell[data-day]).
- 6 Dec (v165): Copy several stickers at once. 'Select several' button in the sticker tray (or Shift/Cmd-click on desktop) picks stickers; tray shows 'Copy N' and 'Delete N'; 'Paste N stickers' pastes them all on any page keeping their layout. Cmd/Ctrl+C/V and Delete work on the picked set. STCLIP is now an array.
- 6 Dec (v165): Sample demo: tomorrow's day page mirrors today's (focus, top 3, schedule, to dos, spending, meals) for photos.
- Christina's open questions 6 Dec: Apple Pencil Scribble (handled v151), sticker jumping on iPad (v151 fix, waiting to hear if still happening), copy/paste a sticker (v148), copy several (v165), month click area (v165).
- 6 Dec (v166, Christina: the guide explains pages, free up the header): explainer lines under page titles are hidden (.ph .sub without .subk), and the description under bonus template banners removed. Kept the useful ones: week dates, day date, quarter months, page x of y, habits year + Edit your habits. On iPad the page icons now sit on the same line as the title.
- 6 Dec (v167): Stickers. Scribble: page boxes are now locked whenever a finger/Pencil is on a sticker (pen hover, touchstart, pointerdown), not only while the tray is open; unlock 0.7s after letting go (stGrab/stRelease). Jolting: moves only follow the pointer that started the drag, ignore sudden jumps (>260px between events), and re-measure the page if it scrolls mid-drag. Press and hold (or right-click) a sticker: Copy, Duplicate, Select more, Paste here, Delete. 'Select more' shows a floating bar (N selected, Copy, Delete, Done). Press and hold an empty spot on any page (not a text box) to 'Paste here'; stickers land where you pressed and keep their layout. Tray buttons still work too.
- 6 Dec (v167): Yearly budget (#budget-year) redesigned: rainbow 'Left over in 2027' hero with spent-of-income bar, 4 stat cards with icons, month-by-month chart in a card (faded example bars + message when empty), three equal donut cards (where it went, saved, bills paid) with tidy legends, and 12 colourful month cards instead of the table.
- 6 Dec (v167): Quarter pages on a big iPad in portrait (up to 1180px wide) use the stacked tablet layout: focus on top, goals, months, then the two review boxes side by side. Q4 '26 now gets the same layout. Finance tiles no longer overflow (no .00, ellipsis). Step placeholder 'First step'.
- 6 Dec (v168 PREVIEW ONLY at app.liveloveplanners.com/beta?demo&sample, customers still on v167 at /): images moved out of the app into app/img/inl (5.2 MB -> 0.87 MB, 0.25 MB to download, cached a year); year spread key moved to the bottom on one line (v167 budget legend had reused the .yleg2 class, now .ybleg); year reset redesigned as coloured cards like Important dates (hero with '2026 in one word' and progress, Best bits wide card, Leaving, Goals, Reset jobs, new 'Bringing into 2027'). Waiting for Christina's OK before copying beta.html to index.html.
- 6 Dec: Christina OK'd the preview; v168 rolled out to everyone (index.html = beta.html).
- 6 Dec (v169, Christina: capitalise each word in titles): page titles (.ph h1, template banners) and bonus template names in the list use text-transform:capitalize, e.g. 'Goodbye 2026, Hello 2027', 'Zone Cleaning'. Stored data unchanged. Section headings inside pages left as they were.
- 6 Dec (v170 PREVIEW at /beta?demo, customers on v169): bonus templates on brand in Rainbow. rbTpl() runs after each render on template pages and gives every bordered card a rainbow colour in turn (.rbk1-6, same palette as main pages); banners get the soft rainbow gradient with pink line icons; on tablet portrait boxes size to their content instead of stretching, and single-table templates go full width. Reviewed all 99 templates at 1032x1376 (contact sheets in scratchpad tpl170/). Still to polish: Product Launch notes gap, Product Ideas board spacing, grey stat tiles, plain tables on Passwords and Client tracker.

- 16 Dec (v171 PREVIEW at /beta?demo&sample#tpl-christmas, built on v170; customers on v169): Christmas planner gift list is now one list per person (Christina: each person needs their own list of what they want). Cards per person: name, budget, items with bought tick and price, '£x of £y spent', + Add person. Stored as people.i.{name,budget,items.j.{t,price,c}}. Old single gift list (gifts) still shows underneath only if a customer already filled it in; stats count both.
- 16 Dec: Christina OK'd; v170 (rainbow bonus templates) + v171 (Christmas lists per person) rolled out to everyone (index.html = beta.html). Checked an old-style gift list still shows and counts in the totals, so no customer data is lost.
- 16 Dec (v172 PREVIEW at /beta?demo#tpl-gratitude): Gratitude journal nudge. When today's entry is empty, an animated card (flowing rainbow border, ringing bell with sparkles, pulsing button) says 'Today's page is waiting for you'. 'Remind me every day' opens a time picker (5am to 11:30pm, saved as settings.gtime) and 'Add to my calendar' makes a repeating daily event that links back to the page (Google: recur=RRULE:FREQ=DAILY; Apple: /api/ics now takes r=daily, adding RRULE + an alert, and u= for an app.liveloveplanners.com link only). Sets settings.gremind so the button then reads 'Reminder set for 8am · Change'. The × hides it for today only (settings.gnudgeOff = today's date, so it syncs across devices; compare as String because data-set turns digits into a number). Hidden once anything other than the mood is filled in. Reduced-motion users get no animation. dailyLink() helper can be reused on other pages.
- 16 Dec (v171b live with Christina's OK, v173 = v172 + same fix on preview): Christina couldn't add more Christmas lists or gifts on her laptop. fitAll() marks an overflowing column .full, which hides every + Add button. The Christmas lists column now scrolls (overflow-y:auto, which fitAll skips), so each person's '+ Add' (more gifts) and '+ Add person' always show. Tested at 1000x640.
- 16 Dec (v171c live with Christina's OK, v174 preview): Christmas lists jumped back to the top after ticking a box or typing a price. rerender() only kept the scroll position of .scroll elements; it now keeps .col too, so any scrolling column stays put.
- 16 Dec (v175 PREVIEW, built on v174 so it also has the gratitude reminder): Christmas planner split into tabs (UI.xmt): Gifts (countdown, totals, person lists), Countdown (3 weeks / 2 weeks / 1 week before / Christmas Eve checklists at tl.w3/w2/w1/eve, ghost ideas per row via rowsHtml ph arrays, 'Use these ideas' button fills empty rows, data-xmfill + XM_TL), Christmas Day (menu, Who's coming = guests, Timings = timing, Traditions = plans), Other bits (todo, cards, food, deco). All existing fields keep their keys, so nothing is lost. Every column scrolls instead of hiding + Add.
- 16 Dec: Christina said 'Roll out'. v175 (Christmas planner tabs + gratitude reminder + scroll fixes) is live for everyone (index.html = beta.html). Checked every existing Christmas field (people, gifts, todo, cards, menu, plans) still renders.
- 16 Dec (v176 PREVIEW): Search 'Pick up where you left off' only ever showed Bonus templates because recentAdd() read the title from .ph h1, which template pages don't have. Now uses .banner h1 / the template's h1 on #tpl and #pg pages, and falls back to the page name (Month, Week) elsewhere. Titles are title case. Waiting for Christina's OK to go live.
- 17 Dec: Christina said yes; v176 (search 'Pick up where you left off' shows the exact template) is live for everyone (index.html = beta.html).

## Dream edition demo (17 Dec, preview only)
- 17 Dec (later): Christina wants the dream house look (pink and purple sky, snowfall, bottom tabs only, no top or side tabs) with planner features inside, NOT the dream layer inside the old planner. `/dream` is now the standalone dream house: source `dream/standalone/src-v2.html`, run `python3 dream/standalone/transform.py` to make `src.html` (planner fonts Forum/Figtree/Dancing Script, /sample/vision images, calendar reminders Google or Apple via /api/ics, + Today on dream steps, tap-through links), copy to `app/dream.html`. Saves in the browser only (localStorage llp-dream27). The earlier layer version (`dream/build.py`, layer.js/css) is kept but no longer used.
- (Earlier version) New page app.liveloveplanners.com/dream (file `app/dream.html`), built by `python3 dream/build.py` = live `app/index.html` + `dream/layer.js` + `dream/layer.css`. Live planner (`index.html`) is untouched.
- Adds: intro screen (2027 countdown), 20-minute dream session (Missy's method: reflect, 3 areas, 3 goals each with photos, blockers, helpers, habits into the habit tracker, check-in day), Dreams page (#dreams: swipe cards, then two journal pages per dream: photo, why, where it stands counter, steps with + Today and calendar reminder, blockers, helpers, books, skills, inspiration, deadline with calendar link), dashboard dream spotlight with star sky (replaces vision card when dreams exist), bottom tabs (Home, Dreams, Habits, Today, Week, Month, Money, Tasks), seasonal sky particles, dream film, monthly wrapped, star fly on ticks.
- Data: doc('dreams') {wins, areas, blockers, plan, helpers, checkin, list:[dream]}. Sample dreams via `?demo&sample` (dmSeed).
- Demo link: /dream (tap See an example). Rebuild after any change to index.html so the demo stays in step.
- To do next (Christina's list): day page sections on/off incl meals + spending, add-as-I-go daily pages, habits I'm letting go, week list/schedule look, month side panels, then decide if/when the dream layer goes into the live planner.

### Dream edition v4 (18 Dec)
- Full overhaul of /dream: no cursive anywhere (Cormorant Garamond + Jost), new page header pattern (small uppercase line + title with italic accent), even card spacing, 36px lines, stronger white dock.
- Default colour scheme is now "Purple sunset" (deep violet to magenta to peach, sun glow, snow). Other schemes: Lilac dusk, Blush, Sage, Champagne, Ocean. Saved demo state moves to Purple sunset once.
- Dreams page fits one screen on desktop: left rail (areas + film + add), photo card with goal page opening beside it, tabs Action plan / Mindset / Support.
- Mobile pass: iOS-style dock, header gear top right, Today in a sensible order with empty hours hidden (All hours toggle), compact week rows, habits stacked, no sideways scroll.
- Files: dream/standalone/v3.html (first overhaul), v4.html (purple sunset + mobile) -> app/dream.html.

### Dream edition v5 (18 Dec)
- Card titles now big serif with an icon tile; "Open day" style text links replaced by round arrow icons. Shorter labels everywhere (Focus, Top 3, Keep, Let go, Savings...) and far fewer helper sentences (ADHD-friendly).
- Home hero: greeting, days to 2027, a bold "Up next" tile with one big tick (moves to the next thing), and 4 progress rings (to do, habits, stars, spent).
- Dock: Week and Month removed, new "2027" tab = year at a glance (12 mini months; tap a day -> Today, week number -> Week, month name -> Month). Week/Month headers have a "< 2027" back pill.
- Week schedule: column lines, today column tinted, filled slots as coloured blocks; on phones a 7-day strip with one day's timeline.
- Dreams on phone: area chips are proper pills with icons; cards slide one at a time.
- Ticks give a little confetti burst (and a tiny buzz on Android).
- File: dream/standalone/v5.html -> app/dream.html.

### Dream edition v6 (18 Dec)
- Ocean colour scheme replaced by Midnight blue (near-black navy sky, navy accents, periwinkle highlights). Anyone on Ocean moves to Midnight blue automatically. File: dream/standalone/v6.html.

### Dream edition v7 (18 Dec)
- 6 bold colour schemes only: Purple sunset (default), Midnight blue, Berry pink, Golden hour, Emerald, Ruby wine. Old light schemes move to the nearest bold one.
- Dark mode: Light / Dark / Match my phone in settings. Dark cards, lighter accents, dimmed sky.
- Dream goal panel redone: big progress ring, three icon tiles (deadline month, Remind, Edit), icon tabs Plan / Why / Help, no repeated title or label text. Counter is an icon tile.
- File: dream/standalone/v7.html.

### Dream edition v8 (18 Dec)
- Midnight blue is always dark (navy cards, no white). Dark mode cards in every scheme are tinted with that scheme's deep colour instead of grey. File: dream/standalone/v8.html.

### Dream edition v9 (18 Dec)
- No small uppercase header lines above page titles anywhere (e.g. 'Vision 2027' removed). Week/Month keep a '< 2027' back button in the action row; Home shows the date as a chip.
- Dream cards, the Home dream spotlight and the dream film show a frosted glass icon badge for the life area instead of the word (money, home, heart, me, career...). File: dream/standalone/v9.html.

### Dream edition v10 (18 Dec)
- Day page sections each have their own look: Meals = four plates with icons (breakfast cup, lunch bowl, dinner plate and cutlery, snack apple); Water = a glass that fills with moving water, +/- and drop counter; Spending = a bank card showing spent today with bank-style payment rows; Grateful = cream journal page with margin line and ribbon; Notes = spiral dot-grid notebook; Energy = tappable 5-cell battery that changes colour, bolt when full.
- Schedule set in settings: day starts (5-9am), day ends (5-11pm), slots every 30 min or hour. All slots always shown; current slot highlighted on today.
- Desktop columns: Focus/Top 3/To do/Grateful | Schedule/Water/Energy | Meals/Spending/Notes. File: dream/standalone/v10.html.

### Dream edition v11 (18 Dec)
- New colour moods (approved mockup): Purple Sunset (default), Midnight Blue, Berry Pink, Onyx (black), Emerald, Cherry Velvet. Each has a glowing light source at the bottom, frosted glass cards, white text, and buttons/ticks/rings that glow in the mood's gradient. Golden Hour -> Onyx and Ruby Wine -> Cherry Velvet for anyone who had them. Light/Dark setting removed (every mood is now the glowing dark style).
- Day page: Grateful = three glowing points with italic lines that fade + streak chip; Water = 8 glass tumblers that fill in the mood colour, + Glass button, glowing progress line; Energy = sleek glass battery that fills smoothly, tap a level (Low/Meh/Okay/Good/Charged). Notes is a glass dot-grid notebook.
- Mockup: /home/claude/mock/colour-moods-mockup-v2.png. File: dream/standalone/v11.html.

### Dream edition v12 (18 Dec)
- Dream goal page is solid white (not glass) and everything is in one view, no tabs: area + deadline chips + remind bell, goal title, progress bar with %, steps done, Action steps, then My why and Resources (simple checklist) side by side.
- Removed: progress ring, Plan/Why/Help tabs, People/Books/Skills/Inspo, blockers, counter, affirmation box. File: dream/standalone/v12.html.

### Dream edition v13 (18 Dec)
- Action steps: minutes replaced by a Due date pill (tap to pick a date, shows e.g. "15 Jan"); clear "Today" button that adds the step to today's to do and turns into "On today". Per-step calendar icon removed from the goal page.
- Editing the goal title updates the photo caption as you type.
- Affirmations are now the user's own per dream ("Add an affirmation for your photo"), shown on the photo only if written. The built-in area affirmations were sample text I wrote; example data keeps one per area so the demo shows it.
- Placeholder text readable in every colour mood (white 55% on glass, darker on the white goal page). File: dream/standalone/v13.html.

### Dream edition v14 (21 Dec)
- Christina's own photos for the dream areas: Me (glowing skin portrait), Love (sunset dinner ring), Home (new keys, white kitchen), Family (newborn holding hands), Travel (tropical waterfall). Files in app/sample/vision/, originals kept as PNG, not resized.
- Family and Travel now have photos; the example now includes Family and Travel dreams (21 dreams). Saved demos get the Family/Travel photo once on their first dream of that area.
- To do: Money still uses sunset.jpg, which is the same ring photo as Love. Needs its own Money image. Planned: per-area "Choose a photo" picker using images Christina is sorting from her "sort please" folders, plus "Upload your own". File: dream/standalone/v14.html.

### Dream edition v15 (21 Dec)
- Example now has only 5 dreams, one per area with Christina's photos: Home, Me, Love, Family, Travel (Money and Career removed, no extra dreams per area). Home is the detailed one (why, resources, progress).
- A browser still holding the old 21-dream example switches to the new one automatically on next visit (colour mood kept). File: dream/standalone/v15.html.

### Dream edition v16 (24 Dec)
- Fix: Money page Spent card was squashed into one thin column on laptop (its full-width class .c12 was never defined), so item names and amounts overlapped. Now spans the full width; phone unchanged. File: dream/standalone/v16.html.
- 24 Dec (v177 PREVIEW at /beta?demo&sample#tpl-travel and #tpl-christmas, customers on v176): Travel and Christmas planner glow-up (mockup canvas 'Planner glow-up: Travel & Christmas'). Travel: plane flying a dotted path and drifting clouds in the banner, map been = mint #5fb8a6 / want = peach #f2a07b, 'x days to go' pill from the departure date, cream/mint/blush cards, washi tape, bow on Notes. Christmas: fairy lights and falling snow in the banner, countdown card with swinging bauble, budget card with ribbon progress bar and '£x left', gifts-bought card with gift icons, person cards in blush/sage/gold with bows. Sample mode now has a Santorini trip. Same data fields, display only. Christina's decision: NEW CUSTOMERS ONLY. glowOn() = settings.look===2, set when someone finishes the setup builder (and in sample mode); existing customers have no look flag so keep the old pages. Possible later: a Settings switch so existing customers can opt in. Versions saved in scratchpad dash-app/index-v176-full.html and index-v177-full.html. Waiting for Christina's OK before beta.html goes to index.html.

- 26 Dec: Vision board demo (free-move board with stickers tray, words, notes, washi, layouts, backgrounds, rotate/resize) at app.liveloveplanners.com/demo/vision (standalone page, not part of the planner, noindex). Claude artifact copy: "Vision board demo". Waiting for Christina before building into beta vision boards.
- 26 Dec (v178 LIVE, new customers only via glowOn() = settings.look===2; existing customers keep the old pages): Christina said roll out.
  - Christmas planner glow-up (from v177).
  - Travel planner REDESIGNED phone-first (replaces the v177 travel glow she didn't like): trip pills, cover photo per trip (items.N.cover, uploaded with saveImage 'trip'), big destination/dates/nights, summary card (days to go, budget, packed), tap-to-open sections (Trip details, Where we're staying, Packing with progress bar, Places to visit, Things to do, Notes; open state in UI[k:sec:id]), travel map card (mint been / peach want). Same data fields as before. Sample trip is now Bali with the waterfall cover.
  - 2027 vision board (#vision only, monthly boards unchanged): toolbar Photos / Words / Note / Stickers / Tape / Layouts / Background above the board. New sticker kinds in the normal stickers list: c:vbt title, c:vbq quote card, c:vbl label, c:vbp goal pill, c:vbb colour block (can hold an image), c:vbf empty photo frame (tap Add photo to fill), c:pf puffy sticker (15 original SVGs), c:ws word sticker, c:tp washi tape. Photos get frames via fr: tile/plain/pol/arch (tile uses a/ma/ta aspect per device). Selected items get Colour/Frame and Bring to front buttons. Layouts: Mosaic (4 columns laptop, 2 columns phone/tablet, scaled to the real board), Tidy grid, Start blank (asks first, undoable). Background saved in year.vbbg. Sample 2027 board builds the mosaic from /sample/vision/web/ photos on first view (VBSAMPLE). Previews (dashboard, year at a glance) render the new kinds.
  - Version copies in scratchpad dash-app/: index-v176-full.html (before), beta-before-v178.html, index-v178-full.html.
- 26 Dec (v179 live): Christina's decision: NO new vs classic. The new Travel, Christmas and interactive 2027 vision board are on for EVERYONE (glowOn() returns true). Same saved data, display only, nobody loses anything. The settings.look flag is no longer used.
