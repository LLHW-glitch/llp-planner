Paste everything below the line into the new chat.

---

Hi! I'm Christina from Live Love Planners. I want to build an online **Reading Journal** system, an app-like version of my bestselling Goodnotes reading journal. It lives at **reading.liveloveplanners.com** (the same pattern as budget.liveloveplanners.com and monthly.liveloveplanners.com). It should be very visual, eye-catching and fun to fill in, a bookish planner rather than a database.

Before you do anything, get up to speed so I don't have to re-explain:

1. Add and clone my GitHub repo **LLHW-glitch/llp-planner** (push access).
2. Read `CLAUDE.md`, `PROJECT_LOG.md` and `BUDGET_SYSTEM_HANDOVER.md` (the budget system is the sister project, so reuse its approach to hosting, login and setup).
3. Look at every image in `design-reference/`. Match the fonts, colourways (Rainbow default), cards, tabs, setup builder and phone layouts.
4. Open `app/index.html` and study the reading pages that already exist in my 2027 Online Planner: book library, the bookshelf (coloured spines, I love it, keep that style), covers view and book review page. Reuse these patterns rather than starting from scratch.
5. Check my memory notes and preferences.

**My existing product (the base):** https://www.etsy.com/uk/listing/1296487306 (about 1.9k reviews, 4.8). It includes yearly reading goals, a wishlist, currently reading, a book library, review pages, favourite quotes, a series library and series overviews, book of the month, a yearly wrap up, favourite books and authors, monthly reading and monthly wrap-up pages, challenges (10/25/50/100/200 books, 52 in 52, bingo, A to Z), a books-I-didn't-finish list, a library book tracker, a lending tracker, new releases, a quote tracker and notes pages.

**What the top Google Sheets trackers add, which I want, done better:**
- Bestseller https://www.etsy.com/uk/listing/1454699914 (430 reviews): covers fill in automatically from the ISBN; a dashboard with a year filter (books read, pages, hours listened, top genres, books owned); visual bookcases you can sort; a cover gallery; search and filters; wishlist total cost; a purchased list and book spending; series stats; a calendar of books started and finished; a reading streak habit tracker.
- https://www.etsy.com/uk/listing/4533582716: tracks physical, ebook, Kindle and audiobook formats; star and spice ratings; audiobook time; upcoming releases; a TBR list.
- Gaps buyers complain about, which we fix: no ISBN or title lookup for covers, and having to move everything by hand to a new version. Ours should find covers by title or ISBN (a free book API) and carry over year to year.

**What's known and what's assumed:** the features above come from the listings. Which ones buyers value most is my assumption from review counts, so check it.

Then, before building, ask me only what you genuinely need to decide (dated or undated, same login as my planner, price, whether planner customers get it as a bonus) and give me your recommendation for each. Write a short plan: what's in version 1 and what waits. Then start building, and keep me posted with screenshots at desktop and phone size. I'll set up the subdomain DNS myself when you tell me exactly what to add.
