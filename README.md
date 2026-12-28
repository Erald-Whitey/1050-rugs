# 1050 — Handwoven rugs from Ersekë

Static site for 1050, handwoven Kolonjë wool rugs from Ersekë, Albania. Deployed on Netlify.

## Adding photos

Every image on the site has a fixed path. Until a photo exists at that path, the site shows a
striped placeholder that names the file it expects. Drop a `.jpg` at the path and it appears.

```
images/
├── site/                 hero.jpg, origin-vodice-church.jpg, origin-vodice.jpg, origin-wool.jpg,
│                         custom-loom.jpg, weaver-portrait.jpg
├── craft/                shearing.jpg, washing.jpg, spinning.jpg, dyeing.jpg, weaving.jpg
└── collection/           one folder per rug category
    ├── qilim/            gramoz.jpg, kolonja.jpg
    ├── velenxe/          bjeshka.jpg, borova.jpg
    └── runner/           osum.jpg, leskovik.jpg
```

Rug cards are defined in `script.js` (`RUGS`). A rug's photo path is
`images/collection/<category folder>/<slug>.jpg`; categories and their folders are in `CATEGORIES`.
To add a rug, add an entry to `RUGS` and put its photo in its category's folder.

Use portrait photos (about 4:5) for rugs and 3:4 for craft steps; around 1600 px on the long side is plenty.
