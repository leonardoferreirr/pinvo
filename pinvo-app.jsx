import { useState } from "react";

// ============================================================
// PINVO — Mistral-Inspired Warm Design System
// ============================================================
const C = {
  orange: "#fa520f",
  flame: "#fb6424",
  blockOrange: "#ff8105",
  sun900: "#ff8a00",
  sun700: "#ffa110",
  sun500: "#ffb83e",
  sun300: "#ffd06a",
  blockGold: "#ffe295",
  yellow: "#ffd900",
  ivory: "#fffaeb",
  cream: "#fff0c2",
  white: "#ffffff",
  black: "#1f1f1f",
  tint: "hsl(0, 0%, 24%)",
  border: "hsl(240, 5.9%, 90%)",
};

const SHADOW = {
  golden: "rgba(127,99,21,0.12) -8px 16px 39px, rgba(127,99,21,0.1) -33px 64px 72px, rgba(127,99,21,0.06) -73px 144px 97px, rgba(127,99,21,0.03) -130px 256px 116px, rgba(127,99,21,0.01) -204px 400px 127px",
  soft: "rgba(127,99,21,0.08) 0px 8px 24px, rgba(127,99,21,0.05) 0px 24px 48px",
};

const F = "'Arial', ui-sans-serif, system-ui, sans-serif";

const MOCK_RESULTS = [
  { id: 1, name: "Advocacia Silva & Associados", address: "Av. Rondon Pacheco, 2800 — Uberlândia, MG", phone: "(34) 3236-1234", website: "https://silvaadvocacia.com.br", rating: 4.5 },
  { id: 2, name: "Escritório Jurídico Mendes", address: "R. Santos Dumont, 562 — Uberlândia, MG", phone: "(34) 3214-5678", website: "https://mendeslaw.com.br", rating: 4.2 },
  { id: 3, name: "Oliveira Advogados", address: "R. Machado de Assis, 120 — Uberlândia, MG", phone: "(34) 3255-9012", website: "https://oliveiraadv.com.br", rating: 4.8 },
  { id: 4, name: "Advocacia Pereira Lima", address: "Av. Getúlio Vargas, 1500 — Uberlândia, MG", phone: "(34) 3231-3456", website: "https://pereiralima.adv.br", rating: 3.9 },
  { id: 5, name: "Costa & Ribeiro Advogados", address: "R. Bernardo Guimarães, 340 — Uberlândia, MG", phone: "(34) 3222-7890", website: null, rating: 4.1 },
  { id: 6, name: "JR Assessoria Jurídica", address: "Av. João Naves de Ávila, 1000 — Uberlândia, MG", phone: "(34) 3218-2345", website: "https://jrassessoria.com.br", rating: 4.6 },
  { id: 7, name: "Núcleo Advocacia Empresarial", address: "R. Olegário Maciel, 870 — Uberlândia, MG", phone: null, website: "https://nucleoadvocacia.com.br", rating: 4.3 },
  { id: 8, name: "Borges Advogados Associados", address: "Av. Afonso Pena, 2200 — Uberlândia, MG", phone: "(34) 3244-6789", website: "https://borgesadv.com.br", rating: 4.0 },
];

const STATS = { totalLeads: 247, messagesSent: 183, responses: 42, searches: 15 };

// ============================================================
// ICONS
// ============================================================
const I = {
  Search: ({ s = 20 }) => <svg width={s} height={s} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
  Dash: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  Users: ({ s = 20 }) => <svg width={s} height={s} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Msg: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  Gear: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Out: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Globe: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Pin: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Bld: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="2" width="16" height="20"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>,
  Ph: () => <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Ext: () => <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  Star: () => <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Chk: () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>,
  Send: ({ s = 22 }) => <svg width={s} height={s} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Bar: () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>,
  Up: () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Arr: () => <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  Ggl: () => <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>,
};

// ============================================================
// BLOCK IDENTITY
// ============================================================
function Blocks({ h = 6, g = 3 }) {
  const cols = [C.yellow, C.blockGold, C.sun500, C.sun700, C.blockOrange, C.flame, C.orange];
  return (
    <div style={{ display: "flex", gap: `${g}px` }}>
      {cols.map((c, i) => <div key={i} style={{ width: h * 1.2, height: h, background: c }} />)}
    </div>
  );
}

// ============================================================
// LOGIN
// ============================================================
function Login({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  const go = (n, e) => { setBusy(true); setTimeout(() => { onLogin({ name: n, email: e }); setBusy(false); }, 1200); };

  const fi = {
    width: "100%", padding: "14px 16px", background: C.white,
    border: `1px solid ${C.border}`, color: C.black, fontSize: "16px",
    fontWeight: "400", outline: "none", fontFamily: F, boxSizing: "border-box", borderRadius: 0,
    transition: "border-color 0.2s",
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: `linear-gradient(180deg, ${C.ivory} 0%, ${C.cream} 100%)`,
      fontFamily: F, padding: "20px",
    }}>
      <div style={{ width: "100%", maxWidth: "440px", background: C.white, boxShadow: SHADOW.golden, padding: "56px 48px", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: `linear-gradient(90deg, ${C.yellow}, ${C.sun700}, ${C.orange})` }} />

        <div style={{ marginBottom: "48px" }}>
          <Blocks h={8} g={2} />
          <h1 style={{ fontSize: "48px", fontWeight: "400", color: C.black, letterSpacing: "-2.05px", lineHeight: 1, margin: "16px 0 0" }}>
            Pinvo
          </h1>
          <p style={{ color: C.tint, fontSize: "16px", marginTop: "12px", lineHeight: 1.5 }}>
            {mode === "login" ? "Entre na sua conta" : "Crie sua conta gratuita"}
          </p>
        </div>

        <button onClick={() => go("Leonardo", "leo@gmail.com")} disabled={busy} style={{
          width: "100%", padding: "14px", background: C.cream, border: "none",
          color: C.black, fontSize: "16px", cursor: "pointer", display: "flex",
          alignItems: "center", justifyContent: "center", gap: "12px", fontFamily: F,
          transition: "background 0.15s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = C.sun300}
          onMouseLeave={e => e.currentTarget.style.background = C.cream}
        >
          <I.Ggl /> Continuar com Google
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "16px", margin: "28px 0", color: C.tint, fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
          <div style={{ flex: 1, height: "1px", background: C.border }} />ou<div style={{ flex: 1, height: "1px", background: C.border }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {mode === "signup" && <input type="text" placeholder="Nome completo" value={name} onChange={e => setName(e.target.value)} style={fi} onFocus={e => e.target.style.borderColor = C.orange} onBlur={e => e.target.style.borderColor = C.border} />}
          <input type="email" placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} style={fi} onFocus={e => e.target.style.borderColor = C.orange} onBlur={e => e.target.style.borderColor = C.border} />
          <input type="password" placeholder="Senha" value={pw} onChange={e => setPw(e.target.value)} style={fi} onFocus={e => e.target.style.borderColor = C.orange} onBlur={e => e.target.style.borderColor = C.border} />
        </div>

        <button onClick={() => go(name || "Leonardo", email || "leo@email.com")} disabled={busy} style={{
          width: "100%", padding: "14px", border: "none", background: C.black,
          color: C.white, fontSize: "16px", cursor: "pointer", marginTop: "20px",
          fontFamily: F, textTransform: "uppercase", letterSpacing: "1px",
          opacity: busy ? 0.6 : 1,
        }}>
          {busy ? "Carregando..." : mode === "login" ? "Entrar" : "Criar conta"}
        </button>

        <p style={{ textAlign: "center", marginTop: "28px", color: C.tint, fontSize: "14px" }}>
          {mode === "login" ? "Não tem conta? " : "Já tem conta? "}
          <span onClick={() => setMode(mode === "login" ? "signup" : "login")}
            style={{ color: C.orange, cursor: "pointer", borderBottom: `1px solid ${C.orange}` }}>
            {mode === "login" ? "Cadastre-se" : "Faça login"}
          </span>
        </p>
      </div>
    </div>
  );
}

// ============================================================
// SIDEBAR
// ============================================================
function Side({ page, go, user, logout }) {
  const nav = [
    { id: "dashboard", label: "DASHBOARD", icon: <I.Dash /> },
    { id: "search", label: "NOVA BUSCA", icon: <I.Search s={20} /> },
    { id: "leads", label: "MEUS LEADS", icon: <I.Users s={20} /> },
    { id: "messages", label: "MENSAGENS", icon: <I.Msg /> },
  ];
  return (
    <div style={{
      width: "260px", minHeight: "100vh", background: C.white,
      borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column",
      padding: "28px 16px", fontFamily: F,
    }}>
      <div style={{ padding: "0 12px", marginBottom: "48px" }}>
        <Blocks h={6} g={2} />
        <p style={{ fontSize: "24px", fontWeight: "400", color: C.black, letterSpacing: "-1px", lineHeight: 1, marginTop: "12px" }}>Pinvo</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2px", flex: 1 }}>
        {nav.map(n => {
          const a = page === n.id;
          return (
            <button key={n.id} onClick={() => go(n.id)} style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "12px 14px", border: "none",
              background: a ? C.cream : "transparent",
              color: a ? C.orange : C.tint,
              fontSize: "13px", letterSpacing: "0.5px",
              cursor: "pointer", width: "100%", textAlign: "left", fontFamily: F,
              transition: "all 0.15s",
            }}
              onMouseEnter={e => { if (!a) e.currentTarget.style.background = C.ivory; }}
              onMouseLeave={e => { if (!a) e.currentTarget.style.background = "transparent"; }}
            >
              {n.icon} {n.label}
            </button>
          );
        })}
      </div>

      <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: "16px" }}>
        <button onClick={() => go("settings")} style={{
          display: "flex", alignItems: "center", gap: "12px",
          padding: "12px 14px", border: "none",
          background: page === "settings" ? C.cream : "transparent",
          color: page === "settings" ? C.orange : C.tint,
          fontSize: "13px", letterSpacing: "0.5px", cursor: "pointer", width: "100%", textAlign: "left", fontFamily: F,
        }}>
          <I.Gear /> CONFIGURAÇÕES
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 14px 0", marginTop: "12px" }}>
          <div style={{
            width: "36px", height: "36px",
            background: `linear-gradient(135deg, ${C.sun700}, ${C.orange})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: C.white, fontSize: "14px", flexShrink: 0,
          }}>{(user?.name || "U")[0].toUpperCase()}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ color: C.black, fontSize: "14px", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.name}</p>
            <p style={{ color: C.tint, fontSize: "12px", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.email}</p>
          </div>
          <button onClick={logout} style={{ background: "none", border: "none", color: C.tint, cursor: "pointer", padding: "4px", display: "flex" }}>
            <I.Out />
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// STAT CARD
// ============================================================
function Stat({ icon, label, value, accent }) {
  return (
    <div style={{ background: C.white, boxShadow: SHADOW.soft, padding: "28px 24px", flex: "1 1 200px", minWidth: "200px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "3px", background: accent }} />
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", color: C.tint }}>
        {icon}
        <span style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</span>
      </div>
      <p style={{ color: C.black, fontSize: "40px", fontWeight: "400", letterSpacing: "-1.5px", lineHeight: 1, margin: 0 }}>{value}</p>
    </div>
  );
}

// ============================================================
// DASHBOARD
// ============================================================
function Dashboard({ go }) {
  return (
    <div style={{ padding: "48px", maxWidth: "1100px" }}>
      <div style={{ marginBottom: "48px" }}>
        <p style={{ color: C.tint, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>Visão geral</p>
        <h1 style={{ color: C.black, fontSize: "56px", fontWeight: "400", letterSpacing: "-2.05px", lineHeight: 0.95, margin: 0 }}>Dashboard</h1>
      </div>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "48px" }}>
        <Stat icon={<I.Users s={22} />} label="Total de Leads" value={STATS.totalLeads} accent={C.orange} />
        <Stat icon={<I.Send />} label="Mensagens" value={STATS.messagesSent} accent={C.sun700} />
        <Stat icon={<I.Bar />} label="Respostas" value={STATS.responses} accent={C.blockOrange} />
        <Stat icon={<I.Up />} label="Buscas" value={STATS.searches} accent={C.yellow} />
      </div>

      <div style={{ background: C.cream, padding: "32px" }}>
        <p style={{ color: C.tint, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Ações rápidas</p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button onClick={() => go("search")} style={{
            display: "flex", alignItems: "center", gap: "10px", padding: "14px 28px",
            background: C.black, border: "none", color: C.white, fontSize: "16px",
            cursor: "pointer", fontFamily: F, textTransform: "uppercase", letterSpacing: "0.5px",
          }}><I.Search s={18} /> Nova Busca</button>
          <button onClick={() => go("messages")} style={{
            display: "flex", alignItems: "center", gap: "10px", padding: "14px 28px",
            background: C.white, border: "none", color: C.black, fontSize: "16px",
            cursor: "pointer", fontFamily: F, textTransform: "uppercase", letterSpacing: "0.5px",
          }}><I.Msg /> Compor Mensagem</button>
        </div>
      </div>

      <div style={{ marginTop: "64px", height: "4px", background: `linear-gradient(90deg, ${C.yellow}, ${C.sun700}, ${C.orange})` }} />
    </div>
  );
}

// ============================================================
// SEARCH PAGE
// ============================================================
function SearchPage() {
  const [niche, setNiche] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sel, setSel] = useState(new Set());

  const doSearch = () => {
    if (!niche && !city) return;
    setLoading(true); setSearched(false);
    setTimeout(() => { setResults(MOCK_RESULTS); setSearched(true); setLoading(false); }, 1800);
  };

  const toggle = id => setSel(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => sel.size === results.length ? setSel(new Set()) : setSel(new Set(results.map(r => r.id)));

  const fi = {
    width: "100%", padding: "14px 16px", background: C.white,
    border: `1px solid ${C.border}`, color: C.black, fontSize: "16px",
    outline: "none", fontFamily: F, boxSizing: "border-box", borderRadius: 0,
    transition: "border-color 0.2s",
  };
  const lb = { display: "flex", alignItems: "center", gap: "6px", color: C.tint, fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" };

  return (
    <div style={{ padding: "48px", maxWidth: "1100px" }}>
      <div style={{ marginBottom: "48px" }}>
        <p style={{ color: C.tint, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>Prospecção</p>
        <h1 style={{ color: C.black, fontSize: "56px", fontWeight: "400", letterSpacing: "-2.05px", lineHeight: 0.95, margin: 0 }}>Nova Busca</h1>
      </div>

      <div style={{ background: C.white, boxShadow: SHADOW.golden, padding: "32px", marginBottom: "32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "24px" }}>
          <div>
            <label style={lb}><I.Bld /> Nicho</label>
            <input type="text" placeholder='ex: escritório de advocacia' value={niche} onChange={e => setNiche(e.target.value)} style={fi} onFocus={e => e.target.style.borderColor = C.orange} onBlur={e => e.target.style.borderColor = C.border} />
          </div>
          <div>
            <label style={lb}><I.Globe /> País</label>
            <input type="text" placeholder='ex: Brasil' value={country} onChange={e => setCountry(e.target.value)} style={fi} onFocus={e => e.target.style.borderColor = C.orange} onBlur={e => e.target.style.borderColor = C.border} />
          </div>
          <div>
            <label style={lb}><I.Pin /> Estado / Região</label>
            <input type="text" placeholder='ex: Minas Gerais' value={state} onChange={e => setState(e.target.value)} style={fi} onFocus={e => e.target.style.borderColor = C.orange} onBlur={e => e.target.style.borderColor = C.border} />
          </div>
          <div>
            <label style={lb}><I.Pin /> Cidade</label>
            <input type="text" placeholder='ex: Uberlândia' value={city} onChange={e => setCity(e.target.value)} style={fi} onFocus={e => e.target.style.borderColor = C.orange} onBlur={e => e.target.style.borderColor = C.border} />
          </div>
        </div>

        <button onClick={doSearch} disabled={loading} style={{
          display: "flex", alignItems: "center", gap: "10px", padding: "14px 32px",
          background: C.black, border: "none", color: C.white, fontSize: "16px",
          cursor: "pointer", fontFamily: F, textTransform: "uppercase", letterSpacing: "0.5px",
          opacity: loading ? 0.6 : 1,
        }}><I.Search s={18} /> {loading ? "Buscando..." : "Buscar Empresas"}</button>
      </div>

      {loading && (
        <div style={{ textAlign: "center", padding: "80px 20px", color: C.tint }}>
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
          <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "24px" }}>
            {[C.yellow, C.sun700, C.blockOrange, C.flame, C.orange].map((c, i) => (
              <div key={i} style={{ width: "12px", height: "32px", background: c, animation: `pulse 1.2s ease-in-out ${i * .15}s infinite` }} />
            ))}
          </div>
          <p style={{ fontSize: "16px" }}>Consultando Google Places API...</p>
          <p style={{ fontSize: "14px", marginTop: "4px" }}>"{niche}" em {city}{state ? `, ${state}` : ""}{country ? `, ${country}` : ""}</p>
        </div>
      )}

      {searched && !loading && (
        <div style={{ background: C.white, boxShadow: SHADOW.golden, padding: "32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "24px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <p style={{ color: C.tint, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>Resultados</p>
              <p style={{ color: C.black, fontSize: "32px", fontWeight: "400", letterSpacing: "-1px", lineHeight: 1, margin: 0 }}>{results.length} empresas</p>
              {sel.size > 0 && <p style={{ color: C.orange, fontSize: "14px", marginTop: "8px" }}>{sel.size} selecionada(s)</p>}
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={toggleAll} style={{
                padding: "12px 20px", background: C.cream, border: "none",
                color: C.black, fontSize: "14px", cursor: "pointer", fontFamily: F,
                textTransform: "uppercase", letterSpacing: "0.5px",
              }}>{sel.size === results.length ? "Desmarcar" : "Selecionar todos"}</button>
              {sel.size > 0 && (
                <button style={{
                  padding: "12px 20px", background: C.orange, border: "none",
                  color: C.white, fontSize: "14px", cursor: "pointer", fontFamily: F,
                  textTransform: "uppercase", letterSpacing: "0.5px",
                  display: "flex", alignItems: "center", gap: "8px",
                }}>Extrair Contatos <I.Arr /></button>
              )}
            </div>
          </div>

          <div style={{ height: "1px", background: C.border, marginBottom: "4px" }} />

          {results.map((b, idx) => (
            <div key={b.id} onClick={() => toggle(b.id)} style={{
              display: "flex", alignItems: "center", gap: "16px",
              padding: "20px 16px",
              background: sel.has(b.id) ? C.ivory : "transparent",
              borderBottom: idx < results.length - 1 ? `1px solid hsl(240,5.9%,92%)` : "none",
              cursor: "pointer", transition: "background 0.15s",
            }}
              onMouseEnter={e => { if (!sel.has(b.id)) e.currentTarget.style.background = "#fffdf5"; }}
              onMouseLeave={e => { if (!sel.has(b.id)) e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{
                width: "20px", height: "20px", flexShrink: 0,
                border: `2px solid ${sel.has(b.id) ? C.orange : "hsl(240,5.9%,82%)"}`,
                background: sel.has(b.id) ? C.orange : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: C.white, transition: "all 0.15s",
              }}>{sel.has(b.id) && <I.Chk />}</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  <p style={{ color: C.black, fontSize: "16px", margin: 0 }}>{b.name}</p>
                  {b.rating && <span style={{ display: "flex", alignItems: "center", gap: "3px", color: C.sun900, fontSize: "13px" }}><I.Star /> {b.rating}</span>}
                </div>
                <p style={{ color: C.tint, fontSize: "14px", margin: 0 }}>{b.address}</p>
              </div>

              <div style={{ display: "flex", gap: "20px", alignItems: "center", flexShrink: 0 }}>
                {b.phone && <span style={{ display: "flex", alignItems: "center", gap: "6px", color: C.tint, fontSize: "14px" }}><I.Ph /> {b.phone}</span>}
                {b.website && <span style={{ display: "flex", alignItems: "center", gap: "4px", color: C.orange, fontSize: "14px" }}><I.Ext /> Site</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {!searched && !loading && (
        <div style={{ textAlign: "center", padding: "100px 20px", color: C.tint }}>
          <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "24px", opacity: 0.3 }}>
            {[C.yellow, C.sun500, C.sun700, C.blockOrange, C.orange].map((c, i) => (
              <div key={i} style={{ width: "10px", height: "28px", background: c }} />
            ))}
          </div>
          <p style={{ fontSize: "16px", marginBottom: "8px" }}>Preencha os campos acima e clique em buscar</p>
          <p style={{ fontSize: "14px" }}>Os resultados aparecerão aqui com nome, endereço, telefone e site</p>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PLACEHOLDER
// ============================================================
function Placeholder({ title, sub, icon }) {
  return (
    <div style={{ padding: "48px", maxWidth: "1100px" }}>
      <p style={{ color: C.tint, fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>{sub}</p>
      <h1 style={{ color: C.black, fontSize: "56px", fontWeight: "400", letterSpacing: "-2.05px", lineHeight: 0.95, margin: "0 0 48px" }}>{title}</h1>
      <div style={{ background: C.cream, padding: "80px 40px", textAlign: "center" }}>
        <div style={{ color: C.tint, marginBottom: "16px", opacity: 0.3 }}>{icon}</div>
        <p style={{ color: C.black, fontSize: "24px" }}>Em breve</p>
        <p style={{ color: C.tint, fontSize: "14px", marginTop: "8px" }}>Essa funcionalidade será desenvolvida nas próximas fases</p>
      </div>
    </div>
  );
}

// ============================================================
// MAIN
// ============================================================
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  if (!user) return <Login onLogin={setUser} />;

  const content = () => {
    switch (page) {
      case "dashboard": return <Dashboard go={setPage} />;
      case "search": return <SearchPage />;
      case "leads": return <Placeholder title="Meus Leads" sub="Gerenciamento" icon={<I.Users s={20} />} />;
      case "messages": return <Placeholder title="Mensagens" sub="Comunicação" icon={<I.Msg />} />;
      case "settings": return <Placeholder title="Configurações" sub="Conta" icon={<I.Gear />} />;
      default: return <Dashboard go={setPage} />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.ivory, fontFamily: F, color: C.black }}>
      <Side page={page} go={setPage} user={user} logout={() => setUser(null)} />
      <div style={{ flex: 1, overflowY: "auto" }}>{content()}</div>
    </div>
  );
}
