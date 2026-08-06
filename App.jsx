import { useState } from "react";

const C = {
  gold: "#C4A882", text: "#1A1917", text2: "#5C5954", text3: "#9B9894",
  bg: "#F7F5F2", bg2: "#EEECEA", surface: "#FFFFFF", border: "#E4E2DF",
};

const WEEK = [
  { day: "SEG", num: 26, city: "SP",  cityFull: "São Paulo",  icon: "🌤", desc: "Parcialmente nublado", max: 26, min: 18, rain: 10, wind: 12 },
  { day: "TER", num: 27, city: "SP",  cityFull: "São Paulo",  icon: "⛅", desc: "Nublado",              max: 24, min: 17, rain: 30, wind: 14 },
  { day: "QUA", num: 28, city: "BSB", cityFull: "Brasília",   icon: "☀️", desc: "Ensolarado",           max: 30, min: 18, rain: 5,  wind: 10, travel: true },
  { day: "QUI", num: 29, city: "BSB", cityFull: "Brasília",   icon: "🌤", desc: "Poucas nuvens",        max: 29, min: 17, rain: 15, wind: 12 },
  { day: "SEX", num: 30, city: "BSB", cityFull: "Brasília",   icon: "⛅", desc: "Nublado",              max: 27, min: 17, rain: 25, wind: 14 },
  { day: "SÁB", num: 31, city: "SP",  cityFull: "São Paulo",  icon: "☀️", desc: "Ensolarado",           max: 28, min: 18, rain: 5,  wind: 9,  travel: true },
  { day: "DOM", num: 1,  city: "SP",  cityFull: "São Paulo",  icon: "🌤", desc: "Poucas nuvens",        max: 27, min: 18, rain: 10, wind: 11 },
];

const CITY_STYLE = {
  SP:  { bg: "#EEF2FF", color: "#3730A3", dot: "#6366F1" },
  BSB: { bg: "#FEF3E2", color: "#9B6B2A", dot: "#F59E0B" },
  RIO: { bg: "#E8F5EE", color: "#2D6A4F", dot: "#10B981" },
};

const WORKOUTS = [
  { day: "SEG", icon: "🏊", name: "Natação",    detail: "06h30 · Piscina coberta · SP",    status: "ok",     label: "Confirmado" },
  { day: "TER", icon: "🏋️", name: "Musculação", detail: "07h00 · Personal · SP",            status: "ok",     label: "Confirmado" },
  { day: "QUA", icon: "✈️", name: "Voo manhã",  detail: "Treino ajustado para tarde · BSB", status: "travel", label: "Voo 07h15"  },
  { day: "QUI", icon: "🏊", name: "Natação",    detail: "07h00 · Piscina coberta · BSB",    status: "ok",     label: "Sugerido"   },
  { day: "SEX", icon: "🏋️", name: "Musculação", detail: "07h00 · Academia hotel · BSB",     status: "ok",     label: "Sugerido"   },
  { day: "SÁB", icon: "🧘", name: "Yoga",       detail: "08h00 · Studio · SP",             status: "ok",     label: "Sugerido"   },
  { day: "DOM", icon: "😴", name: "Descanso",   detail: "Recuperação",                     status: "rest",   label: "Descanso"   },
];

const STATUS_STYLE = {
  ok:     { bg: "#E8F5EE", color: "#2D6A4F" },
  travel: { bg: "#E8F4FD", color: "#1A5276" },
  rest:   { bg: "#EEECEA", color: "#9B9894" },
};

function getLook(max) {
  if (max >= 28) return { pieces: ["Blazer leve bege", "Calça wide off-white", "Sandália nude", "Bolsa palha"], tip: "Tecidos leves" };
  if (max >= 22) return { pieces: ["Blazer preto", "Calça wide off-white", "Scarpin nude", "Brinco argola"], tip: "Ideal para o clima" };
  return { pieces: ["Trench coat camel", "Blusa de malha off-white", "Calça preta", "Bota de couro"], tip: "Agasalhe-se!" };
}

function lookLabel(max) {
  if (max >= 28) return "Leve";
  if (max >= 22) return "Médio";
  return "Agasalho";
}
function lookStyle(max) {
  if (max >= 28) return { bg: "#FCE8E3", color: "#9B3622" };
  if (max >= 22) return { bg: "#E8F5EE", color: "#2D6A4F" };
  return { bg: "#E8F4FD", color: "#1A5276" };
}

// ── small helpers ──────────────────────────────────────────────
function Dot({ color, size = 7 }) {
  return <div style={{ width: size, height: size, borderRadius: "50%", background: color, flexShrink: 0 }} />;
}

function Badge({ bg, color, children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 20, background: bg, color, whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
}

function Tag({ bg, color, children }) {
  return (
    <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 20, fontWeight: 500, background: bg, color }}>
      {children}
    </span>
  );
}

function SectionLabel({ children, mt = 0 }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: C.text3, marginBottom: 8, marginTop: mt }}>
      {children}
    </div>
  );
}

function Card({ children, onClick, style = {} }) {
  return (
    <div onClick={onClick} style={{ background: C.surface, borderRadius: 14, padding: "13px 15px", marginBottom: 8, border: `1px solid ${C.border}`, cursor: onClick ? "pointer" : "default", ...style }}>
      {children}
    </div>
  );
}

function Btn({ bg, color, children, onClick }) {
  return (
    <button onClick={onClick} style={{ width: "100%", padding: 13, borderRadius: 10, border: "none", fontFamily: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer", marginTop: 8, background: bg, color, display: "block" }}>
      {children}
    </button>
  );
}

function DetailRow({ icon, label, value }) {
  return (
    <div style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
      <div style={{ fontSize: 15, minWidth: 20, textAlign: "center", marginTop: 1 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase", color: C.text3, marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>{value}</div>
      </div>
    </div>
  );
}

function Bullets({ items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {items.map((item, i) => (
        <div key={i} style={{ fontSize: 12, color: C.text2, paddingLeft: 13, position: "relative", lineHeight: 1.4 }}>
          <span style={{ position: "absolute", left: 1, color: C.gold, fontSize: 15, lineHeight: 1.1 }}>·</span>
          {item}
        </div>
      ))}
    </div>
  );
}

function PersonChip({ name, bullets }) {
  return (
    <div style={{ background: C.bg, borderRadius: 10, padding: "10px 12px", border: `1px solid ${C.border}`, marginTop: 8 }}>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 5 }}>{name}</div>
      <Bullets items={bullets} />
    </div>
  );
}

function EventCard({ name, time, color, tags, onClick }) {
  const lineColor = { work: "#2D6A4F", personal: "#8B7355", travel: "#1A5276" }[color] || C.gold;
  return (
    <div onClick={onClick} style={{ background: C.surface, borderRadius: 13, marginBottom: 7, border: `1px solid ${C.border}`, overflow: "hidden", cursor: onClick ? "pointer" : "default" }}>
      <div style={{ display: "flex" }}>
        <div style={{ width: 3, background: lineColor, flexShrink: 0 }} />
        <div style={{ padding: "11px 13px", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 3 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.text, flex: 1, marginRight: 8, lineHeight: 1.3 }}>{name}</div>
            <div style={{ fontSize: 11, color: C.text3, whiteSpace: "nowrap" }}>{time}</div>
          </div>
          {tags && <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 4 }}>{tags}</div>}
        </div>
      </div>
    </div>
  );
}

function NavIcon({ id, active }) {
  const c = active ? C.text : C.text3;
  if (id === "home") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
  if (id === "agenda") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
  if (id === "closet") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H7v10a2 2 0 002 2h6a2 2 0 002-2V10h3.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z"/></svg>;
  if (id === "listas") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>;
  if (id === "todos") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>;
  return null;
}

// ── WEATHER ─────────────────────────────────────────────────────
function WeekStrip({ sel, onSel }) {
  return (
    <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}` }}>
      {/* Legend */}
      <div style={{ display: "flex", gap: 10, padding: "9px 14px 6px" }}>
        {[["SP", "São Paulo"], ["BSB", "Brasília"]].map(([key, label]) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Dot color={CITY_STYLE[key].dot} />
            <span style={{ fontSize: 11, color: C.text2, fontWeight: 500 }}>{label}</span>
          </div>
        ))}
        <div style={{ fontSize: 11, color: C.text3, marginLeft: 4 }}>· toque para ver detalhes</div>
      </div>

      {/* Day pills */}
      <div style={{ display: "flex", padding: "0 8px 10px", gap: 3 }}>
        {WEEK.map((d, i) => {
          const cs = CITY_STYLE[d.city];
          const active = sel === i;
          return (
            <button key={i} onClick={() => onSel(i)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "7px 2px 8px", borderRadius: 11, border: "none", background: active ? C.text : "transparent", cursor: "pointer" }}>
              <Dot color={active ? "rgba(255,255,255,0.55)" : cs.dot} size={6} />
              <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.4, textTransform: "uppercase", color: active ? "rgba(255,255,255,0.65)" : C.text3 }}>{d.day}</span>
              <span style={{ fontSize: 13 }}>{d.icon}</span>
              <span style={{ fontFamily: "Georgia,serif", fontSize: 17, fontWeight: 500, color: active ? "#fff" : C.text, lineHeight: 1 }}>{d.num}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: active ? "rgba(255,255,255,0.85)" : C.text }}>{d.max}°</span>
              {d.rain >= 40 && <span style={{ fontSize: 9, color: active ? "rgba(255,255,255,0.7)" : "#1A5276" }}>💧</span>}
              {d.travel && <span style={{ fontSize: 9 }}>✈</span>}
            </button>
          );
        })}
      </div>

      {/* Selected day bar */}
      {(() => {
        const d = WEEK[sel];
        const cs = CITY_STYLE[d.city];
        return (
          <div style={{ margin: "0 12px 10px", padding: "7px 12px", borderRadius: 10, background: cs.bg, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Dot color={cs.dot} />
              <span style={{ fontSize: 12, fontWeight: 600, color: cs.color }}>{d.cityFull} · {d.day} {d.num}/05</span>
            </div>
            <span style={{ fontSize: 12, color: cs.color }}>{d.icon} {d.max}° · {d.desc}</span>
          </div>
        );
      })()}
    </div>
  );
}

function WeatherCard({ d }) {
  const ls = lookStyle(d.max);
  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <Badge bg={CITY_STYLE[d.city].bg} color={CITY_STYLE[d.city].color}>{d.cityFull}</Badge>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 6 }}>
            <span style={{ fontFamily: "Georgia,serif", fontSize: 36, fontWeight: 400, color: C.text, lineHeight: 1 }}>{d.max}°</span>
            <span style={{ fontSize: 13, color: C.text3 }}>/ {d.min}°</span>
          </div>
          <div style={{ fontSize: 12, color: C.text2, marginTop: 2 }}>{d.desc}</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 30 }}>{d.icon}</div>
        </div>
      </div>
      <div style={{ display: "flex", borderRadius: 10, overflow: "hidden", background: C.bg }}>
        {[
          { icon: "💧", label: "Chuva", val: `${d.rain}%` },
          { icon: "💨", label: "Vento", val: `${d.wind}km/h` },
          { icon: "👗", label: "Look",  val: lookLabel(d.max) },
        ].map((st, i) => (
          <div key={i} style={{ flex: 1, padding: "8px 4px", textAlign: "center", borderRight: i < 2 ? `1px solid ${C.border}` : "none" }}>
            <div style={{ fontSize: 13, marginBottom: 2 }}>{st.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: i === 2 ? ls.color : C.text }}>{st.val}</div>
            <div style={{ fontSize: 10, color: C.text3 }}>{st.label}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ── SCREENS ─────────────────────────────────────────────────────
function HomeScreen({ selDay, onSelDay, onOpenModal, setScreen }) {
  const today = WEEK[0];
  const look = getLook(today.max);
  const [conf, setConf] = useState([true, true, false, false, false, false, false]);
  const [todos, setTodos] = useState([
    { id: 1, text: "Confirmar presença Board Meeting", done: false, urgent: true,  date: "Hoje"  },
    { id: 2, text: "Avisar Márcia — viagem Brasília",  done: false, urgent: true,  date: "Hoje"  },
    { id: 3, text: "Arrumar mala Brasília",            done: false, urgent: false, date: "Ter 27" },
  ]);

  return (
    <>
      <WeekStrip sel={selDay} onSel={onSelDay} />
      <div style={{ padding: "14px 15px 0" }}>

        <SectionLabel>Clima — {WEEK[selDay].day} {WEEK[selDay].num}/05</SectionLabel>
        <WeatherCard d={WEEK[selDay]} />

        <SectionLabel mt={6}>Atenção</SectionLabel>
        {[
          { icon: "👗", bg: "#FEF3E2", title: "Dress code: Black Tie", sub: "Jantar IMS · Qui 29/05 · Brasília", badgeBg: "#FEF3E2", badgeColor: "#9B6B2A", badgeText: "Qui", modal: "dress" },
          { icon: "📩", bg: "#FCE8E3", title: "RSVP pendente", sub: "Board Meeting Q2 · confirmar hoje", badgeBg: C.text, badgeColor: "#fff", badgeText: "Urgente", modal: "rsvp" },
          { icon: "🐕", bg: "#E8F4FD", title: "Viagem · Brasília detectada", sub: "Qua 28 → Sex 30 · Avisar Márcia?", badgeBg: "#E8F4FD", badgeColor: "#1A5276", badgeText: "Avisar", modal: "dogs" },
        ].map((a, i) => (
          <div key={i} onClick={() => onOpenModal(a.modal)} style={{ background: C.surface, borderRadius: 14, padding: "11px 13px", marginBottom: 8, border: `1px solid ${C.border}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 11 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: a.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>{a.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.text, marginBottom: 1 }}>{a.title}</div>
              <div style={{ fontSize: 11, color: C.text3 }}>{a.sub}</div>
            </div>
            <Badge bg={a.badgeBg} color={a.badgeColor}>{a.badgeText}</Badge>
          </div>
        ))}

        <SectionLabel mt={4}>Hoje — Segunda, 26 mai</SectionLabel>
        <EventCard name="Board Meeting Q2 — Resultados" time="09:00–11:00" color="work" onClick={() => onOpenModal("board")}
          tags={[<Tag key="a" bg={C.bg2} color={C.text2}>📎 2 anexos</Tag>, <Tag key="b" bg="#EEF2FF" color="#3730A3">👥 6</Tag>, <Tag key="c" bg="#FEF3E2" color="#9B6B2A">⚠ RSVP</Tag>]} />
        <EventCard name="Almoço com Marina Machado" time="13:00–14:30" color="personal" onClick={() => onOpenModal("almo")}
          tags={[<Tag key="a" bg="#EEF2FF" color="#3730A3">👥 1 pessoa</Tag>]} />
        <EventCard name="Call: Projeto Sustentabilidade" time="16:00–17:00" color="work"
          tags={[<Tag key="a" bg="#EEF2FF" color="#3730A3">👥 4 pessoas</Tag>]} />

        <SectionLabel mt={4}>Look sugerido — {today.icon} {today.max}°C · {today.cityFull}</SectionLabel>
        <Card onClick={() => setScreen("closet")} style={{ display: "flex", gap: 13 }}>
          <div style={{ width: 64, height: 82, borderRadius: 10, background: C.bg2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, border: `1px solid ${C.border}` }}>👔</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, color: C.text3, marginBottom: 5 }}>Board Meeting → Almoço · {look.tip}</div>
            {look.pieces.map((p, i) => (
              <div key={i} style={{ fontSize: 12, color: C.text, display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                <Dot color={C.gold} size={4} />{p}
              </div>
            ))}
            <div style={{ fontSize: 11, color: C.text3, marginTop: 4 }}>{today.icon} {today.max}°C · {today.desc}</div>
          </div>
        </Card>

        <SectionLabel mt={4}>Treinos da semana</SectionLabel>
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden", marginBottom: 8 }}>
          <div style={{ padding: "11px 14px 10px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "Georgia,serif", fontSize: 15, fontWeight: 500 }}>Grade da semana</div>
              <div style={{ fontSize: 11, color: C.text3, marginTop: 1 }}>Agenda + clima de cada cidade</div>
            </div>
            <button style={{ fontSize: 11, fontWeight: 600, padding: "5px 12px", borderRadius: 20, background: C.text, color: "#fff", border: "none", cursor: "pointer" }}>Confirmar</button>
          </div>
          {WORKOUTS.map((w, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", padding: "9px 14px", borderBottom: i < WORKOUTS.length - 1 ? `1px solid ${C.border}` : "none", gap: 10 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.text3, textTransform: "uppercase", minWidth: 26 }}>{w.day}</div>
              <div style={{ fontSize: 16, minWidth: 22, textAlign: "center" }}>{w.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: C.text }}>{w.name}</div>
                <div style={{ fontSize: 10, color: C.text3 }}>{w.detail}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <Badge bg={STATUS_STYLE[w.status].bg} color={STATUS_STYLE[w.status].color}>{w.label}</Badge>
                {w.status !== "rest" && (
                  <button onClick={() => setConf(cf => cf.map((v, idx) => idx === i ? !v : v))}
                    style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${conf[i] ? C.text : C.border}`, background: conf[i] ? C.text : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {conf[i] && <span style={{ color: "#fff", fontSize: 9, fontWeight: 800 }}>✓</span>}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <SectionLabel mt={4}>To-dos prioritários</SectionLabel>
        {todos.map(t => (
          <div key={t.id} onClick={() => setTodos(ts => ts.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}
            style={{ background: C.surface, borderRadius: 10, padding: "10px 13px", display: "flex", alignItems: "center", gap: 11, marginBottom: 5, border: `1px solid ${C.border}`, cursor: "pointer" }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${t.done ? C.text : C.border}`, background: t.done ? C.text : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {t.done && <span style={{ color: "#fff", fontSize: 9, fontWeight: 800 }}>✓</span>}
            </div>
            <div style={{ flex: 1, fontSize: 13, color: t.done ? C.text3 : C.text, textDecoration: t.done ? "line-through" : "none" }}>{t.text}</div>
            <div style={{ fontSize: 11, color: t.urgent && !t.done ? "#C0392B" : C.text3, fontWeight: t.urgent ? 600 : 400 }}>{t.date}</div>
          </div>
        ))}
        <div style={{ height: 90 }} />
      </div>
    </>
  );
}

function AgendaScreen({ onOpenModal }) {
  const days = [
    { label: "Segunda · 26", city: "SP", events: [
      { name: "Board Meeting Q2", time: "09:00", color: "work", modal: "board", tags: [<Tag key="a" bg="#EEF2FF" color="#3730A3">👥 6</Tag>, <Tag key="b" bg="#FEF3E2" color="#9B6B2A">⚠ RSVP</Tag>] },
      { name: "Almoço Marina Machado", time: "13:00", color: "personal", modal: "almo" },
    ]},
    { label: "Terça · 27", city: "SP", events: [
      { name: "Reunião Comitê ESG", time: "10:00", color: "work", tags: [<Tag key="a" bg={C.bg2} color={C.text2}>📎 1 anexo</Tag>, <Tag key="b" bg="#EEF2FF" color="#3730A3">👥 8</Tag>] },
    ]},
    { label: "Quarta · 28", city: "BSB", events: [
      { name: "✈ Voo SP → Brasília", time: "07:15", color: "travel", tags: [<Tag key="a" bg="#E8F4FD" color="#1A5276">🐕 Avisar Márcia</Tag>] },
      { name: "Reunião Ministério — Pauta Clima", time: "14:00", color: "work", tags: [<Tag key="a" bg="#EEF2FF" color="#3730A3">👥 5</Tag>] },
    ]},
    { label: "Quinta · 29", city: "BSB", events: [
      { name: "Jantar — Instituto Moreira Salles", time: "20:00", color: "personal", modal: "dress", tags: [<Tag key="a" bg="#FCE8E3" color="#9B3622">👗 Black Tie</Tag>] },
    ]},
  ];
  return (
    <div style={{ padding: "14px 15px 90px" }}>
      <SectionLabel>Semana 26/05 – 01/06</SectionLabel>
      {days.map((sec, i) => {
        const cs = CITY_STYLE[sec.city];
        return (
          <div key={i} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 7 }}>
              <div style={{ fontFamily: "Georgia,serif", fontSize: 15, fontWeight: 500, color: C.text2 }}>{sec.label}</div>
              <Badge bg={cs.bg} color={cs.color}>{sec.city === "SP" ? "São Paulo" : "Brasília"}</Badge>
            </div>
            {sec.events.map((ev, j) => (
              <EventCard key={j} name={ev.name} time={ev.time} color={ev.color} tags={ev.tags} onClick={ev.modal ? () => onOpenModal(ev.modal) : undefined} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function ClosetScreen({ showToast }) {
  const [tab, setTab] = useState("inv");
  const items = [["🧥","Blazer preto"],["👔","Camisa branca"],["👖","Calça wide off"],["👗","Vestido midi"],["👠","Scarpin nude"],["👜","Bolsa camel"],["🥿","Sandália nude"],["🧣","Casaco camel"]];
  const looks = [
    { emoji: "✨", event: "Reunião formal · SP · 24°C", pieces: ["Blazer preto + Calça wide off", "Scarpin nude · Bolsa camel"] },
    { emoji: "🌿", event: "Almoço casual · SP · 27°C", pieces: ["Camisa branca + Vestido midi", "Sandália bege"] },
    { emoji: "🌙", event: "Jantar · RJ · 26°C", pieces: ["Vestido midi + Casaco camel", "Bota de couro"] },
  ];
  return (
    <div>
      <div style={{ display: "flex", padding: "11px 15px 0", gap: 5, background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        {[["inv","Inventário"],["looks","Looks"],["mala","Mala"]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{ padding: "7px 13px", border: "none", background: "none", fontFamily: "inherit", fontSize: 12, fontWeight: 500, color: tab === key ? C.text : C.text3, borderBottom: tab === key ? `2px solid ${C.text}` : "2px solid transparent", cursor: "pointer", marginBottom: -1, borderRadius: "9px 9px 0 0" }}>
            {label}
          </button>
        ))}
      </div>
      {tab === "inv" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 7, padding: 14 }}>
          {items.map(([emoji, label], i) => (
            <div key={i} onClick={() => showToast(`Peça: ${label}`)} style={{ aspectRatio: "3/4", borderRadius: 10, background: C.bg2, border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", overflow: "hidden", cursor: "pointer", position: "relative" }}>
              <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-60%)", fontSize: 32 }}>{emoji}</span>
              <div style={{ width: "100%", background: "rgba(255,255,255,0.92)", padding: "5px 7px", fontSize: 10, fontWeight: 600, color: C.text, textAlign: "center" }}>{label}</div>
            </div>
          ))}
          <div onClick={() => showToast("Abrindo câmera...")} style={{ aspectRatio: "3/4", borderRadius: 10, border: `2px dashed ${C.border}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5, cursor: "pointer" }}>
            <span style={{ fontSize: 22, color: C.text3 }}>📷</span>
            <span style={{ fontSize: 10, color: C.text3, fontWeight: 600 }}>Adicionar</span>
          </div>
        </div>
      )}
      {tab === "looks" && (
        <div style={{ padding: "13px 14px 90px" }}>
          {looks.map((lk, i) => (
            <Card key={i} style={{ display: "flex", gap: 12, marginBottom: 9 }}>
              <div style={{ width: 64, height: 80, borderRadius: 10, background: C.bg2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{lk.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, color: C.text3, marginBottom: 4 }}>{lk.event}</div>
                {lk.pieces.map((p, j) => (
                  <div key={j} style={{ fontSize: 12, color: C.text, display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                    <Dot color={C.gold} size={4} />{p}
                  </div>
                ))}
                <div style={{ fontSize: 11, color: "#E74C3C", marginTop: 4 }}>❤️ Aprovado</div>
              </div>
            </Card>
          ))}
        </div>
      )}
      {tab === "mala" && (
        <div style={{ textAlign: "center", padding: "44px 28px", color: C.text3 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🧳</div>
          <div style={{ fontFamily: "Georgia,serif", fontSize: 18, color: C.text2, marginBottom: 7 }}>Sugestão de mala</div>
          <div style={{ fontSize: 12, lineHeight: 1.6 }}>Disponível após 3 meses de uso.<br />O app aprenderá suas preferências<br />e sugerirá a mala para cada viagem.</div>
        </div>
      )}
    </div>
  );
}

function ListasScreen({ showToast }) {
  const [checks, setChecks] = useState([true, true, false, false, false, false]);
  const items = ["Avisar Márcia sobre os cachorros","Confirmar hotel","Programar treino","Arrumar mala","Check-in online","Separar documentos"];
  return (
    <div style={{ padding: "14px 15px 90px" }}>
      <SectionLabel>Em andamento</SectionLabel>
      <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden", marginBottom: 10 }}>
        <div style={{ padding: "12px 14px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "Georgia,serif", fontSize: 15, fontWeight: 500 }}>✈ Viagem Brasília · 28/05</div>
            <div style={{ fontSize: 11, color: C.text3, marginTop: 1 }}>☀️ 30°C · Leve e respirável</div>
          </div>
          <span style={{ fontSize: 12, color: C.text3, fontWeight: 500 }}>{checks.filter(Boolean).length} / 6</span>
        </div>
        {items.map((item, i) => (
          <div key={i} onClick={() => setChecks(cs => cs.map((c, idx) => idx === i ? !c : c))}
            style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 14px", borderBottom: i < 5 ? `1px solid ${C.border}` : "none", cursor: "pointer" }}>
            <div style={{ width: 19, height: 19, borderRadius: 5, border: `2px solid ${checks[i] ? C.text : C.border}`, background: checks[i] ? C.text : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {checks[i] && <span style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}>✓</span>}
            </div>
            <div style={{ fontSize: 13, color: checks[i] ? C.text3 : C.text, textDecoration: checks[i] ? "line-through" : "none" }}>{item}</div>
          </div>
        ))}
      </div>
      <SectionLabel>Templates</SectionLabel>
      {[["✈ Nova viagem","6 itens base"],["🏠 Evento em casa","5 itens base"]].map(([title, sub], i) => (
        <div key={i} onClick={() => showToast("Novo checklist criado!")} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, marginBottom: 7, cursor: "pointer" }}>
          <div style={{ padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "Georgia,serif", fontSize: 15, fontWeight: 500 }}>{title}</div>
              <div style={{ fontSize: 11, color: C.text3, marginTop: 1 }}>{sub} · personalizável</div>
            </div>
            <span style={{ fontSize: 20, color: C.text3 }}>+</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function TodosScreen() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Confirmar presença Board Meeting", done: false, urgent: true,  date: "Hoje"   },
    { id: 2, text: "Avisar Márcia — viagem Brasília",  done: false, urgent: true,  date: "Hoje"   },
    { id: 3, text: "Arrumar mala Brasília",            done: false, urgent: false, date: "Ter 27" },
    { id: 4, text: "Marcar dermatologista",            done: false, urgent: false, date: "Jun"    },
    { id: 5, text: "Agendar check-up anual",           done: false, urgent: false, date: "Jun"    },
    { id: 6, text: "Comprar vinho jantar sexta",       done: true,  urgent: false, date: "✓"      },
  ]);
  const toggle = (id) => setTodos(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const groups = [
    { label: "Esta semana",       items: todos.filter(t => t.urgent && !t.done) },
    { label: "Próximas semanas",  items: todos.filter(t => !t.urgent && !t.done) },
    { label: "Concluídos",        items: todos.filter(t => t.done) },
  ];
  return (
    <div style={{ padding: "14px 15px 90px" }}>
      {groups.map(({ label, items }) => items.length > 0 && (
        <div key={label} style={{ marginBottom: 6 }}>
          <SectionLabel mt={4}>{label}</SectionLabel>
          {items.map(t => (
            <div key={t.id} onClick={() => toggle(t.id)}
              style={{ background: C.surface, borderRadius: 10, padding: "10px 13px", display: "flex", alignItems: "center", gap: 11, marginBottom: 5, border: `1px solid ${C.border}`, cursor: "pointer" }}>
              <div style={{ width: 19, height: 19, borderRadius: "50%", border: `2px solid ${t.done ? C.text : C.border}`, background: t.done ? C.text : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {t.done && <span style={{ color: "#fff", fontSize: 9, fontWeight: 800 }}>✓</span>}
              </div>
              <div style={{ flex: 1, fontSize: 13, color: t.done ? C.text3 : C.text, textDecoration: t.done ? "line-through" : "none" }}>{t.text}</div>
              <div style={{ fontSize: 11, color: t.urgent && !t.done ? "#C0392B" : C.text3, fontWeight: t.urgent ? 600 : 400 }}>{t.date}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ── MODALS ──────────────────────────────────────────────────────
function ModalContent({ id, showToast, setScreen, setModal }) {
  const today = WEEK[0];
  if (id === "board") return (
    <>
      <DetailRow icon="🕘" label="Horário" value="Segunda, 26/05 · 09h00–11h00" />
      <DetailRow icon="📍" label="Local" value="Sede — Sala Conselho, 12º andar" />
      <DetailRow icon="🌡" label="Clima" value={`${today.icon} ${today.max}°C · ${today.desc} · ${today.cityFull}`} />
      <DetailRow icon="📎" label="Anexos" value="Resultados_Q2_2025.pdf · Projeções_2H.pptx" />
      <DetailRow icon="👥" label="Participantes" value={<>
        <PersonChip name="Ricardo Almeida · CEO" bullets={["CEO há 8 anos, foco em expansão ESG","Publicou artigo sobre impacto climático","Questiona projeções conservadoras"]} />
        <PersonChip name="Ana Paula Costa · CFO" bullets={["CFO desde 2021, ex-Goldman Sachs Brasil","Foco em eficiência de capital no 2H","Prefere dados consolidados"]} />
      </>} />
      <Btn bg={C.text} color="#fff" onClick={() => showToast("Rascunho gerado! Revise e envie.")}>✉ Gerar e-mail de confirmação</Btn>
      <Btn bg={C.bg2} color={C.text} onClick={() => showToast("Aprofundando tema...")}>🔍 Aprofundar tema</Btn>
    </>
  );
  if (id === "dress") return (
    <>
      <DetailRow icon="👗" label="Dress Code" value="Black Tie — traje longo obrigatório" />
      <DetailRow icon="🕗" label="Horário" value="Quinta, 29/05 · 20h00 · Brasília" />
      <DetailRow icon="🌡" label="Clima na noite" value={`${WEEK[3].icon} ${WEEK[3].max}°C · Casaco leve recomendado`} />
      <DetailRow icon="✨" label="Look sugerido" value="Vestido longo preto · Sandália metalizada · Clutch dourada · Casaco leve" />
      <Btn bg={C.gold} color={C.text} onClick={() => { setScreen("closet"); setModal(null); }}>👗 Ver closet para este look</Btn>
      <Btn bg={C.bg2} color={C.text} onClick={() => showToast("Rascunho gerado!")}>✉ Confirmar presença</Btn>
    </>
  );
  if (id === "rsvp") return (
    <>
      <DetailRow icon="⚠️" label="Prazo" value="Confirmação necessária até hoje" />
      <DetailRow icon="📅" label="Evento" value="Board Meeting Q2 · Seg 26/05 · 09h00" />
      <Btn bg={C.text} color="#fff" onClick={() => showToast("Rascunho gerado!")}>✉ Gerar e-mail de confirmação</Btn>
      <Btn bg={C.bg2} color={C.text} onClick={() => setModal(null)}>Lembrar mais tarde</Btn>
    </>
  );
  if (id === "dogs") return (
    <>
      <DetailRow icon="✈" label="Ausência" value="Qua 28/05 → Sex 30/05 · Brasília" />
      <DetailRow icon="🌡" label="Clima em Brasília" value="☀️ 30°C · Ensolarado · Roupas leves" />
      <DetailRow icon="💬" label="Rascunho para Márcia" value={
        <div style={{ background: C.bg2, padding: 10, borderRadius: 8, marginTop: 4, fontStyle: "italic", fontSize: 13, lineHeight: 1.5 }}>
          "Oi Márcia! Vou viajar para Brasília na quarta (28/05) e volto na sexta à noite. Você consegue ficar com os cachorros esses dias?"
        </div>
      } />
      <Btn bg={C.text} color="#fff" onClick={() => showToast("Mensagem copiada!")}>📋 Copiar mensagem para Márcia</Btn>
      <Btn bg={C.bg2} color={C.text} onClick={() => setModal(null)}>Já resolvi</Btn>
    </>
  );
  if (id === "almo") return (
    <>
      <DetailRow icon="🕐" label="Horário" value="Segunda, 26/05 · 13h00–14h30" />
      <DetailRow icon="🌡" label="Clima" value="🌤 25°C · Ótimo para terraço ou externo" />
      <DetailRow icon="👤" label="Perfil" value={
        <PersonChip name="Marina Machado" bullets={["Diretora de Sustentabilidade · Votorantim","Fellow do WEF · palestrante em clima","Conexão: ESG e mercado de carbono"]} />
      } />
    </>
  );
  return null;
}

const MODAL_TITLES = { board: "Board Meeting Q2", dress: "Jantar IMS · Black Tie", rsvp: "RSVP Pendente", dogs: "🐕 Viagem detectada", almo: "Almoço com Marina Machado" };

// ── APP ROOT ─────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [modal, setModal]   = useState(null);
  const [toast, setToast]   = useState(null);
  const [selDay, setSelDay] = useState(0);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const navItems = [
    { id: "home",   label: "Início"  },
    { id: "agenda", label: "Agenda"  },
    { id: "closet", label: "Closet"  },
    { id: "listas", label: "Listas"  },
    { id: "todos",  label: "To-dos"  },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans',system-ui,sans-serif", background: C.bg, maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>

      {/* HEADER */}
      <div style={{ background: C.surface, padding: "13px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
        <div style={{ fontFamily: "Georgia,serif", fontSize: 24, fontWeight: 500, color: C.text }}>
          Minha <span style={{ color: C.gold }}>Semana</span>
        </div>
        <button onClick={() => setModal("dogs")} style={{ width: 34, height: 34, borderRadius: "50%", background: C.bg2, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
      </div>

      {/* CONTENT */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        {screen === "home"   && <HomeScreen selDay={selDay} onSelDay={setSelDay} onOpenModal={setModal} setScreen={setScreen} />}
        {screen === "agenda" && <AgendaScreen onOpenModal={setModal} />}
        {screen === "closet" && <ClosetScreen showToast={showToast} />}
        {screen === "listas" && <ListasScreen showToast={showToast} />}
        {screen === "todos"  && <TodosScreen />}
      </div>

      {/* FAB */}
      <button onClick={() => showToast("Adicionar evento, to-do ou peça ao closet")}
        style={{ position: "fixed", bottom: 68, right: 18, width: 50, height: 50, borderRadius: "50%", background: C.text, color: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 18px rgba(0,0,0,0.22)", fontSize: 22, zIndex: 100 }}>
        +
      </button>

      {/* BOTTOM NAV */}
      <nav style={{ background: C.surface, borderTop: `1px solid ${C.border}`, display: "flex", flexShrink: 0 }}>
        {navItems.map(({ id, label }) => (
          <button key={id} onClick={() => setScreen(id)}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 4px 8px", cursor: "pointer", border: "none", background: "none", gap: 3 }}>
            <NavIcon id={id} active={screen === id} />
            <span style={{ fontSize: 10, fontWeight: 500, color: screen === id ? C.text : C.text3 }}>{label}</span>
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: C.gold, opacity: screen === id ? 1 : 0 }} />
          </button>
        ))}
      </nav>

      {/* MODAL */}
      {modal && MODAL_TITLES[modal] && (
        <div onClick={(e) => e.target === e.currentTarget && setModal(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.48)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: C.surface, borderRadius: "18px 18px 0 0", width: "100%", maxWidth: 430, margin: "0 auto", maxHeight: "88vh", overflowY: "auto" }}>
            <div style={{ width: 34, height: 4, borderRadius: 2, background: C.border, margin: "11px auto 0" }} />
            <div style={{ padding: "13px 18px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "Georgia,serif", fontSize: 18, fontWeight: 500 }}>{MODAL_TITLES[modal]}</div>
              <button onClick={() => setModal(null)} style={{ width: 28, height: 28, borderRadius: "50%", background: C.bg2, border: "none", cursor: "pointer", fontSize: 13, color: C.text2 }}>✕</button>
            </div>
            <div style={{ padding: "11px 18px 30px" }}>
              <ModalContent id={modal} showToast={showToast} setScreen={setScreen} setModal={setModal} />
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div style={{ position: "fixed", bottom: 76, left: "50%", transform: "translateX(-50%)", background: C.text, color: "#fff", padding: "9px 18px", borderRadius: 20, fontSize: 12, zIndex: 999, whiteSpace: "nowrap", boxShadow: "0 4px 14px rgba(0,0,0,0.28)" }}>
          {toast}
        </div>
      )}
    </div>
  );
}
