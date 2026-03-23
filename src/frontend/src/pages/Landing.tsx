import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  Coins,
  Crosshair,
  Map as MapIcon,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { SiDiscord, SiGithub, SiX } from "react-icons/si";

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Users size={28} />,
      title: "100 Players",
      desc: "Drop into a massive battle arena with 99 other fighters. Only one survives.",
    },
    {
      icon: <Crosshair size={28} />,
      title: "Weapons Arsenal",
      desc: "SMGs, snipers, shotguns, grenades — loot and dominate the battlefield.",
    },
    {
      icon: <MapIcon size={28} />,
      title: "Battle Zones",
      desc: "Two maps: Erangel jungle terrain and Miramar desert wasteland.",
    },
    {
      icon: <Trophy size={28} />,
      title: "Rank System",
      desc: "Climb CR and BS ranks. Prove you're the ultimate Conqueror.",
    },
  ];

  const news = [
    {
      tag: "UPDATE",
      date: "MAR 20, 2026",
      title: "Season 12 Arrives: New Weapons & Map Changes",
      desc: "The new season brings the MK14 sniper rifle, flash grenades, and major Miramar terrain updates.",
    },
    {
      tag: "EVENT",
      date: "MAR 15, 2026",
      title: "Conqueror Cup: 10,000 Coins Prize Pool",
      desc: "Top 100 Conqueror-ranked players compete in the monthly championship.",
    },
    {
      tag: "PATCH",
      date: "MAR 10, 2026",
      title: "Balance Patch 2.4.1: Zone Damage Reduced",
      desc: "Blue zone final ring damage reduced by 20%. Healing items now spawn more frequently.",
    },
  ];

  const quickLinks = [
    { href: "/game", label: "Play Now" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/ranks", label: "Ranks" },
    { href: "/topup", label: "Top Up" },
  ];

  return (
    <div
      style={{
        background: "#0B0D10",
        minHeight: "100vh",
        fontFamily: "'Oswald', sans-serif",
      }}
    >
      {/* HEADER */}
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
            justifyContent: "space-between",
            height: 64,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="hex-logo">BGM</div>
            <span
              style={{
                color: "#F2F2F2",
                fontWeight: 700,
                fontSize: "1.1rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Battle Ground
            </span>
          </div>
          <nav style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <Link
              to="/game"
              style={{
                color: "#B7BDC3",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
              data-ocid="nav.link"
            >
              Play Now
            </Link>
            <Link
              to="/leaderboard"
              style={{
                color: "#B7BDC3",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
              data-ocid="leaderboard.link"
            >
              Leaderboard
            </Link>
            <Link
              to="/ranks"
              style={{
                color: "#B7BDC3",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
              data-ocid="ranks.link"
            >
              Ranks
            </Link>
            <Link
              to="/topup"
              style={{
                color: "#F2C14B",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
              data-ocid="topup.link"
            >
              <Coins size={14} />
              TOP UP
            </Link>
            <button
              type="button"
              className="bgm-btn-gold"
              onClick={() => navigate({ to: "/game" })}
              data-ocid="hero.primary_button"
              style={{ fontSize: "0.8rem", padding: "0.5rem 1.2rem" }}
            >
              PLAY FREE NOW
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        style={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(135deg, #0B0D10 0%, #0d1a0e 30%, #1a2e0d 50%, #0d1a0e 70%, #0B0D10 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.06,
            backgroundImage:
              "linear-gradient(#F2C14B 1px, transparent 1px), linear-gradient(90deg, #F2C14B 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "5%",
            top: "10%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            border: "1px solid rgba(242,193,75,0.1)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "8%",
            top: "13%",
            width: 380,
            height: 380,
            borderRadius: "50%",
            border: "1px solid rgba(242,193,75,0.15)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "12%",
            top: "17%",
            width: 260,
            height: 260,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(242,193,75,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              style={{
                display: "inline-block",
                background: "rgba(242,193,75,0.15)",
                border: "1px solid rgba(242,193,75,0.4)",
                padding: "0.25rem 0.75rem",
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  color: "#F2C14B",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                }}
              >
                ⚔ SEASON 12 NOW LIVE
              </span>
            </div>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 7vw, 5rem)",
                fontWeight: 700,
                lineHeight: 1.05,
                color: "#F2F2F2",
                marginBottom: "1.5rem",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              BATTLE
              <br />
              <span style={{ color: "#F2C14B" }}>GROUND</span>
              <br />
              MOBILE
            </h1>
            <p
              style={{
                color: "#B7BDC3",
                fontSize: "1.1rem",
                maxWidth: 480,
                marginBottom: "2rem",
                lineHeight: 1.6,
              }}
            >
              100 players. One island. Survive, kill, conquer. Earn your CR and
              BS rank in the ultimate battle royale experience.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="bgm-btn-gold"
                onClick={() => navigate({ to: "/game" })}
                data-ocid="landing.primary_button"
                style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}
              >
                PLAY FREE NOW{" "}
                <ChevronRight size={16} style={{ display: "inline" }} />
              </button>
              <button
                type="button"
                className="bgm-btn-outline"
                onClick={() => navigate({ to: "/ranks" })}
                data-ocid="landing.secondary_button"
                style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}
              >
                VIEW RANKS
              </button>
            </div>
            <div
              style={{
                marginTop: "2rem",
                display: "flex",
                gap: "2rem",
                color: "#B7BDC3",
                fontSize: "0.85rem",
              }}
            >
              <span>
                <span style={{ color: "#F2C14B", fontWeight: 700 }}>2.4M+</span>{" "}
                Players
              </span>
              <span>
                <span style={{ color: "#F2C14B", fontWeight: 700 }}>100</span>{" "}
                Per Match
              </span>
              <span>
                <span style={{ color: "#F2C14B", fontWeight: 700 }}>2</span>{" "}
                Battle Maps
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "5rem 0", background: "#0B0D10" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="bgm-section-title"
              style={{ textAlign: "center", marginBottom: "0.5rem" }}
            >
              CORE <span>FEATURES</span>
            </h2>
            <p
              style={{
                textAlign: "center",
                color: "#B7BDC3",
                marginBottom: "3rem",
              }}
            >
              Everything you need for the ultimate battle royale experience
            </p>
          </motion.div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                className="bgm-card"
                style={{ padding: "2rem" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <div style={{ color: "#F2C14B", marginBottom: "1rem" }}>
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    marginBottom: "0.5rem",
                    color: "#F2F2F2",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    color: "#B7BDC3",
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                  }}
                >
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MAPS */}
      <section style={{ padding: "5rem 0", background: "#0d1108" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="bgm-section-title"
              style={{ textAlign: "center", marginBottom: "3rem" }}
            >
              BATTLE <span>MAPS</span>
            </h2>
          </motion.div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2rem",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                position: "relative",
                height: 300,
                overflow: "hidden",
                background:
                  "linear-gradient(135deg, #1a2e0d, #0d2a14, #1e3a10)",
                border: "1px solid #2a4020",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "radial-gradient(circle at 20% 30%, rgba(40,120,40,0.4) 0%, transparent 40%), radial-gradient(circle at 70% 60%, rgba(30,90,30,0.3) 0%, transparent 35%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "linear-gradient(rgba(100,180,80,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(100,180,80,0.03) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "2rem",
                  background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    background: "#4CAF50",
                    padding: "0.2rem 0.6rem",
                    marginBottom: "0.5rem",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                  }}
                >
                  JUNGLE TERRAIN
                </div>
                <h3
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    color: "#F2F2F2",
                  }}
                >
                  ERANGEL
                </h3>
                <p style={{ color: "#B7BDC3", fontSize: "0.85rem" }}>
                  8x8km island • Dense forest • Urban zones
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                position: "relative",
                height: 300,
                overflow: "hidden",
                background:
                  "linear-gradient(135deg, #3a2a10, #2a1e0a, #4a3518)",
                border: "1px solid #5a4020",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "radial-gradient(circle at 30% 40%, rgba(180,140,60,0.3) 0%, transparent 40%), radial-gradient(circle at 70% 30%, rgba(160,120,40,0.2) 0%, transparent 35%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "linear-gradient(rgba(200,160,80,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,160,80,0.03) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "2rem",
                  background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    background: "#C4962A",
                    padding: "0.2rem 0.6rem",
                    marginBottom: "0.5rem",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                  }}
                >
                  DESERT WASTELAND
                </div>
                <h3
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    color: "#F2F2F2",
                  }}
                >
                  MIRAMAR
                </h3>
                <p style={{ color: "#B7BDC3", fontSize: "0.85rem" }}>
                  8x8km desert • Rocky hills • Ghost towns
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HUD PREVIEW */}
      <section style={{ padding: "5rem 0", background: "#0B0D10" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="bgm-section-title"
              style={{ textAlign: "center", marginBottom: "3rem" }}
            >
              IN-GAME <span>HUD</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              background: "#0d1a0e",
              border: "1px solid #2a3125",
              padding: "2rem",
              position: "relative",
              minHeight: 340,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(242,193,75,0.3)",
                  padding: "0.4rem 0.8rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    color: "#F2C14B",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                  }}
                >
                  ⚡ ALIVE
                </span>
                <span style={{ color: "#B7BDC3", fontSize: "0.75rem" }}>
                  47 / 100
                </span>
              </div>
              <div
                style={{
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(242,193,75,0.3)",
                  padding: "0.4rem 0.8rem",
                }}
              >
                <span
                  style={{
                    color: "#F2C14B",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                  }}
                >
                  ZONE CLOSING IN: 02:34
                </span>
              </div>
              <div
                style={{
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(242,193,75,0.3)",
                  padding: "0.4rem 0.8rem",
                }}
              >
                <span style={{ color: "#B7BDC3", fontSize: "0.75rem" }}>
                  🔪 KILLS:{" "}
                  <span style={{ color: "#F2C14B", fontWeight: 700 }}>7</span>
                </span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{ color: "#4CAF50", fontSize: "0.75rem", width: 60 }}
                  >
                    ❤ HEALTH
                  </span>
                  <div
                    style={{
                      width: 180,
                      height: 12,
                      background: "rgba(0,0,0,0.5)",
                      border: "1px solid #2a4020",
                    }}
                  >
                    <div
                      style={{
                        width: "72%",
                        height: "100%",
                        background: "linear-gradient(90deg, #4CAF50, #66BB6A)",
                      }}
                    />
                  </div>
                  <span style={{ color: "#F2F2F2", fontSize: "0.75rem" }}>
                    72
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{ color: "#42A5F5", fontSize: "0.75rem", width: 60 }}
                  >
                    🛡 ARMOR
                  </span>
                  <div
                    style={{
                      width: 180,
                      height: 12,
                      background: "rgba(0,0,0,0.5)",
                      border: "1px solid #1a2a40",
                    }}
                  >
                    <div
                      style={{
                        width: "45%",
                        height: "100%",
                        background: "linear-gradient(90deg, #42A5F5, #64B5F6)",
                      }}
                    />
                  </div>
                  <span style={{ color: "#F2F2F2", fontSize: "0.75rem" }}>
                    45
                  </span>
                </div>
                <div style={{ marginTop: "0.5rem", display: "flex", gap: 8 }}>
                  <div
                    style={{
                      background: "rgba(0,0,0,0.7)",
                      border: "1px solid #3a3a2a",
                      padding: "0.4rem 0.8rem",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span style={{ color: "#F2C14B", fontSize: "0.8rem" }}>
                      🔫
                    </span>
                    <span
                      style={{
                        color: "#F2F2F2",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                      }}
                    >
                      M416
                    </span>
                    <span style={{ color: "#B7BDC3", fontSize: "0.75rem" }}>
                      28 / 90
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ position: "relative", width: 120, height: 120 }}>
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    background: "#0d1a0e",
                    border: "2px solid rgba(242,193,75,0.4)",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage:
                        "linear-gradient(rgba(100,160,80,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,160,80,0.1) 1px, transparent 1px)",
                      backgroundSize: "15px 15px",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "15%",
                      left: "15%",
                      width: "70%",
                      height: "70%",
                      borderRadius: "50%",
                      border: "2px solid rgba(100,180,255,0.6)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "45%",
                      left: "48%",
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#F2C14B",
                      border: "1px solid white",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "25%",
                      left: "30%",
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#ef4444",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "60%",
                      left: "70%",
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#ef4444",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "35%",
                      left: "65%",
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#ef4444",
                    }}
                  />
                </div>
                <div
                  style={{
                    textAlign: "center",
                    marginTop: 4,
                    color: "#B7BDC3",
                    fontSize: "0.65rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  MINIMAP
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEWS */}
      <section style={{ padding: "5rem 0", background: "#0d1108" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="bgm-section-title"
              style={{ textAlign: "center", marginBottom: "3rem" }}
            >
              LATEST <span>NEWS</span>
            </h2>
          </motion.div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {news.map((n) => (
              <motion.div
                key={n.title}
                className="bgm-card"
                style={{ padding: "1.5rem", cursor: "pointer" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                whileHover={{ translateY: -4 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span
                    style={{
                      background: "rgba(242,193,75,0.15)",
                      color: "#F2C14B",
                      padding: "0.15rem 0.5rem",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {n.tag}
                  </span>
                  <span style={{ color: "#B7BDC3", fontSize: "0.75rem" }}>
                    {n.date}
                  </span>
                </div>
                <h3
                  style={{
                    color: "#F2F2F2",
                    fontSize: "1rem",
                    fontWeight: 600,
                    marginBottom: "0.5rem",
                    lineHeight: 1.4,
                  }}
                >
                  {n.title}
                </h3>
                <p
                  style={{
                    color: "#B7BDC3",
                    fontSize: "0.85rem",
                    lineHeight: 1.6,
                  }}
                >
                  {n.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#3C4A2E",
          borderTop: "1px solid #4a5a38",
          padding: "3rem 0 1.5rem",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "2rem",
              marginBottom: "2rem",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: "1rem",
                }}
              >
                <div className="hex-logo">BGM</div>
                <span
                  style={{
                    color: "#F2F2F2",
                    fontWeight: 700,
                    fontSize: "1rem",
                    letterSpacing: "0.1em",
                  }}
                >
                  BATTLE GROUND
                </span>
              </div>
              <p
                style={{
                  color: "#B7BDC3",
                  fontSize: "0.85rem",
                  lineHeight: 1.6,
                }}
              >
                The ultimate mobile battle royale experience. 100 players, one
                winner, infinite glory.
              </p>
            </div>
            <div>
              <h4
                style={{
                  color: "#F2C14B",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  marginBottom: "1rem",
                }}
              >
                QUICK LINKS
              </h4>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                {quickLinks.map((l) => (
                  <Link
                    key={l.href}
                    to={l.href}
                    style={{
                      color: "#B7BDC3",
                      textDecoration: "none",
                      fontSize: "0.85rem",
                    }}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4
                style={{
                  color: "#F2C14B",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  marginBottom: "1rem",
                }}
              >
                STAY CONNECTED
              </h4>
              <div style={{ display: "flex", gap: 12 }}>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#B7BDC3", fontSize: "1.2rem" }}
                >
                  <SiGithub />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#B7BDC3", fontSize: "1.2rem" }}
                >
                  <SiX />
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#B7BDC3", fontSize: "1.2rem" }}
                >
                  <SiDiscord />
                </a>
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid #4a5a38",
              paddingTop: "1.5rem",
              textAlign: "center",
              color: "#B7BDC3",
              fontSize: "0.8rem",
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
          </div>
        </div>
      </footer>
    </div>
  );
}
