// Roadmap phases used by RoadmapPage and its child components.
export const phases = [
    {
        id: 1,
        label: "PHASE 01",
        title: "Foundation",
        duration: "Month 1–2",
        color: "#00FFB2",
        icon: "⚡",
        goal: "Define your brand, tech stack, and core community vision.",
        tasks: [
            {
                category: "Brand & Identity",
                items: [
                    "Name the platform (e.g., LevelPress, GGInk, SpawnPoint)",
                    "Define your niche: casual gamers, esports fans, retro, indie, or all?",
                    "Create logo, color palette, and brand guidelines",
                    "Secure domain + social media handles across all platforms",
                ],
            },
            {
                category: "Tech Planning",
                detailRoute: "/roadmap/tech-plan",
                detailLabel: "Open full tech plan (stack, schema, timeline) →",
                items: [
                    "Choose stack: Next.js (frontend) + Supabase or Firebase (backend)",
                    "Plan core features: blog editor, game review system, user profiles",
                    "Choose social publishing tool (e.g., Buffer, Zapier, or custom API integrations)",
                    "Decide on monetization model: ads, premium memberships, or sponsorships",
                ],
            },
            {
                category: "Community Research",
                items: [
                    "Survey 20–50 gamers on pain points with existing platforms (Reddit, IGN, etc.)",
                    "Identify 3 direct competitors and map their weaknesses",
                    "Define your unique value: what makes YOUR community different?",
                ],
            },
        ],
    },
    {
        id: 2,
        label: "PHASE 02",
        title: "Build MVP",
        duration: "Month 3–5",
        color: "#FF6B35",
        icon: "🔨",
        goal: "Launch a functional platform with the core loop working.",
        tasks: [
            {
                category: "Core Features (Must-Have)",
                items: [
                    "User registration & profile pages (gamertag, avatar, game library)",
                    "Blog/article editor with rich text, images, tags, and categories",
                    "Game review system with scores, pros/cons, and user ratings",
                    "Homepage feed (trending posts, latest reviews, top writers)",
                    "Basic comment + reaction system",
                ],
            },
            {
                category: "Social Media Integration",
                items: [
                    "Auto-publish new posts to X (Twitter), Instagram, Facebook via API",
                    "Discord bot that announces new articles to your server",
                    "TikTok/YouTube Shorts teaser cards auto-generated from review summaries",
                    "One-click share buttons on every piece of content",
                ],
            },
            {
                category: "SEO & Discoverability",
                items: [
                    "Schema markup for game reviews (Google rich results)",
                    "Auto-generate meta titles, descriptions, and Open Graph images",
                    "Sitemap, robots.txt, and fast Core Web Vitals (aim <2s load)",
                ],
            },
        ],
    },
    {
        id: 3,
        label: "PHASE 03",
        title: "Seed the Community",
        duration: "Month 5–7",
        color: "#A855F7",
        icon: "🌱",
        goal: "Get your first 500 active members and 100 published posts.",
        tasks: [
            {
                category: "Content Strategy",
                items: [
                    "Write 20 high-quality seed articles before public launch",
                    "Partner with 5–10 micro gaming influencers to post on your platform",
                    "Launch a 'Founding Writer' program with perks (badge, featured spot)",
                    "Post daily on TikTok, Instagram Reels, and YouTube Shorts — game clips + review highlights",
                ],
            },
            {
                category: "Community Building",
                items: [
                    "Launch a Discord server as community HQ",
                    "Host weekly events: game nights, review challenges, giveaways",
                    "Create a leaderboard for top contributors (XP, badges, ranks)",
                    "Reach out to subreddits (r/gaming, r/patientgamers) to share content",
                ],
            },
            {
                category: "Growth Hacks",
                items: [
                    "Email waitlist campaign before launch (target 1,000 signups)",
                    "Run a 'Best Game Review' contest with a prize",
                    "Cross-promote with gaming podcasts and YouTube channels",
                ],
            },
        ],
    },
    {
        id: 4,
        label: "PHASE 04",
        title: "Monetize & Scale",
        duration: "Month 8–12",
        color: "#FACC15",
        icon: "🚀",
        goal: "Hit 5,000 MAU and generate first revenue.",
        tasks: [
            {
                category: "Revenue Streams",
                items: [
                    "Display ads via Google AdSense or gaming-specific networks (AdButler)",
                    "Premium membership: ad-free, early access, exclusive content ($5–10/mo)",
                    "Sponsored reviews and branded content with game publishers",
                    "Affiliate links to Steam, Amazon, Humble Bundle on every review",
                ],
            },
            {
                category: "Platform Expansion",
                items: [
                    "Mobile app (React Native) for reading + posting on the go",
                    "Newsletter with top weekly content (Beehiiv or Substack-style)",
                    "Video reviews — integrate YouTube embeds + native video upload",
                    "Twitch/YouTube Live integration for event coverage",
                ],
            },
            {
                category: "Metrics to Track",
                items: [
                    "Monthly Active Users (MAU) — target 5K by Month 12",
                    "Content output — target 50+ posts/week from community",
                    "Social following — 10K+ across all platforms combined",
                    "Revenue — first $1,000 MRR milestone",
                ],
            },
        ],
    },
];

// Risk register data shown in both RoadmapPage and RisksPage.
export const risks = [
    {
        label: "Content Quality",
        risk: "Low-effort posts dilute brand",
        fix: "Editorial guidelines + moderation system",
    },
    {
        label: "Algorithm Changes",
        risk: "Social reach cut overnight",
        fix: "Build email list as owned audience",
    },
    {
        label: "Monetization Timing",
        risk: "Ads tank UX before trust is built",
        fix: "Delay ads until Month 8+",
    },
    {
        label: "Competition",
        risk: "IGN, GameSpot, Reddit dominate SEO",
        fix: "Hyper-niche first (e.g., indie games only)",
    },
];
