/* =====================================================================
   Studio Jorian - site content
   Edit this file to change contact details, works, the archive and posts.
   Lines marked TODO still need your input.
   ===================================================================== */

window.SITE = {
  name: "Studio Jorian",
  email: "jorianstudio@protonmail.com",
  instagram: "jorianstudio",
  spotify: "https://open.spotify.com/artist/2EPLtCCIHq9GpgGVrk9Jvy",   // TODO: link to the artist page on Spotify whose covers you made (the page that shows the albums). Leave "" to hide.
  year: 2026
};

/* Tabs on the Work page, in this order. `value` must match the `medium` of a work.
   color = the medium's accent colour, text = readable text colour on top of it. */
window.MEDIA_TABS = [
  { label: "Oil painting", value: "Oil painting", color: "#2a597a", text: "#ffffff" },
  { label: "Watercolor",   value: "Watercolor",   color: "#2f7a72", text: "#ffffff" },
  { label: "Mixed media",  value: "Mixed media",  color: "#d7a716", text: "#1b1f22" },
  { label: "Album covers", value: "Album cover", color: "#c22d24", text: "#ffffff" },
  /* The tabs below stay hidden until the first work with that medium is added to WORKS. */
  { label: "Frames",         value: "Frame",         color: "#14213d", text: "#ffffff" },
  { label: "Woodwork",       value: "Woodwork",      color: "#b8783f", text: "#1b1f22" },
  { label: "Design objects", value: "Design object", color: "#3d1f6d", text: "#ffffff" },
  { label: "Sculpture",      value: "Sculpture",     color: "#b9bfc6", text: "#1b1f22" },
  { label: "Clothing",       value: "Clothing",      color: "#3b6c94", text: "#ffffff" },
  { label: "Prints",         value: "Print",         color: "#9ea6c8", text: "#1b1f22" }
];

/* Works. Fields:
   id          short unique name used in the page address
   title       TODO: working titles, replace with your own
   medium      one of the tab values above
   thumb/image small and large image files in /img (made by tools/prepare_images.py)
   w,h         pixel size of the thumb (keeps the layout from jumping)
   hue,sat,lum,color  colour measurements from prepare_images.py (used by the archive mosaic)
   size, year  optional. Leave "" to hide
   description optional. Leave "" to hide. Blank line = new paragraph. Shown on the museum-style label next to the work.
   details     optional list of close-ups: [{ image, thumb, caption }]. They show as small pictures under the painting.
               TODO: the two example details (night-cabin, gold-leaf) are crops of your photos, replace or delete them.
   alt         description for screen readers and when an image fails to load
   cover       only for album covers: { artist, album, year, label, sample, listen }
               label = colour of the record label in the vinyl view, sample = true hides it from Home and All,
               listen = link to the album on Spotify (shows a "Listen on Spotify" link on the label)
   price       optional text, for example "EUR 1,200". Leave "" and no price is shown (nothing is promised).
   status      optional: "available", "sold" or "not for sale". Leave "" to show nothing.
   print       true = the label says the work is also available as a print (ask by e-mail)
   stage       optional: "in progress" marks a work in progress (badge in the grid, "Work in progress" on its page, no print line, filter on the Work page).
               Leave empty for a finished work. Use `details` with captions for process photos, e.g. "Underpainting, November".
   updated     optional text for a work in progress, e.g. "28 November 2026".
   framed      optional. true = "Comes framed." Or write the frame, e.g. "Framed in oak, made by me". Shown on the work page
   materials   optional text, for example "Oak, linseed oil"
   featured    optional number. If any work has one, Home shows only those works, lowest number first.
   For objects with several views (a chair from the front, side and back), use `details` (see above):
   the first photo is `image`, the others are `details`. */
window.WORKS = [
  {
    id: "night-cabin",
    title: "Untitled (night cabin)",
    medium: "Oil painting",
    thumb: "img/night-cabin-thumb.jpg", image: "img/night-cabin.jpg", w: 800, h: 589,
    hue: 213, sat: 0.4, lum: 0.35, color: "#446286",
    print: true, size: "", year: "", description: "",
    details: [
      { image: "img/night-cabin-d1.jpg", thumb: "img/night-cabin-d1-thumb.jpg", caption: "Detail: the cabin and its lit windows." }
    ],
    alt: "Night landscape in deep blues and purples: a wooden cabin with lit windows on a dark slope below a stormy sky, with a pool of yellow light."
  },
  {
    id: "gold-leaf",
    title: "Untitled (gold leaf)",
    medium: "Mixed media",
    thumb: "img/gold-leaf-thumb.jpg", image: "img/gold-leaf.jpg", w: 609, h: 800,
    hue: 16, sat: 0.83, lum: 0.41, color: "#d05b1f",
    print: true, size: "", year: "", description: "",
    details: [
      { image: "img/gold-leaf-d1.jpg", thumb: "img/gold-leaf-d1-thumb.jpg", caption: "Detail: the thin yellow sunburst at the centre." }
    ],
    alt: "Abstract composition of orange, red and yellow blocks outlined in gold leaf, with a thin yellow sunburst at the centre."
  },
  {
    id: "leaves",
    title: "Untitled (leaves)",
    medium: "Watercolor",
    thumb: "img/leaves-thumb.jpg", image: "img/leaves.jpg", w: 561, h: 800,
    hue: 32, sat: 0.18, lum: 0.54, color: "#a28075",
    print: true, size: "", year: "", description: "Watercolor on special paper.",
    alt: "Pale pink paper covered in overlapping green-grey leaves, with a patch of red paint and small blue berries at the centre."
  },
  {
    id: "town-arch",
    title: "Untitled (town and river)",
    medium: "Oil painting",
    thumb: "img/town-arch-thumb.jpg", image: "img/town-arch.jpg", w: 800, h: 560,
    hue: 172, sat: 0.31, lum: 0.56, color: "#7b9391",
    print: true, size: "", year: "", description: "",
    alt: "River valley town seen past a stone arch and a yellow building, under a swirling blue and white sky."
  },
  {
    id: "trees-red-house",
    title: "Untitled (trees and red house)",
    medium: "Mixed media",
    thumb: "img/trees-red-house-thumb.jpg", image: "img/trees-red-house.jpg", w: 800, h: 522,
    hue: 108, sat: 0.43, lum: 0.51, color: "#869078",
    print: true, size: "", year: "", description: "",
    alt: "Pastel-like strokes in green, orange and red: tall pines and cypresses in front of a red and yellow villa under a blue sky."
  },
  {
    id: "yellow-hills",
    title: "Untitled (yellow hills)",
    medium: "Oil painting",
    thumb: "img/yellow-hills-thumb.jpg", image: "img/yellow-hills.jpg", w: 800, h: 603,
    hue: 54, sat: 0.47, lum: 0.4, color: "#8e7d41",
    print: true, size: "", year: "", description: "",
    alt: "Night scene of golden hills with red undersides above a dark blue sea, under a starry sky with white dots."
  },
  {
    id: "shooting-star",
    title: "Untitled (shooting star)",
    medium: "Watercolor",
    thumb: "img/shooting-star-thumb.jpg", image: "img/shooting-star.jpg", w: 775, h: 800,
    hue: 277, sat: 0.74, lum: 0.39, color: "#7d5c7b",
    print: true, size: "", year: "", description: "",
    alt: "A small figure sits on a grey hill under a deep blue starry sky with a golden shooting star, inside a red border with gold marks."
  },
  {
    id: "windmill-island",
    title: "Untitled (windmill island)",
    medium: "Oil painting",
    thumb: "img/windmill-island-thumb.jpg", image: "img/windmill-island.jpg", w: 583, h: 800,
    hue: 121, sat: 0.22, lum: 0.64, color: "#8e998d",
    print: true, size: "", year: "", description: "",
    alt: "A small green island with a white windmill and a red tower among floating islands in a sea of white swirls, under towering yellow and white clouds."
  },
  {
    id: "arch-pool",
    title: "Untitled (arch and reflecting pool)",
    medium: "Oil painting",
    thumb: "img/arch-pool-thumb.jpg", image: "img/arch-pool.jpg", w: 558, h: 800,
    hue: 54, sat: 0.38, lum: 0.41, color: "#80755b",
    print: true, size: "", year: "", description: "",
    alt: "A white and gold pavilion inside a dark blue hall, reflected in a green pool, with two pale figures in alcoves and coloured ribbons falling."
  },
  {
    id: "gold-star",
    title: "Untitled (gold star)",
    medium: "Oil painting",
    thumb: "img/gold-star-thumb.jpg", image: "img/gold-star.jpg", w: 655, h: 800,
    hue: 33, sat: 0.23, lum: 0.3, color: "#7d6949",
    print: true, size: "", year: "", description: "",
    alt: "An eight-pointed star outlined in gold leaf on black, among gold dots in a dark night sky above a brown landscape."
  },
  {
    id: "red-flag",
    title: "Untitled (red flag)",
    medium: "Oil painting",
    thumb: "img/red-flag-thumb.jpg", image: "img/red-flag.jpg", w: 658, h: 800,
    hue: 359, sat: 0.48, lum: 0.46, color: "#667384",
    print: true, size: "", year: "", description: "",
    alt: "A barefoot figure in a white dress sits on a stone holding a pole with a large dark red flag, in front of a pale building under a swirling blue sky."
  },
  {
    id: "terrace",
    title: "Untitled (terrace)",
    medium: "Oil painting",
    thumb: "img/terrace-thumb.jpg", image: "img/terrace.jpg", w: 800, h: 537,
    hue: 66, sat: 0.37, lum: 0.55, color: "#9b9368",
    print: true, size: "", year: "", description: "",
    alt: "A sunlit terrace with a yellow clock-tower building, a green trellis and a white balustrade, overlooking a town and the sea, with a blue storm cloud on the right."
  },
  {
    id: "orange-leaves",
    title: "Untitled (orange leaves)",
    medium: "Watercolor",
    thumb: "img/orange-leaves-thumb.jpg", image: "img/orange-leaves.jpg", w: 506, h: 800,
    hue: 32, sat: 0.53, lum: 0.55, color: "#b17c3c",
    print: true, size: "", year: "", description: "",
    alt: "Orange pressed leaves on white paper arranged around the face of a small furry animal with round dark eyes and long ears."
  },
  {
    id: "poppy-weave",
    title: "Faith",
    medium: "Album cover",
    thumb: "img/poppy-weave-thumb.jpg", image: "img/poppy-weave.jpg", w: 800, h: 800,
    hue: 24, sat: 0.2, lum: 0.68, color: "#b4816c",
    size: "", year: "", description: "",
    cover: { artist: "Wing", album: "Single", year: "2026", label: "#c8442b", listen: "https://open.spotify.com/track/63noeHZEHRrm968i4PgLjD" },
    alt: "Square collage: woven strips of pale blue watercolor paper around a gold-edged print of a red poppy field."
  },
  {
    id: "synth-dusk",
    title: "Catalog",
    medium: "Album cover",
    thumb: "img/synth-dusk-thumb.jpg", image: "img/synth-dusk.jpg", w: 800, h: 800,
    hue: 244, sat: 0.46, lum: 0.11, color: "#282d47",
    size: "", year: "", description: "",
    cover: { artist: "Wing", album: "Catalog (EP)", year: "2026", label: "#c9382c", listen: "https://open.spotify.com/album/3q9cPB7FJa29ofxSDSwCsa" },
    alt: "Dim photograph of a hand playing a synthesizer with glowing red lights on a stone ledge at dusk."
  }
];

/* The archive: your grandfather's work. Empty for now.
   Each item in `items` has the fields of a work above, plus optional
     thumbEnhanced, imageEnhanced   the enhanced versions (prepare_images.py --enhance makes them)
   Tip: see README for how to add a batch of photos in one go. */
window.ARCHIVE = {
  maker: "Bart van der Hart",   
  note: "He worked under the name Albertus. Many of the originals no longer exist or are not all in my possession, so art prints are available of his work.",    // optional text about him or the collection
  prints: true,   // true = each photo has an "Ask about an art print" link
  enhanceDefault: true,   // true = visitors first see the enhanced photos; they can switch it off
  enhanceNote: "Some photos of the originals have been enhanced for lighting and sharpness. Turn this off to see the photos as they were taken.",
  items: [
    {"id": "bvdh-0006", "thumb": "img/bvdh-0006-thumb.jpg", "image": "img/bvdh-0006.jpg", "w": 600, "h": 416, "hue": 23, "sat": 0.44, "lum": 0.33, "color": "#6d4e39", "thumbEnhanced": "img/bvdh-0006-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0006-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0009", "thumb": "img/bvdh-0009-thumb.jpg", "image": "img/bvdh-0009.jpg", "w": 600, "h": 413, "hue": 197, "sat": 0.44, "lum": 0.41, "color": "#497181", "thumbEnhanced": "img/bvdh-0009-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0009-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0025", "thumb": "img/bvdh-0025-thumb.jpg", "image": "img/bvdh-0025.jpg", "w": 600, "h": 396, "hue": 30, "sat": 0.3, "lum": 0.43, "color": "#807062", "thumbEnhanced": "img/bvdh-0025-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0025-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0040", "thumb": "img/bvdh-0040-thumb.jpg", "image": "img/bvdh-0040.jpg", "w": 431, "h": 600, "hue": 16, "sat": 0.98, "lum": 0.37, "color": "#df4004", "thumbEnhanced": "img/bvdh-0040-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0040-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0051", "thumb": "img/bvdh-0051-thumb.jpg", "image": "img/bvdh-0051.jpg", "w": 600, "h": 437, "hue": 42, "sat": 0.64, "lum": 0.44, "color": "#ae852f", "thumbEnhanced": "img/bvdh-0051-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0051-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0047", "thumb": "img/bvdh-0047-thumb.jpg", "image": "img/bvdh-0047.jpg", "w": 600, "h": 385, "hue": 46, "sat": 0.4, "lum": 0.45, "color": "#917942", "thumbEnhanced": "img/bvdh-0047-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0047-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0061", "thumb": "img/bvdh-0061-thumb.jpg", "image": "img/bvdh-0061.jpg", "w": 600, "h": 436, "hue": 26, "sat": 0.51, "lum": 0.45, "color": "#905f3a", "thumbEnhanced": "img/bvdh-0061-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0061-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0070", "thumb": "img/bvdh-0070-thumb.jpg", "image": "img/bvdh-0070.jpg", "w": 600, "h": 371, "hue": 19, "sat": 0.44, "lum": 0.39, "color": "#8e6244", "thumbEnhanced": "img/bvdh-0070-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0070-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0106", "thumb": "img/bvdh-0106-thumb.jpg", "image": "img/bvdh-0106.jpg", "w": 600, "h": 478, "hue": 42, "sat": 0.26, "lum": 0.36, "color": "#be9138", "thumbEnhanced": "img/bvdh-0106-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0106-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0101", "thumb": "img/bvdh-0101-thumb.jpg", "image": "img/bvdh-0101.jpg", "w": 600, "h": 361, "hue": 28, "sat": 0.46, "lum": 0.51, "color": "#ab7b54", "thumbEnhanced": "img/bvdh-0101-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0101-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0121", "thumb": "img/bvdh-0121-thumb.jpg", "image": "img/bvdh-0121.jpg", "w": 600, "h": 397, "hue": 26, "sat": 0.56, "lum": 0.43, "color": "#a66a3a", "thumbEnhanced": "img/bvdh-0121-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0121-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0120", "thumb": "img/bvdh-0120-thumb.jpg", "image": "img/bvdh-0120.jpg", "w": 411, "h": 600, "hue": 229, "sat": 0.41, "lum": 0.46, "color": "#79767b", "thumbEnhanced": "img/bvdh-0120-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0120-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0126", "thumb": "img/bvdh-0126-thumb.jpg", "image": "img/bvdh-0126.jpg", "w": 493, "h": 600, "hue": 196, "sat": 0.22, "lum": 0.66, "color": "#55889f", "thumbEnhanced": "img/bvdh-0126-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0126-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0160", "thumb": "img/bvdh-0160-thumb.jpg", "image": "img/bvdh-0160.jpg", "w": 450, "h": 600, "hue": 4, "sat": 0.34, "lum": 0.52, "color": "#a95551", "thumbEnhanced": "img/bvdh-0160-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0160-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0165", "thumb": "img/bvdh-0165-thumb.jpg", "image": "img/bvdh-0165.jpg", "w": 418, "h": 600, "hue": 36, "sat": 0.8, "lum": 0.48, "color": "#b37b23", "thumbEnhanced": "img/bvdh-0165-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0165-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0185", "thumb": "img/bvdh-0185-thumb.jpg", "image": "img/bvdh-0185.jpg", "w": 411, "h": 600, "hue": 39, "sat": 0.55, "lum": 0.48, "color": "#a07834", "thumbEnhanced": "img/bvdh-0185-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0185-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0199", "thumb": "img/bvdh-0199-thumb.jpg", "image": "img/bvdh-0199.jpg", "w": 421, "h": 600, "hue": 16, "sat": 0.71, "lum": 0.52, "color": "#e26c3b", "thumbEnhanced": "img/bvdh-0199-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0199-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0240", "thumb": "img/bvdh-0240-thumb.jpg", "image": "img/bvdh-0240.jpg", "w": 418, "h": 600, "hue": 246, "sat": 0.29, "lum": 0.49, "color": "#746677", "thumbEnhanced": "img/bvdh-0240-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0240-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0278", "thumb": "img/bvdh-0278-thumb.jpg", "image": "img/bvdh-0278.jpg", "w": 426, "h": 600, "hue": 18, "sat": 0.57, "lum": 0.52, "color": "#bf6241", "thumbEnhanced": "img/bvdh-0278-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0278-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""},
    {"id": "bvdh-0265", "thumb": "img/bvdh-0265-thumb.jpg", "image": "img/bvdh-0265.jpg", "w": 416, "h": 600, "hue": 140, "sat": 0.55, "lum": 0.42, "color": "#7d7854", "thumbEnhanced": "img/bvdh-0265-enhanced-thumb.jpg", "imageEnhanced": "img/bvdh-0265-enhanced.jpg", "alt": "Painting by Bart van der Hart", "title": ""}
  ]
};

/* Blog / news posts, newest first. Example:
   { title: "A new frame", date: "15 November 2026", body: "First paragraph.\n\nSecond paragraph." } */
window.POSTS = [];


/* Commissions page. Suggestions are built from the works above: `examples` lists work ids to show as pictures.
   `status`: "open" = taking requests now, "soon" = being prepared (shown as "Coming").
   TODO for you: terms (deposit, turnaround, shipping) are not written anywhere on the site yet. Add them to `terms` when decided. */
window.COLLECTIONS = [
  { title: "Paintings", size: "l", media: ["Oil painting", "Watercolor", "Mixed media"], hash: "Paintings", link: "See all paintings",
    text: "Oil paintings, watercolors and mixed media." },
  { title: "Frames", size: "m", media: ["Frame"], hash: "Frame",
    text: "Frames made by hand.", empty: "Frames made by hand, to fit a particular painting. Being prepared." },
  { title: "Design objects", size: "m", media: ["Design object", "Woodwork", "Sculpture"], hash: "Design object",
    text: "One-off objects in wood, paper and metal.", empty: "One-off objects in wood, paper and metal. The first ones are being finished." },
  { title: "Clothing", size: "m", media: ["Clothing"], hash: "Clothing",
    text: "Small runs.", empty: "Small runs, made in limited numbers. Being prepared." },
  { title: "Cover art", size: "m", media: ["Album cover"], hash: "Album cover",
    text: "Artwork for albums and singles, made together with the artist." }
];

window.COMMISSIONS = {
  intro: "Most commissions are accepted. Choose what you have in mind, then write to me. An idea is enough to start.",
  kinds: [
    { title: "A painting", status: "open", text: "Oil, watercolor or mixed media. A new subject, a place you know, or a variation on a painting you have seen here.", examples: ["night-cabin", "terrace", "leaves"] },
    { title: "Cover art", status: "open", text: "Artwork for an album or single, made to work as a square cover and at thumbnail size.", examples: ["poppy-weave", "synth-dusk"] },
    { title: "A frame", status: "open", text: "A frame made for a particular painting.", examples: [] },
    { title: "Design objects", status: "soon", text: "One-off objects. Tell me what it should do and where it will live.", examples: [] },
    { title: "Woodwork and sculpture", status: "soon", text: "Ask if you have something in mind.", examples: [] },
    { title: "Clothing", status: "soon", text: "In small runs.", examples: [] }
  ],
  bring: [
    "A sketch. A quick drawing on paper, photographed with your phone, is fine.",
    "Pictures, colours, places or objects that show the feeling you are after.",
    "A size, and where it will hang or stand.",
    "A budget, if you have one in mind."
  ],
  template: [
    "Hello,",
    "",
    "This is what I have in mind:",
    "",
    "",
    "Size, and where it will go:",
    "",
    "Budget, if I have one:",
    "",
    "(Please attach any sketches, photos or references to this email.)"
  ],
  steps: [
    "You write to me with what you want. Sketches or ideas you drew up yourself are welcome, and make it easier for me to see what you mean.",
    "I reply with questions and, where it helps, a first idea.",
    "We agree on what will be made, the price and the time in writing.",
    "I make it and send you photos along the way.",
    "It is delivered."
  ],
  terms: "Commissioned work is made to your specification. For that reason the 14-day right of withdrawal does not apply to commissions, and they are not refundable.\n\nShipping costs depend on the size of the object and where it is sent. A price list is being prepared; until then, ask and I will quote the shipping with the price."
};

/* About page. TODO: write your story here. Blank line = new paragraph. Leave "" to show nothing. */
window.ABOUT = {
  story: `I can still clearly remember entering my grandmother's studio as a small child. It was a place I could only ever see through a doorway, and where I was not allowed to go. One time I went in anyway. I remember the smell of turpentine, a soft warm breeze from the window, and moving between all the wooden beams and tables, being smaller than the tables. It was beauty and peace, a world I want to be part of.

Since I was young I have spent a lot of time making different objects, drawings, paintings and crafts. I did this with great pleasure for my parents and grandparents. When my grandparents died, and especially my grandfather, who was also a painter for a long time, a large part of my motivation disappeared.

My grandfather made abstract acrylic paintings, impressionist works and wood-panel paintings. He drew inspiration from religion and from his own life. [An archive of his work can be found here.](archive.html)

As I grew older I stayed interested in painting, but my interests expanded to other art media, and I went to the HKU to study audio design. I liked combining different arts. This programme turned out not to suit me, though, and after a little more than a year I stopped. I wanted to pick up where I had started, and started painting again at the same time. What brought me back to painting was the wish to be closer to my grandparents and, in doing so, to come more to myself: to discover who I am and what is important to me. Today I combine this by also making album covers in collaboration.

I work with different media: watercolor and oil paint, and mixed media, for which I also make the frames myself. I am expanding into wooden decorative objects and dynamic artworks. Materials that interest me include Lokta and mulberry paper, on which I make watercolor paintings. I also use these in decorative objects, where I bring paper and wood together in an Eastern way, with my own twist, such as my tsuitate, a room divider. For dynamic art I am interested in combining stone and metal such as Nitinol, a shape-memory alloy, with which I combine science and art. I believe in reworking existing art into something new. These can be partly decayed old artworks or things I find in a thrift store. I like bringing elements of art from different disciplines together so that it becomes more.

My work often takes a very long time to make, sometimes years, because I rework pieces. Certain concepts or memories are usually central to my work. I work in my studio on Terschelling and at home in Utrecht.

I bring all of this together under one studio because I am still putting myself together. Too much time has already gone into dividing myself. That is why I am focusing fully on the whole. This, and with it myself, is united by making, not by thinking about it and wandering. My art comes from observing what happens around me, without asking where the attraction comes from. A livable whole.

Jorian is my middle name. It combines the names of my other grandfather, my other grandmother and my great-grandmother (not the grandparents mentioned above). It is a composition, and it reflects my art, in which I make something new out of old things.

Here you can find individual objects and short series of artworks, and request commissions, to find design objects that suit you. Many things I make are 1/1, but if you want something specific that no longer exists I can offer a new 1/1. In addition, special art prints are available of many 2D works.`,
  portrait: "img/portrait.jpg",   // path to a photo of you or your studio, e.g. "img/me.jpg"
  portraitAlt: "The maker seen from behind, sitting on a rock and looking out over a mountain valley.",
  portraitCaption: ""
};
