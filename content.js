/* EDIT ONLY THIS FILE. Put videos and images in the "media" folder.
   Add a project: copy one { } block. Remove it: delete the block.
   mp4: "media/film.mp4"  OR  youtube: "VIDEO_ID" (the part after v= or /shorts/)
   poster: thumbnail image. preview: short silent clip that plays on hover. ratio: "16/9", "9/16", "4/5" */
const DISCLAIMER = "Editing showcase only. Original footage and content belong to their respective creators. This video is presented solely to demonstrate my editing skills. Full credit to the original creator.";

const SITE = {
  email: "shambhavi.mishra2612@gmail.com",
  heroVideo: "",            // e.g. "media/hero.mp4" (short, muted, under 8 MB)
  instagramPhoto: "",       // e.g. "media/instagram.jpg"
  youtubePhoto: "",         // e.g. "media/youtube.jpg"

  ai: [
    {title:"It Knows Who", category:"AI storytelling", desc:"A voiceover-led reel about what stays visible when your chats are encrypted.", duration:"0:52", mp4:"ai.mp4", poster:"ai.jpg", ratio:"9/16"}
  ],
  ugc: [
    {title:"Before and after: creator edit", handle:"@the.rebel.kid", url:"https://instagram.com/the.rebel.kid", category:"Fashion / UGC", desc:"Side-by-side edit with animated captions and typographic accents.", disclaimer:DISCLAIMER, duration:"1:39", mp4:"ugc.mp4", poster:"ugc.jpg", ratio:"9/16"}
  ],
  play: [
    {title:"By candlelight", category:"Talking head", desc:"My own piece to camera, with word-by-word captions.", duration:"0:35", mp4:"talk.mp4", poster:"talk.jpg", ratio:"16/9"}
  ],

  youtube: []   // add {title:"", desc:"", youtube:"VIDEO_ID", ratio:"16/9"}
};
