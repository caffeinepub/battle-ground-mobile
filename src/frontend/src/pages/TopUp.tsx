import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Coins, Star, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const packages = [
  { id: 1, uc: 60, bonus: 0, price: 75, popular: false },
  { id: 2, uc: 325, bonus: 25, price: 400, popular: false },
  { id: 3, uc: 660, bonus: 60, price: 800, popular: true },
  { id: 4, uc: 1800, bonus: 180, price: 2000, popular: false },
  { id: 5, uc: 3850, bonus: 350, price: 4000, popular: false },
  { id: 6, uc: 8100, bonus: 800, price: 8000, popular: false },
];

const paymentMethods = ["Visa", "Mastercard", "UPI", "Paytm"];

export default function TopUp() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<(typeof packages)[0] | null>(
    null,
  );

  function handleBuy(pkg: (typeof packages)[0]) {
    setSelectedPkg(pkg);
    setDialogOpen(true);
  }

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
            <Link
              to="/"
              style={{
                color: "#B7BDC3",
                display: "flex",
                alignItems: "center",
                gap: 6,
                textDecoration: "none",
                fontSize: "0.85rem",
                letterSpacing: "0.06em",
              }}
              data-ocid="topup.link"
            >
              <ArrowLeft size={16} />
              BACK
            </Link>
            <span style={{ color: "#2a3125" }}>|</span>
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
              }}
              data-ocid="topup.nav.link"
            >
              Top Up
            </Link>
          </nav>
        </div>
      </header>

      {/* PAGE HERO */}
      <section
        style={{
          padding: "4rem 0 2rem",
          background:
            "linear-gradient(135deg, #0B0D10 0%, #0d1a0e 40%, #1a1508 70%, #0B0D10 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage:
              "linear-gradient(#F2C14B 1px, transparent 1px), linear-gradient(90deg, #F2C14B 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(242,193,75,0.12)",
                border: "1px solid rgba(242,193,75,0.35)",
                padding: "0.3rem 1rem",
                marginBottom: "1.5rem",
              }}
            >
              <Coins size={14} color="#F2C14B" />
              <span
                style={{
                  color: "#F2C14B",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                }}
              >
                INSTANT DELIVERY
              </span>
            </div>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                fontWeight: 700,
                color: "#F2F2F2",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "1rem",
                lineHeight: 1.1,
              }}
            >
              TOP <span style={{ color: "#F2C14B" }}>UP</span>
            </h1>
            <p
              style={{
                color: "#B7BDC3",
                fontSize: "1.05rem",
                maxWidth: 420,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              Add UC (Unknown Cash) to your account and unlock premium items,
              skins & battle passes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PACKAGES GRID */}
      <section style={{ padding: "3rem 0 5rem", background: "#0B0D10" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                data-ocid={`topup.item.${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                whileHover={{ translateY: -5, scale: 1.02 }}
                style={{
                  background: pkg.popular
                    ? "linear-gradient(145deg, #1e1a08, #2a2208)"
                    : "#1A1F1A",
                  border: pkg.popular
                    ? "2px solid #F2C14B"
                    : "1px solid #2a3125",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                  transition: "box-shadow 0.2s",
                  boxShadow: pkg.popular
                    ? "0 0 30px rgba(242,193,75,0.18)"
                    : "none",
                }}
              >
                {/* Popular badge */}
                {pkg.popular && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      background: "#F2C14B",
                      color: "#0B0D10",
                      padding: "0.25rem 0.75rem",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Star size={10} fill="#0B0D10" />
                    MOST POPULAR
                  </div>
                )}

                {/* Decorative glow top-left */}
                <div
                  style={{
                    position: "absolute",
                    top: -30,
                    left: -30,
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: pkg.popular
                      ? "radial-gradient(circle, rgba(242,193,75,0.1) 0%, transparent 70%)"
                      : "radial-gradient(circle, rgba(100,160,100,0.05) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />

                <div style={{ padding: "1.75rem" }}>
                  {/* UC Icon */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: pkg.popular
                        ? "rgba(242,193,75,0.18)"
                        : "rgba(100,160,100,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <Coins
                      size={22}
                      color={pkg.popular ? "#F2C14B" : "#8BC34A"}
                    />
                  </div>

                  {/* UC Amount */}
                  <div
                    style={{
                      fontSize: "2.2rem",
                      fontWeight: 700,
                      color: pkg.popular ? "#F2C14B" : "#F2F2F2",
                      lineHeight: 1,
                      marginBottom: "0.4rem",
                    }}
                  >
                    {pkg.uc.toLocaleString()} UC
                  </div>

                  {/* Bonus Badge */}
                  {pkg.bonus > 0 ? (
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        background: "rgba(76,175,80,0.15)",
                        border: "1px solid rgba(76,175,80,0.4)",
                        color: "#66BB6A",
                        padding: "0.2rem 0.6rem",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        marginBottom: "1.25rem",
                      }}
                    >
                      <Zap size={10} fill="#66BB6A" />+{pkg.bonus} BONUS UC
                    </div>
                  ) : (
                    <div
                      style={{ height: "1.75rem", marginBottom: "1.25rem" }}
                    />
                  )}

                  {/* Divider */}
                  <div
                    style={{
                      borderTop: pkg.popular
                        ? "1px solid rgba(242,193,75,0.2)"
                        : "1px solid #2a3125",
                      marginBottom: "1.25rem",
                    }}
                  />

                  {/* Price */}
                  <div
                    style={{
                      fontSize: "1.6rem",
                      fontWeight: 700,
                      color: "#F2F2F2",
                      marginBottom: "1.25rem",
                    }}
                  >
                    ₹{pkg.price.toLocaleString()}
                  </div>

                  {/* Buy Button */}
                  <button
                    type="button"
                    data-ocid={`topup.buy.primary_button.${i + 1}`}
                    onClick={() => handleBuy(pkg)}
                    style={{
                      width: "100%",
                      background: pkg.popular
                        ? "linear-gradient(90deg, #F2C14B, #e6a830)"
                        : "transparent",
                      border: pkg.popular
                        ? "none"
                        : "1px solid rgba(242,193,75,0.5)",
                      color: pkg.popular ? "#0B0D10" : "#F2C14B",
                      padding: "0.65rem 1rem",
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    BUY NOW
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* PAYMENT METHODS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ marginTop: "3rem", textAlign: "center" }}
          >
            <p
              style={{
                color: "#B7BDC3",
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Accepted Payment Methods
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  style={{
                    background: "#1A1F1A",
                    border: "1px solid #2a3125",
                    color: "#B7BDC3",
                    padding: "0.35rem 0.9rem",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    borderRadius: 999,
                  }}
                >
                  {method}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#3C4A2E",
          borderTop: "1px solid #4a5a38",
          padding: "1.5rem 0",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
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
      </footer>

      {/* COMING SOON DIALOG */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          data-ocid="topup.dialog"
          style={{
            background: "#131A14",
            border: "1px solid rgba(242,193,75,0.35)",
            color: "#F2F2F2",
            fontFamily: "'Oswald', sans-serif",
            maxWidth: 400,
          }}
        >
          <DialogHeader>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "rgba(242,193,75,0.12)",
                  border: "2px solid rgba(242,193,75,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Coins size={28} color="#F2C14B" />
              </div>
            </div>
            <DialogTitle
              style={{
                color: "#F2C14B",
                textAlign: "center",
                fontSize: "1.8rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Coming Soon!
            </DialogTitle>
            <DialogDescription
              style={{
                color: "#B7BDC3",
                textAlign: "center",
                fontSize: "0.95rem",
                lineHeight: 1.6,
                marginTop: "0.5rem",
              }}
            >
              Real payment integration will be available soon. Stay tuned!
              {selectedPkg && (
                <span
                  style={{
                    display: "block",
                    marginTop: "0.75rem",
                    color: "#F2C14B",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                  }}
                >
                  Selected: {selectedPkg.uc.toLocaleString()} UC — ₹
                  {selectedPkg.price.toLocaleString()}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter style={{ marginTop: "1.5rem" }}>
            <Button
              data-ocid="topup.dialog.close_button"
              onClick={() => setDialogOpen(false)}
              style={{
                width: "100%",
                background: "linear-gradient(90deg, #F2C14B, #e6a830)",
                color: "#0B0D10",
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "0.95rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                border: "none",
              }}
            >
              GOT IT!
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
