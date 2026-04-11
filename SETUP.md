# DevStack — Auto-Discovery Setup Guide

## How It Works

```
Every 6 hours (or manual trigger):
  1. Fetch from 4 sources in parallel
  2. Deduplicate against existing tools
  3. Apply quality filters (min stars/upvotes)
  4. Insert as 'pending' in Supabase
  5. Auto-approve if ≥1000 GitHub stars
  6. Admin reviews remaining at /admin
```

## Sources

| Source | API | Quality Filter | Cost |
|---|---|---|---|
| Product Hunt | GraphQL API | ≥10 upvotes | Free (needs token) |
| GitHub Trending | HTML scraping | ≥200 stars | Free |
| Hacker News | Firebase API | ≥15 points | Free |
| Dev.to | REST API | Editorial filter | Free |

## Setup (3 steps)

### 1. Supabase Setup

1. Go to https://app.supabase.com and create a new project
2. Go to SQL Editor and paste the contents of `supabase/schema.sql`
3. Go to Settings → API and copy:
   - **Project URL** → `SUPABASE_URL`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY`

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-key-here

# Optional but recommended
PRODUCT_HUNT_TOKEN=get-from-https://api.producthunt.com/v2/docs
CRON_SECRET=random-string-here
PIPELINE_SECRET=random-string-here
```

### 3. Deploy

**Local dev:**
```bash
npm run dev
```

**Vercel deploy:**
```bash
vercel deploy --prod
```

Add env vars in Vercel dashboard → Settings → Environment Variables

**Cron jobs:** Vercel Cron is configured in `vercel.json` — runs every 6 hours automatically.

## Usage

### Trigger Discovery Manually
```bash
# Via browser
http://localhost:3000/api/discover

# Via curl
curl -X POST http://localhost:3000/api/discover
```

### View Pending Tools
```
http://localhost:3000/admin
```

### API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/tools` | GET | Get approved tools (supports `?category=` and `?limit=`) |
| `/api/discover` | POST | Trigger discovery pipeline |
| `/api/discover` | GET | Status info |
| `/api/cron/discover` | GET | Cron endpoint (Vercel Cron) |
| `/api/admin/tools` | GET | Get pending tools |
| `/api/admin/tools` | POST | Approve/reject (`{ "action": "approve", "ids": [...] }`) |
| `/admin` | page | Admin dashboard |

## Auto-Approve Rules

Tools are **auto-approved** if they have:
- ≥ 1000 GitHub stars

Everything else goes to **pending** for manual review at `/admin`.

## Adding More Sources

Create a new file in `src/lib/sources/` following the pattern:

```typescript
export async function fetchYourSource(): Promise<Array<{
  name: string
  description: string
  url: string
  category: string
  source: string
  github_stars: number
}>> {
  // Fetch and return tools
}
```

Then add it to `src/lib/pipeline.ts` in the `Promise.all()` call.
