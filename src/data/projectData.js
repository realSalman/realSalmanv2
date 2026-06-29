export const projects = [
  {
    id: "phmn",
    title: "PHMN (TMA)",
    description: [
      "Tap-to-Mine Mechanism",
      "Points & Boost System",
      "Referral & Incentive System"
    ],
    details: "This app is a futuristic, dark-themed mining platform where users earn PHMN tokens through an engaging tap-to-mine system with timed reward cycles. It features a fully responsive multi-screen interface with smooth navigation, animations, and a cohesive dark-purple design aesthetic. The platform includes core mechanics like daily rewards, balance tracking, referrals, and a points-based progression system. Users can level up and enhance their mining efficiency by purchasing virtual tools and interacting with reward-based ads.",
    architecture: [
      { type: 'layer', items: [{ title: 'User', description: 'Tap / Claim / Watch Ads' }] },
      { type: 'arrow', label: 'API Request' },
      { type: 'layer', items: [{ title: 'Frontend App', description: 'React' }] },
      { type: 'arrow', label: 'HTTPS' },
      { type: 'layer', items: [{ title: 'API Server', description: 'Auth + Request Routing' }] },
      {
        type: 'layer', items: [
          { title: 'Mining Service', description: '12h timer + reward calc' },
          { title: 'Reward Service', description: 'Daily claim + points' },
          { title: 'Referral Service', description: 'Invite + bonus tracking' },
          { title: 'Ads Service', description: 'Ad watch validation' }
        ]
      },
      { type: 'arrow', label: 'Read / Write' },
      {
        type: 'layer', items: [
          { title: 'User DB' },
          { title: 'Balance DB' },
          { title: 'Points DB' },
          { title: 'Referral DB' }
        ]
      },
      { type: 'arrow', label: 'Scheduled Jobs' },
      { type: 'layer', items: [{ title: 'Background Workers', description: 'Auto mining completion, Daily reset, Level updates' }] },
    ],
    tech: ["mongodb", "express", "react", "nodejs"],
    image: "/assets/phmn.png",
    link: "https://t.me/PHMN_miner_bot",
    linkText: "Details"
  },
  {
    id: "ludo",
    title: "Ludo Remastered (TMA)",
    description: [
      "P2P Game",
      "Multiplayer WEB3",
      "built on TON"
    ],
    details: "A high-fidelity Ludo experience built for the TON ecosystem, featuring real-time multiplayer capabilities and a robust economy system. The platform handles complex matchmaking, anti-AFK mechanics, and secure wallet integrations.",
    architecture: [
      { type: 'layer', items: [{ title: 'Player', description: 'Dice Roll / Piece Drag / Emoji Reaction' }] },
      { type: 'arrow', label: 'Interaction Event' },
      { type: 'layer', items: [{ title: 'Frontend', description: 'Board Rendering + Local State Sync' }] },
      { type: 'arrow', label: 'WSS (Websocket)' },
      { type: 'layer', items: [{ title: 'Socket Controller', description: 'Authentication + Room Validation' }] },
      { type: 'arrow', label: 'Internal Dispatch' },
      {
        type: 'layer', items: [
          { title: 'Room Service', description: 'Matchmaking + Turn Timer' },
          { title: 'Game Logic', description: 'Collision + Safe Zones + Win Detection' },
          { title: 'Bot Engine', description: 'AI Move Calculation' },
          { title: 'Economy Svc', description: '' }
        ]
      },
      { type: 'arrow', label: 'State Persistence' },
      {
        type: 'layer', items: [
          { title: 'User DB' },
          { title: 'Wallet DB' },
          { title: 'Match DB' },
          { title: 'Ranking DB' }
        ]
      },
      { type: 'arrow', label: 'Background Tasks' },
      { type: 'layer', items: [{ title: 'Workers', description: 'Auto-Force Move, Leaderboard Sync, Daily Credits' }] },
    ],
    tech: ["mongodb", "express", "react", "nodejs"],
    image: "/assets/ludo-preview.png",
    link: "https://t.me/ludoremastered_bot",
    linkText: "Details"
  },
  {
    id: "escrow",
    title: "Escrow Marketplace",
    description: [
      "Secure Escrow Logic",
      "TON Blockchain Integration",
      "Telegram Mini App"
    ],
    details: "This Escrow Marketplace is a secure, decentralized platform integrated directly into the Telegram ecosystem via the TON (The Open Network) blockchain. It enables buyers and sellers to conduct peer-to-peer transactions with confidence, using smart-contract-backed escrow logic that locks funds until predefined conditions are verified. The application features a streamlined Telegram Mini App interface that leverages Firebase for real-time state synchronization and automated dispute management. By combining the speed of the TON blockchain with high-fidelity UI/UX, the project delivers a frictionless and tamper-proof trading experience for diverse digital assets.",
    architecture: [
      { type: 'layer', items: [{ title: 'Buyer / Seller', description: 'Interact via Telegram UI' }, { title: 'Telegram Bot', description: 'Webhooks & Notifications' }] },
      { type: 'arrow', label: 'HTTPS' },
      { type: 'layer', items: [{ title: 'Frontend App', description: 'React' }] },
      { type: 'arrow', label: 'Firebase SDK, API' },
      { type: 'layer', items: [{ title: 'Backend Server', description: 'Firebase Functions, Node.js' }] },
      {
        type: 'layer', items: [
          { title: 'Escrow Logic', description: 'Status Tracking' },
          { title: 'Payment & Wallet', description: 'TON Blockchain Integration' },
          { title: 'Notification Svc', description: 'Telegram Messaging' },
          { title: 'Dispute & Conflict', description: 'Admin Arbitration' }
        ]
      },
      { type: 'arrow', label: 'Read / Write' },
      {
        type: 'layer', items: [
          { title: 'User DB', description: 'Firestore' },
          { title: 'Escrow DB', description: 'Firestore' },
          { title: 'Payments Ledger', description: 'Firestore' },
          { title: 'Notification Queue', description: 'Queue' }
        ]
      },
      { type: 'arrow', label: 'Cloud Tasks / Triggers' },
      { type: 'layer', items: [{ title: 'Worker Layer', description: 'Cloud Scheduler / Background Jobs' }] },
    ],
    tech: ["react", "nodejs", "firebase", "express"],
    image: null,
    link: "https://t.me/Escrow_Market_bot",
    linkText: "Details"
  }
];
