export const techPlanSections = [
    {
        id: "stack",
        label: "STACK",
        title: "Tech Stack",
        icon: "⚙️",
        accent: "#38BDF8",
        content: [
            {
                layer: "Frontend",
                tool: "Next.js 14 (App Router)",
                why: "SSR + SSG = blazing SEO out of the box. Free on Vercel. Perfect for a content-heavy blog/review platform.",
                free: "Vercel Free Tier — 100GB bandwidth/mo",
            },
            {
                layer: "Backend / DB",
                tool: "Supabase",
                why: "Postgres database + auth + storage + realtime — all free up to 500MB. Replaces Firebase with SQL power.",
                free: "Free: 500MB DB, 1GB storage, 50MB file uploads",
            },
            {
                layer: "Auth",
                tool: "Supabase Auth",
                why: "Social login (Google, Discord, Twitter) out of the box. Zero config. Perfect for gamer sign-ups.",
                free: "Included in Supabase free tier",
            },
            {
                layer: "Rich Text Editor",
                tool: "TipTap (open source)",
                why: "Notion-like block editor. Supports images, embeds, code blocks. MIT licensed, self-hosted.",
                free: "100% free open source",
            },
            {
                layer: "Media Storage",
                tool: "Cloudinary",
                why: "Auto-optimize images for web & social. Free tier handles early-stage uploads with ease.",
                free: "Free: 25GB storage, 25GB bandwidth/mo",
            },
            {
                layer: "Search",
                tool: "Supabase Full-Text Search",
                why: "Postgres FTS is powerful enough for MVP. No Algolia costs until you're at 50K+ articles.",
                free: "Included in Supabase",
            },
            {
                layer: "Deployment",
                tool: "Vercel",
                why: "Git push to deploy. Auto SSL. Edge functions. The default home for Next.js.",
                free: "Free Hobby plan — unlimited personal projects",
            },
        ],
    },
    {
        id: "features",
        label: "FEATURES",
        title: "Core Features (MVP)",
        icon: "🧩",
        accent: "#34D399",
        content: [
            {
                priority: "P0 — Must Ship",
                features: [
                    { name: "User Auth", desc: "Sign up via email, Google, or Discord. Profile with gamertag, bio, avatar, and game library." },
                    { name: "Blog Editor", desc: "TipTap-powered editor with headings, images, embeds (YouTube, Twitch), tags, and categories." },
                    { name: "Game Review System", desc: "Structured review template: score (1–10), pros/cons, playtime, platform, genre tags." },
                    { name: "Homepage Feed", desc: "Trending posts, latest reviews, top writers. Sortable by date, score, or views." },
                    { name: "Comments & Reactions", desc: "Threaded comments + emoji reactions per post. No separate auth needed (uses Supabase)." },
                ],
            },
            {
                priority: "P1 — Ship in Month 2",
                features: [
                    { name: "User Profiles", desc: "Public profile page showing all posts, reviews, followers, and XP/badges." },
                    { name: "Follow System", desc: "Follow writers. Personalized feed from people you follow." },
                    { name: "Search", desc: "Full-text search across posts, reviews, games, and users." },
                    { name: "Notifications", desc: "In-app alerts for comments, likes, follows via Supabase Realtime." },
                    { name: "Dark / Light Mode", desc: "Essential for gaming audience. Use next-themes — 20 lines of code." },
                ],
            },
            {
                priority: "P2 — Phase 3 (Nice to Have)",
                features: [
                    { name: "XP & Badges", desc: "Gamified contributor system. Earn XP for posts, reviews, comments, and shares." },
                    { name: "Game Database", desc: "Pull game data via RAWG API (free) — cover art, genres, release date." },
                    { name: "Leaderboard", desc: "Top writers of the week/month. Drives competition and retention." },
                    { name: "Newsletter Digest", desc: "Auto weekly email of top posts via Resend (3,000 emails/mo free)." },
                ],
            },
        ],
    },
    {
        id: "social",
        label: "SOCIAL",
        title: "Social Media Integrations",
        icon: "🌐",
        accent: "#F472B6",
        content: [
            {
                platform: "X (Twitter)",
                how: "Twitter API v2 — auto-post new articles with title, excerpt, and link. Free Basic tier: 1,500 tweets/mo.",
                trigger: "On publish → POST to Twitter API",
            },
            {
                platform: "Discord",
                how: "Discord Webhook — fire a message to your #new-content channel whenever a post goes live. Zero API limits.",
                trigger: "On publish → Discord Webhook URL",
            },
            {
                platform: "Instagram / Facebook",
                how: "Meta Graph API — post image cards generated from articles (use Cloudinary transformations for OG images).",
                trigger: "On publish → Meta Graph API (requires Facebook Page)",
            },
            {
                platform: "Reddit",
                how: "Reddit API (PRAW) — auto-submit posts to relevant subreddits. Be careful: manual curation beats spam bots.",
                trigger: "Manual or scheduled via Vercel Cron (free)",
            },
            {
                platform: "Telegram",
                how: "Telegram Bot API — instant broadcast to a subscriber channel. Zero limits, zero cost. Massively underrated.",
                trigger: "On publish → Telegram Bot sendMessage",
            },
            {
                platform: "Open Graph / SEO",
                how: "Auto-generate OG images with Next.js og:image API. Each post gets a shareable card for any platform.",
                trigger: "Dynamic route: /api/og?title=...&game=...",
            },
        ],
    },
    {
        id: "schema",
        label: "DB SCHEMA",
        title: "Database Schema",
        icon: "🗄️",
        accent: "#FB923C",
        content: `-- USERS
create table users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  display_name text,
  avatar_url text,
  bio text,
  xp int default 0,
  created_at timestamptz default now()
);

-- POSTS (blogs + reviews)
create table posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references users(id),
  title text not null,
  slug text unique not null,
  content jsonb,
  excerpt text,
  cover_image text,
  post_type text check (post_type in ('blog','review')),
  status text default 'draft',
  published_at timestamptz,
  view_count int default 0,
  created_at timestamptz default now()
);

-- GAME REVIEWS (extends posts)
create table reviews (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id),
  game_name text not null,
  platform text[],
  score numeric(3,1) check (score between 0 and 10),
  pros text[],
  cons text[],
  playtime_hours int,
  verdict text
);

-- TAGS
create table tags (
  id serial primary key,
  name text unique not null,
  slug text unique not null
);
create table post_tags (
  post_id uuid references posts(id),
  tag_id int references tags(id),
  primary key (post_id, tag_id)
);

-- COMMENTS
create table comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id),
  author_id uuid references users(id),
  parent_id uuid references comments(id),
  content text not null,
  created_at timestamptz default now()
);

-- FOLLOWS + REACTIONS
create table follows (
  follower_id uuid references users(id),
  following_id uuid references users(id),
  primary key (follower_id, following_id)
);
create table reactions (
  post_id uuid references posts(id),
  user_id uuid references users(id),
  emoji text not null,
  primary key (post_id, user_id)
);`,
    },
    {
        id: "timeline",
        label: "TIMELINE",
        title: "8-Week Dev Timeline",
        icon: "📅",
        accent: "#A78BFA",
        content: [
            { week: "Week 1", task: "Scaffold Next.js project, set up Supabase, deploy to Vercel, configure auth (Google + Discord login)" },
            { week: "Week 2", task: "Build post model + TipTap editor + image upload to Cloudinary. Full CRUD for posts." },
            { week: "Week 3", task: "Review system, game tags, score component, pros/cons fields. RAWG API integration for game data." },
            { week: "Week 4", task: "Homepage feed, search (Supabase FTS), user profiles, follow system." },
            { week: "Week 5", task: "Comments + reactions. Social share buttons. OG image generation API route." },
            { week: "Week 6", task: "Discord webhook, Twitter auto-post, Meta Graph API. Test all social integrations end-to-end." },
            { week: "Week 7", task: "SEO audit: meta tags, sitemap, robots.txt, structured data (JSON-LD) for reviews." },
            { week: "Week 8", task: "Polish, bug fixes, Lighthouse score 90+. Private beta with 10 testers. Feedback loop." },
        ],
    },
];
