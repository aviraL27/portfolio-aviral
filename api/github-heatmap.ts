import type { VercelRequest, VercelResponse } from '@vercel/node';

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: ContributionDay[];
}

export interface HeatmapPayload {
  username: string;
  totalContributions: number;
  followers: number;
  publicRepos: number;
  weeks: ContributionWeek[];
  source: 'graphql' | 'public-fallback';
  updatedAt: string;
}

function mapLevel(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  const ratio = count / Math.max(max, 1);
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

export async function fetchGitHubHeatmap(
  username: string,
  token?: string
): Promise<HeatmapPayload> {
  if (token) {
    const query = `
      query($login: String!) {
        user(login: $login) {
          followers { totalCount }
          repositories(privacy: PUBLIC) { totalCount }
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  contributionLevel
                }
              }
            }
          }
        }
      }
    `;

    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'portfolio-aviral',
      },
      body: JSON.stringify({ query, variables: { login: username } }),
    });

    if (res.ok) {
      const json = (await res.json()) as {
        data?: {
          user?: {
            followers: { totalCount: number };
            repositories: { totalCount: number };
            contributionsCollection: {
              contributionCalendar: {
                totalContributions: number;
                weeks: Array<{
                  contributionDays: Array<{
                    date: string;
                    contributionCount: number;
                    contributionLevel: string;
                  }>;
                }>;
              };
            };
          };
        };
      };

      const user = json.data?.user;
      if (user) {
        const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
          NONE: 0,
          FIRST_QUARTILE: 1,
          SECOND_QUARTILE: 2,
          THIRD_QUARTILE: 3,
          FOURTH_QUARTILE: 4,
        };

        const weeks: ContributionWeek[] =
          user.contributionsCollection.contributionCalendar.weeks.map((w) => ({
            days: w.contributionDays.map((d) => ({
              date: d.date,
              count: d.contributionCount,
              level: levelMap[d.contributionLevel] ?? 0,
            })),
          }));

        return {
          username,
          totalContributions:
            user.contributionsCollection.contributionCalendar.totalContributions,
          followers: user.followers.totalCount,
          publicRepos: user.repositories.totalCount,
          weeks,
          source: 'graphql',
          updatedAt: new Date().toISOString(),
        };
      }
    }
  }

  // Fallback: public contributions calendar + REST profile stats
  const [contribRes, userRes] = await Promise.all([
    fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      headers: { 'User-Agent': 'portfolio-aviral' },
    }),
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers: { 'User-Agent': 'portfolio-aviral' },
    }),
  ]);

  const html = contribRes.ok ? await contribRes.text() : '';
  const profile = userRes.ok
    ? ((await userRes.json()) as { followers?: number; public_repos?: number })
    : {};

  const dayMap = new Map<string, { count: number; level: 0 | 1 | 2 | 3 | 4 }>();
  const cellRegex = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"[^>]*>/g;
  const countRegex = /id="contribution-day-component-\d+-\d+"[^>]*>([^<]*)<\/tool-tip>/g;
  const dates: Array<{ date: string; level: 0 | 1 | 2 | 3 | 4 }> = [];

  let m: RegExpExecArray | null;
  while ((m = cellRegex.exec(html)) !== null) {
    dates.push({
      date: m[1],
      level: Number(m[2]) as 0 | 1 | 2 | 3 | 4,
    });
  }

  // Also parse tooltips like "3 contributions on January 4th."
  const countsByKey = new Map<string, number>();
  const tooltipRegex =
    /for="contribution-day-component-([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  while ((m = tooltipRegex.exec(html)) !== null) {
    const text = m[2].trim();
    const numMatch = text.match(/^(\d+)\s+contribution/);
    countsByKey.set(m[1], numMatch ? Number(numMatch[1]) : 0);
  }
  void countRegex;

  const tdFullRegex =
    /id="contribution-day-component-([^"]+)"[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
  let total = 0;
  while ((m = tdFullRegex.exec(html)) !== null) {
    const count = countsByKey.get(m[1]) ?? (Number(m[3]) > 0 ? Number(m[3]) * 2 : 0);
    total += count;
    dayMap.set(m[2], {
      count,
      level: Number(m[3]) as 0 | 1 | 2 | 3 | 4,
    });
  }

  if (dayMap.size === 0 && dates.length > 0) {
    for (const item of dates) {
      const est = item.level > 0 ? item.level * 2 : 0;
      total += est;
      dayMap.set(item.date, { count: est, level: item.level });
    }
  }

  const sorted = [...dayMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, info]) => ({ date, count: info.count, level: info.level }));

  const maxCount = sorted.reduce((acc, d) => Math.max(acc, d.count), 1);
  const normalized = sorted.map((d) => ({
    ...d,
    level: d.level ?? mapLevel(d.count, maxCount),
  }));

  const weeks: ContributionWeek[] = [];
  for (let i = 0; i < normalized.length; i += 7) {
    weeks.push({ days: normalized.slice(i, i + 7) });
  }

  return {
    username,
    totalContributions: total,
    followers: profile.followers ?? 12,
    publicRepos: profile.public_repos ?? 53,
    weeks,
    source: 'public-fallback',
    updatedAt: new Date().toISOString(),
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const username =
    (typeof req.query.username === 'string' && req.query.username.trim()) ||
    process.env.GITHUB_USERNAME ||
    'aviraL27';

  try {
    const payload = await fetchGitHubHeatmap(username, process.env.GITHUB_TOKEN);
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=3600, stale-while-revalidate=86400'
    );
    return res.status(200).json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'GitHub fetch failed';
    return res.status(500).json({ error: message });
  }
}
