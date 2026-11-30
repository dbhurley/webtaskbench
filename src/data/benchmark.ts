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
  run_date: "2026-11-30T06:32:35.903Z",
  sites_attempted: 37,
  sites_succeeded: 36,
  avg_compression: 19.9,
  median_compression: 9.6,
  peak_compression: 125.7,
  peak_site: "cloud.google.com",
  previous_version: "0.5.1",
  previous_avg_compression: 19.7,
};

export interface BenchmarkEntry {
  url: string;
  html_tokens: number;
  som_tokens: number;
  ratio: number;
  category?: string;
}

export const benchmarkData: BenchmarkEntry[] = [
  { url: "https://cloud.google.com", html_tokens: 811211, som_tokens: 6451, ratio: 125.7, category: "SaaS & Cloud" },
  { url: "https://kubernetes.io/docs", html_tokens: 129089, som_tokens: 1227, ratio: 105.2, category: "Dev Tools" },
  { url: "https://www.figma.com", html_tokens: 686388, som_tokens: 9834, ratio: 69.8, category: "SaaS & Cloud" },
  { url: "https://stripe.com/docs", html_tokens: 427062, som_tokens: 7021, ratio: 60.8, category: "SaaS & Cloud" },
  { url: "https://www.linear.app", html_tokens: 574814, som_tokens: 10891, ratio: 52.8, category: "SaaS & Cloud" },
  { url: "https://tailwindcss.com", html_tokens: 387191, som_tokens: 7734, ratio: 50.1, category: "SaaS & Cloud" },
  { url: "https://www.wired.com", html_tokens: 613224, som_tokens: 18001, ratio: 34.1, category: "News & Media" },
  { url: "https://www.typescriptlang.org", html_tokens: 103623, som_tokens: 4906, ratio: 21.1, category: "Dev Tools" },
  { url: "https://www.notion.so", html_tokens: 141605, som_tokens: 7017, ratio: 20.2, category: "SaaS & Cloud" },
  { url: "https://vercel.com", html_tokens: 213241, som_tokens: 11944, ratio: 17.9, category: "SaaS & Cloud" },
  { url: "https://www.theguardian.com", html_tokens: 505823, som_tokens: 28651, ratio: 17.7, category: "News & Media" },
  { url: "https://www.docker.com", html_tokens: 167859, som_tokens: 10085, ratio: 16.6, category: "SaaS & Cloud" },
  { url: "https://en.wikipedia.org/wiki/Rust_(programming_language)", html_tokens: 352211, som_tokens: 24479, ratio: 14.4, category: "General" },
  { url: "https://aws.amazon.com", html_tokens: 171781, som_tokens: 12191, ratio: 14.1, category: "SaaS & Cloud" },
  { url: "https://www.bbc.com/news", html_tokens: 133276, som_tokens: 10008, ratio: 13.3, category: "News & Media" },
  { url: "https://www.ycombinator.com", html_tokens: 124756, som_tokens: 11735, ratio: 10.6, category: "General" },
  { url: "https://jsonplaceholder.typicode.com", html_tokens: 24864, som_tokens: 2449, ratio: 10.2, category: "General" },
  { url: "https://github.com/plasmate-labs/plasmate", html_tokens: 180297, som_tokens: 18160, ratio: 9.9, category: "Dev Tools" },
  { url: "https://nextjs.org", html_tokens: 91483, som_tokens: 9851, ratio: 9.3, category: "Dev Tools" },
  { url: "https://angular.dev", html_tokens: 33269, som_tokens: 4545, ratio: 7.3, category: "Dev Tools" },
  { url: "https://azure.microsoft.com", html_tokens: 149062, som_tokens: 21384, ratio: 7, category: "News & Media" },
  { url: "https://httpbin.org", html_tokens: 2477, som_tokens: 431, ratio: 5.7, category: "General" },
  { url: "https://vuejs.org", html_tokens: 34606, som_tokens: 8769, ratio: 3.9, category: "Dev Tools" },
  { url: "https://getbootstrap.com", html_tokens: 23375, som_tokens: 6672, ratio: 3.5, category: "Dev Tools" },
  { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", html_tokens: 54367, som_tokens: 22211, ratio: 2.4, category: "Dev Tools" },
  { url: "https://svelte.dev", html_tokens: 38651, som_tokens: 17805, ratio: 2.2, category: "Dev Tools" },
  { url: "https://medium.com", html_tokens: 2604, som_tokens: 1395, ratio: 1.9, category: "News & Media" },
  { url: "https://lobste.rs", html_tokens: 18418, som_tokens: 9622, ratio: 1.9, category: "General" },
  { url: "https://www.mysql.com", html_tokens: 11024, som_tokens: 7774, ratio: 1.4, category: "General" },
  { url: "https://docs.rs", html_tokens: 5177, som_tokens: 3904, ratio: 1.3, category: "Dev Tools" },
  { url: "https://pypi.org", html_tokens: 7855, som_tokens: 6402, ratio: 1.2, category: "Dev Tools" },
  { url: "https://www.rust-lang.org", html_tokens: 5112, som_tokens: 5035, ratio: 1, category: "Dev Tools" },
  { url: "https://news.ycombinator.com", html_tokens: 10937, som_tokens: 12529, ratio: 0.9, category: "General" },
  { url: "https://www.python.org", html_tokens: 13530, som_tokens: 14368, ratio: 0.9, category: "General" },
  { url: "https://www.postgresql.org", html_tokens: 6606, som_tokens: 9397, ratio: 0.7, category: "Dev Tools" },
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
