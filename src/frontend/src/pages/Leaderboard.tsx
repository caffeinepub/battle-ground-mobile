import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Clock, Skull, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  type ScoreEntry,
  formatTime,
  getBSRank,
  getCRRank,
  getLeaderboard,
} from "../utils/gameUtils";

const MEDAL: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

const HEADERS = ["RANK", "PLAYER", "KILLS", "TIME", "CR RANK", "BS RANK"];

export default function Leaderboard() {
  const navigate = useNavigate();
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setScores(getLeaderboard());
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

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
            data-ocid="leaderboard.back_button"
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
              LEADERBOARD
            </span>
          </div>
          <button
            type="button"
            className="bgm-btn-gold"
            onClick={() => navigate({ to: "/game" })}
            style={{ fontSize: "0.8rem", padding: "0.45rem 1rem" }}
            data-ocid="leaderboard.primary_button"
          >
            PLAY NOW
          </button>
        </div>
      </header>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <Trophy
              size={40}
              style={{ color: "#F2C14B", margin: "0 auto 0.75rem" }}
            />
            <h1
              style={{
                fontSize: "2.5rem",
                fontWeight: 700,
                color: "#F2F2F2",
                marginBottom: "0.25rem",
              }}
            >
              TOP PLAYERS
            </h1>
            <p style={{ color: "#B7BDC3" }}>Season 12 Rankings</p>
          </div>

          <div
            style={{
              background: "#1A1F1A",
              border: "1px solid #2a3125",
              overflow: "hidden",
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

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "60px 1fr 100px 120px 140px 140px",
                padding: "0.75rem 1.5rem",
                borderBottom: "1px solid #2a3125",
                background: "#131A14",
              }}
            >
              {HEADERS.map((h, i) => (
                <div
                  key={h}
                  style={{
                    color: "#F2C14B",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textAlign: i === 0 ? "center" : i === 1 ? "left" : "center",
                  }}
                >
                  {h}
                </div>
              ))}
            </div>

            {loading ? (
              [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((keyVal) => (
                <div
                  key={keyVal}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "60px 1fr 100px 120px 140px 140px",
                    padding: "1rem 1.5rem",
                    borderBottom: "1px solid #1a1f1a",
                    alignItems: "center",
                  }}
                  data-ocid="leaderboard.loading_state"
                >
                  <Skeleton
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 4,
                      background: "#2a3125",
                      margin: "0 auto",
                    }}
                  />
                  <Skeleton
                    style={{
                      width: 120,
                      height: 16,
                      borderRadius: 4,
                      background: "#2a3125",
                    }}
                  />
                  <Skeleton
                    style={{
                      width: 40,
                      height: 16,
                      borderRadius: 4,
                      background: "#2a3125",
                      margin: "0 auto",
                    }}
                  />
                  <Skeleton
                    style={{
                      width: 60,
                      height: 16,
                      borderRadius: 4,
                      background: "#2a3125",
                      margin: "0 auto",
                    }}
                  />
                  <Skeleton
                    style={{
                      width: 80,
                      height: 16,
                      borderRadius: 4,
                      background: "#2a3125",
                      margin: "0 auto",
                    }}
                  />
                  <Skeleton
                    style={{
                      width: 80,
                      height: 16,
                      borderRadius: 4,
                      background: "#2a3125",
                      margin: "0 auto",
                    }}
                  />
                </div>
              ))
            ) : scores.length === 0 ? (
              <div
                style={{
                  padding: "3rem",
                  textAlign: "center",
                  color: "#B7BDC3",
                }}
                data-ocid="leaderboard.empty_state"
              >
                <Skull
                  size={40}
                  style={{ margin: "0 auto 1rem", opacity: 0.4 }}
                />
                <p>No scores yet. Be the first to play!</p>
                <button
                  type="button"
                  className="bgm-btn-gold"
                  onClick={() => navigate({ to: "/game" })}
                  style={{
                    marginTop: "1rem",
                    fontSize: "0.85rem",
                    padding: "0.5rem 1.5rem",
                  }}
                >
                  PLAY NOW
                </button>
              </div>
            ) : (
              scores.map((s: ScoreEntry, i: number) => {
                const rankPos = i + 1;
                const cr = getCRRank(s.kills);
                const bs = getBSRank(s.kills * 10 + s.survivalTime);
                const isTop3 = rankPos <= 3;
                return (
                  <motion.div
                    key={`${s.name}-${s.timestamp}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "60px 1fr 100px 120px 140px 140px",
                      padding: "0.9rem 1.5rem",
                      borderBottom: "1px solid #1a2015",
                      alignItems: "center",
                      background: isTop3
                        ? "rgba(242,193,75,0.04)"
                        : "transparent",
                    }}
                    data-ocid={`leaderboard.item.${rankPos}`}
                  >
                    <div
                      style={{
                        textAlign: "center",
                        fontSize: isTop3 ? "1.3rem" : "0.9rem",
                        color: isTop3 ? "#F2C14B" : "#B7BDC3",
                        fontWeight: 700,
                      }}
                    >
                      {MEDAL[rankPos] ?? rankPos}
                    </div>
                    <div
                      style={{
                        color: isTop3 ? "#F2F2F2" : "#B7BDC3",
                        fontWeight: isTop3 ? 700 : 400,
                        fontSize: "0.95rem",
                      }}
                    >
                      {s.name}
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                      }}
                    >
                      <Skull size={12} style={{ color: "#ef4444" }} />
                      <span style={{ color: "#F2F2F2", fontWeight: 700 }}>
                        {s.kills}
                      </span>
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                      }}
                    >
                      <Clock size={12} style={{ color: "#B7BDC3" }} />
                      <span style={{ color: "#B7BDC3", fontSize: "0.85rem" }}>
                        {formatTime(s.survivalTime)}
                      </span>
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        color: cr.color,
                        fontSize: "0.75rem",
                        fontWeight: 700,
                      }}
                    >
                      {cr.emoji} {cr.rank}
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        color: bs.color,
                        fontSize: "0.75rem",
                        fontWeight: 700,
                      }}
                    >
                      {bs.emoji} {bs.rank}
                    </div>
                  </motion.div>
                );
              })
            )}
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
          marginTop: "auto",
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
