import posts from "./testPrepPosts.json";

// One page for each teaching post, e.g. /test-prep/pst-past-papers.
// The questions come from the app's own question bank (testPrepPosts.json).
export const POST_PAGES = Object.entries(posts).map(([key, p]) => {
  const years = p.papers.map((x) => +(x.name.match(/\d{4}/) || [0])[0]).filter(Boolean);
  const [from, to] = [Math.min(...years), Math.max(...years)];
  return {
    ...p,
    key,
    slug: p.papers.length ? `${key}-past-papers` : `${key}-test-preparation`,
    years: years.length ? (from === to ? `${to}` : `${from} to ${to}`) : "",
  };
});

export const pageFor = (code) => POST_PAGES.find((p) => p.code === code);
