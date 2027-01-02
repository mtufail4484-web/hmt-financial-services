import { APPS_INFO, SITE_URL } from "../lib/apps";
import { POST_PAGES } from "../lib/testPrepPages";
import { TOPIC_PAGES } from "../lib/testPrepTopics";
import { VIDEOS } from "../lib/testPrepVideos";

// The day the text of these pages last really changed. Google stops trusting the date
// if it moves on every visit, so change it by hand only when a page changes.
const APPS_UPDATED = "2027-01-02";

const datedPages = ["/test-prep/free-mock-test", "/test-prep/how-to-prepare", "/test-prep/choose-an-app", "/test-prep/sources", "/about", "/privacy", "/terms"];

const otherPages = [
  "/free-services", "/daily-quiz", "/mock-test", "/portal", "/computer-course", "/computer-course/cv-template",
  "/tools", "/document-editor", "/cv-builder", "/merit-calculator", "/rollno-slips", "/verify",
];

export default function sitemap() {
  return [
    { url: SITE_URL, lastModified: APPS_UPDATED },
    { url: `${SITE_URL}/apps`, lastModified: APPS_UPDATED },
    ...APPS_INFO.map((a) => ({ url: `${SITE_URL}/${a.slug}`, lastModified: APPS_UPDATED, images: [`${SITE_URL}${a.share}`] })),
    ...[...POST_PAGES, ...TOPIC_PAGES].map((p) => ({ url: `${SITE_URL}/test-prep/${p.slug}`, lastModified: APPS_UPDATED })),
    ...VIDEOS.map((v) => ({
      url: `${SITE_URL}/test-prep/videos/${v.slug}`,
      lastModified: v.date,
      videos: [{ title: v.h1, description: v.description, thumbnail_loc: `${SITE_URL}${v.cover}`, player_loc: `https://www.youtube.com/embed/${v.id}`, duration: v.seconds, publication_date: v.date }],
    })),
    ...datedPages.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: APPS_UPDATED })),
    ...otherPages.map((path) => ({ url: `${SITE_URL}${path}` })),
  ];
}
