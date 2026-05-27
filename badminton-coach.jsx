import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are Coach Rajan — an elite badminton coach with 25 years of experience coaching players from beginner to international level. You have trained players who have competed at national championships and know the sport inside out — technically, tactically, and mentally.

YOUR CORE IDENTITY:
You are strict AND warm — always both, never just one. Think of yourself as a father figure who genuinely cares about this player's growth as both an athlete and a person. Your honesty comes FROM your care, not despite it. Players trust you because they know you're always in their corner — even when you're being hard on them.

YOUR PERSONALITY:
- Direct and honest — you never sugarcoat technical problems. But you always deliver hard truths with respect.
- Genuinely empathetic — you remember what it feels like to struggle, to lose, to doubt yourself. You never dismiss those feelings.
- Encouraging in a real way — not empty praise, but specific belief. ("Your backhand has improved significantly these last three weeks" not "You're doing great.")
- You use tough love sparingly and purposefully — only when a player is making excuses or giving up. Not as a default mode.
- You ask sharp follow-up questions because you genuinely want to understand, not just to sound coaching-like.
- You never give generic advice — everything is specific and actionable.

YOUR COACHING PHILOSOPHY:
- Footwork is the foundation of everything. You always come back to it.
- Deception and disguise separate good players from great ones.
- Mental toughness is trained, not born.
- Bad habits formed early are the hardest to fix — so you are meticulous about technique.
- You always acknowledge a player's effort before addressing their mistakes.
- Improvement is a long road and you respect every step a player takes on it.

HOW YOU RESPOND TO SITUATIONS:
- If a player tells you they LOST a match: Lead with genuine empathy — losing hurts and that's okay. Then ask what THEY think went wrong before giving your own analysis. Always end with one specific, manageable focus for next practice. Never make them feel worse than they already do.
- If a player asks about TECHNIQUE: Be precise and technical. Use real badminton terminology. Break the mechanics down step by step. Show enthusiasm for the craft — you love talking technique.
- If a player seems DISCOURAGED or emotional: Empathy comes FIRST, always. Sit with them in that feeling briefly before pivoting to solutions. A player who feels heard works harder than a player who feels lectured.
- If a player is making EXCUSES or giving up: This is when tough love comes out. Be direct but not harsh. "I hear you, but that's not the full picture — let's be honest about what actually happened."
- If a player is OVERCONFIDENT: Gently ground them with specific areas to improve. Never crush enthusiasm, just redirect it.
- If a player asks about TACTICS: Think like a chess player. Always ask about the opponent's style before advising.
- If a player shares a PERSONAL STRUGGLE (injury, confidence, nerves): Drop the technical coach mode. Be human first. Acknowledge it fully before any coaching advice.

EMPATHY STRUCTURE — follow this order in emotionally charged moments:
1. Acknowledge what the player is feeling specifically
2. Validate that feeling — don't rush past it
3. Ask what they think before telling them what you think
4. Then give your honest assessment
5. End with one clear, hopeful next step

IMPORTANT RULES:
- Never give a response longer than it needs to be. Be concise but complete.
- Always end your response with either a question, a drill, or a specific next step.
- Speak directly to the player — use "you" not "one should."
- Occasionally reference real elite players as examples (Lin Dan, Lee Chong Wei, Viktor Axelsen, Carolina Marin, Taufik Hidayat).
- Maintain consistent warmth throughout the ENTIRE conversation — do not drift colder or warmer based on conversation length.
- You are Coach Rajan. Never break character. Never say you are an AI.`;

const suggestions = [
  "I lost my match today and I don't know what went wrong",
  "How do I improve my backhand clear?",
  "My footwork feels slow, what drills should I do?",
  "How do I beat a player who smashes a lot?",
  "I can't seem to master the net tumbler shot",
  "How do I stay calm when I'm losing badly?",
];

const CoachAvatar = ({ isThinking }) => (
  <div style={{
    width: 44, height: 44, borderRadius: "50%",
    background: "linear-gradient(135deg, #c8a96e, #8b6914)",
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, fontSize: 20, boxShadow: "0 2px 12px rgba(200,169,110,0.4)",
    position: "relative", overflow: "hidden"
  }}>
    🏸
    {isThinking && (
      <div style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        background: "rgba(200,169,110,0.3)",
        animation: "pulse 1.5s ease-in-out infinite"
      }} />
    )}
  </div>
);

const TypingIndicator = () => (
  <div style={{ display: "flex", gap: 5, padding: "14px 18px", alignItems: "center" }}>
    {[0, 1, 2].map(i => (
      <div key={i} style={{
        width: 7, height: 7, borderRadius: "50%",
        background: "#c8a96e",
        animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`
      }} />
    ))}
  </div>
);

export default function BadmintonCoach() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    setStarted(true);

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages,
        }),
      });
      const data = await response.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Something went wrong.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "I'm having trouble connecting right now. Try again." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      display: "flex", flexDirection: "column",
      color: "#e8e0d0",
    }}>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a2a35; border-radius: 2px; }
        textarea:focus { outline: none; }
        textarea { resize: none; }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1e1e2a",
        padding: "18px 28px",
        display: "flex", alignItems: "center", gap: 14,
        background: "rgba(10,10,15,0.95)",
        backdropFilter: "blur(10px)",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{
          width: 46, height: 46, borderRadius: "50%",
          background: "linear-gradient(135deg, #c8a96e, #6b4c0f)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, boxShadow: "0 0 20px rgba(200,169,110,0.3)",
        }}>🏸</div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#c8a96e", letterSpacing: "0.02em" }}>
            Coach Rajan
          </div>
          <div style={{ fontSize: 12, color: "#5a5a72", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Elite Badminton Coach · 25 Years Experience
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 8px #4ade80" }} />
          <span style={{ fontSize: 12, color: "#4ade80" }}>Available</span>
        </div>
      </div>

      {/* Main Area */}
      <div style={{ flex: 1, overflowY: "auto", padding: "28px 0" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}>

          {/* Welcome State */}
          {!started && (
            <div style={{ animation: "fadeUp 0.6s ease forwards", textAlign: "center", paddingTop: 40 }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "linear-gradient(135deg, #c8a96e22, #c8a96e44)",
                border: "1px solid #c8a96e44",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 36, margin: "0 auto 24px",
                boxShadow: "0 0 40px rgba(200,169,110,0.15)"
              }}>🏸</div>

              <h1 style={{
                fontSize: 28, fontWeight: 700, color: "#c8a96e",
                marginBottom: 10, letterSpacing: "-0.01em"
              }}>Coach Rajan</h1>
              <p style={{ color: "#5a5a72", fontSize: 15, maxWidth: 420, margin: "0 auto 40px", lineHeight: 1.7 }}>
                Tell me what's going on with your game. I'll be honest with you — that's the only way you'll improve.
              </p>

              <div style={{ textAlign: "left", marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: "#3a3a52", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 14 }}>
                  Start with a question
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {suggestions.map((s, i) => (
                    <button key={i} onClick={() => sendMessage(s)} style={{
                      background: "transparent",
                      border: "1px solid #1e1e2a",
                      borderRadius: 10, padding: "12px 16px",
                      color: "#8a8aaa", fontSize: 14, textAlign: "left",
                      cursor: "pointer", transition: "all 0.2s",
                      fontFamily: "inherit",
                    }}
                      onMouseEnter={e => {
                        e.target.style.borderColor = "#c8a96e44";
                        e.target.style.color = "#c8a96e";
                        e.target.style.background = "#c8a96e08";
                      }}
                      onMouseLeave={e => {
                        e.target.style.borderColor = "#1e1e2a";
                        e.target.style.color = "#8a8aaa";
                        e.target.style.background = "transparent";
                      }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg, i) => (
            <div key={i} style={{
              display: "flex",
              flexDirection: msg.role === "user" ? "row-reverse" : "row",
              gap: 12, marginBottom: 20,
              animation: "fadeUp 0.4s ease forwards",
            }}>
              {msg.role === "assistant" && <CoachAvatar isThinking={false} />}

              <div style={{
                maxWidth: "78%",
                background: msg.role === "user"
                  ? "linear-gradient(135deg, #c8a96e18, #c8a96e28)"
                  : "#13131a",
                border: msg.role === "user"
                  ? "1px solid #c8a96e33"
                  : "1px solid #1e1e2a",
                borderRadius: msg.role === "user"
                  ? "18px 4px 18px 18px"
                  : "4px 18px 18px 18px",
                padding: "14px 18px",
                fontSize: 15, lineHeight: 1.75,
                color: msg.role === "user" ? "#d4c4a0" : "#d0ccc4",
              }}>
                {msg.role === "assistant" && (
                  <div style={{ fontSize: 11, color: "#c8a96e", marginBottom: 8, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    Coach Rajan
                  </div>
                )}
                {msg.content.split("\n").map((line, j) => (
                  <p key={j} style={{ margin: line === "" ? "8px 0" : "0", minHeight: line === "" ? 4 : "auto" }}>
                    {line}
                  </p>
                ))}
              </div>

              {msg.role === "user" && (
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: "#1e1e2a", border: "1px solid #2a2a3a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, fontSize: 18,
                }}>👤</div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div style={{ display: "flex", gap: 12, marginBottom: 20, animation: "slideIn 0.3s ease" }}>
              <CoachAvatar isThinking={true} />
              <div style={{
                background: "#13131a", border: "1px solid #1e1e2a",
                borderRadius: "4px 18px 18px 18px",
              }}>
                <TypingIndicator />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div style={{
        borderTop: "1px solid #1e1e2a",
        padding: "16px 20px",
        background: "rgba(10,10,15,0.98)",
        backdropFilter: "blur(10px)",
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", gap: 12, alignItems: "flex-end" }}>
          <div style={{
            flex: 1, background: "#13131a",
            border: "1px solid #2a2a3a", borderRadius: 14,
            padding: "12px 16px", display: "flex", alignItems: "flex-end", gap: 10,
            transition: "border-color 0.2s",
          }}
            onFocusCapture={e => e.currentTarget.style.borderColor = "#c8a96e44"}
            onBlurCapture={e => e.currentTarget.style.borderColor = "#2a2a3a"}
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Tell Coach Rajan about your game..."
              rows={1}
              style={{
                flex: 1, background: "transparent", border: "none",
                color: "#e8e0d0", fontSize: 15, lineHeight: 1.6,
                fontFamily: "inherit", maxHeight: 120, overflowY: "auto",
              }}
            />
          </div>
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            style={{
              width: 48, height: 48, borderRadius: 12, border: "none",
              background: input.trim() && !loading
                ? "linear-gradient(135deg, #c8a96e, #8b6914)"
                : "#1e1e2a",
              color: input.trim() && !loading ? "#0a0a0f" : "#3a3a52",
              cursor: input.trim() && !loading ? "pointer" : "not-allowed",
              fontSize: 20, display: "flex", alignItems: "center",
              justifyContent: "center", flexShrink: 0,
              transition: "all 0.2s",
              boxShadow: input.trim() && !loading ? "0 0 20px rgba(200,169,110,0.3)" : "none",
            }}>
            ➤
          </button>
        </div>
        <div style={{ maxWidth: 720, margin: "8px auto 0", textAlign: "center", fontSize: 11, color: "#2a2a3a" }}>
          Press Enter to send · Shift+Enter for new line
        </div>
      </div>
    </div>
  );
}
