-- Run this in your Supabase SQL Editor to create the schema

CREATE TABLE IF NOT EXISTS tools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text GENERATED ALWAYS AS (lower(regexp_replace(name, '[^a-zA-Z0-9]+', '-', 'g'))) STORED,
  description text,
  url text NOT NULL,
  category text DEFAULT 'DevTools',
  source text,
  github_url text,
  github_stars int DEFAULT 0,
  ph_upvotes int DEFAULT 0,
  hn_score int DEFAULT 0,
  logo text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  featured boolean DEFAULT false,
  "new" boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tools_status ON tools(status);
CREATE INDEX IF NOT EXISTS idx_tools_category ON tools(category);
CREATE INDEX IF NOT EXISTS idx_tools_created_at ON tools(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tools_stars ON tools(github_stars DESC);

-- RLS policies
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;

-- Public can read approved tools
CREATE POLICY "Public can read approved tools"
  ON tools FOR SELECT
  USING (status = 'approved');

-- Service role can do everything
CREATE POLICY "Service role full access"
  ON tools FOR ALL
  USING (true)
  WITH CHECK (true);

-- Insert seed data (optional)
INSERT INTO tools (name, description, url, category, status, featured, "new", github_stars) VALUES
  ('Cursor', 'AI-powered code editor built for pair programming with an AI assistant that understands your entire codebase.', 'https://cursor.com', 'DevTools', 'approved', true, true, 15000),
  ('v0 by Vercel', 'Generative UI platform — create fully functional React components with natural language prompts.', 'https://v0.dev', 'AI/ML', 'approved', true, false, 3200),
  ('Supabase', 'Open-source Firebase alternative with PostgreSQL, real-time subscriptions, auth, and edge functions.', 'https://supabase.com', 'Database', 'approved', false, false, 72000),
  ('Figma AI', 'AI-powered design tools built directly into Figma — generate layouts, copy variations, and more.', 'https://figma.com', 'Design', 'approved', false, true, 0),
  ('Linear', 'Streamlined issue tracking and project management built for speed, with keyboard-first workflows.', 'https://linear.app', 'Productivity', 'approved', false, false, 5600),
  ('Clerk', 'Drop-in authentication with pre-built components for sign-in, sign-up, user profiles, and organizations.', 'https://clerk.com', 'Security', 'approved', false, false, 2100),
  ('Bun', 'All-in-one JavaScript runtime, bundler, transpiler, test runner, and package manager — 10x faster than Node.', 'https://bun.sh', 'DevTools', 'approved', false, false, 75000),
  ('Hono', 'Ultrafast, lightweight web framework for Cloudflare Workers, Deno, Bun, and Node.js.', 'https://hono.dev', 'Infrastructure', 'approved', false, false, 19000),
  ('Expo Router', 'File-based routing for React Native apps with universal links and nested layouts.', 'https://expo.dev', 'Mobile', 'approved', false, false, 34000),
  ('Drizzle ORM', 'Headless TypeScript ORM with a focus on type safety, developer experience, and SQL-like syntax.', 'https://orm.drizzle.team', 'Database', 'approved', false, false, 16000),
  ('Warp', 'Rust-based terminal with AI command search, block-based output, and team-shared workflows.', 'https://warp.dev', 'DevTools', 'approved', false, false, 12000),
  ('Raycast', 'Extendable macOS launcher with AI assistant, clipboard history, window management, and 1000+ extensions.', 'https://raycast.com', 'Productivity', 'approved', false, false, 26000)
ON CONFLICT (name) DO NOTHING;
