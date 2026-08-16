export interface EditorProject {
  id: number;
  title: string;
  category: "Explainers" | "Shorts" | "Client Work" | "Long Format";
  videoId?: string;
  videoSrc?: string;
  thumbnail: string;
  type: "youtube" | "external" | "local" | "tiktok";
  externalUrl?: string;
  channelName?: string;
}

export const editorProjects: EditorProject[] = [
    {
  id: 93,
  title: "I'm Back👿",
  category: "Shorts",
  videoId: "7174539230289366277",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-maliva-p-0068/d90775cc92e646bda740a22e32f4e562_1670452770~tplv-tiktokx-origin.image?dr=14575&x-expires=1787086800&x-signature=bLKFcPqZfMzX8B3eUeRv%2Fb6OcPQ%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
    {
  id: 94,
  title: "Damn",
  category: "Shorts",
  videoId: "7302401437772893445",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-maliva-p-0068/e2a594d1221a422c92c156ec2bdae53c_1700222839~tplv-tiktokx-origin.image?dr=14575&x-expires=1787086800&x-signature=r%2FTA2z%2FbT%2BJ6FJOmaS4IokPrpag%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
      {
  id: 95,
  title: "You think I will be banned ?",
  category: "Shorts",
  videoId: "7310685956204416261",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-maliva-p-0068/ed58a28f3b60499fa346e01cb295ffa3_1702151733~tplv-tiktokx-origin.image?dr=14575&x-expires=1787083200&x-signature=XYlWzyCIeNQuKJ1zEbbSCBrp11M%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
    {
  id: 95,
  title: "The Best Raze play on Ascent!",
  category: "Shorts",
  videoId: "7317388658863082758",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-maliva-p-0068/fa3da2fedbcb4fa1aefcb795dfc4f70b_1703712344~tplv-tiktokx-origin.image?dr=14575&x-expires=1787083200&x-signature=S%2FPN%2FdVRX8JsBU%2BqPMcOWIsG1lE%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
      {
  id: 96,
  title: "I am death 💀",
  category: "Shorts",
  videoId: "7322617984713772294",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-maliva-p-0068/okePAnIJlL1UQgIfVD9LkECGE0AEPgreSJSAAC~tplv-tiktokx-origin.image?dr=14575&x-expires=1787083200&x-signature=mb%2BhE%2BhPmGk1TsDaapPnZIDyWHk%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
    {
  id: 97,
  title: "When Darius Passive Says ‘MY KILL’ 💀😂",
  category: "Shorts",
  videoId: "7485854065381985541",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-maliva-p-0068/oYBFjIvYAYJMziABWP3BAiEvieIgGEaoKBDAr5~tplv-tiktokx-origin.image?dr=14575&x-expires=1787083200&x-signature=nP3Ny5sBPDNcrgADczy7Ne%2BiGBc%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
    {
  id: 98,
  title: "",
  category: "Shorts",
  videoId: "7613488653582535953",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-alisg-p-0037/oQICTqAFKFHqACpAxp0oVxgAlEIefBlDQREtBD~tplv-tiktokx-origin.image?dr=14575&x-expires=1787083200&x-signature=w%2ByVU%2BnQYFBQQbMtW%2FYk%2BT1gL08%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
  {
  id: 99,
  title: "Phoenix Rises | Amir Eid على باب السينما",
  category: "Shorts",
  videoId: "7569757516591123733",
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-alisg-p-0037/oIDAiCES2WDAVXgGuzAuFhaBfjUAApQCVSI0re~tplv-tiktokx-origin.image?dr=14575&x-expires=1787083200&x-signature=%2F44Zg4JpXwn5qfz%2FOw6jnL3YbUE%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
  {
  id: 100,
  title: "low effort montage high effort song",
  category: "Shorts",           // or "Client Work" / "Long Format" / "Explainers"
  videoId: "7632065125079354645", // the number at the end of the TikTok URL
  channelName: "@omlit_",
  thumbnail: "https://p16-common-sign.tiktokcdn.com/tos-alisg-p-0037/ocEqIAgAKiFeAgB0oiDEP8UY0K7BGiAwUmqhB9~tplv-tiktokx-origin.image?dr=14575&x-expires=1787079600&x-signature=D%2F8%2BaRmwj%2BB6k06eP421JtvwB0M%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=my",
  type: "tiktok"
},
{
    id: 101,
    title: "this kendrick edit hits different 😤🔥",
    category: "Shorts",
    videoId: "8rc8GeSXRtY",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/8rc8GeSXRtY/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 102,
    title: "Midnight Trio Queue Be Like ",
    category: "Shorts",
    videoId: "ANQwiAYLePE",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/ANQwiAYLePE/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 103,
    title: "Full Black Roster Takeover on Sunset",
    category: "Shorts",
    videoId: "wxs76KXyzkI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/wxs76KXyzkI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 104,
    title: "I hit a nasty 4k on the new map… then me & my friend just keep mollying each other 😂🇲🇦",
    category: "Shorts",
    videoId: "sxTZQVb8trg",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/sxTZQVb8trg/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 105,
    title: "Raze goes boom, then straight psycho with the knife 😭💣🔪",
    category: "Shorts",
    videoId: "4dMBSo5uE04",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/4dMBSo5uE04/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 106,
    title: "When League Turns into a Cartoon Network Episode 🤣🎮🔥",
    category: "Shorts",
    videoId: "oScxjRA5NaQ",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/oScxjRA5NaQ/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 107,
    title: "Valorant but it's pure CHAOS 🤣🔥",
    category: "Shorts",
    videoId: "mYg3ST8ODeg",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/mYg3ST8ODeg/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 108,
    title: "From Laughter to Madness 🤯 | BeyBey Phonk Edit",
    category: "Shorts",
    videoId: "OukJrxaoxcI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/OukJrxaoxcI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 109,
    title: "When Your Teammate is a Cat in VALORANT 😂 ",
    category: "Shorts",
    videoId: "I7ictEcFaAc",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/I7ictEcFaAc/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 110,
    title: "How NOT to Play Valorant 😂",
    category: "Shorts",
    videoId: "5-mv1sjb85k",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/5-mv1sjb85k/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 111,
    title: "No Way This Happened 🤯 ",
    category: "Shorts",
    videoId: "gMFCNwYhrQ0",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/gMFCNwYhrQ0/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 112,
    title: "There is No Way 🤯 ",
    category: "Shorts",
    videoId: "e-Ak1GMqWQY",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/e-Ak1GMqWQY/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 113,
    title: "Nature is Wild, But There’s Always a Sneaky Idiot in the Game! 😂",
    category: "Shorts",
    videoId: "ijQzvVG10cU",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/ijQzvVG10cU/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 114,
    title: "Humans Are Unique: Discover Why Only We Blush! 🤯",
    category: "Shorts",
    videoId: "_VDzsC1isV0",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/_VDzsC1isV0/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 115,
    title: "When Your Blind Fails, But the Facts Don’t Lie! 💥",
    category: "Shorts",
    videoId: "Z15gaw1_FOA",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/Z15gaw1_FOA/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 116,
    title: "Neon The UnderTaker ☠ | Daily Upload 15/90",
    category: "Shorts",
    videoId: "UlgNpwI_ZQA",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/UlgNpwI_ZQA/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 117,
    title: "When Your Aim's Off, But the Fact's On Point 💥",
    category: "Shorts",
    videoId: "eyW_EUDFwfE",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/eyW_EUDFwfE/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 118,
    title: "When They Doubt You, Prove Them Wrong 🐅💥 | Daily Upload 12/90 ",
    category: "Shorts",
    videoId: "RPrrEpAuaYY",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/RPrrEpAuaYY/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 119,
    title: "Sages Evil Act | Daily Upload 10/90 ",
    category: "Shorts",
    videoId: "3nTHZlN6MSw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/3nTHZlN6MSw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 120,
    title: "That Was insane Flickshot with Op | Daily Upload 8/90 ",
    category: "Shorts",
    videoId: "GsVV9r1M4J4",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/GsVV9r1M4J4/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 121,
    title: "One Bullet, One Headshot with Guardian 🔥 | Daily Upload 7/90",
    category: "Shorts",
    videoId: "jvH_k1MC-Xw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/jvH_k1MC-Xw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 122,
    title: "That was Tight 👏| Daily Upload 4/90",
    category: "Shorts",
    videoId: "V1NISELsniI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/V1NISELsniI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 123,
    title: "Perfect SpreyTransfer 🔥 | Daily Upload 3/90",
    category: "Shorts",
    videoId: "EtqeGV8mido",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/EtqeGV8mido/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 124,
    title: "That was Crazy KUUUUURVA 😂 #gaming ",
    category: "Shorts",
    videoId: "JTRAtJ4575Y",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/JTRAtJ4575Y/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 125,
    title: "𝑔𝒾𝓋𝑒 𝓂𝑒 𝒶 𝓈𝒾𝑔𝓃 | Valorant MontageV1",
    category: "Shorts",
    videoId: "MW1t8I-xWNM",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/MW1t8I-xWNM/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 126,
    title: "What's he looking for ? 🧐",
    category: "Shorts",
    videoId: "zPRBnFdkfAc",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/zPRBnFdkfAc/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 127,
    title: "what a collat ",
    category: "Shorts",
    videoId: "irJdJfv7Uxk",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/irJdJfv7Uxk/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 128,
    title: "Hospital Flick 💀  ",
    category: "Shorts",
    videoId: "34_zUfjCDZA",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/34_zUfjCDZA/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 129,
    title: "Chill Montage Kill Bill ",
    category: "Shorts",
    videoId: "gdpndxUZN8A",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/gdpndxUZN8A/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 130,
    title: "Caitlyn ONE SHOT, Pentakill dsclips ",
    category: "Shorts",
    videoId: "oI5jZPHGNEk",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/oI5jZPHGNEk/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 131,
    title: "Broken Build For a Quadrakill ",
    category: "Shorts",
    videoId: "EkraPMXM0i8",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/EkraPMXM0i8/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 132,
    title: "Best Yasuo counter gank ",
    category: "Shorts",
    videoId: "GFeDdzO6bEs",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/GFeDdzO6bEs/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 133,
    title: "When Ezrael Goes Berzerk ",
    category: "Shorts",
    videoId: "GXyApXu8nKY",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/GXyApXu8nKY/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 134,
    title: "yasuo main when they hit their 0-12 power spike ",
    category: "Shorts",
    videoId: "FISFbWzDmPw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/FISFbWzDmPw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 135,
    title: "yasuo main be like ",
    category: "Shorts",
    videoId: "jZYVNW92eU8",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/jZYVNW92eU8/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 136,
    title: "teaching my mate how to use op ",
    category: "Shorts",
    videoId: "AqlS3iW2QEE",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/AqlS3iW2QEE/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 137,
    title: "Outlaw Mastery: 4 Kills in the Blink of an Eye!🎮💪",
    category: "Shorts",
    videoId: "OypjGbuvRAo",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/OypjGbuvRAo/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 138,
    title: "Frame Skip Aim ",
    category: "Shorts",
    videoId: "T0soh8CKdvQ",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/T0soh8CKdvQ/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 139,
    title: "Proud Wins, Ashamed Whiffs: Valorant Journeys ",
    category: "Shorts",
    videoId: "FDckqpe-XtU",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/FDckqpe-XtU/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 140,
    title: "Phonk Flow and Outlaw Precision : Madness in Valorant ",
    category: "Shorts",
    videoId: "i9RiJquruAQ",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/i9RiJquruAQ/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 141,
    title: "perefct cut doesn't ex- ",
    category: "Shorts",
    videoId: "yo5DYjUVfKU",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/yo5DYjUVfKU/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 142,
    title: "Valorant Funny Moments ",
    category: "Shorts",
    videoId: "bnP5-DpQhSw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/bnP5-DpQhSw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 143,
    title: "He Wants To Blame Me for Being Better 1v4 ",
    category: "Shorts",
    videoId: "4w1CWlOMfcU",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/4w1CWlOMfcU/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 144,
    title: "Valorant Is Not Valoranting ",
    category: "Shorts",
    videoId: "2yzATszy7uo",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/2yzATszy7uo/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 145,
    title: "Kill Bill ",
    category: "Shorts",
    videoId: "z2IxzihGNto",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/z2IxzihGNto/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 146,
    title: "Funny Moments #1 ",
    category: "Shorts",
    videoId: "rjsdW0glB6o",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/rjsdW0glB6o/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 147,
    title: "I'm Back 🏆 ",
    category: "Shorts",
    videoId: "42E0rjIrCoE",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/42E0rjIrCoE/maxresdefault.jpg",
    type: "youtube"
  }, 
 
   
  // Client Work


  // Long Format
  // These are placeholder examples for the new "Long Format" tab.
  // Replace the title/videoId/videoSrc/thumbnail with your own — see the
  // "How to add a video" guide for step-by-step instructions.
  {
    id: 247,
    title: "Kendrick Lamar Peekaboo",
    category: "Long Format",
    videoId: "G2-eCBnFrSE",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/G2-eCBnFrSE/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 248,
    title: "AimVault 4: Flicks, Laughs, and Lo-Fi Vibes",
    category: "Long Format",
    videoId: "Gt4vnhRVfFc",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/Gt4vnhRVfFc/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 249,
    title: "AimVault 3 : Clean Precision",
    category: "Long Format",
    videoId: "0escz9gMIRI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/0escz9gMIRI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 250,
    title: "AimVault 2: Smooth Triggers",
    category: "Long Format",
    videoId: "Nz0DyhmGlHE",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/Nz0DyhmGlHE/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 251,
    title: "AimVault: Precision Unleashed 🎯 #1",
    category: "Long Format",
    videoId: "LBBuR9esRbA",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/LBBuR9esRbA/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 252,
    title: "Chill Valorant Highlights: Top Tier! ",
    category: "Long Format",
    videoId: "rhmVux9kGGo",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/rhmVux9kGGo/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 253,
    title: "Smooth Aim, Chill Vibes 🎯 | Valorant Montage ",
    category: "Long Format",
    videoId: "aBt46ZnkHDI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/aBt46ZnkHDI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 254,
    title: "Valorant But I’m Channeling My Inner Arcane Vibes ",
    category: "Long Format",
    videoId: "iYOGYTWtJno",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/iYOGYTWtJno/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 255,
    title: "Goodbye 🎸 | Valorant Montage",
    category: "Long Format",
    videoId: "J-ymIwfyifg",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/J-ymIwfyifg/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 256,
    title: "Phonk Valorant Montage",
    category: "Long Format",
    videoId: "YIcnjJDFEnw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/YIcnjJDFEnw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 257,
    title: "𝑔𝒾𝓋𝑒 𝓂𝑒 𝒶 𝓈𝒾𝑔𝓃 | Valorant MontageV1",
    category: "Long Format",
    videoId: "CB-YyxplaQw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/CB-YyxplaQw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 258,
    title: "Chill Valorant Montage | Lo-fi Beats - I Need a Girl ",
    category: "Long Format",
    videoId: "clGpOidqpM0",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/clGpOidqpM0/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 259,
    title: "Chill Valorant Highlights: ISO THE SAVIOR ",
    category: "Long Format",
    videoId: "W8swy_fmSQ8",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/W8swy_fmSQ8/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 260,
    title: "Chill Valorant Highlights: Le temps de l'amour ",
    category: "Long Format",
    videoId: "dlqDCjbixDk",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/dlqDCjbixDk/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 261,
    title: "Chill Valorant Highlights: ISO IS HERO ",
    category: "Long Format",
    videoId: "FR7DbgwPTNM",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/FR7DbgwPTNM/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 262,
    title: "Chill Valorant Gameplay with Lofi Beats | Destiny Smooth Rap Beat✨",
    category: "Long Format",
    videoId: "XMky_y68E-c",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/XMky_y68E-c/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 263,
    title: "Chill Valorant Highlights: Lofi Flick Shots ",
    category: "Long Format",
    videoId: "RjN802R0Y3g",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/RjN802R0Y3g/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 264,
    title: "Damn 💘 (valorant montage)",
    category: "Long Format",
    videoId: "XDsRQgm7IAQ",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/XDsRQgm7IAQ/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 265,
    title: "Kill Bill 💀 ",
    category: "Long Format",
    videoId: "K52nooux0SI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/K52nooux0SI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 266,
    title: "Payphone 📞 (Valorant Montage)",
    category: "Long Format",
    videoId: "YPH9MvzwVfU",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/YPH9MvzwVfU/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 267,
    title: "I'm Back 🏆",
    category: "Long Format",
    videoId: "HtQkYoqYqlw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/HtQkYoqYqlw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 268,
    title: "Sweden ⛏",
    category: "Long Format",
    videoId: "m31Qe9yk0y0",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/m31Qe9yk0y0/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 269,
    title: "good 4 u✨",
    category: "Long Format",
    videoId: "wSlmgx0vRSw",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/wSlmgx0vRSw/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 270,
    title: "Forgive Me 💔",
    category: "Long Format",
    videoId: "uTMHPp-XB0Y",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/uTMHPp-XB0Y/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 271,
    title: "Over💔 (Valorant Montage)",
    category: "Long Format",
    videoId: "t1D_xwAEgHU",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/t1D_xwAEgHU/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 272,
    title: "Don't Stop Me Now 🖤 (Valorant Montage)",
    category: "Long Format",
    videoId: "FCMsSqN10d0",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/FCMsSqN10d0/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 273,
    title: "KARRI - Rosetta 🌹 | Valorant Montage |",
    category: "Long Format",
    videoId: "R9XAdPfwOzI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/R9XAdPfwOzI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 274,
    title: "The Notorious B.I.G. - I WANNA GO TO HELL | Valorant Edit |",
    category: "Long Format",
    videoId: "C3OQqb0sVAI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/C3OQqb0sVAI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 275,
    title: "CYBERDRIP$ - GEEKED [ VALORANT FragMovie ] !!",
    category: "Long Format",
    videoId: "B1ElrWofEuM",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/B1ElrWofEuM/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 276,
    title: "EDRIS ALI X WAVEHI - THROTTLE!! (Valorant / Cs Go - FragMovie)",
    category: "Long Format",
    videoId: "_P_EubXwblg",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/_P_EubXwblg/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 277,
    title: "Gucci Flip Flops! (Fragmovie Csgo/Valorant)",
    category: "Long Format",
    videoId: "USH-9x7CuuM",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/USH-9x7CuuM/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 278,
    title: "IFN Akai 👻 (fragmovie)",
    category: "Long Format",
    videoId: "98E0avVj484",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/98E0avVj484/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 279,
    title: "𝖋 𝖎 𝖗 𝖘 𝖙 𝖗 𝖔 𝖑 𝖊 ...😈!!",
    category: "Long Format",
    videoId: "mIJaSpNIhTI",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/mIJaSpNIhTI/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 280,
    title: "Bghina la3bo Cs Go ... xD",
    category: "Long Format",
    videoId: "vUt563FpB_o",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/vUt563FpB_o/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 281,
    title: "BedWars + Keyboard Sounds [Hypixel Solo Games] !!",
    category: "Long Format",
    videoId: "q53XwP1W2Ao",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/q53XwP1W2Ao/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 282,
    title: "F*CK LITTLE B*TCH !!! (ง ͡ʘ ͜ʖ ͡ʘ)ง !!!!",
    category: "Long Format",
    videoId: "-vhgdKVFqqo",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/-vhgdKVFqqo/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 283,
    title: "fiddlestick.exe",
    category: "Long Format",
    videoId: "MREM9Dk5-zU",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/MREM9Dk5-zU/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 284,
    title: "AKALI.OUI_OUI",
    category: "Long Format",
    videoId: "YKVgRCsUxWM",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/YKVgRCsUxWM/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 285,
    title: "PRESENTATION D'UN PACK RUSH/PVP + MINI EDIT !!!",
    category: "Long Format",
    videoId: "kJX_Ib4dJ6Y",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/kJX_Ib4dJ6Y/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 286,
    title: "§EDIT FUNCRAFT§",
    category: "Long Format",
    videoId: "jtS5Ihd6m-M",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/jtS5Ihd6m-M/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 287,
    title: "🔵APERÇU DE M'AS PROCHAINE COMPILATION!!!🔵",
    category: "Long Format",
    videoId: "gf79vZirE7Y",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/gf79vZirE7Y/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 288,
    title: "🔴[EDIT]-MINECRAFT COMPIL RUSH [PNL]🔴",
    category: "Long Format",
    videoId: "h1q3h31et98",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/h1q3h31et98/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 289,
    title: "👉NEW INTRO !!!!👈",
    category: "Long Format",
    videoId: "uX_uYhk9UGg",
    channelName: "OmLit",
    thumbnail: "https://img.youtube.com/vi/uX_uYhk9UGg/maxresdefault.jpg",
    type: "youtube"
  },{
    id: 290,
    title: "local",
    category: "Long Format",
    videoSrc: "https://res.cloudinary.com/y9fulxul/video/upload/v1786805001/Animating_photograph_into_hero_v__202608130122.mp4",
    thumbnail: "https://res.cloudinary.com/y9fulxul/image/upload/v1786805475/Edit_my_portrait_into_a_202608122358.jpg",
    type: "local"
  }
];