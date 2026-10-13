/* =====================================================================
   YOUR VIDEOS — edit this file only.
   ---------------------------------------------------------------------
   `src` accepts any of these. Leave it "" to show a styled placeholder:
     • YouTube:      https://youtu.be/ID  ·  https://www.youtube.com/watch?v=ID  ·  /shorts/ID
     • Vimeo:        https://vimeo.com/123456789
     • Google Drive: https://drive.google.com/file/d/FILE_ID/view   (set sharing to "Anyone with the link")
     • MP4 / WebM:   videos/my-edit.mp4   (put the file in a /videos folder)

   `preview` (optional): a short muted MP4 loop that plays on hover.
   `poster`  (optional): a thumbnail image, e.g. "thumbs/my-edit.jpg".
                         YouTube links get their thumbnail automatically.
   ===================================================================== */

// The big showreel at the top of the page.
const SHOWREEL = {
  title: "Showreel 2026",
  src: "",
  poster: "",
  preview: "",
  duration: "01:30",
};

// 16:9 landscape work: long-form, ads, brand films.
// Shown in an asymmetric grid. The first item is featured biggest.
const LANDSCAPE = [
  {
    title: "Your Featured Edit",
    client: "Client / Channel",
    category: "YouTube long-form",
    duration: "12:04",
    src: "",
    poster: "",
    preview: "",
  },
  {
    title: "Brand Film Slot",
    client: "Brand name",
    category: "Brand film",
    duration: "01:00",
    src: "",
    poster: "",
    preview: "",
  },
  {
    title: "Paid Ad Slot",
    client: "Brand name",
    category: "Performance ad",
    duration: "00:30",
    src: "",
    poster: "",
    preview: "",
  },
  {
    title: "Documentary Slot",
    client: "Client / Channel",
    category: "Mini-doc",
    duration: "08:42",
    src: "",
    poster: "",
    preview: "",
  },
  {
    title: "Music Video Slot",
    client: "Artist name",
    category: "Music video",
    duration: "03:18",
    src: "",
    poster: "",
    preview: "",
  },
];

// 9:16 vertical work: TikTok, Reels, Shorts, UGC.
// Shown in a horizontal swipeable strip.
const VERTICAL = [
  { title: "Hook-first Reel",     client: "Creator", category: "Instagram Reel", duration: "00:28", src: "", poster: "", preview: "" },
  { title: "UGC Product Ad",      client: "Brand",   category: "UGC ad",         duration: "00:22", src: "", poster: "", preview: "" },
  { title: "Kinetic Captions",    client: "Creator", category: "TikTok",         duration: "00:41", src: "", poster: "", preview: "" },
  { title: "Podcast Clip",        client: "Podcast", category: "YouTube Short",  duration: "00:55", src: "", poster: "", preview: "" },
  { title: "Event Recap",         client: "Brand",   category: "Reel",           duration: "00:35", src: "", poster: "", preview: "" },
  { title: "Before / After Grade", client: "Personal", category: "Color",        duration: "00:18", src: "", poster: "", preview: "" },
];
