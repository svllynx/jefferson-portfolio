# Jefferson Sevillano — Video Editor Portfolio

A cinematic, zero-build static portfolio focused on video editing.
No frameworks: `index.html`, `styles.css`, `script.js`, and **`videos.js`** (your content).
See [DESIGN.md](DESIGN.md) for the design philosophy.

## Preview locally

```bash
npx serve .
# or
python -m http.server 5173
```

Opening `index.html` directly also works, but some embeds (YouTube/Drive) behave better from a server.

## Add your videos (the only file you need to edit)

Open **`videos.js`**. There are three lists:

| List        | Where it shows                         | Best for                          |
|-------------|----------------------------------------|-----------------------------------|
| `SHOWREEL`  | Big 16:9 player at the top             | Your 60–90s reel                  |
| `LANDSCAPE` | Asymmetric 16:9 grid ("Selected work") | YouTube, ads, brand films, docs   |
| `VERTICAL`  | Swipeable 9:16 strip ("Short-form")    | TikTok, Reels, Shorts, UGC        |

Each item looks like this:

```js
{
  title: "Nike Run Club Ad",
  client: "Nike PH",
  category: "Performance ad",
  duration: "00:30",
  src: "https://youtu.be/VIDEO_ID",     // what plays in the full-screen player
  poster: "thumbs/nike.jpg",           // optional thumbnail (YouTube links get one automatically)
  preview: "videos/nike-loop.mp4",     // optional muted loop that plays on hover
}
```

`src` accepts YouTube (including Shorts), Vimeo, Google Drive (set sharing to *Anyone with the link*), or a direct `.mp4`/`.webm` file.
Leave `src` empty and the slot shows a styled camera-slate placeholder with a "coming soon" player.
Add or remove items freely. The grid layout adapts automatically.

**Tip:** For hover previews, export 4–6 second muted loops at 720p (under 2 MB) into a `videos/` folder.

## Other things to edit

1. **Stats**: the four numbers in the Services section (`data-count="..."`).
2. **Photo**: in `#about`, replace the `.about-slate` div with `<img src="me.jpg" alt="Jefferson Sevillano" />`.
3. **Social links**: the `#` hrefs in the Contact section.
4. **Colors**: CSS variables at the top of `styles.css` (`--red`, `--amber`, `--ink`).

### Real contact-form submissions (optional)
The form works as a `mailto:` link out of the box. To collect submissions instead:
1. Create a free form at <https://formspree.io>.
2. Replace the form's `action="mailto:..."` with your endpoint (e.g. `https://formspree.io/f/abcd1234`).
`script.js` detects it and submits with an inline success state.

## Deploy

- **Vercel**: `vercel --prod` (static, zero config)
- **GitHub Pages**: Settings → Pages → Deploy from branch → `main` / root
- **Netlify**: drag the folder into the dashboard
