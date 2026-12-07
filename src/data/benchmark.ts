export interface BenchmarkMeta {
  plasmate_version: string;
  run_date: string;
  sites_attempted: number;
  sites_succeeded: number;
  avg_compression: number;
  median_compression: number;
  peak_compression: number;
  peak_site: string;
  previous_version?: string;
  previous_avg_compression?: number;
}

export const benchmarkMeta: BenchmarkMeta = {
  plasmate_version: "0.5.1",
  run_date: "2026-12-07T06:31:35.564Z",
  sites_attempted: 37,
  sites_succeeded: 36,
  avg_compression: 17.2,
  median_compression: 9.3,
  peak_compression: 105.2,
  peak_site: "kubernetes.io",
  previous_version: "0.5.1",
  previous_avg_compression: 19.9,
};

export interface BenchmarkEntry {
  url: string;
  html_tokens: number;
  som_tokens: number;
  ratio: number;
  category?: string;
}

export const benchmarkData: BenchmarkEntry[] = [
  { url: "https://kubernetes.io/docs", html_tokens: 129089, som_tokens: 1227, ratio: 105.2, category: "Dev Tools" },
  { url: "https://www.figma.com", html_tokens: 731122, som_tokens: 9936, ratio: 73.6, category: "SaaS & Cloud" },
  { url: "https://stripe.com/docs", html_tokens: 428658, som_tokens: 7055, ratio: 60.8, category: "SaaS & Cloud" },
  { url: "https://www.linear.app", html_tokens: 575004, som_tokens: 10891, ratio: 52.8, category: "SaaS & Cloud" },
  { url: "https://tailwindcss.com", html_tokens: 387180, som_tokens: 7733, ratio: 50.1, category: "SaaS & Cloud" },
  { url: "https://www.wired.com", html_tokens: 677740, som_tokens: 18443, ratio: 36.7, category: "News & Media" },
  { url: "https://cloud.google.com", html_tokens: 231737, som_tokens: 6451, ratio: 35.9, category: "SaaS & Cloud" },
  { url: "https://www.typescriptlang.org", html_tokens: 103628, som_tokens: 4907, ratio: 21.1, category: "Dev Tools" },
  { url: "https://vercel.com", html_tokens: 213539, som_tokens: 11992, ratio: 17.8, category: "SaaS & Cloud" },
  { url: "https://www.theguardian.com", html_tokens: 474837, som_tokens: 27764, ratio: 17.1, category: "News & Media" },
  { url: "https://www.docker.com", html_tokens: 167578, som_tokens: 9962, ratio: 16.8, category: "SaaS & Cloud" },
  { url: "https://en.wikipedia.org/wiki/Rust_(programming_language)", html_tokens: 353012, som_tokens: 24481, ratio: 14.4, category: "General" },
  { url: "https://www.bbc.com/news", html_tokens: 131420, som_tokens: 9819, ratio: 13.4, category: "News & Media" },
  { url: "https://www.notion.so", html_tokens: 78274, som_tokens: 6984, ratio: 11.2, category: "SaaS & Cloud" },
  { url: "https://jsonplaceholder.typicode.com", html_tokens: 24880, som_tokens: 2449, ratio: 10.2, category: "General" },
  { url: "https://github.com/plasmate-labs/plasmate", html_tokens: 181347, som_tokens: 18169, ratio: 10, category: "Dev Tools" },
  { url: "https://aws.amazon.com", html_tokens: 155720, som_tokens: 16093, ratio: 9.7, category: "SaaS & Cloud" },
  { url: "https://www.ycombinator.com", html_tokens: 112031, som_tokens: 11765, ratio: 9.5, category: "General" },
  { url: "https://nextjs.org", html_tokens: 91143, som_tokens: 9908, ratio: 9.2, category: "Dev Tools" },
  { url: "https://angular.dev", html_tokens: 33277, som_tokens: 4546, ratio: 7.3, category: "Dev Tools" },
  { url: "https://azure.microsoft.com", html_tokens: 149189, som_tokens: 21459, ratio: 7, category: "News & Media" },
  { url: "https://httpbin.org", html_tokens: 2477, som_tokens: 431, ratio: 5.7, category: "General" },
  { url: "https://vuejs.org", html_tokens: 34606, som_tokens: 8769, ratio: 3.9, category: "Dev Tools" },
  { url: "https://getbootstrap.com", html_tokens: 23375, som_tokens: 6672, ratio: 3.5, category: "Dev Tools" },
  { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", html_tokens: 54556, som_tokens: 22288, ratio: 2.4, category: "Dev Tools" },
  { url: "https://svelte.dev", html_tokens: 38625, som_tokens: 17805, ratio: 2.2, category: "Dev Tools" },
  { url: "https://lobste.rs", html_tokens: 18497, som_tokens: 9587, ratio: 1.9, category: "General" },
  { url: "https://www.mysql.com", html_tokens: 11043, som_tokens: 7783, ratio: 1.4, category: "General" },
  { url: "https://docs.rs", html_tokens: 4912, som_tokens: 3880, ratio: 1.3, category: "Dev Tools" },
  { url: "https://pypi.org", html_tokens: 7852, som_tokens: 6399, ratio: 1.2, category: "Dev Tools" },
  { url: "https://www.python.org", html_tokens: 13777, som_tokens: 14464, ratio: 1, category: "General" },
  { url: "https://www.rust-lang.org", html_tokens: 5112, som_tokens: 5035, ratio: 1, category: "Dev Tools" },
  { url: "https://medium.com", html_tokens: 1445, som_tokens: 1395, ratio: 1, category: "News & Media" },
  { url: "https://news.ycombinator.com", html_tokens: 10967, som_tokens: 12698, ratio: 0.9, category: "General" },
  { url: "https://www.postgresql.org", html_tokens: 6670, som_tokens: 9564, ratio: 0.7, category: "Dev Tools" },
  { url: "https://example.com", html_tokens: 151, som_tokens: 233, ratio: 0.6, category: "General" },
];

export const failedSites = [
  { url: "stackoverflow.com", reason: "Anti-bot detection (Cloudflare challenge page)" },
  { url: "reddit.com", reason: "Anti-bot detection (requires JavaScript rendering)" },
  { url: "w3.org", reason: "Heavy server-side protection and rate limiting" },
  { url: "reuters.com", reason: "Anti-bot detection (cookie consent wall + JS challenge)" },
  { url: "dev.to", reason: "Heavy JavaScript rendering required (SPA shell only)" },
  { url: "mysql.com", reason: "Anti-bot detection (Oracle enterprise bot protection)" },
];

export function getSiteName(url: string): string {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "") + (u.pathname !== "/" ? u.pathname : "");
  } catch {
    return url;
  }
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

export function formatTokensShort(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toString();
}

// Summary stats
export const totalSites = benchmarkData.length;
export const totalHtmlTokens = benchmarkData.reduce((sum, e) => sum + e.html_tokens, 0);
export const totalSomTokens = benchmarkData.reduce((sum, e) => sum + e.som_tokens, 0);
export const tokensSaved = totalHtmlTokens - totalSomTokens;
export const somWins = benchmarkData.filter((e) => e.ratio > 1).length;
export const avgHtmlTokens = Math.round(totalHtmlTokens / totalSites);
export const avgSomTokens = Math.round(avgHtmlTokens / benchmarkMeta.avg_compression);
