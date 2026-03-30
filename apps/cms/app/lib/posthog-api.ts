const POSTHOG_API_KEY = process.env.POSTHOG_PERSONAL_API_KEY;
const PROJECT_ID = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_ID;
const BASE_URL = 'https://us.posthog.com/api/projects';

export interface PostHogOverview {
  visitors: number;
  views: number;
  sessions: number;
  bounce_rate: number;
  session_duration: number;
}

export interface PostHogBreakdownItem {
  breakdown_value: string;
  visitors: number;
  views: number;
  sessions: number;
}

export interface PostHogBreakdownResponse {
  results: PostHogBreakdownItem[];
}

async function runHogQLQuery(query: string) {
  if (!POSTHOG_API_KEY || !PROJECT_ID) {
    console.warn('PostHog API key or Project ID missing, skipping query');
    return { results: [] };
  }

  const response = await fetch(`${BASE_URL}/${PROJECT_ID}/query/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${POSTHOG_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query } }),
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`PostHog query failed: ${await response.text()}`);
  }
  return response.json();
}

export async function getPostHogOverview(): Promise<PostHogOverview> {
  const [pageviews, sessions] = await Promise.all([
    runHogQLQuery(`
      SELECT count() as views, count(DISTINCT person_id) as visitors
      FROM events
      WHERE event = '$pageview'
        AND timestamp >= now() - INTERVAL 30 DAY
    `),
    runHogQLQuery(`
      SELECT
        count(DISTINCT "$session_id") as sessions,
        avg(session.$session_duration) as session_duration,
        avg(session.$is_bounce) as bounce_rate
      FROM events
      WHERE event = '$pageview'
        AND timestamp >= now() - INTERVAL 30 DAY
    `),
  ]);

  return {
    views: pageviews.results[0][0],
    visitors: pageviews.results[0][1],
    sessions: sessions.results[0][0],
    session_duration: sessions.results[0][1],
    bounce_rate: sessions.results[0][2],
  };
}

export async function getPostHogBreakdown(
  breakdownBy: 'pathname' | 'referring_domain' | 'utm_source' | 'browser' | 'os' | 'country' | 'Page' | 'DeviceType'
): Promise<PostHogBreakdownResponse> {
  const columnMap: Record<string, string> = {
    pathname: 'properties.$pathname',
    Page: 'properties.$pathname',
    referring_domain: 'properties.$referring_domain',
    utm_source: 'properties.$utm_source',
    browser: 'properties.$browser',
    os: 'properties.$os',
    country: 'properties.$geoip_country_code',
    DeviceType: 'properties.$device_type',
  }

  const column = columnMap[breakdownBy] ?? `properties.${breakdownBy}`;

  const data = await runHogQLQuery(`
    SELECT
      ${column} as breakdown_value,
      count(DISTINCT person_id) as visitors,
      count() as views,
      count(DISTINCT "$session_id") as sessions
    FROM events
    WHERE event = '$pageview'
      AND timestamp >= now() - INTERVAL 30 DAY
      AND ${column} IS NOT NULL
    GROUP BY breakdown_value
    ORDER BY views DESC
    LIMIT 20
  `);

  return {
    results: data.results.map(([breakdown_value, visitors, views, sessions]: [string, number, number, number]) => ({
      breakdown_value,
      visitors,
      views,
      sessions,
    })),
  };
}

export interface PostHogChartDataPoint {
  label: string
  visitors: number
  views: number
}

export async function getPostHogChartData(): Promise<PostHogChartDataPoint[]> {
  if (!POSTHOG_API_KEY || !PROJECT_ID) {
    throw new Error('PostHog API Key or Project ID is missing')
  }

  const response = await fetch(`${BASE_URL}/${PROJECT_ID}/query/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${POSTHOG_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: {
        kind: 'HogQLQuery',
        query: `
          SELECT
            toStartOfDay(timestamp) as day,
            count(DISTINCT person_id) as visitors,
            count() as views
          FROM events
          WHERE event = '$pageview'
            AND timestamp >= now() - INTERVAL 7 DAY
          GROUP BY day
          ORDER BY day ASC
        `
      }
    }),
    next: { revalidate: 300 },
  })

  if (!response.ok) {
    console.error('PostHog Chart API Error:', await response.text())
    throw new Error('Failed to fetch PostHog chart data')
  }

  const data = await response.json()

  return data.results.map(([day, visitors, views]: [string, number, number]) => ({
    label: new Date(day).toLocaleDateString('en-US', { weekday: 'short' }),
    visitors,
    views,
  }))
}