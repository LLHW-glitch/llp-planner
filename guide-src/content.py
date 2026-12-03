# Every page explained: content for /guide/pages/
# Each page: (slug, image, title, what it's for, [(label, what it does), ...], optional tip)

GROUPS = [
("monthly", "Your monthly pages", "These come with every month. Find them from the month tabs on the right, or tap the <b>+</b> at the top and choose a page for that month.", [
 ("money", "money", "Monthly budget", "Your money for the month on one page: what comes in, what goes out and what's left.", [
  ("Summary tiles", "The totals at the top add themselves up from everything below: money in, bills, spending and what's left after saving."),
  ("Financial goal", "One line for what you're working towards this month, like paying off a card or saving for Christmas."),
  ("Income", "Each source of money, what you expected and what actually arrived."),
  ("Bills", "Each bill, the day it's due, the amount and a tick when it's paid."),
  ("Spending", "Everything you buy. Anything you log in the Spending box on a daily page lands here by itself."),
  ("Savings and sinking funds", "What you put aside this month and what it's for."),
  ("Debt payments", "What you paid off this month and what's left to pay."),
  ("+ Add row and ×", "Add as many lines as you need. The × removes a line."),
 ], "Turn the budget on or off for every month in Settings, under Extra pages."),
 ("habits", "habits", "Habit tracker", "Tick off your habits every day and watch your streaks build.", [
  ("Edit your habits", "Choose the habits you want to track. They carry through every month."),
  ("Daily grid", "One row per habit, one box per day. Tap a box to tick it."),
  ("Total", "How many days you managed each habit this month."),
  ("Your year of habits", "See how each month went across the whole year."),
 ], "Your habits also show on the dashboard and daily page, so you can tick them off from there too."),
 ("workout", "workout", "Workout log", "A simple log of every workout and how it felt.", [
  ("This month's fitness goal", "What you're aiming for, like three strength sessions a week."),
  ("Date and activity", "When you trained and what you did."),
  ("Time", "How long you spent."),
  ("Sets, reps or distance", "The detail, like 3×12 squats or a 5k run."),
  ("How it felt", "A quick note so you can see your progress over time."),
  ("+ Add workout", "Adds another line."),
 ], "Using the Exercise box on your daily page? Those minutes add up there too."),
 ("wellness", "wellness", "Wellness tracker", "Sleep, water and mood, one line a day.", [
  ("Sleep", "Hours slept each night."),
  ("Water", "Glasses of water each day."),
  ("Mood", "Tap Low, Meh, OK, Good or Great."),
 ], None),
 ("mvision", "mvision", "Monthly vision board", "A board for what you want each month to look and feel like.", [
  ("+ Add photos", "Upload photos from your phone or computer. Drag them around and resize them however you like."),
  ("Stickers and words", "Add stickers and words to the board."),
  ("Notes", "Intentions, ideas and anything to remember for the month."),
 ], "Pictures with see-through backgrounds keep them, so cut-out stickers sit nicely on the board."),
 ("reflect", "reflect", "Monthly reflection", "Look back on the month before you plan the next one.", [
  ("How would I rate this month?", "Give the month a score."),
  ("Highlights", "The moments you loved."),
  ("Intentions next month", "What you want next month to be about."),
  ("To start, to continue, to stop", "Three quick lists to adjust your habits and routines."),
  ("Biggest challenges and lessons learnt", "What was hard and what it taught you."),
  ("Areas of my life", "A quick check on how each part of life is going."),
 ], None),
]),

("yearly", "Year pages and tools", "Pages that sit across your whole year.", [
 ("vision", "vision", "2027 vision board", "Photos, words and dreams for the year ahead.", [
  ("+ Add photos", "Upload as many photos as you like and arrange them on the board."),
  ("Stickers and words", "Decorate your board with stickers and words."),
  ("Word for the year", "One word to guide your year."),
  ("The life I'm creating", "Describe how you want 2027 to feel."),
  ("Monthly boards", "Jump to the vision board for any month."),
 ], None),
 ("brain", "brain", "Brain dump and focus timer", "Get everything out of your head, then sort it later.", [
  ("Type anything and press Enter", "Adds it to your list straight away."),
  ("Personal or Work", "Choose which list it belongs to. You can change it at any time."),
  ("Day (optional)", "Give it a day and it appears on that day's Personal or Work to do list."),
  ("Done", "Tick it off when it's sorted. Ticking it on the day page works too."),
  ("Focus timer", "Type what you're focusing on, pick 15, 25, 45 or 60 minutes (or your own), then tap Start. A soft chime plays when the time is up."),
 ], None),
 ("recurring-open", "recurring", "Recurring tasks", "Set a task once and it shows up on the right days by itself.", [
  ("Task", "What needs doing, like water the plants or bins out."),
  ("Time (optional)", "Add a time and it slots into your daily schedule."),
  ("How often", "Choose how often it repeats."),
  ("Which days", "Pick the days it should appear."),
 ], "Recurring tasks appear on your day pages, dashboard and calendar, ready to tick."),
 ("journal", "journal", "Daily journal", "A new prompt every day, with every entry saved in one place.", [
  ("Today's prompt", "A question to get you writing. A new one appears each day."),
  ("‹ All entries", "See everything you've written, newest first."),
  ("Go to this day", "Jump to that day's planner page."),
 ], "Turn the journal on or off in Settings."),
 ("sections", "sections", "Custom sections", "Make a section for anything: a course, a project, the kids, a side hustle.", [
  ("Name section", "Give each section its own name. It shows in your menu."),
  ("Paper", "Choose lined, dot grid, grid, Cornell or blank paper for that section."),
  ("Open section ›", "Opens the section so you can start writing."),
  ("+ Add a page", "Add as many pages as you need inside a section."),
  ("+ Add a section", "Make another one."),
 ], None),
 ("organise", "organise", "Organise my pages", "Choose where every extra page lives in your planner.", [
  ("Year and month columns", "Put a page in the year so it's always there, or in a particular month."),
  ("+ Add a page", "Add a bonus template or notes page straight into the spot you want."),
 ], "Find it from Bonus templates, then tap Organise my pages."),
]),

("finance", "Finance templates", None, [
 ("savings", "savings", "Savings goals", "Track each thing you are saving for.", [
  ("What are you saving for?", "Name your goal."),
  ("Why is this important to you?", "Your reason. It helps on the days you're tempted to dip in."),
  ("Target and by when", "How much you need and the date you need it by."),
  ("Savings jar", "Fills up as you add money, with the percentage saved."),
  ("Date and amount", "Log each time you put money aside. The total updates itself."),
  ("+ Add another savings goal", "Track as many goals as you like side by side."),
 ], None),
 ("debt", "debt", "Debt payoff calculator", "Work out the fastest way to pay off what you owe, and see your debt-free date.", [
  ("Snowball or avalanche", "Snowball pays the smallest balance first for quick wins. Avalanche pays the highest interest first to save the most money."),
  ("Extra each month", "Anything extra you can pay on top of your minimums."),
  ("Summary tiles", "Total left to pay, your debt-free date, the interest you'll pay and how many months to go."),
  ("Debt details", "The name, balance, interest rate and minimum payment for each debt."),
  ("Thermometer", "Fills up as you pay each debt down."),
  ("Date and payment", "Log every payment. The balance and totals update."),
 ], None),
 ("subs", "subs", "Subscriptions", "See exactly what you pay every month and every year.", [
  ("Totals", "What all your subscriptions cost per month and per year."),
  ("Subscription and cost", "Each one and how much it costs."),
  ("Paid", "Monthly or yearly."),
  ("Renews on", "The date it renews, so it never catches you out."),
  ("Keep?", "Decide whether it stays or goes."),
 ], None),
 ("c52", "c52", "52 week savings challenge", "Save a little more each week for a year.", [
  ("Weekly boxes", "Each box is that week's amount, from 1 up to 52. Tap it once you've saved it."),
  ("Total saved", "Adds up everything you've ticked."),
  ("Starting amount", "Change the number to scale the challenge up or down."),
 ], None),
 ("sinking", "sinking", "Sinking funds", "Save for the big things before they arrive.", [
  ("+ Add a fund", "Add a fund for anything coming up, like Christmas, car repairs or a holiday."),
  ("Target", "How much you need."),
  ("Saved so far", "What you've put aside already."),
  ("Each month", "How much to save each month to get there in time."),
  ("Needed by", "The date you need it."),
 ], None),
 ("paycheck", "paycheck", "Paycheck budget", "Give every pound a job each payday.", [
  ("Whose pay is this?", "Name it, like your pay or your partner's."),
  ("Paycheck date and amount", "When it lands and how much."),
  ("Bills to pay", "Which bills come out of this pay, with a Done tick for each."),
  ("Savings and sinking funds", "What goes where."),
  ("Spending money", "What's left for everything else."),
  ("+ New paycheck", "Add the next payday."),
 ], None),
 ("nospend", "nospend", "No spend challenge", "Tick off every day you don't spend.", [
  ("Month tabs", "One calendar for each month."),
  ("Day grid", "Tap each day you didn't spend. The count goes up as you go."),
  ("My reward if I hit my goal", "Something lovely that isn't shopping."),
  ("Money I think I saved", "Your best guess. It's a nice number to see."),
  ("Rules for this month", "What still counts as okay, like groceries and bills."),
 ], None),
]),

("health", "Health and fitness templates", None, [
 ("meals", "meals", "Meal planner", "Plan the week's meals and build your shopping list.", [
  ("Day boxes", "Type what's cooking for each meal, each day."),
  ("+ recipe", "Pick one of your saved recipes for that meal."),
  ("Grocery list", "Your shopping list, with a tick for each item."),
  ("+ Ingredients from this week's recipes", "Adds every ingredient from the recipes in your plan to the shopping list in one tap."),
 ], "Use the arrows at the top to move between weeks."),
 ("recipes-open", "recipes", "My recipes", "Save your favourite recipes and add them to your meal plan.", [
  ("Categories", "Filter by Favourites, Breakfast, Lunch, Dinner, Snack, Dessert, Baking or Drinks."),
  ("+ Add a photo", "A picture of the finished dish."),
  ("♥", "Mark it as a favourite."),
  ("Serves, time and link", "How many it serves, prep and cook time, and a link back to the original recipe."),
  ("Ingredients", "Tick them off as you gather them."),
  ("Method", "Step by step. Add as many steps as you need."),
 ], None),
 ("c30", "c30", "30 day challenge", "Tick off each day of a challenge.", [
  ("Challenge and goal", "What you're doing, like 10,000 steps, and what you're aiming for."),
  ("Month", "When you're doing it."),
  ("30 day boxes", "Tap each day you complete."),
  ("How did it go?", "A note for when you finish."),
  ("+ Add another challenge", "Run more than one at a time."),
 ], None),
 ("weight", "weight", "Weight tracker", "Log your progress over time.", [
  ("Start and goal", "Your start date and weight, your end date and goal weight."),
  ("Unit", "kg, lb or stone."),
  ("Weekly entries", "Log your weight each week to see how far you've come."),
 ], None),
 ("wplan", "wplan", "Weekly workout plan", "Your go-to week of workouts.", [
  ("This week's focus", "Like three strength sessions and two walks."),
  ("Each day", "The workout and how many minutes."),
  ("Exercises", "The moves and the sets and reps, like Squats 3×12."),
 ], None),
 ("mmeal", "mmeal", "Monthly meal planner", "Breakfast, lunch and dinner for the whole month.", [
  ("Month tabs", "Pick the month."),
  ("B, L, D", "Breakfast, lunch and dinner for every day of the month."),
 ], None),
 ("beforeafter", "beforeafter", "Before and after", "Side by side photos to see how far you've come.", [
  ("Name this comparison", "Like 12 week glow up."),
  ("+ Add a photo", "A before photo and an after photo."),
  ("Date and weight", "Under each photo."),
  ("How I feel now", "Energy, confidence, how your clothes fit."),
  ("What made the difference", "The changes that worked."),
 ], None),
 ("measure", "measure", "Body measurements", "Track your measurements month by month.", [
  ("cm or inches", "Choose your unit."),
  ("Start and each month", "Fill in your measurements as you go."),
  ("Change", "Works out the difference from your starting point."),
  ("Notes", "How you measured and anything to remember."),
 ], None),
 ("water", "water", "Water tracker", "Tap a drop for every glass.", [
  ("Daily goal", "How many glasses you're aiming for."),
  ("Drops", "Tap one for each glass you drink."),
  ("Days hit", "How many days you reached your goal this month."),
 ], None),
 ("fitgoals", "fitgoals", "Yearly fitness goals", "Fitness goals for every month of the year.", [
  ("Month boxes", "Add goals to each month, like walk 10k steps three times a week."),
  ("Tick", "Tick each goal when you've done it."),
 ], None),
]),

("wellbeing", "Wellness templates", None, [
 ("selfcare", "selfcare", "Self-care checklist", "Little things that help you feel good, ticked off each day.", [
  ("Your list", "Starts with ideas like reading, a walk or an early night. Change them to suit you."),
  ("Day grid", "Tick each day you did it."),
  ("Total", "How many days this month."),
  ("+ Add something", "Add your own."),
 ], None),
 ("gratitude", "gratitude", "Gratitude journal", "A guided page for any day you want to write.", [
  ("Date strip", "Pick any day. Each day has its own page."),
  ("Today I feel", "Tap Low, Meh, OK, Good or Great."),
  ("Prompts", "Focus for the day, I am grateful for, lessons learnt, your affirmation, quote of the day and more."),
 ], None),
 ("lifewheel", "lifewheel", "Life goals and wheel", "Score each area of life and set a goal for it.", [
  ("The wheel", "Score health, career, money, relationships, family, fun, growth and home. The wheel fills in as you go."),
  ("Where I want to be", "Your goal for each area."),
  ("First small step", "One thing you can do to start."),
 ], None),
 ("manifest", "manifest", "Manifestation", "What you're calling in, why, and the signs it's coming.", [
  ("Name and photo", "What you're manifesting, with a picture."),
  ("Why I want this", "What it will give you and who it will help."),
  ("How it will feel", "Describe it as if it's already here."),
  ("Thank you in advance", "Gratitude for what's coming."),
  ("Signs I've noticed", "Log the little signs along the way."),
  ("It happened! ✨", "Tap it when it comes true."),
 ], None),
 ("affirm", "affirm", "Scripting", "Write your life as if it has already happened.", [
  ("Pick a future date", "The day you're writing from."),
  ("Prompts", "Today I woke up feeling, I'm so grateful that, my favourite part of today was and more, to get you started."),
  ("+ New script", "Write as many scripts as you like."),
 ], None),
]),

("business", "Business templates", None, [
 ("content", "content", "Content planner", "Plan posts on a calendar and see your grid.", [
  ("Your profile", "Your handle, name and bio, like your Instagram page."),
  ("Grid preview", "See how your posts or reels will look together. Drag one into another to swap them."),
  ("Calendar", "Plan each post on its day, marked as idea, ready or posted."),
  ("Platform filter", "Show everything or just Instagram, TikTok, Pinterest or email."),
 ], None),
 ("income", "income", "Income and expenses", "Money in, money out and profit each month.", [
  ("Month tabs", "One page for each month."),
  ("Income", "Date, source and amount of each sale or payment."),
  ("Expenses", "What you spent, the category and the amount."),
  ("Totals", "Your income, expenses and profit for the month."),
 ], None),
 ("launch", "launch", "Product launch planner", "A countdown and checklists for your next launch.", [
  ("Launch details", "What you're launching, the date, price and where it will sell."),
  ("Progress", "How much of your checklist is done."),
  ("Before launch, launch day, after launch", "Ready-made checklists you can tick off and add to."),
  ("Notes", "Anything else."),
 ], None),
 ("clients", "clients", "Client and order tracker", "Orders, due dates and who has paid.", [
  ("Totals", "Number of orders and total value."),
  ("Each row", "Client, project or order, due date, status, price and a paid tick."),
 ], None),
 ("bgoals", "bgoals", "Business goals", "Quarterly targets with progress rings.", [
  ("One box per quarter", "Your goal, where you are now and your target number. The ring fills as you get closer."),
  ("Steps to get there", "The actions that will get you there."),
 ], None),
]),

("lifestyle", "Lifestyle templates", None, [
 ("travel", "travel", "Travel planner", "Trips, plans and packing lists.", [
  ("World map", "Tap a country once for been there, twice for want to go. It keeps count of both."),
  ("Places to visit", "Your travel wish list."),
  ("Things to do", "Ideas for your trips."),
  ("Each trip", "Where you're going, packing checklist, accommodation with check in and out dates, and notes for bookings."),
  ("+ New trip", "Plan more than one."),
 ], None),
 ("cleaning", "cleaning", "Cleaning schedule", "Daily and weekly jobs in one place.", [
  ("Every day", "Jobs to tick each day of the week."),
  ("Monday to Sunday", "Jobs for each day."),
  ("Monthly jobs", "The bigger jobs that come round once a month."),
 ], None),
 ("reading", "reading", "Book library", "Your bookshelf, reviews and favourite quotes.", [
  ("Bookshelf and covers", "See your books on a shelf or as covers."),
  ("+ Add a book", "Opens a review page for the book: cover, star rating, author, genre, pages, dates, format and how far through you are."),
  ("Favourite quotes", "Lines you loved, all in one place."),
 ], None),
 ("movie", "movie", "Movie tracker", "Films to watch and how you rated them.", [
  ("+ Poster", "Add the film poster."),
  ("Details", "Title, director, genre and when you watched it."),
  ("★ Rating and summary", "Your score and what you thought."),
 ], None),
 ("series", "series", "Series tracker", "Shows, seasons and where you are up to.", [
  ("+ Poster", "Add the show's poster."),
  ("Details", "The show and where you're up to."),
  ("★ Rating", "Your score."),
 ], None),
 ("wish", "wish", "Wishlist", "Things you want and where to find them.", [
  ("Lists", "Things I need, things I want, places to go, people to see, to learn, to watch, to read, to listen to and gift ideas."),
  ("+ Add", "Add as many things to each list as you like."),
 ], None),
 ("memories", "memories", "Memories", "Photos and moments from your year.", [
  ("+ Photo", "Add a photo to each card."),
  ("What happened? and date", "A caption for the moment."),
  ("♥", "Mark your favourites."),
 ], None),
 ("events", "events", "Event planner", "Parties and celebrations in one place.", [
  ("Event details", "Name, date, time, where and theme."),
  ("Guest list", "Each guest and whether they're coming."),
  ("Budget", "Each item, the cost and a paid tick."),
  ("To do", "Everything to sort before the day."),
 ], None),
]),

("organisation", "Organisation templates", None, [
 ("project", "project", "Project planner", "Plan any project with milestones, tasks and a deadline.", [
  ("Project details", "Name, start and due dates, and who's involved."),
  ("Progress", "Fills up as you tick off tasks."),
  ("Tasks and milestones", "What needs doing and the big moments along the way."),
  ("Budget", "What you've got and what you've spent."),
  ("Notes and links", "Ideas, links and contacts."),
 ], None),
 ("goalplan", "goalplan", "Goal planner", "One goal, why it matters, the steps and the reward.", [
  ("Your goal and date", "Like run my first 5k, by a date you pick."),
  ("Why it matters to me", "How life will feel when you get there."),
  ("My reward", "Something lovely to look forward to."),
  ("My motivation", "Add a picture that keeps you going."),
  ("Steps, habits and obstacles", "What you'll do, what helps, and what might get in the way."),
 ], None),
 ("lists", "lists", "Checklists", "Checklists for anything you need.", [
  ("+ Add a checklist", "Name it, then add items and tick them off."),
 ], None),
 ("matrix", "matrix", "Priority matrix", "Sort what matters from what can wait.", [
  ("Do it now", "Urgent and important."),
  ("Schedule it", "Important but not urgent."),
  ("Pass it on", "Urgent but not important."),
  ("Let it go", "Neither."),
 ], None),
 ("routines", "routines", "Routines", "Morning, evening and weekly resets.", [
  ("Four routines", "Morning, evening, weekly reset and Sunday self-care."),
  ("Time", "When you do each step."),
  ("Tick", "Tick off each step as you go."),
 ], None),
 ("meetings", "meetings", "Meeting notes", "Agenda, notes and actions.", [
  ("Meeting details", "Date, time, location, who's running it and who's there."),
  ("Agenda and objective", "What the meeting is for."),
  ("Task list", "Each action, who's in charge, the due date and a done tick."),
  ("Notes", "Everything else."),
 ], None),
 ("contacts", "contacts", "Contacts", "Phone numbers, birthdays and addresses.", [
  ("Each contact", "Name, phone, email, birthday, who they are and address. Tap the heart to mark a favourite."),
  ("+ Add a contact", "Adds another card."),
 ], None),
 ("passwords", "passwords", "Passwords", "Logins and password hints.", [
  ("Each login", "Website or app, username or email, password or hint, and notes."),
  ("Show", "Reveals a hidden password."),
 ], "Only you can see your planner, but writing a hint rather than the full password is safest."),
]),

("seasonal", "Seasonal and occasions templates", None, [
 ("christmas", "christmas", "Christmas planner", "Gifts, cards, menu and the countdown.", [
  ("Countdown", "Days until Christmas."),
  ("Gift list", "Who, the gift idea, budget, spent, and ticks for bought and wrapped."),
  ("Christmas to do", "Everything to sort, like ordering the turkey."),
  ("Cards to send", "Tick them off as they go."),
  ("Christmas Day menu", "What you're cooking."),
  ("Traditions and plans", "Christmas Eve box, films, who's hosting."),
 ], None),
 ("wedding", "wedding", "Wedding planner", "Checklist, budget, guests and suppliers.", [
  ("Date, venue and budget", "The basics at the top."),
  ("Checklist", "A ready-made timeline from 12+ months to go down to wedding week."),
  ("Mood board", "Photos of your ideas."),
  ("Budget, guests and suppliers", "Each one on its own tab."),
 ], None),
 ("school", "school", "Back to school", "Uniform, forms and the new routine.", [
  ("Uniform and supplies to buy", "Tick them off as you get them."),
  ("Forms and admin", "Everything school needs from you."),
  ("New routine", "When and what."),
  ("Budget", "How much to spend."),
 ], None),
 ("summer", "summer", "Summer holidays", "Days out, rainy day ideas and bookings.", [
  ("Days out and rainy day ideas", "Lists to pick from."),
  ("Things to book", "Clubs, lessons and trips."),
  ("Plans by week", "When and what."),
  ("Budget", "How much to spend."),
 ], None),
 ("halloween", "halloween", "Halloween", "Costumes, decorations and treats.", [
  ("Costumes, decorations and treats", "A list for each, with a tick for everything you've sorted."),
  ("Plans and parties", "When and what."),
  ("Budget", "How much to spend."),
 ], None),
 ("easter", "easter", "Easter", "Eggs, the hunt and Easter lunch.", [
  ("Eggs and gifts", "Who you're buying for."),
  ("Egg hunt plan", "Clues and hiding spots."),
  ("Easter lunch", "The menu."),
  ("Plans and budget", "The weekend and what to spend."),
 ], None),
]),

("notes", "Notes pages", "Notes pages work like a notebook. Add as many pages as you like.", [
 ("nlined", "nlined", "Lined notes", "Lined pages for anything.", [("+ Add a page", "Adds another page to this notebook.")], None),
 ("ndots", "ndots", "Dot grid notes", "Dotted pages for lists, layouts and doodles.", [("+ Add a page", "Adds another page.")], None),
 ("ngrid", "ngrid", "Grid notes", "Squared pages for plans and tables.", [("+ Add a page", "Adds another page.")], None),
 ("ncornell", "ncornell", "Cornell notes", "Great for learning.", [("Cues and questions", "The narrow column for key words and questions."), ("Notes", "The main area for your notes."), ("Summary", "Sum it all up at the bottom.")], None),
 ("nblank", "nblank", "Blank notes", "Plain pages, no lines.", [("+ Add a page", "Adds another page.")], None),
 ("section", "section", "Custom section page", "Name it, pick the paper, add as many pages as you need.", [("Paper", "Switch between lined, dot grid, grid, Cornell and blank."), ("Page title", "Name each page.")], None),
 ("njournal", "njournal", "Journal notebook", "A named journal with a prompt on every page.", [("Date and title", "Each page gets a date and an optional title."), ("+ Add a page", "Start a new entry.")], None),
]),
]

STAYS = "Everything you write here stays on this page. Find it again any time with the search at the top of your planner."
WHERE = {
 "money": "Bills with a due date show on your <b>month calendar</b> (ticked once paid) and in <b>Upcoming deadlines</b> on your dashboard and quarter page until you tick them paid. Your totals show in the <b>budget tiles on your dashboard</b>. Anything you log in the <b>Spending box on a daily page</b> is added to Spending here for you.",
 "habits": "Your habits and today's ticks show on your <b>dashboard</b> (Habits today) and on your <b>week pages</b>. Tick them in any of those places and they update everywhere.",
 "workout": "Every workout with a date shows on that day of your <b>month calendar</b>.",
 "wellness": "The water here is the same as the water drops in the <b>Food &amp; water box on your daily pages</b>. Fill in either one and both update.",
 "mvision": "This month's photos show on your <b>dashboard</b> while it's that month.",
 "vision": "Your word for the year is shared with the <b>Year page</b>, so it shows in both places.",
 "brain": "Anything you give a day shows on that <b>day's Personal or Work to do list</b>. It stays here until you tick it off.",
 "recurring": "Each task shows on the right <b>day pages</b> and on your <b>dashboard</b>, ready to tick. Daily and monthly ones also show on your <b>month calendar</b>.",
 "journal": "Every entry is saved under <b>All entries</b>, newest first.",
 "organise": "Changes where each page appears in the <b>+ menu</b> for each month.",
 "savings": "The <b>By when</b> date shows on your <b>month calendar</b> as a goal deadline, and in <b>Upcoming deadlines</b> on your dashboard and quarter page as it gets close.",
 "debt": "Stays on this page. Want a payment counted in a month's money? Add it under <b>Debt payments</b> on that month's budget too.",
 "subs": "Stays on this page. Want them in a month's money? Add them under <b>Bills</b> on that month's budget, with the due date, and they'll show on your calendar too.",
 "sinking": "Stays on this page. To count what you put aside in a month's money, add it under <b>Savings and sinking funds</b> on that month's budget.",
 "paycheck": "Stays on this page. Your <b>monthly budget</b> is separate, so use whichever suits you, or both.",
 "meals": "The meals you plan show in the <b>Food &amp; water box on that day's page</b>, and anything you type there shows here. Recipes you pick add their ingredients to the grocery list in one tap.",
 "recipes": "Pick any saved recipe straight into your <b>meal planner</b> with <b>+ recipe</b>, and its ingredients can go on your grocery list.",
 "content": "Every post with a date shows on your <b>month calendar</b> (in orange), ticked once it's posted.",
}
