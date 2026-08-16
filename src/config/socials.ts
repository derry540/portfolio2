// Social Links Configuration
//
// This is the ONE place to update your social links. Change a value below
// and it updates everywhere that platform's icon appears on the site
// (top navigation bar, hero section, and the contact section).
//
// LinkedIn / Instagram / TikTok: paste the full profile URL.
// WhatsApp: just the phone number (digits only, country code first, no
//   "+", no spaces, no dashes) — the clickable "wa.me" link is built from it.
// Discord: Discord public profile links only work with your numeric User ID
//   (not your username) — format: discord.com/users/YOUR_ID. To find yours:
//   Discord Settings > Advanced > enable Developer Mode, then right-click
//   your profile > "Copy User ID". Note: this link only opens a profile
//   card for people who are logged into Discord.

export const socials = {
  linkedin: 'https://www.linkedin.com/in/badr-eddine-el-khatyb-943299423/',
  instagram: 'https://www.instagram.com/not_itheone_/',
  tiktok: 'https://www.tiktok.com/@omlit_',
  discordUsername: '._.theone.',
  discordUserId: '852797771857395732',
  whatsappNumber: '212693953975', // +212 693-953975
};

export const whatsappLink = `https://wa.me/${socials.whatsappNumber}`;
export const discordLink = `https://discord.com/users/${socials.discordUserId}`;
