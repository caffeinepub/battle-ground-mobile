export interface ScoreEntry {
  name: string;
  kills: number;
  survivalTime: number; // seconds
  timestamp: number;
}

export function getLeaderboard(): ScoreEntry[] {
  try {
    const raw = localStorage.getItem("bgm_scores");
    if (!raw) return getSampleScores();
    const scores: ScoreEntry[] = JSON.parse(raw);
    return scores
      .sort((a, b) => b.kills - a.kills || b.survivalTime - a.survivalTime)
      .slice(0, 10);
  } catch {
    return getSampleScores();
  }
}

export function submitScore(
  name: string,
  kills: number,
  survivalTime: number,
): void {
  try {
    const raw = localStorage.getItem("bgm_scores");
    const scores: ScoreEntry[] = raw ? JSON.parse(raw) : [];
    scores.push({ name, kills, survivalTime, timestamp: Date.now() });
    localStorage.setItem("bgm_scores", JSON.stringify(scores));
  } catch {
    // ignore
  }
}

function getSampleScores(): ScoreEntry[] {
  return [
    {
      name: "ProSniper99",
      kills: 23,
      survivalTime: 1820,
      timestamp: Date.now() - 86400000,
    },
    {
      name: "KillerX_Khan",
      kills: 19,
      survivalTime: 1540,
      timestamp: Date.now() - 72000000,
    },
    {
      name: "TacticalGhost",
      kills: 17,
      survivalTime: 1680,
      timestamp: Date.now() - 43200000,
    },
    {
      name: "NightStalker07",
      kills: 15,
      survivalTime: 1200,
      timestamp: Date.now() - 36000000,
    },
    {
      name: "DeathRaider_X",
      kills: 13,
      survivalTime: 1450,
      timestamp: Date.now() - 21600000,
    },
    {
      name: "WarMachine99",
      kills: 11,
      survivalTime: 1100,
      timestamp: Date.now() - 14400000,
    },
    {
      name: "ShadowBlade_Z",
      kills: 8,
      survivalTime: 980,
      timestamp: Date.now() - 7200000,
    },
    {
      name: "SilentAssassin",
      kills: 6,
      survivalTime: 840,
      timestamp: Date.now() - 3600000,
    },
    {
      name: "IronFist_Pro",
      kills: 4,
      survivalTime: 620,
      timestamp: Date.now() - 1800000,
    },
    {
      name: "BattleKing01",
      kills: 2,
      survivalTime: 400,
      timestamp: Date.now() - 900000,
    },
  ];
}

export function getCRRank(kills: number): {
  rank: string;
  color: string;
  emoji: string;
} {
  if (kills >= 20)
    return { rank: "CONQUEROR CR", color: "#FF6B35", emoji: "👑" };
  if (kills >= 15) return { rank: "DIAMOND CR", color: "#7DF9FF", emoji: "💎" };
  if (kills >= 10)
    return { rank: "PLATINUM CR", color: "#00CED1", emoji: "🏆" };
  if (kills >= 6) return { rank: "GOLD CR", color: "#F2C14B", emoji: "🥇" };
  if (kills >= 3) return { rank: "SILVER CR", color: "#C0C0C0", emoji: "🥈" };
  return { rank: "BRONZE CR", color: "#CD7F32", emoji: "🥉" };
}

export function getBSRank(score: number): {
  rank: string;
  color: string;
  emoji: string;
} {
  if (score >= 600) return { rank: "LEGEND BS", color: "#FF6B35", emoji: "⚡" };
  if (score >= 400)
    return { rank: "DIAMOND BS", color: "#7DF9FF", emoji: "💎" };
  if (score >= 250)
    return { rank: "PLATINUM BS", color: "#00CED1", emoji: "🏆" };
  if (score >= 150) return { rank: "GOLD BS", color: "#F2C14B", emoji: "🥇" };
  if (score >= 80) return { rank: "SILVER BS", color: "#C0C0C0", emoji: "🥈" };
  return { rank: "BRONZE BS", color: "#CD7F32", emoji: "🥉" };
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
