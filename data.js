// Edit your name, contact information and copy here.
const SITE = {
  name: "EditWithYash",
  email: "iamyashdude@gmail.com",
  drive: "https://drive.google.com/drive/folders/1VSwyRS0728GCna5ppavm4FR5fTMW3HjU?usp=drive_link",
  serviceTitle: "Video Editing Services",
  services: [
    "I'm a video editor working on both short-form and long-form videos.",
    "My priority is to get your message to your audience through video, so they understand it, connect with you and keep watching, from the first cut to sound, color and the final export.",
    "For Reels and Shorts, I use strong hooks, tight pacing, clean captions and sound design to get your message across in seconds. For longer videos like YouTube and podcasts, I focus on clear structure and steady rhythm so your audience stays till the end."
  ],
  best: "creators, brands, ads, YouTubers and podcasters.",
  bio: "Hey! I'm a video editor from Uttar Pradesh, India. I started editing when I was 18 and have worked with a few clients, including traders, YouTubers, and gaming creators."
};
// Keep the first category as the all-projects filter.
const CATEGORIES = ["All", "Motion graphics", "SaaS", "Color grading", "Talking head", "Film edits"];
// Drive IDs from each video's share link. Keep sharing enabled for viewers.
// Change titles or IDs here to update the cards.
const driveProject = (title, category, id, thumbnail) => ({
  title, category, thumbnail, driveId: id,
  embed: "https://drive.google.com/file/d/" + id + "/preview"
});
const PROJECTS = [
  driveProject("Motion graphics · 01", "Motion graphics", "1jz_AkR2xYYZmzYj71J-rLfbKZCFSFlW1", "assets/motion.svg"),
  driveProject("Motion graphics · 02", "Motion graphics", "1Wb2ZCaIBYFIDmhntz8mRsa3ejHPgdeSq", "assets/motion.svg"),
  driveProject("SaaS · 01", "SaaS", "1yIi7P2TBJadn2YahGIAkFqlklgk8N8xm", "assets/saas.svg"),
  driveProject("SaaS · 02", "SaaS", "1wuqwFIvjqgQjOLia3jbkaTXqxcHL577D", "assets/saas.svg"),
  driveProject("SaaS · 03", "SaaS", "1Fbt8oAje24jmkM4nlDHuEaHD83-IMHG1", "assets/saas.svg"),
  driveProject("Color grading · 01", "Color grading", "13DusXnMYtmqI24km3mqZ49HSX4irjBD0", "assets/color.svg"),
  driveProject("Talking head · 01", "Talking head", "1v0cwKT_cZHGJP3k4LI-Pq_7cwHWaqM_-", "assets/talk.svg"),
  driveProject("Talking head · 02", "Talking head", "1JCghJ2_5G2QlgfuJoWQeXcWX4hDh9YhW", "assets/talk.svg"),
  driveProject("Talking head · 03", "Talking head", "1Fp3ttGK_OJRMnfq3DThomOHV4gGOhRv4", "assets/talk.svg"),
  driveProject("AI edit", "Talking head", "1XrDwzMTxwAJ6Gfu2D5GSzGvnG1zslmrT", "assets/talk.svg"),
  driveProject("Film edits · 01", "Film edits", "1bRpC4W3oorLvOQzog2F5Ow6IRqqf74qX", "assets/film.svg"),
  driveProject("Film edits · 02", "Film edits", "1PfgimKY9AIm-wHmXlKu9I5zniT1PJ50i", "assets/film.svg")
];
