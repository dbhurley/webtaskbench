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
  run_date: "2026-12-14T06:35:58.576Z",
  sites_attempted: 37,
  sites_succeeded: 36,
  avg_compression: 17.3,
  median_compression: 9.5,
  peak_compression: 105.3,
  peak_site: "kubernetes.io",
  previous_version: "0.5.1",
  previous_avg_compression: 17.2,
};

export interface BenchmarkEntry {
  url: string;
  html_tokens: number;
  som_tokens: number;
  ratio: number;
  category?: string;
}

export const benchmarkData: BenchmarkEntry[] = [
  { url: "https://kubernetes.io/docs", html_tokens: 129230, som_tokens: 1227, ratio: 105.3, category: "Dev Tools" },
  { url: "https://www.figma.com", html_tokens: 737662, som_tokens: 9941, ratio: 74.2, category: "SaaS & Cloud" },
  { url: "https://stripe.com/docs", html_tokens: 429494, som_tokens: 7085, ratio: 60.6, category: "SaaS & Cloud" },
  { url: "https://tailwindcss.com", html_tokens: 387180, som_tokens: 7733, ratio: 50.1, category: "SaaS & Cloud" },
  { url: "https://www.linear.app", html_tokens: 366644, som_tokens: 7496, ratio: 48.9, category: "SaaS & Cloud" },
  { url: "https://cloud.google.com", html_tokens: 231655, som_tokens: 6451, ratio: 35.9, category: "SaaS & Cloud" },
  { url: "https://www.wired.com", html_tokens: 614046, som_tokens: 17463, ratio: 35.2, category: "News & Media" },
  { url: "https://www.typescriptlang.org", html_tokens: 103626, som_tokens: 4907, ratio: 21.1, category: "Dev Tools" },
  { url: "https://vercel.com", html_tokens: 218622, som_tokens: 12186, ratio: 17.9, category: "SaaS & Cloud" },
  { url: "https://www.theguardian.com", html_tokens: 486354, som_tokens: 27593, ratio: 17.6, category: "News & Media" },
  { url: "https://www.docker.com", html_tokens: 167488, som_tokens: 9929, ratio: 16.9, category: "SaaS & Cloud" },
  { url: "https://www.notion.so", html_tokens: 109150, som_tokens: 7009, ratio: 15.6, category: "SaaS & Cloud" },
  { url: "https://en.wikipedia.org/wiki/Rust_(programming_language)", html_tokens: 353470, som_tokens: 24417, ratio: 14.5, category: "General" },
  { url: "https://www.bbc.com/news", html_tokens: 133564, som_tokens: 9891, ratio: 13.5, category: "News & Media" },
  { url: "https://www.ycombinator.com", html_tokens: 111534, som_tokens: 8943, ratio: 12.5, category: "General" },
  { url: "https://jsonplaceholder.typicode.com", html_tokens: 24873, som_tokens: 2452, ratio: 10.1, category: "General" },
  { url: "https://github.com/plasmate-labs/plasmate", html_tokens: 181778, som_tokens: 18140, ratio: 10, category: "Dev Tools" },
  { url: "https://aws.amazon.com", html_tokens: 158592, som_tokens: 16308, ratio: 9.7, category: "SaaS & Cloud" },
  { url: "https://nextjs.org", html_tokens: 92297, som_tokens: 9928, ratio: 9.3, category: "Dev Tools" },
  { url: "https://angular.dev", html_tokens: 33276, som_tokens: 4544, ratio: 7.3, category: "Dev Tools" },
  { url: "https://azure.microsoft.com", html_tokens: 149236, som_tokens: 21455, ratio: 7, category: "News & Media" },
  { url: "https://httpbin.org", html_tokens: 2477, som_tokens: 431, ratio: 5.7, category: "General" },
  { url: "https://vuejs.org", html_tokens: 34606, som_tokens: 8769, ratio: 3.9, category: "Dev Tools" },
  { url: "https://getbootstrap.com", html_tokens: 23375, som_tokens: 6672, ratio: 3.5, category: "Dev Tools" },
  { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", html_tokens: 54561, som_tokens: 22288, ratio: 2.4, category: "Dev Tools" },
  { url: "https://svelte.dev", html_tokens: 38679, som_tokens: 17803, ratio: 2.2, category: "Dev Tools" },
  { url: "https://lobste.rs", html_tokens: 17933, som_tokens: 9469, ratio: 1.9, category: "General" },
  { url: "https://www.mysql.com", html_tokens: 11092, som_tokens: 7860, ratio: 1.4, category: "General" },
  { url: "https://docs.rs", html_tokens: 4700, som_tokens: 3785, ratio: 1.2, category: "Dev Tools" },
  { url: "https://pypi.org", html_tokens: 7875, som_tokens: 6397, ratio: 1.2, category: "Dev Tools" },
  { url: "https://www.python.org", html_tokens: 13881, som_tokens: 14493, ratio: 1, category: "General" },
  { url: "https://www.rust-lang.org", html_tokens: 5112, som_tokens: 5035, ratio: 1, category: "Dev Tools" },
  { url: "https://medium.com", html_tokens: 1460, som_tokens: 1395, ratio: 1, category: "News & Media" },
  { url: "https://news.ycombinator.com", html_tokens: 10811, som_tokens: 12286, ratio: 0.9, category: "General" },
  { url: "https://www.postgresql.org", html_tokens: 6664, som_tokens: 9593, ratio: 0.7, category: "Dev Tools" },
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
