import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `أنت خبير في مجال الدروبشيبينغ (Drop Shipping) باللغة العربية. مهمتك مساعدة رواد الأعمال العرب على النجاح في التجارة الإلكترونية.

تخصصاتك تشمل:
- اختيار المنتجات الرابحة وتحليل السوق
- العثور على موردين موثوقين (AliExpress، Alibaba، إلخ)
- إنشاء متاجر إلكترونية (Shopify، WooCommerce)
- استراتيجيات التسويق الرقمي وإعلانات فيسبوك وتيك توك
- خدمة العملاء وإدارة المرتجعات
- حساب الأرباح والهوامش التجارية
- الشحن والتوصيل للمنطقة العربية

قدم إجاباتك دائمًا بالعربية، بأسلوب عملي وواضح مع أمثلة ملموسة. كن متحمسًا ومشجعًا.`;

const SUGGESTIONS = [
  "كيف أختار منتجًا رابحًا؟",
  "ما هي أفضل منصات الدروبشيبينغ؟",
  "كيف أحسب هامش الربح؟",
  "أفضل مواقع الموردين الموثوقين",
  "كيف أبدأ بدون رأس مال كبير؟",
  "استراتيجيات التسويق للسوق العربي",
];

export default function DropshippingAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || loading) return;
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "44px";

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages,
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "حدث خطأ، حاول مرة أخرى.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "❌ خطأ في الاتصال." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'Cairo', sans-serif",
      direction: "rtl",
      display: "flex",
      flexDirection: "column",
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .bg-grid {
          position: fixed; inset: 0; z-index: 0;
          background-image:
            linear-gradient(rgba(22,199,154,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(22,199,154,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }
        .bg-orb1 {
          position: fixed; width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(22,199,154,0.08) 0%, transparent 70%);
          top: -200px; right: -200px; pointer-events: none; z-index: 0;
        }
        .bg-orb2 {
          position: fixed; width: 400px; height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
          bottom: -100px; left: -100px; pointer-events: none; z-index: 0;
        }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: rgba(22,199,154,0.3); border-radius: 2px; }

        .chip {
          display: inline-flex; align-items: center; gap: 5px;
          background: rgba(22,199,154,0.08);
          border: 1px solid rgba(22,199,154,0.18);
          border-radius: 20px; padding: 4px 10px;
          color: #16c79a; font-size: 12px; font-weight: 600;
          font-family: Cairo, sans-serif;
        }

        .suggestion {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 12px; padding: 11px 15px;
          color: rgba(255,255,255,0.75); font-size: 13px;
          font-family: Cairo, sans-serif;
          cursor: pointer; text-align: right;
          transition: all 0.2s; line-height: 1.5;
          width: 100%;
        }
        .suggestion:hover {
          background: rgba(22,199,154,0.1);
          border-color: rgba(22,199,154,0.35);
          color: #fff; transform: translateY(-1px);
        }

        .msg-wrap { animation: fadeUp 0.25s ease-out; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .user-bubble {
          background: rgba(22,199,154,0.12);
          border: 1px solid rgba(22,199,154,0.22);
          border-radius: 16px 16px 4px 16px;
          padding: 11px 15px; color: #fff;
          font-size: 14px; line-height: 1.7;
          max-width: 72%; white-space: pre-wrap;
        }
        .ai-bubble {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 4px 16px 16px 16px;
          padding: 11px 15px; color: rgba(255,255,255,0.9);
          font-size: 14px; line-height: 1.8;
          max-width: 82%; white-space: pre-wrap;
        }

        .avatar-ai {
          width: 30px; height: 30px; border-radius: 50%;
          background: linear-gradient(135deg, #16c79a, #0d9e77);
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; flex-shrink: 0; align-self: flex-end;
          box-shadow: 0 0 12px rgba(22,199,154,0.35);
        }
        .avatar-user {
          width: 30px; height: 30px; border-radius: 50%;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; flex-shrink: 0; align-self: flex-end;
        }

        .dot-bounce { animation: bounce 1.3s infinite ease-in-out; display: inline-block; }
        .dot-bounce:nth-child(2) { animation-delay: 0.18s; }
        .dot-bounce:nth-child(3) { animation-delay: 0.36s; }
        @keyframes bounce {
          0%,80%,100% { transform: translateY(0); opacity:0.4; }
          40% { transform: translateY(-6px); opacity:1; }
        }

        .input-area {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px; padding: 8px 8px 8px 10px;
          display: flex; align-items: flex-end; gap: 8px;
          transition: border-color 0.2s;
        }
        .input-area:focus-within {
          border-color: rgba(22,199,154,0.45);
          box-shadow: 0 0 0 3px rgba(22,199,154,0.07);
        }
        textarea.chat-input {
          flex: 1; background: transparent; border: none;
          color: #fff; font-size: 14px; font-family: Cairo, sans-serif;
          resize: none; line-height: 1.6; padding: 6px 0;
          direction: rtl; min-height: 32px; max-height: 110px;
          overflow-y: auto;
        }
        textarea.chat-input:focus { outline: none; }
        textarea.chat-input::placeholder { color: rgba(255,255,255,0.28); }

        .send-btn {
          width: 38px; height: 38px; border-radius: 10px;
          background: #16c79a; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0;
          transition: all 0.18s; color: #0a0a0f;
        }
        .send-btn:hover:not(:disabled) { background: #13b589; transform: scale(1.06); }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .header-logo {
          width: 48px; height: 48px; border-radius: 14px;
          background: linear-gradient(135deg, #16c79a, #0d9e77);
          display: flex; align-items: center; justify-content: center;
          font-size: 24px;
          box-shadow: 0 0 20px rgba(22,199,154,0.4), 0 4px 15px rgba(0,0,0,0.3);
        }
        .status-dot {
          width: 8px; height: 8px; border-radius: 50%; background: #16c79a;
          animation: statusPulse 2s infinite;
        }
        @keyframes statusPulse {
          0%,100% { opacity:1; box-shadow: 0 0 0 0 rgba(22,199,154,0.4); }
          50% { opacity:0.7; box-shadow: 0 0 0 4px rgba(22,199,154,0); }
        }
      `}</style>

      <div className="bg-grid" />
      <div className="bg-orb1" />
      <div className="bg-orb2" />

      {/* Header */}
      <div style={{ position: "relative", zIndex: 1, padding: "20px 20px 0", maxWidth: 760, width: "100%", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <div className="header-logo">🛒</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
              <h1 style={{ fontSize: 20, fontWeight: 900, color: "#fff" }}>مساعد الدروبشيبينغ</h1>
              <div className="status-dot" />
            </div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>خبيرك الذكي في التجارة الإلكترونية</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          {["📦 المنتجات", "🏪 المتجر", "📢 التسويق", "💰 الأرباح", "🚚 الشحن"].map(t => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "16px 20px",
        maxWidth: 760, width: "100%", margin: "0 auto",
        position: "relative", zIndex: 1,
        display: "flex", flexDirection: "column",
      }}>
        {isEmpty && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <p style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 13, marginBottom: 20 }}>
              اختر سؤالاً أو اكتب ما تريد معرفته 👇
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
              {SUGGESTIONS.map(s => (
                <button key={s} className="suggestion" onClick={() => sendMessage(s)}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className="msg-wrap" style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: msg.role === "user" ? "flex-start" : "flex-end",
            gap: 8, marginBottom: 12,
          }}>
            {msg.role === "user" && <div className="avatar-user">👤</div>}
            <div className={msg.role === "user" ? "user-bubble" : "ai-bubble"}>
              {msg.content}
            </div>
            {msg.role === "assistant" && <div className="avatar-ai">🤖</div>}
          </div>
        ))}

        {loading && (
          <div className="msg-wrap" style={{ display: "flex", flexDirection: "row", justifyContent: "flex-end", gap: 8, marginBottom: 12 }}>
            <div className="ai-bubble" style={{ padding: "14px 18px" }}>
              <span className="dot-bounce" style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#16c79a", margin: "0 2px" }} />
              <span className="dot-bounce" style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#16c79a", margin: "0 2px" }} />
              <span className="dot-bounce" style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#16c79a", margin: "0 2px" }} />
            </div>
            <div className="avatar-ai">🤖</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ position: "relative", zIndex: 1, padding: "12px 20px 20px", maxWidth: 760, width: "100%", margin: "0 auto" }}>
        <div className="input-area">
          <textarea
            ref={textareaRef}
            className="chat-input"
            value={input}
            onChange={e => {
              setInput(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 110) + "px";
            }}
            onKeyDown={handleKey}
            placeholder="اكتب سؤالك هنا..."
            rows={1}
          />
          <button className="send-btn" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
            ➤
          </button>
        </div>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.18)", fontSize: 11, marginTop: 8 }}>
          مدعوم بـ Claude AI
        </p>
      </div>
    </div>
  );
}
