/**
 * Vercel function: GET /api/leetcode
 * LeetCode's GraphQL API doesn't allow browser (CORS) requests, so this fetches the
 * submission calendar and solved counts server-side and caches them at the edge.
 * The username is fixed here so the endpoint can't be used as an open proxy.
 */

const USER = process.env.LEETCODE_USER || 'JAINGOURAV'

const QUERY = `query($u: String!) {
  matchedUser(username: $u) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays submissionCalendar }
  }
}`

type Gql = {
  data?: {
    matchedUser: {
      submitStatsGlobal: { acSubmissionNum: { difficulty: string; count: number }[] }
      userCalendar: { streak: number; totalActiveDays: number; submissionCalendar: string }
    } | null
  }
}

const DAY = 86_400_000

export async function GET(): Promise<Response> {
  try {
    const r = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
      body: JSON.stringify({ query: QUERY, variables: { u: USER } }),
    })
    const json = (await r.json()) as Gql
    const u = json.data?.matchedUser
    if (!r.ok || !u) throw new Error(`leetcode ${r.status}`)

    const solved = Object.fromEntries(u.submitStatsGlobal.acSubmissionNum.map((s) => [s.difficulty.toLowerCase(), s.count]))

    // Calendar keys are UTC-midnight unix seconds. Lay out the last 365 days, filling gaps with 0.
    const byDate = new Map<string, number>()
    for (const [ts, n] of Object.entries(JSON.parse(u.userCalendar.submissionCalendar) as Record<string, number>)) {
      const d = new Date(Number(ts) * 1000).toISOString().slice(0, 10)
      byDate.set(d, (byDate.get(d) ?? 0) + n)
    }
    const today = Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate())
    const days = Array.from({ length: 365 }, (_, i) => {
      const date = new Date(today - (364 - i) * DAY).toISOString().slice(0, 10)
      return { date, count: byDate.get(date) ?? 0 }
    })

    return Response.json(
      {
        user: USER,
        solved: { all: solved.all ?? 0, easy: solved.easy ?? 0, medium: solved.medium ?? 0, hard: solved.hard ?? 0 },
        maxStreak: u.userCalendar.streak,
        activeDays: u.userCalendar.totalActiveDays,
        days,
      },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    )
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 })
  }
}
