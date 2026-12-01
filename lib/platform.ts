const HOSTS: [string, string, string][] = [
  ["github.com", "github", "GitHub"],
  ["kaggle.com", "kaggle", "Kaggle"],
];

function matchHost(url: string) {
  try {
    const { protocol, hostname: host } = new URL(url);
    // "javascript://github.com/..." parses with a github.com host, so the scheme must be checked too.
    if (protocol !== "https:" && protocol !== "http:") return null;
    for (const [needle, key, label] of HOSTS) {
      if (host === needle || host.endsWith(`.${needle}`)) return { key, label };
    }
  } catch {
    // Not a URL at all.
  }
  return null;
}

export function platformLabel(url: string): string {
  return matchHost(url)?.label ?? "Open project";
}

export function platformKey(url: string): string | null {
  return matchHost(url)?.key ?? null;
}

// Stored in projects.source; GitHub is the default when neither link names a known platform.
export function projectSource(link: string, link2: string): string {
  return platformKey(link) ?? platformKey(link2) ?? "github";
}

const RANKS: Record<string, number> = { github: 0, kaggle: 1 };

export function orderedLinks(links: (string | null)[]): string[] {
  const rank = (u: string) => RANKS[platformKey(u) ?? ""] ?? 2;
  return links
    .filter((u): u is string => Boolean(u))
    .sort((a, b) => rank(a) - rank(b));
}
