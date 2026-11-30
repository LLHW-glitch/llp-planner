# Handover: Live Love Planners online Budget Planner system

Written 30 Nov 2026 at the end of the 2027 Online Planner launch, so a new chat can build the budget system without Christina re-explaining anything. Read this whole file first, then `CLAUDE.md` and `PROJECT_LOG.md` (the planner's full history and every decision).

---

## 1. The brief, in Christina's words

> "I wanna create a whole range of online systems, the first being a budget planner because I think the timing for that is right and I want it to really pop off in January. Basically, I want it to look like my online planner system, but for finances."

So:
- **Product:** a pay-once online budget planner that runs in the browser (phone, iPad, laptop), sold on liveloveplanners.com. Same feel, quality and buying flow as the 2027 Online Planner.
- **Timing:** it has to be selling for the January "sort my money out" moment. New Year money resets are the biggest budgeting window of the year. Plan the build so a sellable version exists well before then, and keep the scope in check.
- **It's the first of a range** of online systems. Build it so the next one (home, family, business...) can reuse the same base: one login, one account, entitlements per product.

### What Christina has already said she wants in a budget product (from her memory notes)
- Simple version: a Start Here page, a Setup page, and the budget on one page.
- "Ultimate" standard sections: **dashboard (visual, charts), bills, spending/expenses, savings, income (monthly/paycheck), sinking funds, debt, annual and monthly**. Optional extras: **subscriptions, investments, challenges, wedding, Christmas**. It must be visual, well navigated and simple.
- **Customers always ask to budget month to month, not delete data to reset, and look back on past months.** So: 12 months, each kept, with year totals.
- Wants it to **look app-like**: cute navigation, icons and line art, **no errors whatsoever**.
- Long-held idea: an online budgeting app with login where **customers pick which trackers they want** (Start Here, Dashboard, Monthly and Annual as defaults) and **all chosen trackers interlink**.
- Keep the **category icon library** feel from her original spreadsheet (category icons next to spending categories).
- She chose the **"Lavender Bento"** dashboard look for her Ultimate budget spreadsheet (lavender, bento-box card grid). Worth echoing as one colourway.

### What already exists in the 2027 planner that you can lift
The planner already has finance pages in `app/index.html` (search for these functions): `vMoney` (monthly budget: money in, bills, spending, left after saving, financial goal, income / bills / spending / savings & sinking funds / debt payments / notes), `vPaycheck`, `vSinking`, `vNospend`, `vIncome`, `vRecurring`, plus bonus templates for savings goals, debt payoff and subscriptions. Helpers `money(m)`, `daySpend`, `numv`, `dayDocsIn` add up totals, and the daily "Spending" swap box feeds the month's Spent figure. Screenshots: `design-reference/planner-money-1.png`, `planner-sinking.png`, `planner-paycheck.png`. **Start from these, don't invent new patterns.**

---

## 2. How the planner is built (copy this architecture)

| Part | What it is |
|---|---|
| App | One self-contained file, `app/index.html` (plain JS, no framework, ~4,200 lines). Views are functions `vSomething()` that return HTML strings. Data is a set of JSON "docs" keyed by name (e.g. `m1`, `d20270104`, `settings`). Edits save per field with `data-k` (doc) and `data-f` (path) attributes on inputs. |
| Hosting | Vercel project `llp-planner-app`, deploys `main` of GitHub `LLHW-glitch/llp-planner` automatically, root `app/`. Live at app.liveloveplanners.com. The Vercel connector can't see this project; use the dashboard in Chrome. |
| Database and login | Supabase project **"LLP Planner"** (`hanqpldjcegadyrrxzvw`, London). Tables `planner_docs` (+ history), `access_codes`, `entitlements`; RPC `apply_patch` saves, realtime syncs devices. Email + password sign in, emailed link for forgotten passwords (Resend SMTP, domain updates.liveloveplanners.com). |
| Buying | Shopify product → customer gets one email, Shopify's order confirmation, restyled, containing a code worked out with HMAC from the order confirmation number. The Shopify webhook → edge function `shopify-order` saves the same code. The first screen of the app is email + code + choose password (edge function `claim-code`). |
| Free try | `?try` gives a 24 hour preview (nothing saved, localStorage), `?demo` and `?demo&sample` give previews. Visitor tracking for try/demo goes into `trial_events` (insert only). Saved copies of the preview are blocked (v117). |
| Offline | "Download my planner" exports an .html copy with data embedded (`LLP_OFFLINE`). |

**Recommendation for the budget system (confirm with Christina before building):** use the **same Supabase project and the same login**, and add a `product` to `entitlements` and `access_codes` (e.g. `planner-2027`, `budget`), so one Live Love Planners account opens every system she sells. Host it at its own path or subdomain (e.g. `budget.liveloveplanners.com`, a second Vercel project from the same repo, or `app.liveloveplanners.com/budget`). Don't touch any other Supabase project.

Should the budget system be dated (2027) or undated (use every year)? Budgeting suits undated/rolling years better, and Christina has talked about "use forever" versions. **Ask her this first**, because it changes pricing and the data model.

---

## 3. Design system (match this exactly)

Look at `design-reference/` first: dashboards in Rainbow, Blush and Afterdark, phone dashboard, week and day pages, sticker page, iPad mockup, year/month/budget/sinking/paycheck/setup/builder pages.

- **Fonts:** `--display: 'Forum'` (page titles, big numbers, card headings), `--body: 'Figtree'` (everything else), `--script: 'Dancing Script'` (the name in "Emma's 2027" and small flourishes). Loaded from Google Fonts.
- **Colourways (12),** each with a light fill and a line/accent colour: Linen `#faf0e6 / #935927`, Blush `#ffe7ef / #ef90ab`, Sky `#d7f2ff / #0091d7`, Arctic `#ffffff / #1b1b1b`, Breeze `#e0f2ec / #50b694`, Orchid `#f2eafb / #b48fe0`, Midnight `#ffffff / #1b1b1b`, Shea `#f1eae4 / #b18a70`, Slate `#b1c0cd / #4a6174`, Dusty Rose `#e7cbcb / #d7a9a9`, Afterdark (dark mode) `#1b1b1b / #ffffff`, **Rainbow** (each month and section gets its own pastel, on white). **Default colour is Rainbow.** Set with `data-tone` on `<html>` and CSS variables `--light`, `--line`.
- **Layout pieces:** soft rounded cards with a coloured header band and thin coloured border; Forum page title with a grey subtitle beside it; summary tiles in a row (label small, big Forum number); tables with a tinted header row, `+ Add row` links and a small × per row; pill buttons; round icon buttons top right (undo, redo, search, photos, stickers, add, settings); top tabs (Dashboard, Year, Quarter, Month, Week, Day) in the section colours; vertical month tabs down the right edge; "‹ ›" arrows to move between months.
- **Personal touch:** the user's name in script ("Emma's 2027") top left, a setup builder on first login (name, colour, start day, choices with real previews), stickers and photos you can drag onto pages.
- **Phones:** everything must work and look good on a phone. Tables scroll sideways instead of spilling. **Popups are centred on mobile, never pinned to the bottom like a sheet.** Check the iPhone SE size too.
- **Quality bar:** Christina notices spacing, cut-off images and anything that "looks off". Screenshot every change at desktop and phone size before telling her it's done.

---

## 4. How to work with Christina (her standing preferences)

- Short, direct replies. No waffle, no corporate or AI-sounding phrases, **no em dashes**, no time estimates for when she'll get things done.
- Give a recommendation, not a list of equal options. Push back on ideas that won't pay off. Her filter is getting Live Love Planners to £30k a month without working more hours, so prefer reusable systems and automation.
- Say what you're about to do before heavy steps (she watches her credits).
- At the end of any batch of files, say where they're saved (folder and file names).
- Anything written in her voice should sound like her talking to a friend. Marketing emails use her plain letter style ("LLP plain letter" template in Shopify Messaging). Her copy should be stronger than generic marketing: say what's included and the benefit.
- USA is a big audience: show dollar prices too, and use neat local prices (her planner is £17 / $17 launch, £37 compare-at).
- Every link to an external site opens in a new tab.
- Keep old versions: save app changes as new versioned files rather than overwriting. Update the project log at the end of every task and commit.
- **Never** paste or ask for passwords or API keys (she pastes secrets herself). Ask before sending emails to customers, deleting anything, buying, or changing payments. Test emails go only to hoyte_20@yahoo.co.uk and liveloveplanners21@gmail.com.

---

## 5. Tools and gotchas learned the hard way

- **Shopify:** the Shopify connector is linked to her other store (Her Sunday Society). For Live Love Planners use Chrome: `admin.shopify.com/store/uxu71y-mr`. Live theme is "Live Love x - Dream Quiz" (id 207821701460), edited in the browser code editor (paste via the clipboard, Ctrl+G to jump to a line). The Dawn-based theme hides empty divs (`div:empty{display:none}`).
- **Shopify Messaging** emails: paste code into the editor (click, Cmd+A, Cmd+V); a raw `&` in a link breaks validation, use `&amp;`. Liquid like `{{ customer.first_name }}` and `{{ customer.id }}` works.
- **Sandbox:** the cloud workspace can't reach most websites (Google Fonts, Shopify CDN). For local screenshots, swap Google Fonts for the @fontsource files in `pdf/node_modules/@fontsource` and test the app by routing `https://app.liveloveplanners.com/**` to the local file in Playwright (file:// previews are blocked since v117). See `tests/` and `PROJECT_LOG.md` for the exact recipes.
- **Deploying the planner:** deploy file = the first 4 lines of the Supabase config + the app + `</body></html>`. The app's working copies were kept in the old chat's scratchpad, which a new chat won't have, so use `app/index.html` in the repo as the source of truth.

---

## 6. Parked, come back later (not part of the budget build)

- **Etsy listing for the 2027 Online Planner:** claim page `app.liveloveplanners.com/etsy` and edge functions `etsy-auth` / `etsy-claim` are built and deployed. Christina is part way through creating the Etsy developer app (she filled in the form: Seller Tools, just myself, not commercial, read sales data). Still to do: approval, callback URL, paste `ETSY_KEYSTRING` and `ETSY_SHARED_SECRET` into Supabase secrets, open `.../etsy-auth?start=1`, test with a real order, then create the listing as a draft from `etsy/listing.md` + `etsy/2027-Online-Planner-Access.pdf`. Price not confirmed (recommended £17).
- Follow-up email to trial users who didn't buy, scheduled for 1 Dec (text in `shopify/followup-tried.txt`).
- After-sales check-in email is live (Shopify Flow, 3 days after any paid order).
- Ideas Christina floated, not decided: "use forever" undated planner, $29 lifetime version, 2028 edition with data carry-over, translations (browser translation works for now).
