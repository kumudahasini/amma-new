# A birthday website for Amma

## Run it
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, Firefox or Safari.
3. Internet is needed for the Google Fonts and the remote floral background photographs.

## Add your photos
The page has:
- 66 spaces for childhood, parents, school, college and pre-wedding photos
- 3 wedding photo spaces
- 5 family photo spaces

Put your pictures inside the `assets` folder. Open `script.js` in a text editor and uncomment/edit the `setPhoto(...)` examples near the bottom. Example:

`setPhoto("rootsGrid", 1, "assets/amma-childhood-01.jpg", "Amma as a child");`

Use `.jpg`, `.jpeg`, `.png` or `.webp` files. The number is the position of the photo slot.

## Add the videos
Put your MP4 videos in the `videos` folder and name them exactly:
- `relatives-wishes.mp4` — combined birthday wishes from relatives and friends
- `final-surprise.mp4` — the main special video for the final page

You can change these filenames in `index.html` if you prefer.

## Change the letter
Open `index.html` and edit the paragraphs inside `<article class="letter-card">`. Change “Your loving child” to your name or preferred sign-off.

## Background image links
These are the remote Unsplash photographs used in the design:
- Opening floral background: https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=2200&q=90
- Green botanical background: https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1800&q=85
- Birthday wishes video poster: https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1400&q=85
- Final video poster: https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1400&q=85
- Final page background: https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2000&q=85

The photos are loaded from Unsplash, so an internet connection is needed for those backgrounds. You can replace any URL in `style.css` or `index.html` with your own image URL.


## New interactive features
- The letter page now starts with a sealed envelope. Press "Open your letter" to animate the envelope and reveal the letter.
- The childhood/pre-wedding photos are styled like a vintage scrapbook album.
- The wedding page includes a four-stage parents' journey timeline. You can edit the headings and descriptions directly in `index.html` to match your family's real story.
- The final video is hidden behind a "Reveal my surprise" moment. Pressing it reveals the video and attempts to play it.
- Gentle falling flower petals are animated on the page; reduced-motion settings are respected.
