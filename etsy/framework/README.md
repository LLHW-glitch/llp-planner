# Etsy listing image framework (Live Love Planners)

Use this for every online-system / digital product listing.

## Rules
- 10 to 12 images per listing. 1250 x 1000 px (Etsy 5:4).
- The hero of every image is a real screenshot of the feature. Text supports it, never replaces it.
- One idea per image. No repeating a point that another image already makes.
- Headline: Forum line + Dancing Script rainbow line. Max 6 words total.
- Bullets only where they earn their place (max 6, one line each if possible). They sell the benefit or fix a pain point, never just name a feature.
- Close-ups (pop-outs) of the best bit of each screen, with short tag labels.
- Real-looking sample data. No brand logos or number plates (blur them).
- Competitors are inspiration for what info to cover, never for layout or style.
- Every image must be editable in Canva: background, each screen, frame, tag and card is its own layer; all words are live text.

## Standard set (adapt per product)
1. Main image: device mockups, product name, one-line promise
2. Why it's different (write once, shows everywhere / no app / every device)
3. What's inside (real section names) + how pages are added
4. Daily page
5. Weekly plan + weekly schedule
6. Month + vision board
7. Goals and projects (big screens, no bullets)
8. Money (monthly budget adds up to the year, donuts)
9. Home (cleaning, chores, routines)
10. Health and nutrition (meals, workouts, water)
11. Make it yours (all colours as mockups, big dark mode, switch any time)
12. How it works after buying (steps + every device, backed up, pay once)

## Pipeline
1. `node cap.js [names]` – screenshots of the live app with sample data (edit the shot list and seed data inside).
2. Write `sNN.py` per image using helpers in `gen.py` (mac, pad, phone, crop, tag, co, calpop, dragchip, feature, plain).
3. `python3 sNN.py && node render.js NN-name` – renders the PNG preview.
4. `node layers2.js 03-inside 04-day ...` – splits each image into background, separate layers and text positions.
5. `python3 mkpptx4.py 03-inside 04-day ...` – builds the layered PowerPoint.
6. Import into Canva (upload the .pptx). Every layer can be moved; every word edited.
