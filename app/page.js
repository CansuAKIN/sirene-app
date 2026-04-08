"use client";
import { useState, useRef, useEffect } from "react";

const WINE = "#6B1D3A";
const WINE_LIGHT = "#8B3D5A";
const GOLD = "#9E7B3C";
const CREAM = "#F5E6C8";
const DARK = "#0e0509";

const QuickReplies = [
  "How do I respond to a late-night text?",
  "He's being distant, what do I do?",
  "First date tips",
  "How to be more magnetic",
];

function Particles({ width, height }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const stateRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    if (!stateRef.current) {
      const particles = [];
      for (let i = 0; i < 120; i++) {
        const isGold = Math.random() > 0.25;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: isGold ? Math.random() * 2.2 + 0.4 : Math.random() * 1.4 + 0.3,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.14,
          o: isGold ? Math.random() * 0.5 + 0.1 : Math.random() * 0.25 + 0.05,
          phase: Math.random() * Math.PI * 2,
          gold: isGold,
          pulseSpeed: 0.008 + Math.random() * 0.015,
          glow: isGold && Math.random() > 0.6,
        });
      }
      const waves = [];
      for (let i = 0; i < 7; i++) {
        waves.push({
          baseY: height * (0.15 + i * 0.11),
          amp: 15 + Math.random() * 25,
          freq: 0.004 + Math.random() * 0.005,
          speed: 0.008 + Math.random() * 0.008,
          phase: Math.random() * Math.PI * 2,
          breathSpeed: 0.003 + Math.random() * 0.004,
          breathPhase: Math.random() * Math.PI * 2,
          opacity: 0.03 + Math.random() * 0.04,
        });
      }
      stateRef.current = { particles, waves };
    }

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const g1 = ctx.createRadialGradient(width * 0.35, height * 0.45, 0, width * 0.35, height * 0.45, width * 0.7);
      g1.addColorStop(0, "rgba(107,29,58,0.22)");
      g1.addColorStop(0.5, "rgba(107,29,58,0.08)");
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(width * 0.6, height * 0.3, 0, width * 0.6, height * 0.3, width * 0.4);
      g2.addColorStop(0, "rgba(158,123,60,0.06)");
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      const { waves, particles: ps } = stateRef.current;

      waves.forEach((w) => {
        const breathAmp = w.amp * (0.7 + 0.3 * Math.sin(t * w.breathSpeed + w.breathPhase));
        const breathOpacity = w.opacity * (0.6 + 0.4 * Math.sin(t * w.breathSpeed * 0.7 + w.breathPhase + 1));
        ctx.beginPath();
        for (let x = 0; x <= width; x += 2) {
          const y = w.baseY + Math.sin(x * w.freq + t * w.speed + w.phase) * breathAmp
            + Math.sin(x * w.freq * 1.8 + t * w.speed * 0.6) * breathAmp * 0.3;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(158,123,60,${breathOpacity})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      });

      ps.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const pulse = Math.sin(t * p.pulseSpeed + p.phase) * 0.18;
        const currentO = Math.max(0, p.o + pulse);
        const currentR = p.r * (1 + Math.sin(t * p.pulseSpeed * 0.5 + p.phase) * 0.15);

        if (p.glow) {
          const glowR = currentR * 4;
          const gg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
          gg.addColorStop(0, `rgba(198,163,80,${currentO * 0.25})`);
          gg.addColorStop(1, "transparent");
          ctx.fillStyle = gg;
          ctx.fillRect(p.x - glowR, p.y - glowR, glowR * 2, glowR * 2);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, currentR, 0, Math.PI * 2);
        if (p.gold) {
          ctx.fillStyle = `rgba(198,173,90,${currentO})`;
        } else {
          ctx.fillStyle = `rgba(140,50,75,${currentO})`;
        }
        ctx.fill();
      });

      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 65) {
            const alpha = 0.08 * (1 - d / 65);
            const bothGold = ps[i].gold && ps[j].gold;
            ctx.beginPath();
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.strokeStyle = bothGold
              ? `rgba(198,173,90,${alpha * 1.5})`
              : `rgba(158,123,60,${alpha})`;
            ctx.lineWidth = bothGold ? 0.6 : 0.3;
            ctx.stroke();
          }
        }
      }

      t++;
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}

function TermsOverlay({ onClose }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 30); }, []);

  return (
    <div onClick={() => { setVisible(false); setTimeout(onClose, 300); }} style={{
      position: "absolute", inset: 0, zIndex: 10,
      background: "rgba(14,5,9,0.92)", backdropFilter: "blur(8px)",
      overflowY: "auto", cursor: "pointer",
      opacity: visible ? 1 : 0, transition: "opacity 0.3s ease",
    }}>
      <div style={{
        padding: "48px 28px 60px", maxWidth: 380, margin: "0 auto",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "all 0.4s cubic-bezier(0.16,1,0.3,1) 0.1s",
      }}>
        <div style={{
          fontSize: 22, fontFamily: "Georgia, serif", color: CREAM,
          marginBottom: 6, letterSpacing: 1,
        }}>Sirène</div>
        <div style={{
          width: 40, height: 1, marginBottom: 24,
          background: `linear-gradient(90deg, ${GOLD}, transparent)`,
        }} />
        <div style={{
          fontSize: 15, color: CREAM, fontWeight: 500,
          marginBottom: 16, letterSpacing: 0.5,
        }}>Terms of Service</div>
        <div style={{
          fontSize: 12.5, color: "rgba(245,230,200,0.6)", lineHeight: 1.9,
          marginBottom: 28,
        }}>
          Welcome to Sirène. By using our app, you agree to the following terms.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>1. What Sirène does</span><br />
          Sirène is an AI-powered dating and social confidence coach. It provides personalised advice on communication, body language, and interpersonal dynamics. Sirène is for entertainment and educational purposes — it is not a licensed therapist or counsellor.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>2. Your account</span><br />
          You must be at least 18 years old to use Sirène. You are responsible for maintaining the confidentiality of your account and for all activity under it.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>3. Acceptable use</span><br />
          Sirène is designed to empower and build confidence. You agree not to use the app to harass, manipulate, or harm others. Advice provided is meant to help you become your most authentic, magnetic self — not to deceive.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>4. AI-generated content</span><br />
          All coaching responses are generated by artificial intelligence. While we strive for thoughtful, high-quality guidance, Sirène does not guarantee specific outcomes in your personal or romantic life.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>5. Subscriptions & billing</span><br />
          Certain features may require a paid subscription. You may cancel at any time. Refund policies follow the applicable app store guidelines.
        </div>

        <div style={{
          width: 40, height: 1, marginBottom: 24,
          background: `linear-gradient(90deg, ${GOLD}, transparent)`,
        }} />

        <div style={{
          fontSize: 15, color: CREAM, fontWeight: 500,
          marginBottom: 16, letterSpacing: 0.5,
        }}>Privacy Policy</div>
        <div style={{
          fontSize: 12.5, color: "rgba(245,230,200,0.6)", lineHeight: 1.9,
          marginBottom: 28,
        }}>
          <span style={{ color: "rgba(245,230,200,0.8)" }}>Your privacy matters to us.</span><br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>Data we collect</span><br />
          We collect your name, usage preferences, and conversation history with the AI coach. This data is used solely to personalise your experience and improve our service.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>What we never do</span><br />
          We never sell your personal data to third parties. We never share your conversations. We never use your data for advertising. Your coaching sessions are private — always.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>Data storage & security</span><br />
          Your data is encrypted in transit and at rest. Conversations are stored securely and can be deleted at any time from your account settings.
          <br /><br />
          <span style={{ color: "rgba(245,230,200,0.8)" }}>Your rights</span><br />
          You may request a copy of your data, correct inaccuracies, or delete your account and all associated data at any time by contacting support@sireneapp.com.
        </div>

        <div style={{
          textAlign: "center", fontSize: 11, color: "rgba(245,230,200,0.3)",
          marginTop: 8,
        }}>Tap anywhere to return</div>
      </div>
    </div>
  );
}

function WelcomeScreen({ onStart }) {
  const [show, setShow] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  return (
    <div style={{
      height: "100%", display: "flex", flexDirection: "column",
      background: DARK, position: "relative", overflow: "hidden",
    }}>
      <Particles width={400} height={700} />
      <div style={{
        position: "relative", zIndex: 2, flex: 1, display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "0 32px", textAlign: "center",
        opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <div style={{
          fontSize: 56, fontWeight: 400, color: CREAM,
          fontFamily: "Georgia, 'Times New Roman', serif",
          letterSpacing: 4, marginBottom: 12,
        }}>Sirène</div>
        <div style={{
          width: 72, height: 1, margin: "0 auto 20px",
          background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        }} />
        <div style={{
          fontSize: 17, color: "#D4B476", letterSpacing: 5,
          textTransform: "uppercase", lineHeight: 1.9,
          fontWeight: 500,
          textShadow: "0 0 20px rgba(198,163,80,0.4), 0 0 40px rgba(158,123,60,0.2), 0 2px 4px rgba(0,0,0,0.5)",
        }}>The art of<br />magnetic attraction</div>
        <div style={{
          marginTop: 44, fontSize: 14.5, color: "rgba(245,230,200,0.55)",
          lineHeight: 2, fontFamily: "Georgia, serif", fontStyle: "italic",
          maxWidth: 300,
        }}>
          What if he texted first?<br />
          What if you always knew exactly what to say?<br />
          What if he simply couldn't stop thinking about you?
        </div>
        <div style={{
          marginTop: 16, fontSize: 12, color: GOLD,
          letterSpacing: 1, opacity: 0.7,
        }}>
          Sirène will show you how.
        </div>
      </div>
      <div style={{
        position: "relative", zIndex: 2, padding: "0 28px 40px",
        opacity: show ? 1 : 0, transition: "opacity 1s ease 0.4s",
      }}>
        <button onClick={onStart} style={{
          width: "100%", padding: 16, borderRadius: 28,
          background: WINE, color: CREAM, fontSize: 15,
          fontWeight: 500, border: "none", cursor: "pointer",
          letterSpacing: 0.5,
        }}>Begin your glow-up</button>
        <div
          onClick={() => setShowTerms(true)}
          style={{
            textAlign: "center", fontSize: 12, marginTop: 12,
            color: "rgba(245,230,200,0.35)", cursor: "pointer",
            textDecoration: "underline", textUnderlineOffset: 3,
          }}
        >By continuing you agree to our Terms & Privacy</div>
      </div>
      {showTerms && <TermsOverlay onClose={() => setShowTerms(false)} />}
    </div>
  );
}

function OnboardingScreen({ onComplete }) {
  const [name, setName] = useState("");
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("");
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 100); }, [step]);

  const goals = [
    { id: "texting", label: "Master the texting game" },
    { id: "confidence", label: "Build magnetic confidence" },
    { id: "dating", label: "Navigate the dating world" },
    { id: "signals", label: "Decode his signals" },
    { id: "all", label: "All of the above" },
  ];

  if (step === 0) {
    return (
      <div style={{
        height: "100%", background: DARK, display: "flex",
        flexDirection: "column", justifyContent: "center",
        padding: "0 32px", position: "relative", overflow: "hidden",
      }}>
        <Particles width={400} height={700} />
        <div style={{
          position: "relative", zIndex: 2,
          opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)",
        }}>
          <div style={{
            fontSize: 13, color: GOLD, letterSpacing: 2,
            textTransform: "uppercase", marginBottom: 12,
          }}>Let's get started</div>
          <div style={{
            fontSize: 26, color: CREAM, fontFamily: "Georgia, serif",
            lineHeight: 1.3, marginBottom: 32,
          }}>What should I<br />call you?</div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && name.trim() && (setShow(false), setTimeout(() => { setStep(1); }, 300))}
            style={{
              width: "100%", padding: "16px 20px", borderRadius: 16,
              border: `0.5px solid rgba(158,123,60,0.3)`,
              background: "rgba(245,230,200,0.05)", color: CREAM,
              fontSize: 16, outline: "none", boxSizing: "border-box",
              fontFamily: "inherit",
            }}
          />
          <button
            onClick={() => { if (name.trim()) { setShow(false); setTimeout(() => setStep(1), 300); } }}
            disabled={!name.trim()}
            style={{
              width: "100%", padding: 15, borderRadius: 28,
              background: name.trim() ? WINE : "rgba(107,29,58,0.3)",
              color: CREAM, fontSize: 15, fontWeight: 500,
              border: "none", cursor: name.trim() ? "pointer" : "default",
              marginTop: 16, letterSpacing: 0.5,
              opacity: name.trim() ? 1 : 0.5,
              transition: "all 0.3s",
            }}
          >Continue</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      height: "100%", background: DARK, display: "flex",
      flexDirection: "column", justifyContent: "center",
      padding: "0 32px", position: "relative", overflow: "hidden",
    }}>
      <Particles width={400} height={700} />
      <div style={{
        position: "relative", zIndex: 2,
        opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(16px)",
        transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <div style={{
          fontSize: 13, color: GOLD, letterSpacing: 2,
          textTransform: "uppercase", marginBottom: 12,
        }}>Almost there</div>
        <div style={{
          fontSize: 26, color: CREAM, fontFamily: "Georgia, serif",
          lineHeight: 1.3, marginBottom: 28,
        }}>What's your<br />main goal, {name}?</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {goals.map((g) => {
            const isAll = g.id === "all";
            const isSelected = goal === g.id;
            return (
              <button key={g.id} onClick={() => setGoal(g.id)} style={{
                padding: "16px 20px", borderRadius: 14, textAlign: "left",
                background: isSelected ? "rgba(107,29,58,0.3)"
                  : isAll ? "rgba(158,123,60,0.08)" : "rgba(245,230,200,0.04)",
                border: `0.5px solid ${isSelected ? "rgba(107,29,58,0.6)"
                  : isAll ? "rgba(158,123,60,0.35)" : "rgba(158,123,60,0.15)"}`,
                color: isAll && !isSelected ? GOLD : CREAM,
                fontSize: 14, cursor: "pointer",
                fontStyle: isAll ? "italic" : "normal",
                fontFamily: isAll ? "Georgia, serif" : "inherit",
                transition: "all 0.2s",
              }}>{g.label}</button>
            );
          })}
        </div>
        <button
          onClick={() => goal && onComplete(name, goal)}
          disabled={!goal}
          style={{
            width: "100%", padding: 15, borderRadius: 28,
            background: goal ? WINE : "rgba(107,29,58,0.3)",
            color: CREAM, fontSize: 15, fontWeight: 500,
            border: "none", cursor: goal ? "pointer" : "default",
            marginTop: 20, letterSpacing: 0.5,
            opacity: goal ? 1 : 0.5, transition: "all 0.3s",
          }}
        >Meet your coach</button>
      </div>
    </div>
  );
}

function ChatScreen({ userName }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Hey ${userName}! I'm your Sirène coach — think of me as that friend who always knows exactly what to say.\n\nTell me what's going on and I'll help you play it perfectly.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTip, setShowTip] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const tips = [
    "Confidence isn't thinking he'll like you. It's knowing you'll be fine if he doesn't.",
    "The most magnetic thing you can do? Be genuinely busy living your life.",
    "Never double text. Let the silence do the heavy lifting.",
    "A woman who sets boundaries early is a woman who gets respected.",
    "Mystery isn't about hiding — it's about revealing slowly.",
  ];
  const [tipIndex] = useState(Math.floor(Math.random() * tips.length));

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setShowTip(false);

    const history = [...messages, userMsg].map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: m.text,
    }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json();
      const reply = data.content
        ?.filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n") || "I'm having a moment — try again?";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Hmm, something went wrong. Try again in a moment?" },
      ]);
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div style={{
      height: "100%", display: "flex", flexDirection: "column",
      background: "#fdfaf6",
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "14px 18px", borderBottom: "0.5px solid rgba(107,29,58,0.1)",
        background: "#fdfaf6",
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: "50%", background: WINE,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, color: CREAM, fontFamily: "Georgia, serif",
        }}>S</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500, color: "#1a0a12" }}>Sirène coach</div>
          <div style={{ fontSize: 11, color: GOLD }}>Your secret weapon</div>
        </div>
      </div>

      <div style={{
        flex: 1, overflowY: "auto", padding: "12px 14px",
        display: "flex", flexDirection: "column", gap: 10,
      }}>
        {showTip && (
          <div style={{
            margin: "4px 2px 8px", padding: "12px 16px",
            borderRadius: 14,
            background: "rgba(158,123,60,0.06)",
            border: "0.5px solid rgba(158,123,60,0.12)",
          }}>
            <div style={{
              fontSize: 10, fontWeight: 500, color: GOLD,
              letterSpacing: 1, marginBottom: 4,
            }}>TODAY'S INSIGHT</div>
            <div style={{ fontSize: 12.5, color: "#1a0a12", lineHeight: 1.5 }}>
              {tips[tipIndex]}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} style={{
            maxWidth: "82%",
            alignSelf: m.role === "user" ? "flex-end" : "flex-start",
            padding: "11px 16px",
            borderRadius: 20,
            borderBottomLeftRadius: m.role === "assistant" ? 4 : 20,
            borderBottomRightRadius: m.role === "user" ? 4 : 20,
            background: m.role === "user" ? WINE : "rgba(107,29,58,0.06)",
            color: m.role === "user" ? CREAM : "#1a0a12",
            fontSize: 13.5, lineHeight: 1.6, whiteSpace: "pre-wrap",
          }}>{m.text}</div>
        ))}

        {loading && (
          <div style={{
            alignSelf: "flex-start", padding: "12px 18px",
            borderRadius: 20, borderBottomLeftRadius: 4,
            background: "rgba(107,29,58,0.06)", display: "flex", gap: 5,
          }}>
            {[0, 1, 2].map((d) => (
              <div key={d} style={{
                width: 6, height: 6, borderRadius: "50%", background: WINE_LIGHT,
                animation: `pulse 1s ease-in-out ${d * 0.15}s infinite`,
              }} />
            ))}
          </div>
        )}

        {messages.length === 1 && !loading && (
          <div style={{
            display: "flex", gap: 7, flexWrap: "wrap", padding: "4px 0",
          }}>
            {QuickReplies.map((q) => (
              <button key={q} onClick={() => sendMessage(q)} style={{
                fontSize: 11.5, padding: "8px 14px", borderRadius: 16,
                border: `0.5px solid rgba(107,29,58,0.2)`,
                color: WINE, background: "transparent",
                cursor: "pointer", transition: "all 0.2s",
              }}>{q}</button>
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "12px 14px", borderTop: "0.5px solid rgba(107,29,58,0.08)",
        background: "#fdfaf6",
      }}>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
          placeholder="Describe your situation..."
          style={{
            flex: 1, padding: "11px 18px", borderRadius: 24,
            border: "0.5px solid rgba(107,29,58,0.12)",
            background: "rgba(107,29,58,0.02)", fontSize: 14,
            outline: "none", color: "#1a0a12", fontFamily: "inherit",
          }}
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || loading}
          style={{
            width: 40, height: 40, borderRadius: "50%",
            background: input.trim() && !loading ? WINE : "rgba(107,29,58,0.2)",
            border: "none", cursor: input.trim() && !loading ? "pointer" : "default",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round">
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

export default function Sirene() {
  const [screen, setScreen] = useState("welcome");
  const [userName, setUserName] = useState("");

  return (
    <div style={{
      maxWidth: 430, margin: "0 auto",
      height: "min(92vh, 780px)",
      borderRadius: 24,
      overflow: "hidden",
      border: "0.5px solid rgba(107,29,58,0.15)",
      boxShadow: "0 4px 40px rgba(0,0,0,0.08)",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    }}>
      {screen === "welcome" && (
        <WelcomeScreen onStart={() => setScreen("onboarding")} />
      )}
      {screen === "onboarding" && (
        <OnboardingScreen onComplete={(name) => {
          setUserName(name);
          setScreen("chat");
        }} />
      )}
      {screen === "chat" && <ChatScreen userName={userName} />}
    </div>
  );
}
