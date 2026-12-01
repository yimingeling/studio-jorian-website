# Studio Jorian: website

## See it
Unzip, then double-click `index.html`. Nothing needs installing, nothing is loaded from the internet.

## Pages
- `index.html`  Home: two columns of work that drift on their own. Scroll or drag either one; a column holds still while the pointer is over it.
- `work.html`  All work. Tabs: Oil painting, Watercolor, Mixed media, Album covers. A tab can be linked, e.g. `work.html#Watercolor`.
- `artwork.html?id=...`  One piece large under a stage light. Album covers get the 3D viewer instead: move the mouse over the cover, or touch and drag, to tilt it (arrow keys work too). Buttons switch between Cover, Vinyl and CD, showing the record or disc half out of the sleeve. Tilt is switched off for visitors who ask their device for reduced motion.
- `collections.html`  Groups (Paintings, Frames, Design objects, Clothing, Cover art), each a sideways slider, with the Archive of your grandfather as a slim band at the bottom.
- `archive.html`  Mosaic of the archive, ordered by colour (or in the order you added it). Click a tile for a large view. A switch turns the enhanced photos on and off; the choice is remembered in the visitor's browser only.
- `journal.html`, `about.html`, `contact.html`
- `rights.html`  Copyright, AI, watermark and archive statement. Linked in every footer, no popup.
- `previews.html`  Private preview of empty sections (`?preview=all`). Delete before launch.
- `robots.txt`  Asks AI-training crawlers to stay out. Written from memory, not checked against a current crawler list.

## Theme and fonts
Light grey and steel base. Accent colours come from your painted helmet: helmet blue (links, Oil painting tab), jade (Watercolor), saffron (Mixed media), coral (Album covers), navy (archive, footer). A saffron band with a thin royal-purple zigzag, with gems and feathers hanging from it, closes every page. On artwork pages the colour is turned down to grey so the painting stands out. Tab colours are set per medium in `MEDIA_TABS` in `js/data.js`; the rest is at the top and bottom of `css/style.css`. Fonts: IBM Plex Serif for titles, Inter for text, both free (SIL Open Font License), see `fonts/LICENSES.txt`.

## What you edit
Nearly everything is in `js/data.js` (comments in the file explain each field).

Add a work: process the original photo with the private tool (see `README-PRIVATE.md` in the private zip). It writes the two image files and prints the entry to paste into `WORKS`. Copy the files to `img/`.

Add a detail picture: process a close-up photo the same way (name it e.g. `night-cabin-d2`; with the `@x,y,w,h` crop you can also cut a detail out of the original photo), copy the files to `img/`, and add `{ image, thumb, caption }` to the work's `details` list in `js/data.js`. Visitors see small thumbnails under the painting and click one to enlarge it. Two examples are in already (night cabin, gold leaf); they are crops from your photos.

The text next to each work is a museum-style wall label: maker, title, medium and year, size, and the work's `description`. Fill `description` (blank line = new paragraph), `year` and `size` in `js/data.js`.

Add an album cover: same, with `medium: "Album cover"` and a `cover` block (artist, album, year, record label colour). Two real covers are in already (poppy field, synthesizer). Fill in artist, album and year in their `cover` block.

Add the archive: process the photos the same way, then paste the items into `ARCHIVE.items`. If you have enhanced versions, add `thumbEnhanced` and `imageEnhanced`. The switch then appears. To see how a full archive looks before you have one, open `archive.html?preview=1` (stand-in tiles cut from your paintings, never shown without that address).

## Still to do (nothing here is final)
1. Titles are placeholders ("Untitled (...)"), mediums are as you told me. Replace the titles.
2. `ARCHIVE.maker`: your grandfather's name. Empty means the site says "my grandfather".
3. Read `rights.html`. It says the archive is shown "as one of his heirs" and that photos may be enhanced. Check this matches what the rest of the family agrees. It also tells visitors the images carry an invisible watermark; remove that line if you would rather not say so.
4. The watermark and its key are in the private zip. Do not upload them.
5. Business details (KVK number etc.) are not on the site yet. Check what a Dutch business site must show before you sell anything.
6. Domain and hosting are not set up or researched.
7. Photos are still small. Send or add the higher-quality ones when you have them.

## Notes
- No cookies, no analytics, no outside fonts or scripts.
- `robots.txt` and the `noai` tags only work on crawlers that respect them.
- Tested in headless Chrome only (desktop and phone size, with real mouse, touch and keyboard events). Not tested in Safari, Firefox or on a real phone, so check the 3D viewer on your own phone.

## Previews and content (added)
- Open `previews.html` to see every page that is still empty, filled with marked stand-ins (`?preview=all`). Delete `previews.html` before the site goes online.
- Fill in `content-template.xlsx` (works, archive, business details). Run `python3 tools/import_content.py content.xlsx SITE_DIR` (in the private folder). This writes `js/content.js`; empty cells never overwrite anything.
- About photo: set `ABOUT.portrait` in `js/data.js`.
- Collections groups are `COLLECTIONS` in `js/data.js`; commission wording, "It helps if you send" list and the email template are in `COMMISSIONS`.
