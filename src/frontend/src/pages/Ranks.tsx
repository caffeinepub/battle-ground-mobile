import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { getBSRank, getCRRank } from "../utils/gameUtils";

interface RankCard {
  emoji: string;
  rank: string;
  color: string;
  requirement: string;
  description: string;
}

const CR_RANKS: RankCard[] = [
  {
    ...getCRRank(0),
    requirement: "0–2 Kills per match",
    description: "Just starting out. Learn the map and find weapons.",
  },
  {
    ...getCRRank(3),
    requirement: "3–5 Kills per match",
    description: "Getting the hang of combat. Aim for the head.",
  },
  {
    ...getCRRank(6),
    requirement: "6–9 Kills per match",
    description: "Solid combat skills. You're a threat on the battlefield.",
  },
  {
    ...getCRRank(10),
    requirement: "10–14 Kills per match",
    description: "Elite fighter. Master of close and mid-range combat.",
  },
  {
    ...getCRRank(15),
    requirement: "15–19 Kills per match",
    description: "Nearly unstoppable. Among the top 5% of fighters.",
  },
  {
    ...getCRRank(20),
    requirement: "20+ Kills per match",
    description: "The apex predator. Feared by all. Respect is earned.",
  },
];

const BS_RANKS: RankCard[] = [
  {
    ...getBSRank(0),
    requirement: "Score: 0–79",
    description: "Score = kills × 10 + survival seconds. Every second counts.",
  },
  {
    ...getBSRank(80),
    requirement: "Score: 80–149",
    description: "Solid start. Balance kills with survival for higher scores.",
  },
  {
    ...getBSRank(150),
    requirement: "Score: 150–249",
    description:
      "Consistent performer. You know when to fight and when to run.",
  },
  {
    ...getBSRank(250),
    requirement: "Score: 250–399",
    description: "High-value target. Your survival instinct is exceptional.",
  },
  {
    ...getBSRank(400),
    requirement: "Score: 400–599",
    description:
      "Among the elite. Diamond-tier demands both kills and longevity.",
  },
  {
    ...getBSRank(600),
    requirement: "Score: 600+",
    description:
      "Legend status. The ultimate combination of kills and survival.",
  },
];

const TIPS = [
  {
    icon: "🎯",
    tip: "For CR Rank: prioritize fights. Engage enemies aggressively and go for high kill games.",
  },
  {
    icon: "🏃",
    tip: "For BS Rank: survive as long as possible. Every second adds to your score.",
  },
  {
    icon: "🔵",
    tip: "Stay inside the blue zone. Zone damage ends runs quickly and wastes survival time.",
  },
  {
    icon: "🎮",
    tip: "Practice aiming. Headshots do bonus damage and help you eliminate enemies faster.",
  },
];

function RankGrid({
  ranks,
  title,
  subtitle,
}: { ranks: RankCard[]; title: string; subtitle: string }) {
  const words = title.split(" ");
  return (
    <div style={{ marginBottom: "4rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.8rem",
            fontWeight: 700,
            color: "#F2F2F2",
            marginBottom: "0.25rem",
          }}
        >
          {words.map((w) =>
            w.includes("CR") || w.includes("BS") ? (
              <span key={w} style={{ color: "#F2C14B" }}>
                {w}{" "}
              </span>
            ) : (
              <span key={w}>{w} </span>
            ),
          )}
        </h2>
        <p style={{ color: "#B7BDC3", fontSize: "0.9rem" }}>{subtitle}</p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {ranks.map((r, i) => (
          <motion.div
            key={r.rank}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            style={{
              background: "#1A1F1A",
              border: `1px solid ${r.color}30`,
              padding: "1.5rem",
              position: "relative",
              overflow: "hidden",
            }}
            data-ocid={`ranks.item.${i + 1}`}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${r.color}, transparent)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -40,
                right: -40,
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${r.color}15 0%, transparent 70%)`,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "0.75rem",
              }}
            >
              <span style={{ fontSize: "2rem" }}>{r.emoji}</span>
              <div>
                <div
                  style={{
                    color: r.color,
                    fontWeight: 700,
                    fontSize: "1rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {r.rank}
                </div>
                <div
                  style={{
                    color: "#B7BDC3",
                    fontSize: "0.75rem",
                    marginTop: 2,
                  }}
                >
                  {r.requirement}
                </div>
              </div>
            </div>
            <p
              style={{ color: "#B7BDC3", fontSize: "0.85rem", lineHeight: 1.6 }}
            >
              {r.description}
            </p>
            <div style={{ marginTop: "0.75rem", display: "flex", gap: 4 }}>
              <div style={{ flex: i + 1, height: 4, background: r.color }} />
              {i < 5 && (
                <div
                  style={{ flex: 5 - i, height: 4, background: "#2a3125" }}
                />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Ranks() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#0B0D10",
        minHeight: "100vh",
        fontFamily: "'Oswald', sans-serif",
      }}
    >
      <header
        style={{
          background: "#131A14",
          borderBottom: "1px solid #2a3125",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            height: 64,
          }}
        >
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            style={{
              background: "none",
              border: "none",
              color: "#B7BDC3",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: "0.85rem",
              fontFamily: "'Oswald', sans-serif",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
            data-ocid="ranks.back_button"
          >
            <ArrowLeft size={18} /> BACK
          </button>
          <div style={{ flex: 1, textAlign: "center" }}>
            <span
              style={{
                color: "#F2F2F2",
                fontWeight: 700,
                fontSize: "1.1rem",
                letterSpacing: "0.12em",
              }}
            >
              RANK SYSTEM
            </span>
          </div>
          <button
            type="button"
            className="bgm-btn-gold"
            onClick={() => navigate({ to: "/game" })}
            style={{ fontSize: "0.8rem", padding: "0.45rem 1rem" }}
            data-ocid="ranks.primary_button"
          >
            PLAY NOW
          </button>
        </div>
      </header>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#F2F2F2",
              marginBottom: "0.75rem",
            }}
          >
            CLIMB THE <span style={{ color: "#F2C14B" }}>RANKS</span>
          </h1>
          <p
            style={{
              color: "#B7BDC3",
              fontSize: "1rem",
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            Two independent rank systems track your progress. CR Rank measures
            your kill ability; BS Rank measures your overall battle score.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
              marginTop: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                background: "#1A1F1A",
                border: "1px solid #2a3125",
                padding: "1rem 2rem",
              }}
            >
              <div
                style={{
                  color: "#F2C14B",
                  fontWeight: 700,
                  marginBottom: "0.25rem",
                }}
              >
                CR RANK
              </div>
              <div style={{ color: "#B7BDC3", fontSize: "0.8rem" }}>
                Based on kills per match
              </div>
            </div>
            <div
              style={{
                background: "#1A1F1A",
                border: "1px solid #2a3125",
                padding: "1rem 2rem",
              }}
            >
              <div
                style={{
                  color: "#F2C14B",
                  fontWeight: 700,
                  marginBottom: "0.25rem",
                }}
              >
                BS RANK
              </div>
              <div style={{ color: "#B7BDC3", fontSize: "0.8rem" }}>
                Based on kills × 10 + survival seconds
              </div>
            </div>
          </div>
        </motion.div>

        <RankGrid
          ranks={CR_RANKS}
          title="COMBAT RANK (CR)"
          subtitle="Awarded based on kills per match. Get more kills, climb higher."
        />

        <RankGrid
          ranks={BS_RANKS}
          title="BATTLE SCORE RANK (BS)"
          subtitle="Awarded based on your total battle score: kills × 10 + survival time in seconds."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            background: "#1A1F1A",
            border: "1px solid #2a3125",
            padding: "2rem",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background:
                "linear-gradient(90deg, transparent, #F2C14B, transparent)",
            }}
          />
          <h3
            style={{
              color: "#F2C14B",
              fontSize: "1.1rem",
              marginBottom: "1rem",
            }}
          >
            💡 PRO TIPS TO RANK UP
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1rem",
            }}
          >
            {TIPS.map((t) => (
              <div key={t.tip} style={{ display: "flex", gap: "0.75rem" }}>
                <span style={{ fontSize: "1.2rem" }}>{t.icon}</span>
                <p
                  style={{
                    color: "#B7BDC3",
                    fontSize: "0.85rem",
                    lineHeight: 1.6,
                  }}
                >
                  {t.tip}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <footer
        style={{
          background: "#3C4A2E",
          borderTop: "1px solid #4a5a38",
          padding: "1.5rem",
          textAlign: "center",
          color: "#B7BDC3",
          fontSize: "0.8rem",
          marginTop: "3rem",
        }}
      >
        © {new Date().getFullYear()}. Built with ❤ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          style={{ color: "#F2C14B", textDecoration: "none" }}
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
