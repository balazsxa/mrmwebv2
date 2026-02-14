// MOONRISE MILITARY - Server Configuration
// PvP Military Combat Server - All content configurable from here

export const CONFIG = {
  serverName: "MOONRISE MILITARY",
  tagline: "No Rules. No Mercy. Pure PvP Warfare.",
  subTagline: "The most brutal military PvP experience on FiveM. Custom weapons, tactical combat, and ranked warfare.",
  discordInviteUrl: "https://discord.gg/moonrise-military",
  cfxConnectUrl: "cfx.re/join/abc123",

  // Hero stats
  heroStats: [
    { value: "10K+", label: "Kills Daily" },
    { value: "200+", label: "Active Warriors" },
    { value: "99.9%", label: "Uptime" },
    { value: "128", label: "Tick Rate" },
  ],

  // Server status mock - TODO: Replace with CFX API
  serverStatus: {
    online: true,
    players: 47,
    maxPlayers: 64,
    serverName: "MOONRISE MILITARY | Hardcore PvP",
    lastUpdated: new Date().toISOString(),
  },

  // Big stats section
  stats: [
    { value: "50,000+", label: "Registered Soldiers", icon: "Users" },
    { value: "2M+", label: "Total Kills", icon: "Crosshair" },
    { value: "15K+", label: "Matches Played", icon: "Swords" },
    { value: "500+", label: "Peak Concurrent", icon: "TrendingUp" },
    { value: "24/7", label: "Active Staff", icon: "Shield" },
    { value: "<20ms", label: "Server Latency", icon: "Zap" },
  ],

  // Game Modes
  gameModes: [
    {
      title: "TEAM DEATHMATCH",
      shortTitle: "TDM",
      description: "Classic 16v16 squad warfare. Coordinate with your team, dominate the battlefield. First to 100 kills wins.",
      players: "32 Players",
      icon: "Users",
    },
    {
      title: "FREE FOR ALL",
      shortTitle: "FFA",
      description: "Every soldier for themselves. No allies, no mercy. Raw skill determines the winner in this chaos.",
      players: "24 Players",
      icon: "Crosshair",
    },
    {
      title: "SEARCH & DESTROY",
      shortTitle: "S&D",
      description: "Plant or defuse. One life per round. Tactical precision and team coordination are everything.",
      players: "10 Players",
      icon: "Bomb",
    },
    {
      title: "ZONE WARS",
      shortTitle: "ZW",
      description: "Capture and hold territory across the map. Dynamic zones shift every 5 minutes. Dominate or die.",
      players: "48 Players",
      icon: "Map",
    },
    {
      title: "BATTLE ROYALE",
      shortTitle: "BR",
      description: "64 players drop in. Last soldier standing wins. Loot, fight, survive in an ever-shrinking battlefield.",
      players: "64 Players",
      icon: "Crown",
    },
    {
      title: "1v1 ARENA",
      shortTitle: "1v1",
      description: "Prove your skill in ranked duels. Face opponents at your ELO. Climb the ranks to become legend.",
      players: "2 Players",
      icon: "Swords",
    },
  ],

  // Features - 36 features in 6 categories
  featureCategories: [
    {
      category: "COMBAT SYSTEMS",
      icon: "Crosshair",
      features: [
        { title: "Custom Recoil Patterns", description: "Every weapon has unique, learnable recoil. Master your favorite to dominate.", icon: "Target" },
        { title: "Ballistic Physics", description: "Bullet drop, travel time, penetration. Real ballistics for hardcore combat.", icon: "Zap" },
        { title: "Headshot Multiplier", description: "3x headshot damage. Precision is rewarded. Aim for the head or lose the fight.", icon: "Crosshair" },
        { title: "Tactical Equipment", description: "Flashbangs, smoke grenades, C4, claymores. Tactical gear changes everything.", icon: "Bomb" },
        { title: "Vehicle Combat", description: "Tanks, APCs, helicopters. Armored warfare adds another dimension to every battle.", icon: "Car" },
        { title: "Melee Combat System", description: "Knife takedowns, bayonet charges. Close quarters combat for the brave.", icon: "Swords" },
      ],
    },
    {
      category: "WEAPONS & LOADOUTS",
      icon: "Shield",
      features: [
        { title: "50+ Custom Weapons", description: "Assault rifles, SMGs, snipers, LMGs, shotguns, pistols. All custom-balanced.", icon: "Crosshair" },
        { title: "Weapon Attachments", description: "Scopes, grips, suppressors, extended mags. 200+ attachment combinations.", icon: "Settings" },
        { title: "Weapon Skins", description: "Earn or unlock weapon skins. Show off your collection in combat.", icon: "Palette" },
        { title: "Custom Loadout System", description: "Build and save unlimited loadouts. Switch between them before each spawn.", icon: "Package" },
        { title: "Weapon Mastery", description: "Track kills per weapon. Unlock mastery camos and titles for each gun.", icon: "Award" },
        { title: "Airdrop Weapons", description: "Legendary weapons drop during matches. Risk it all for the most powerful gear.", icon: "Gift" },
      ],
    },
    {
      category: "RANKING & PROGRESSION",
      icon: "TrendingUp",
      features: [
        { title: "ELO Ranking System", description: "Competitive ELO-based matchmaking. Play against your skill level.", icon: "BarChart3" },
        { title: "Military Ranks", description: "Private to General. 25 ranks to climb through kills, wins, and objectives.", icon: "ChevronUp" },
        { title: "Season Pass", description: "Quarterly season passes with exclusive rewards, skins, and titles.", icon: "Star" },
        { title: "Achievement System", description: "200+ achievements. Complete challenges for XP, skins, and bragging rights.", icon: "Trophy" },
        { title: "Daily & Weekly Missions", description: "Fresh challenges every day. Complete them for bonus XP and rewards.", icon: "Calendar" },
        { title: "Global Leaderboards", description: "Real-time leaderboards for kills, K/D, wins, and score. Compete globally.", icon: "Medal" },
      ],
    },
    {
      category: "SERVER TECHNOLOGY",
      icon: "Cpu",
      features: [
        { title: "128 Tick Rate", description: "Industry-leading tick rate. Every shot registers. No excuses.", icon: "Zap" },
        { title: "Multi-Layer Anti-Cheat", description: "Custom + FiveM anti-cheat layers. Cheaters get instant hardware bans.", icon: "ShieldCheck" },
        { title: "DDoS Protection", description: "Enterprise-grade DDoS mitigation. Server stays online no matter what.", icon: "ShieldAlert" },
        { title: "60+ FPS Optimized", description: "Custom optimization framework. Smooth gameplay even in 64-player battles.", icon: "Monitor" },
        { title: "Low Latency Network", description: "Dedicated hardware, premium networking. Sub-20ms latency for EU players.", icon: "Wifi" },
        { title: "Real-Time Hit Detection", description: "Server-side hit registration. No client-side BS. Fair for everyone.", icon: "Target" },
      ],
    },
    {
      category: "SQUAD & CLAN",
      icon: "Users",
      features: [
        { title: "Squad System", description: "Form 4-man squads. Spawn together, share comms, coordinate strikes.", icon: "Users" },
        { title: "Clan Wars", description: "Register your clan. Challenge others in organized 8v8 or 16v16 wars.", icon: "Flag" },
        { title: "Clan Territories", description: "Clans can claim and defend territories on the server for exclusive rewards.", icon: "Map" },
        { title: "Voice Chat Integration", description: "Proximity voice + squad radio. Communicate tactically in real-time.", icon: "Mic" },
        { title: "Spectator Mode", description: "Watch ongoing matches. Learn from the best or report suspicious players.", icon: "Eye" },
        { title: "Clan Leaderboards", description: "Compete as a clan. Monthly prizes for top clans in kills, wins, and wars.", icon: "Trophy" },
      ],
    },
    {
      category: "EVENTS & REWARDS",
      icon: "Trophy",
      features: [
        { title: "Weekly Tournaments", description: "Organized tournaments every weekend. Cash prizes and exclusive rewards.", icon: "Trophy" },
        { title: "Double XP Events", description: "Regular double XP weekends. Rank up twice as fast during events.", icon: "Zap" },
        { title: "Seasonal Events", description: "Halloween, Christmas, Summer wars. Unique maps, modes, and rewards.", icon: "Calendar" },
        { title: "Kill Streaks", description: "3, 5, 7, 10, 15, 25 kill streaks. Each unlocks powerful rewards mid-match.", icon: "Flame" },
        { title: "War Bonds Currency", description: "Earn War Bonds from playing. Spend them on skins, crates, and loadouts.", icon: "Coins" },
        { title: "Crate System", description: "Earn crates from matches. Open them for random skins and rare items.", icon: "Box" },
      ],
    },
  ],

  // Community section
  communityDescription:
    "Join 50,000+ soldiers in the most active FiveM military PvP community. No drama, no roleplay — just pure combat.",
  communityBullets: [
    "Hardcore PvP — no roleplay, no rules of engagement",
    "Weekly tournaments with real prizes",
    "Zero tolerance for cheaters — hardware bans",
    "Active staff team monitoring 24/7",
    "Custom anti-cheat with real-time detection",
    "Regular content updates every 2 weeks",
    "Beginner-friendly with skill-based matchmaking",
    "Active Discord with 50,000+ members",
  ],

  // Owners & Devs
  owners: [
    {
      name: "ShadowCommander",
      roleLabel: "Founder",
      description: "Built Moonrise from scratch. Ex-competitive FPS player turned server architect. 3 years running the most brutal PvP server on FiveM.",
      discordProfileUrl: "https://discord.com/users/000000000000000001",
    },
    {
      name: "IronWolf",
      roleLabel: "Co-Founder",
      description: "Operations & community. Manages staff, events, and tournaments. Ensures every player gets a fair fight.",
      discordProfileUrl: "https://discord.com/users/000000000000000002",
    },
  ],

  developers: [
    {
      name: "NightCoder",
      roleLabel: "Lead Dev",
      description: "Full-stack architect. Custom weapon systems, anti-cheat, and server optimization. 10+ years coding experience.",
      discordProfileUrl: "https://discord.com/users/000000000000000003",
    },
    {
      name: "ByteStorm",
      roleLabel: "Frontend Dev",
      description: "UI/UX specialist. Built the custom HUD, kill feed, and all in-game interfaces.",
      discordProfileUrl: "https://discord.com/users/000000000000000004",
    },
    {
      name: "PhantomScript",
      roleLabel: "Backend Dev",
      description: "Anti-cheat & security. Maintains multi-layer protection and server-side hit detection.",
      discordProfileUrl: "https://discord.com/users/000000000000000005",
    },
    {
      name: "VortexDev",
      roleLabel: "Systems Dev",
      description: "Ranking system, matchmaking, and game mode logic. Designed the ELO system from scratch.",
      discordProfileUrl: "https://discord.com/users/000000000000000006",
    },
  ],

  // Roadmap
  roadmap: [
    {
      title: "Q3 2025",
      status: "current",
      items: [
        "Advanced PvP balancing patch v4.0",
        "New urban warfare map — Downtown",
        "Ranked Season 5 launch",
        "Weapon mastery system overhaul",
      ],
    },
    {
      title: "Q4 2025",
      status: "upcoming",
      items: [
        "Territory control system v2.0",
        "Clan wars tournament platform",
        "15 new weapon attachments",
        "Winter warfare seasonal event",
      ],
    },
    {
      title: "Q1 2026",
      status: "planned",
      items: [
        "Battle Royale mode launch",
        "New desert warfare map",
        "AI-driven anti-cheat v3.0",
        "Cross-server competitive league",
      ],
    },
    {
      title: "Q2 2026",
      status: "planned",
      items: [
        "Mobile companion & stats app",
        "Naval warfare expansion",
        "Tournament prize pool system",
        "Performance optimization phase 3",
      ],
    },
  ],

  // FAQ
  faq: [
    {
      question: "How do I join the server?",
      answer: "Download FiveM from fivem.net, then click our Connect button or paste our server address in the FiveM server browser. No whitelist required — join instantly.",
    },
    {
      question: "Is this a roleplay server?",
      answer: "No. Moonrise Military is a pure PvP combat server. No roleplay, no rules of engagement. Just fight, kill, and dominate.",
    },
    {
      question: "What anti-cheat do you use?",
      answer: "We run a multi-layer anti-cheat system: custom server-side detection, FiveM's built-in anti-cheat, and manual staff monitoring. Cheaters get instant hardware bans.",
    },
    {
      question: "Are there ranks and progression?",
      answer: "Yes. We have a full military ranking system (Private to General), ELO-based competitive rankings, season passes, and 200+ achievements to unlock.",
    },
    {
      question: "How do tournaments work?",
      answer: "Weekly tournaments run every Saturday. Sign up on Discord, form your squad, and compete for prizes. Monthly clan wars have even bigger rewards.",
    },
    {
      question: "Can I create a clan?",
      answer: "Absolutely. Create a clan, invite members, claim territories, and compete on the clan leaderboards. Top clans get exclusive rewards monthly.",
    },
    {
      question: "What are the server specs?",
      answer: "128 tick rate, dedicated hardware, enterprise DDoS protection, sub-20ms latency for EU. Optimized for 60+ FPS even in 64-player battles.",
    },
    {
      question: "Is the server free to play?",
      answer: "100% free to play. No pay-to-win. Cosmetic-only purchases available. Every weapon and game mode is accessible to all players from day one.",
    },
  ],

  // Arsenal / Featured Weapons
  arsenal: [
    { name: "M4A1 Tactical", type: "Assault Rifle", damage: 85, range: 78, firerate: 72 },
    { name: "AK-47 Modernized", type: "Assault Rifle", damage: 90, range: 70, firerate: 65 },
    { name: "AWP Precision", type: "Sniper Rifle", damage: 100, range: 98, firerate: 20 },
    { name: "MP5-SD", type: "SMG", damage: 55, range: 45, firerate: 90 },
    { name: "M249 SAW", type: "LMG", damage: 75, range: 65, firerate: 85 },
    { name: "SPAS-12", type: "Shotgun", damage: 95, range: 15, firerate: 30 },
  ],

  // Footer
  footer: {
    copyright: "© 2025 Moonrise Military. All rights reserved. Not affiliated with Rockstar Games.",
    quickLinks: [
      { label: "Connect", url: "cfx.re/join/abc123" },
      { label: "Discord", url: "https://discord.gg/moonrise-military" },
      { label: "Rules", url: "#" },
      { label: "Store", url: "#" },
      { label: "Support", url: "#" },
    ],
    socials: [
      { platform: "Discord", url: "https://discord.gg/moonrise-military" },
      { platform: "YouTube", url: "#" },
      { platform: "Twitter", url: "#" },
      { platform: "TikTok", url: "#" },
    ],
  },

  theme: {
    accentColor: "#00ff41",
    glassOpacity: 0.08,
    backgroundGlowIntensity: 0.4,
  },
};
