import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  formatTime,
  getBSRank,
  getCRRank,
  submitScore,
} from "../utils/gameUtils";

interface Bullet {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  fromPlayer: boolean;
  damage: number;
}

interface Bot {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  name: string;
  shootTimer: number;
  alive: boolean;
  color: string;
}

interface GameState {
  playerX: number;
  playerY: number;
  playerHp: number;
  playerArmor: number;
  kills: number;
  startTime: number;
  bullets: Bullet[];
  bots: Bot[];
  zoneRadius: number;
  zoneCenterX: number;
  zoneCenterY: number;
  gameOver: boolean;
  survivalTime: number;
  wave: number;
}

const WORLD_W = 1600;
const WORLD_H = 1600;
const PLAYER_SPEED = 200;
const PLAYER_RADIUS = 14;
const BOT_RADIUS = 13;
const BULLET_SPEED = 420;
const BULLET_RADIUS = 5;
const ZONE_DAMAGE = 8;
const ZONE_SHRINK_RATE = 0.4;
const INITIAL_ZONE_RADIUS = 700;

const BOT_NAMES = [
  "ProSniper99",
  "KillerX_Khan",
  "TacticalGhost",
  "NightStalker07",
  "DeathRaider_X",
  "WarMachine99",
  "ShadowBlade_Z",
  "SilentAssassin",
  "IronFist_Pro",
  "BattleKing01",
  "PhantomAce",
  "SniperElite7",
  "CombatWolf_X",
  "AceKiller99",
  "DarkHunter_Z",
];

const BOT_COLORS = ["#ef4444", "#f97316", "#ec4899", "#8b5cf6", "#14b8a6"];

let bulletIdCounter = 0;

function createBots(count: number): Bot[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * WORLD_W,
    y: Math.random() * WORLD_H,
    vx: 0,
    vy: 0,
    hp: 100,
    maxHp: 100,
    name: BOT_NAMES[i % BOT_NAMES.length],
    shootTimer: Math.random() * 2 + 0.5,
    alive: true,
    color: BOT_COLORS[i % BOT_COLORS.length],
  }));
}

export default function Game() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const animRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const [gameOverData, setGameOverData] = useState<{
    kills: number;
    survivalTime: number;
  } | null>(null);
  const [playerName, setPlayerName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [started, setStarted] = useState(false);
  const [playerNameInput, setPlayerNameInput] = useState("");

  const initState = useCallback(
    (): GameState => ({
      playerX: WORLD_W / 2,
      playerY: WORLD_H / 2,
      playerHp: 100,
      playerArmor: 100,
      kills: 0,
      startTime: performance.now(),
      bullets: [],
      bots: createBots(15),
      zoneRadius: INITIAL_ZONE_RADIUS,
      zoneCenterX: WORLD_W / 2,
      zoneCenterY: WORLD_H / 2,
      gameOver: false,
      survivalTime: 0,
      wave: 1,
    }),
    [],
  );

  const startGame = useCallback(
    (name: string) => {
      setPlayerName(name);
      setStarted(true);
      setGameOverData(null);
      setSubmitted(false);
      stateRef.current = initState();
    },
    [initState],
  );

  // Canvas click -> shoot
  const handleCanvasClick = useCallback((e: MouseEvent) => {
    const s = stateRef.current;
    if (!s || s.gameOver) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const camX = s.playerX - canvas.width / 2;
    const camY = s.playerY - canvas.height / 2;
    const wx = mx + camX;
    const wy = my + camY;
    const dx = wx - s.playerX;
    const dy = wy - s.playerY;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    s.bullets.push({
      id: ++bulletIdCounter,
      x: s.playerX,
      y: s.playerY,
      vx: (dx / len) * BULLET_SPEED,
      vy: (dy / len) * BULLET_SPEED,
      fromPlayer: true,
      damage: 25,
    });
  }, []);

  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.addEventListener("click", handleCanvasClick);
    return () => canvas.removeEventListener("click", handleCanvasClick);
  }, [started, handleCanvasClick]);

  useEffect(() => {
    if (!started) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.type === "keydown") keysRef.current.add(e.key);
      else keysRef.current.delete(e.key);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const headerH = headerRef.current?.offsetHeight ?? 64;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight - headerH;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = (ts: number) => {
      const dt = Math.min((ts - (lastTimeRef.current || ts)) / 1000, 0.05);
      lastTimeRef.current = ts;
      const s = stateRef.current;
      if (!s || s.gameOver) {
        cancelAnimationFrame(animRef.current);
        return;
      }
      update(s, dt);
      render(s, canvas);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [started]);

  function update(s: GameState, dt: number) {
    const keys = keysRef.current;
    // Player movement
    let pvx = 0;
    let pvy = 0;
    if (keys.has("w") || keys.has("W") || keys.has("ArrowUp")) pvy -= 1;
    if (keys.has("s") || keys.has("S") || keys.has("ArrowDown")) pvy += 1;
    if (keys.has("a") || keys.has("A") || keys.has("ArrowLeft")) pvx -= 1;
    if (keys.has("d") || keys.has("D") || keys.has("ArrowRight")) pvx += 1;
    const plen = Math.sqrt(pvx * pvx + pvy * pvy) || 1;
    if (pvx !== 0 || pvy !== 0) {
      s.playerX = Math.max(
        PLAYER_RADIUS,
        Math.min(
          WORLD_W - PLAYER_RADIUS,
          s.playerX + (pvx / plen) * PLAYER_SPEED * dt,
        ),
      );
      s.playerY = Math.max(
        PLAYER_RADIUS,
        Math.min(
          WORLD_H - PLAYER_RADIUS,
          s.playerY + (pvy / plen) * PLAYER_SPEED * dt,
        ),
      );
    }

    // Zone shrink
    s.zoneRadius = Math.max(
      80,
      s.zoneRadius - ZONE_SHRINK_RATE * dt * (s.wave * 0.7),
    );

    // Zone damage to player
    const distToCenter = Math.sqrt(
      (s.playerX - s.zoneCenterX) ** 2 + (s.playerY - s.zoneCenterY) ** 2,
    );
    if (distToCenter > s.zoneRadius) {
      const dmg = ZONE_DAMAGE * dt;
      if (s.playerArmor > 0) s.playerArmor = Math.max(0, s.playerArmor - dmg);
      else s.playerHp = Math.max(0, s.playerHp - dmg);
    }

    // Bots update
    for (const bot of s.bots) {
      if (!bot.alive) continue;
      // Move toward player
      const bx = s.playerX - bot.x;
      const by = s.playerY - bot.y;
      const blen = Math.sqrt(bx * bx + by * by) || 1;
      const botSpeed = 70 + s.wave * 10;
      bot.vx = (bx / blen) * botSpeed;
      bot.vy = (by / blen) * botSpeed;
      bot.x = Math.max(
        BOT_RADIUS,
        Math.min(WORLD_W - BOT_RADIUS, bot.x + bot.vx * dt),
      );
      bot.y = Math.max(
        BOT_RADIUS,
        Math.min(WORLD_H - BOT_RADIUS, bot.y + bot.vy * dt),
      );

      // Bot shoot
      bot.shootTimer -= dt;
      if (bot.shootTimer <= 0) {
        bot.shootTimer = 1.5 - s.wave * 0.1 + Math.random() * 1.5;
        const dist = Math.sqrt(bx * bx + by * by);
        if (dist < 400) {
          s.bullets.push({
            id: ++bulletIdCounter,
            x: bot.x,
            y: bot.y,
            vx: (bx / blen) * BULLET_SPEED * 0.7,
            vy: (by / blen) * BULLET_SPEED * 0.7,
            fromPlayer: false,
            damage: 12,
          });
        }
      }

      // Zone damage to bots
      const bd = Math.sqrt(
        (bot.x - s.zoneCenterX) ** 2 + (bot.y - s.zoneCenterY) ** 2,
      );
      if (bd > s.zoneRadius) {
        bot.hp -= ZONE_DAMAGE * dt * 1.5;
        if (bot.hp <= 0) {
          bot.alive = false;
        }
      }
    }

    // Bullets update
    for (const b of s.bullets) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }

    // Bullet collisions
    const toRemove = new Set<number>();
    for (const b of s.bullets) {
      if (b.x < 0 || b.x > WORLD_W || b.y < 0 || b.y > WORLD_H) {
        toRemove.add(b.id);
        continue;
      }
      if (b.fromPlayer) {
        for (const bot of s.bots) {
          if (!bot.alive) continue;
          const dx = b.x - bot.x;
          const dy = b.y - bot.y;
          if (dx * dx + dy * dy < (BULLET_RADIUS + BOT_RADIUS) ** 2) {
            bot.hp -= b.damage;
            if (bot.hp <= 0) {
              bot.alive = false;
              s.kills++;
            }
            toRemove.add(b.id);
            break;
          }
        }
      } else {
        const dx = b.x - s.playerX;
        const dy = b.y - s.playerY;
        if (dx * dx + dy * dy < (BULLET_RADIUS + PLAYER_RADIUS) ** 2) {
          if (s.playerArmor > 0)
            s.playerArmor = Math.max(0, s.playerArmor - b.damage);
          else s.playerHp = Math.max(0, s.playerHp - b.damage);
          toRemove.add(b.id);
        }
      }
    }
    s.bullets = s.bullets.filter((b) => !toRemove.has(b.id));

    // Wave progression
    const aliveBots = s.bots.filter((b) => b.alive).length;
    if (aliveBots === 0) {
      s.wave++;
      const newBots = createBots(Math.min(15 + s.wave * 2, 25));
      s.bots = newBots;
      s.zoneRadius = Math.max(80, s.zoneRadius - 80);
    }

    // Game over check
    if (s.playerHp <= 0) {
      s.gameOver = true;
      s.survivalTime = Math.floor((performance.now() - s.startTime) / 1000);
      setGameOverData({ kills: s.kills, survivalTime: s.survivalTime });
    }
  }

  function render(s: GameState, canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    const camX = s.playerX - W / 2;
    const camY = s.playerY - H / 2;

    // Background (military map)
    ctx.fillStyle = "#0d1a0e";
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(100,160,80,0.08)";
    ctx.lineWidth = 1;
    const gridSize = 80;
    const startX = -((camX % gridSize) + gridSize) % gridSize;
    const startY = -((camY % gridSize) + gridSize) % gridSize;
    for (let x = startX; x < W; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = startY; y < H; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Blue zone (circle)
    const zoneCx = s.zoneCenterX - camX;
    const zoneCy = s.zoneCenterY - camY;

    // Outside zone overlay
    ctx.save();
    ctx.fillStyle = "rgba(30,100,255,0.08)";
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(zoneCx, zoneCy, s.zoneRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    ctx.restore();

    // Zone border
    ctx.strokeStyle = "rgba(100,180,255,0.8)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(zoneCx, zoneCy, s.zoneRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Bullets
    for (const b of s.bullets) {
      const bx = b.x - camX;
      const by = b.y - camY;
      if (bx < -10 || bx > W + 10 || by < -10 || by > H + 10) continue;
      ctx.beginPath();
      ctx.arc(bx, by, BULLET_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = b.fromPlayer ? "#F2C14B" : "#ef4444";
      ctx.fill();
      // Glow
      ctx.shadowBlur = 8;
      ctx.shadowColor = b.fromPlayer ? "#F2C14B" : "#ef4444";
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Bots
    for (const bot of s.bots) {
      if (!bot.alive) continue;
      const bx = bot.x - camX;
      const by = bot.y - camY;
      if (bx < -20 || bx > W + 20 || by < -20 || by > H + 20) continue;

      // Shadow
      ctx.beginPath();
      ctx.arc(bx, by + 4, BOT_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.fill();

      // Body
      ctx.beginPath();
      ctx.arc(bx, by, BOT_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = bot.color;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // HP bar
      const barW = 30;
      const barH = 4;
      const barX = bx - barW / 2;
      const barY = by - BOT_RADIUS - 10;
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(barX, barY, barW, barH);
      ctx.fillStyle = bot.hp > 50 ? "#4CAF50" : "#ef4444";
      ctx.fillRect(barX, barY, barW * (bot.hp / bot.maxHp), barH);

      // Name
      ctx.font = "bold 10px Oswald, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.textAlign = "center";
      ctx.fillText(bot.name, bx, by - BOT_RADIUS - 13);
    }

    // Player
    ctx.beginPath();
    ctx.arc(W / 2 + 2, H / 2 + 4, PLAYER_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(W / 2, H / 2, PLAYER_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = "#F2C14B";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#F2C14B";
    ctx.fill();
    ctx.shadowBlur = 0;

    // Player label
    ctx.font = "bold 11px Oswald, sans-serif";
    ctx.fillStyle = "#F2F2F2";
    ctx.textAlign = "center";
    ctx.fillText("YOU", W / 2, H / 2 - PLAYER_RADIUS - 5);

    // === HUD ===
    const hudPad = 16;

    // Health bar
    ctx.font = "bold 12px Oswald, sans-serif";
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(hudPad, H - 100, 220, 60);
    ctx.fillStyle = "rgba(242,193,75,0.3)";
    ctx.fillRect(hudPad, H - 100, 220, 1);

    // HP
    ctx.fillStyle = "#4CAF50";
    ctx.fillText("❤ HP", hudPad + 8, H - 80);
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(hudPad + 48, H - 90, 160, 12);
    ctx.fillStyle = s.playerHp > 40 ? "#4CAF50" : "#ef4444";
    ctx.fillRect(hudPad + 48, H - 90, 160 * (s.playerHp / 100), 12);
    ctx.fillStyle = "#F2F2F2";
    ctx.font = "bold 10px Oswald, sans-serif";
    ctx.fillText(`${Math.ceil(s.playerHp)}`, hudPad + 213, H - 80);

    // Armor
    ctx.font = "bold 12px Oswald, sans-serif";
    ctx.fillStyle = "#42A5F5";
    ctx.fillText("🛡 AR", hudPad + 8, H - 60);
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(hudPad + 48, H - 70, 160, 12);
    ctx.fillStyle = "#42A5F5";
    ctx.fillRect(hudPad + 48, H - 70, 160 * (s.playerArmor / 100), 12);
    ctx.fillStyle = "#F2F2F2";
    ctx.font = "bold 10px Oswald, sans-serif";
    ctx.fillText(`${Math.ceil(s.playerArmor)}`, hudPad + 213, H - 60);

    // Kills
    ctx.font = "bold 18px Oswald, sans-serif";
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(W / 2 - 60, hudPad, 120, 38);
    ctx.fillStyle = "#F2C14B";
    ctx.textAlign = "center";
    ctx.fillText(`🔪 ${s.kills} KILLS`, W / 2, hudPad + 24);

    // Alive count
    const alive = s.bots.filter((b) => b.alive).length + 1;
    ctx.font = "bold 13px Oswald, sans-serif";
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(W - 180, hudPad, 160, 32);
    ctx.fillStyle = "#B7BDC3";
    ctx.fillText(`👥 ${alive} ALIVE`, W - 100, hudPad + 20);

    // Wave
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(W - 180, hudPad + 40, 160, 28);
    ctx.fillStyle = "#F2C14B";
    ctx.font = "bold 12px Oswald, sans-serif";
    ctx.fillText(`⚡ WAVE ${s.wave}`, W - 100, hudPad + 58);

    // Zone warning
    const pDist = Math.sqrt(
      (s.playerX - s.zoneCenterX) ** 2 + (s.playerY - s.zoneCenterY) ** 2,
    );
    if (pDist > s.zoneRadius - 50) {
      ctx.font = "bold 14px Oswald, sans-serif";
      ctx.fillStyle = "rgba(0,0,0,0.7)";
      ctx.fillRect(W / 2 - 100, hudPad + 45, 200, 28);
      ctx.fillStyle = "#64B5F6";
      ctx.textAlign = "center";
      ctx.fillText("⚠ LEAVE ZONE!", W / 2, hudPad + 63);
    }

    // Minimap
    const mmSize = 120;
    const mmX = W - mmSize - hudPad;
    const mmY = H - mmSize - hudPad;
    const mmScale = mmSize / WORLD_W;

    ctx.save();
    ctx.beginPath();
    ctx.arc(mmX + mmSize / 2, mmY + mmSize / 2, mmSize / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "rgba(13,26,14,0.9)";
    ctx.fill();

    // Minimap grid
    ctx.strokeStyle = "rgba(100,160,80,0.1)";
    ctx.lineWidth = 0.5;
    for (let x = mmX; x < mmX + mmSize; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, mmY);
      ctx.lineTo(x, mmY + mmSize);
      ctx.stroke();
    }
    for (let y = mmY; y < mmY + mmSize; y += 20) {
      ctx.beginPath();
      ctx.moveTo(mmX, y);
      ctx.lineTo(mmX + mmSize, y);
      ctx.stroke();
    }

    // Zone on minimap
    ctx.strokeStyle = "rgba(100,180,255,0.6)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(
      mmX + s.zoneCenterX * mmScale,
      mmY + s.zoneCenterY * mmScale,
      s.zoneRadius * mmScale,
      0,
      Math.PI * 2,
    );
    ctx.stroke();

    // Enemy dots on minimap
    for (const bot of s.bots) {
      if (!bot.alive) continue;
      ctx.beginPath();
      ctx.arc(mmX + bot.x * mmScale, mmY + bot.y * mmScale, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#ef4444";
      ctx.fill();
    }

    // Player dot on minimap
    ctx.beginPath();
    ctx.arc(
      mmX + s.playerX * mmScale,
      mmY + s.playerY * mmScale,
      4,
      0,
      Math.PI * 2,
    );
    ctx.fillStyle = "#F2C14B";
    ctx.fill();

    ctx.restore();
    // Minimap border
    ctx.strokeStyle = "rgba(242,193,75,0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mmX + mmSize / 2, mmY + mmSize / 2, mmSize / 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#B7BDC3";
    ctx.font = "10px Oswald, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MINIMAP", mmX + mmSize / 2, mmY - 4);
  }

  const handleSubmitScore = () => {
    if (!gameOverData || submitted) return;
    const name = playerName || "Unknown";
    submitScore(name, gameOverData.kills, gameOverData.survivalTime);
    setSubmitted(true);
    toast.success("Score submitted to leaderboard!");
  };

  return (
    <div
      style={{
        background: "#0B0D10",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontFamily: "'Oswald', sans-serif",
      }}
    >
      {/* Header */}
      <div
        ref={headerRef}
        style={{
          background: "#131A14",
          borderBottom: "1px solid #2a3125",
          display: "flex",
          alignItems: "center",
          padding: "0 1rem",
          height: 56,
          flexShrink: 0,
          zIndex: 10,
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
          data-ocid="game.back_button"
        >
          <ArrowLeft size={18} /> BACK
        </button>
        <div
          style={{
            flex: 1,
            textAlign: "center",
            color: "#F2F2F2",
            fontWeight: 700,
            fontSize: "1rem",
            letterSpacing: "0.12em",
          }}
        >
          BATTLE GROUND MOBILE
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "#4CAF50",
            fontSize: "0.8rem",
          }}
        >
          <Users size={14} />
          <span>100 players connected</span>
        </div>
      </div>

      {/* Start Screen */}
      <AnimatePresence>
        {!started && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(11,13,16,0.97)",
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{
                background: "#1A1F1A",
                border: "1px solid #2a3125",
                padding: "3rem",
                width: 400,
                maxWidth: "90vw",
                textAlign: "center",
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
              <div className="hex-logo" style={{ margin: "0 auto 1.5rem" }}>
                BGM
              </div>
              <h2
                style={{
                  color: "#F2F2F2",
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                BATTLE GROUND MOBILE
              </h2>
              <p
                style={{
                  color: "#B7BDC3",
                  fontSize: "0.85rem",
                  marginBottom: "2rem",
                }}
              >
                Enter your name and drop into the battlefield
              </p>
              <input
                type="text"
                placeholder="YOUR CALLSIGN"
                value={playerNameInput}
                onChange={(e) => setPlayerNameInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  playerNameInput.trim() &&
                  startGame(playerNameInput.trim())
                }
                style={{
                  width: "100%",
                  background: "#0B0D10",
                  border: "1px solid #2a3125",
                  color: "#F2F2F2",
                  padding: "0.75rem 1rem",
                  marginBottom: "1rem",
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "0.95rem",
                  letterSpacing: "0.1em",
                  outline: "none",
                  boxSizing: "border-box",
                }}
                data-ocid="game.input"
              />
              <button
                type="button"
                className="bgm-btn-gold"
                style={{ width: "100%", padding: "0.8rem", fontSize: "1rem" }}
                onClick={() =>
                  playerNameInput.trim() && startGame(playerNameInput.trim())
                }
                data-ocid="game.primary_button"
              >
                DROP IN
              </button>
              <div
                style={{
                  marginTop: "1.5rem",
                  color: "#B7BDC3",
                  fontSize: "0.75rem",
                  lineHeight: 1.7,
                }}
              >
                <div>🎮 WASD / Arrow Keys to move</div>
                <div>🖱️ Click to shoot</div>
                <div>⚡ Survive the blue zone</div>
                <div>🔪 Kill enemies for CR & BS rank</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        style={{ display: "block", cursor: "crosshair", flex: 1 }}
      />

      {/* Game Over Overlay */}
      <AnimatePresence>
        {gameOverData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(11,13,16,0.95)",
              top: 56,
            }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180 }}
              style={{
                background: "#1A1F1A",
                border: "1px solid #2a3125",
                padding: "2.5rem",
                width: 460,
                maxWidth: "90vw",
                textAlign: "center",
                position: "relative",
              }}
              data-ocid="game.dialog"
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background:
                    "linear-gradient(90deg, transparent, #ef4444, transparent)",
                }}
              />
              <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>💀</div>
              <h2
                style={{
                  color: "#ef4444",
                  fontSize: "2rem",
                  fontWeight: 700,
                  marginBottom: "0.25rem",
                }}
              >
                ELIMINATED
              </h2>
              <p
                style={{
                  color: "#B7BDC3",
                  marginBottom: "1.5rem",
                  fontSize: "0.85rem",
                }}
              >
                Better luck next time, soldier
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    background: "#0B0D10",
                    border: "1px solid #2a3125",
                    padding: "1rem",
                  }}
                >
                  <div
                    style={{
                      color: "#B7BDC3",
                      fontSize: "0.75rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    KILLS
                  </div>
                  <div
                    style={{
                      color: "#F2C14B",
                      fontSize: "2rem",
                      fontWeight: 700,
                    }}
                  >
                    {gameOverData.kills}
                  </div>
                </div>
                <div
                  style={{
                    background: "#0B0D10",
                    border: "1px solid #2a3125",
                    padding: "1rem",
                  }}
                >
                  <div
                    style={{
                      color: "#B7BDC3",
                      fontSize: "0.75rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    SURVIVAL TIME
                  </div>
                  <div
                    style={{
                      color: "#F2C14B",
                      fontSize: "2rem",
                      fontWeight: 700,
                    }}
                  >
                    {formatTime(gameOverData.survivalTime)}
                  </div>
                </div>
              </div>

              {/* Ranks earned */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                {(() => {
                  const cr = getCRRank(gameOverData.kills);
                  const bs = getBSRank(
                    gameOverData.kills * 10 + gameOverData.survivalTime,
                  );
                  return (
                    <>
                      <div
                        style={{
                          background: "rgba(0,0,0,0.5)",
                          border: `1px solid ${cr.color}40`,
                          padding: "0.75rem",
                        }}
                      >
                        <div
                          style={{
                            color: "#B7BDC3",
                            fontSize: "0.65rem",
                            marginBottom: "0.25rem",
                            letterSpacing: "0.1em",
                          }}
                        >
                          CR RANK
                        </div>
                        <div
                          style={{
                            color: cr.color,
                            fontWeight: 700,
                            fontSize: "0.85rem",
                          }}
                        >
                          {cr.emoji} {cr.rank}
                        </div>
                      </div>
                      <div
                        style={{
                          background: "rgba(0,0,0,0.5)",
                          border: `1px solid ${bs.color}40`,
                          padding: "0.75rem",
                        }}
                      >
                        <div
                          style={{
                            color: "#B7BDC3",
                            fontSize: "0.65rem",
                            marginBottom: "0.25rem",
                            letterSpacing: "0.1em",
                          }}
                        >
                          BS RANK
                        </div>
                        <div
                          style={{
                            color: bs.color,
                            fontWeight: 700,
                            fontSize: "0.85rem",
                          }}
                        >
                          {bs.emoji} {bs.rank}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>

              {!submitted ? (
                <>
                  <p
                    style={{
                      color: "#B7BDC3",
                      fontSize: "0.8rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Submit your score to the leaderboard:
                  </p>
                  <button
                    type="button"
                    className="bgm-btn-gold"
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      marginBottom: "0.75rem",
                      fontSize: "0.9rem",
                    }}
                    onClick={handleSubmitScore}
                    data-ocid="game.submit_button"
                  >
                    SUBMIT SCORE
                  </button>
                </>
              ) : (
                <div
                  style={{
                    color: "#4CAF50",
                    fontSize: "0.85rem",
                    marginBottom: "0.75rem",
                    padding: "0.5rem",
                  }}
                  data-ocid="game.success_state"
                >
                  ✓ Score submitted!
                </div>
              )}

              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button
                  type="button"
                  className="bgm-btn-gold"
                  style={{ flex: 1, padding: "0.7rem", fontSize: "0.85rem" }}
                  onClick={() => {
                    stateRef.current = initState();
                    setGameOverData(null);
                    setStarted(false);
                  }}
                  data-ocid="game.cancel_button"
                >
                  PLAY AGAIN
                </button>
                <button
                  type="button"
                  className="bgm-btn-outline"
                  style={{ flex: 1, padding: "0.7rem", fontSize: "0.85rem" }}
                  onClick={() => navigate({ to: "/leaderboard" })}
                  data-ocid="game.secondary_button"
                >
                  LEADERBOARD
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
