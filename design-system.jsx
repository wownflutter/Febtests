import React, { useState } from "react";

// ── Tokens ────────────────────────────────────────────────────────────────────
const tokens = {
  colors: {
    accent: [
      { name: "Blue",   hex: "#58a6ff" },
      { name: "Green",  hex: "#3fb950" },
      { name: "Red",    hex: "#f85149" },
      { name: "Yellow", hex: "#d29922" },
      { name: "Purple", hex: "#bc8cff" },
      { name: "Orange", hex: "#f78166" },
    ],
    surface: [
      { name: "Inset",   hex: "#010409" },
      { name: "Base",    hex: "#0d1117" },
      { name: "Surface", hex: "#161b22" },
      { name: "Border",  hex: "#30363d" },
      { name: "Muted",   hex: "#8b949e" },
      { name: "Primary", hex: "#e6edf3" },
    ],
  },
  spacing: [
    { px: 4,  label: "xs",  use: "tight gap" },
    { px: 8,  label: "sm",  use: "icon gap" },
    { px: 12, label: "md",  use: "list gap" },
    { px: 16, label: "lg",  use: "element gap" },
    { px: 24, label: "xl",  use: "section padding" },
    { px: 32, label: "2xl", use: "card padding" },
    { px: 48, label: "3xl", use: "page padding" },
    { px: 64, label: "4xl", use: "between sections" },
  ],
};

// ── Styles (inline) ───────────────────────────────────────────────────────────
const css = {
  layout:   { display: "flex", minHeight: "100vh", background: "#0d1117", color: "#e6edf3", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: 14 },
  sidebar:  { width: 220, flexShrink: 0, background: "#161b22", borderRight: "1px solid #30363d", padding: "24px 0", position: "sticky", top: 0, height: "100vh", overflowY: "auto" },
  logo:     { fontSize: "1rem", fontWeight: 700, padding: "0 20px 20px", borderBottom: "1px solid #30363d", letterSpacing: "0.02em" },
  navGroup: { fontSize: "0.7rem", fontWeight: 600, color: "#6e7681", letterSpacing: "0.08em", textTransform: "uppercase", padding: "12px 20px 4px" },
  navLink:  { display: "block", padding: "6px 20px", color: "#8b949e", textDecoration: "none", fontSize: "0.875rem", cursor: "pointer" },
  main:     { flex: 1, padding: "48px 56px", maxWidth: 860 },
  section:  { marginBottom: 64 },
  title:    { fontSize: "1.25rem", fontWeight: 600, paddingBottom: 12, borderBottom: "1px solid #30363d", marginBottom: 28 },
  sub:      { fontSize: "0.7rem", fontWeight: 600, color: "#6e7681", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12, marginTop: 24 },
  canvas:   { background: "#161b22", border: "1px solid #30363d", borderRadius: 8, padding: 28, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-start" },
};

// ── Primitive components ──────────────────────────────────────────────────────

function Section({ id, title, children }) {
  return (
    <section style={css.section} id={id}>
      <h2 style={css.title}>{title}</h2>
      {children}
    </section>
  );
}

function Sub({ children }) {
  return <div style={css.sub}>{children}</div>;
}

function Canvas({ column, center, children, style }) {
  return (
    <div style={{
      ...css.canvas,
      ...(column ? { flexDirection: "column" } : {}),
      ...(center ? { alignItems: "center", justifyContent: "center" } : {}),
      ...style,
    }}>
      {children}
    </div>
  );
}

// ── Button ────────────────────────────────────────────────────────────────────
const btnBase = {
  display: "inline-flex", alignItems: "center", gap: 6,
  border: "none", borderRadius: 6, cursor: "pointer",
  fontFamily: "inherit", fontSize: "0.875rem", fontWeight: 500,
  padding: "7px 16px", transition: "opacity 0.15s", whiteSpace: "nowrap",
};

const btnVariants = {
  primary:   { background: "#238636", color: "#fff",         border: "1px solid rgba(240,246,252,.1)" },
  secondary: { background: "#010409", color: "#e6edf3",      border: "1px solid #30363d" },
  danger:    { background: "#f85149", color: "#fff",         border: "1px solid rgba(240,246,252,.1)" },
  ghost:     { background: "transparent", color: "#58a6ff",  border: "1px solid #30363d" },
};

const btnSizes = {
  sm: { fontSize: "0.78rem", padding: "4px 10px" },
  md: {},
  lg: { fontSize: "1rem",    padding: "10px 22px", borderRadius: 8 },
};

function Button({ variant = "secondary", size = "md", disabled, children, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...btnBase,
        ...btnVariants[variant],
        ...btnSizes[size],
        opacity: disabled ? 0.4 : hovered ? 0.85 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {children}
    </button>
  );
}

// ── Badge ─────────────────────────────────────────────────────────────────────
const badgeStyles = {
  green:  { background: "rgba(63,185,80,.15)",   color: "#3fb950" },
  red:    { background: "rgba(248,81,73,.15)",   color: "#f85149" },
  yellow: { background: "rgba(210,153,34,.15)",  color: "#d29922" },
  blue:   { background: "rgba(88,166,255,.15)",  color: "#58a6ff" },
  purple: { background: "rgba(188,140,255,.15)", color: "#bc8cff" },
  gray:   { background: "rgba(110,118,129,.15)", color: "#8b949e" },
};

function Badge({ color = "gray", dot, children }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      fontSize: "0.72rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20,
      ...badgeStyles[color],
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />}
      {children}
    </span>
  );
}

// ── Input ─────────────────────────────────────────────────────────────────────
function Input({ label, hint, error, type = "text", ...props }) {
  const [focused, setFocused] = useState(false);
  const borderColor = error ? "#f85149" : focused ? "#58a6ff" : "#30363d";
  const shadow = focused ? (error ? "0 0 0 3px rgba(248,81,73,.12)" : "0 0 0 3px rgba(88,166,255,.12)") : "none";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: 320 }}>
      {label && <label style={{ fontSize: "0.82rem", fontWeight: 500, color: "#c9d1d9" }}>{label}</label>}
      <input
        type={type}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: "#010409", border: `1px solid ${borderColor}`,
          borderRadius: 6, color: "#e6edf3", fontFamily: "inherit",
          fontSize: "0.875rem", padding: "7px 12px", outline: "none",
          boxShadow: shadow, transition: "border-color 0.15s, box-shadow 0.15s",
        }}
        {...props}
      />
      {hint  && <span style={{ fontSize: "0.75rem", color: "#6e7681" }}>{hint}</span>}
      {error && <span style={{ fontSize: "0.75rem", color: "#f85149" }}>{error}</span>}
    </div>
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────
function Card({ title, children, footer, accentColor, badge }) {
  return (
    <div style={{
      background: "#161b22",
      border: `1px solid ${accentColor || "#30363d"}`,
      borderRadius: 8, padding: 20, maxWidth: 380,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <div style={{ fontSize: "0.95rem", fontWeight: 600 }}>{title}</div>
        {badge}
      </div>
      <div style={{ fontSize: "0.875rem", color: "#8b949e", lineHeight: 1.6 }}>{children}</div>
      {footer && (
        <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid #30363d", display: "flex", gap: 8 }}>
          {footer}
        </div>
      )}
    </div>
  );
}

// ── Alert ─────────────────────────────────────────────────────────────────────
const alertStyles = {
  info:    { bg: "rgba(88,166,255,.08)",  border: "rgba(88,166,255,.3)",  icon: "ℹ", label: "Info" },
  success: { bg: "rgba(63,185,80,.08)",   border: "rgba(63,185,80,.3)",   icon: "✓", label: "Success" },
  warning: { bg: "rgba(210,153,34,.08)",  border: "rgba(210,153,34,.3)",  icon: "⚠", label: "Warning" },
  danger:  { bg: "rgba(248,81,73,.08)",   border: "rgba(248,81,73,.3)",   icon: "✕", label: "Error" },
};

function Alert({ type = "info", children }) {
  const s = alertStyles[type];
  return (
    <div style={{
      borderRadius: 6, border: `1px solid ${s.border}`, background: s.bg,
      padding: "12px 16px", fontSize: "0.875rem", display: "flex", gap: 10, alignItems: "flex-start",
    }}>
      <span style={{ flexShrink: 0, marginTop: 1 }}>{s.icon}</span>
      <div style={{ color: "#e6edf3" }}><strong>{s.label}: </strong>{children}</div>
    </div>
  );
}

// ── Avatar ────────────────────────────────────────────────────────────────────
function Avatar({ initials, color, size = "md" }) {
  const sizes = { sm: 28, md: 40, lg: 56 };
  const fonts = { sm: "0.7rem", md: "0.9rem", lg: "1.1rem" };
  const px = sizes[size];
  return (
    <div style={{
      width: px, height: px, borderRadius: "50%",
      background: color, color: "#fff",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      fontWeight: 600, fontSize: fonts[size], flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

// ── Toggle ────────────────────────────────────────────────────────────────────
function Toggle({ defaultChecked, disabled, label }) {
  const [checked, setChecked] = useState(!!defaultChecked);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: disabled ? 0.4 : 1 }}>
      <label style={{ position: "relative", width: 40, height: 22, flexShrink: 0, pointerEvents: disabled ? "none" : "auto" }}>
        <input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} style={{ opacity: 0, width: 0, height: 0 }} />
        <span style={{
          position: "absolute", inset: 0,
          background: checked ? "#238636" : "#30363d",
          borderRadius: 11, cursor: "pointer", transition: "background 0.2s",
        }}>
          <span style={{
            position: "absolute", width: 16, height: 16,
            left: checked ? 21 : 3, top: 3,
            background: "#e6edf3", borderRadius: "50%", transition: "left 0.2s",
          }} />
        </span>
      </label>
      {label && <span style={{ fontSize: "0.875rem", color: "#8b949e" }}>{label}</span>}
    </div>
  );
}

// ── Nav link with hover ───────────────────────────────────────────────────────
function NavLink({ href, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      style={{ ...css.navLink, color: hovered ? "#e6edf3" : "#8b949e", background: hovered ? "rgba(88,166,255,.08)" : "transparent" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </a>
  );
}

// ── Main app ──────────────────────────────────────────────────────────────────
export default function DesignSystem() {
  return (
    <div style={css.layout}>
      {/* Sidebar */}
      <nav style={css.sidebar}>
        <div style={css.logo}>Design System</div>
        <div style={{ marginTop: 16 }}>
          <div style={css.navGroup}>Foundations</div>
          <NavLink href="#colors">Colors</NavLink>
          <NavLink href="#typography">Typography</NavLink>
          <NavLink href="#spacing">Spacing</NavLink>
          <div style={css.navGroup}>Components</div>
          <NavLink href="#buttons">Buttons</NavLink>
          <NavLink href="#badges">Badges</NavLink>
          <NavLink href="#inputs">Inputs</NavLink>
          <NavLink href="#cards">Cards</NavLink>
          <NavLink href="#alerts">Alerts</NavLink>
          <NavLink href="#avatars">Avatars</NavLink>
          <NavLink href="#toggles">Toggles</NavLink>
          <NavLink href="#code">Code</NavLink>
        </div>
      </nav>

      {/* Content */}
      <main style={css.main}>

        {/* Colors */}
        <Section id="colors" title="Colors">
          <Sub>Accent Palette</Sub>
          <Canvas>
            {tokens.colors.accent.map(c => (
              <div key={c.name} style={{ borderRadius: 6, overflow: "hidden", border: "1px solid #30363d", width: 100 }}>
                <div style={{ height: 52, background: c.hex }} />
                <div style={{ background: "#161b22", padding: "6px 8px" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#e6edf3" }}>{c.name}</div>
                  <div style={{ fontSize: "0.72rem", color: "#8b949e" }}>{c.hex}</div>
                </div>
              </div>
            ))}
          </Canvas>
          <Sub>Surface &amp; Background</Sub>
          <Canvas>
            {tokens.colors.surface.map(c => (
              <div key={c.name} style={{ borderRadius: 6, overflow: "hidden", border: "1px solid #30363d", width: 100 }}>
                <div style={{ height: 52, background: c.hex, border: c.hex === "#010409" ? "1px solid #30363d" : "none" }} />
                <div style={{ background: "#161b22", padding: "6px 8px" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#e6edf3" }}>{c.name}</div>
                  <div style={{ fontSize: "0.72rem", color: "#8b949e" }}>{c.hex}</div>
                </div>
              </div>
            ))}
          </Canvas>
        </Section>

        {/* Typography */}
        <Section id="typography" title="Typography">
          <Canvas column>
            {[
              { size: "2rem",    weight: 700, label: "2rem / 700",    text: "Display Heading" },
              { size: "1.5rem",  weight: 600, label: "1.5rem / 600",  text: "Page Title" },
              { size: "1.25rem", weight: 600, label: "1.25rem / 600", text: "Section Title" },
              { size: "1rem",    weight: 500, label: "1rem / 500",    text: "Subsection" },
              { size: "0.875rem",weight: 400, label: "0.875rem / 400",text: "Body text — the quick brown fox jumps over the lazy dog." },
              { size: "0.78rem", weight: 400, label: "0.78rem / 400", text: "Small / caption text for metadata and hints.", muted: true },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", alignItems: "baseline", gap: 16, paddingBottom: 10, borderBottom: "1px solid #30363d" }}>
                <div style={{ width: 120, flexShrink: 0, fontSize: "0.72rem", color: "#6e7681", fontFamily: "ui-monospace, monospace" }}>{r.label}</div>
                <span style={{ fontSize: r.size, fontWeight: r.weight, color: r.muted ? "#8b949e" : "#e6edf3" }}>{r.text}</span>
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <div style={{ width: 120, flexShrink: 0, fontSize: "0.72rem", color: "#6e7681", fontFamily: "ui-monospace, monospace" }}>mono / 0.82rem</div>
              <code style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.82rem", background: "#010409", border: "1px solid #30363d", borderRadius: 4, padding: "1px 5px", color: "#f78166" }}>const value = 42;</code>
            </div>
          </Canvas>
        </Section>

        {/* Spacing */}
        <Section id="spacing" title="Spacing">
          <Canvas column style={{ gap: 10 }}>
            {tokens.spacing.map(s => (
              <div key={s.px} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: "0.78rem", color: "#8b949e" }}>
                <div style={{ width: s.px, height: 16, background: "rgba(88,166,255,.25)", border: "1px solid #58a6ff", borderRadius: 2, flexShrink: 0 }} />
                <span style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.75rem", color: "#6e7681", width: 36 }}>{s.px}px</span>
                <span style={{ color: "#6e7681", marginRight: 4 }}>—</span>
                <span><strong style={{ color: "#e6edf3" }}>{s.label}</strong>, {s.use}</span>
              </div>
            ))}
          </Canvas>
        </Section>

        {/* Buttons */}
        <Section id="buttons" title="Buttons">
          <Sub>Variants</Sub>
          <Canvas>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </Canvas>
          <Sub>Sizes</Sub>
          <Canvas style={{ alignItems: "center" }}>
            <Button size="sm">Small</Button>
            <Button size="md">Default</Button>
            <Button size="lg">Large</Button>
          </Canvas>
          <Sub>With Icon</Sub>
          <Canvas>
            <Button variant="primary">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2z"/>
              </svg>
              New Item
            </Button>
            <Button variant="secondary">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M11.354 1.646a.5.5 0 0 1 0 .708L3.707 10l7.647 7.646a.5.5 0 0 1-.708.708l-8-8a.5.5 0 0 1 0-.708l8-8a.5.5 0 0 1 .708 0z"/>
              </svg>
              Back
            </Button>
          </Canvas>
        </Section>

        {/* Badges */}
        <Section id="badges" title="Badges">
          <Canvas>
            <Badge color="green" dot>Open</Badge>
            <Badge color="red" dot>Closed</Badge>
            <Badge color="yellow" dot>Warning</Badge>
            <Badge color="blue" dot>Info</Badge>
            <Badge color="purple">Feature</Badge>
            <Badge color="gray">Draft</Badge>
          </Canvas>
        </Section>

        {/* Inputs */}
        <Section id="inputs" title="Inputs">
          <Canvas column>
            <Input label="Default" placeholder="Enter a value…" hint="Helpful hint text goes here." />
            <Input label="Filled" defaultValue="alice@example.com" />
            <Input label="Error state" defaultValue="bad-value" error="This field contains an invalid value." />
          </Canvas>
        </Section>

        {/* Cards */}
        <Section id="cards" title="Cards">
          <Canvas column>
            <Card title="Basic Card">
              A simple container for grouping related content with a border and subtle background.
            </Card>
            <Card
              title="Card with Footer"
              footer={<><Button variant="primary" size="sm">Confirm</Button><Button size="sm">Cancel</Button></>}
            >
              Cards can include an optional footer area for actions or metadata.
            </Card>
            <Card
              title="Highlighted Card"
              accentColor="rgba(88,166,255,.4)"
              badge={<Badge color="blue">New</Badge>}
            >
              Cards can be accented with a colored border to draw attention.
            </Card>
          </Canvas>
        </Section>

        {/* Alerts */}
        <Section id="alerts" title="Alerts">
          <Canvas column>
            <Alert type="info">Your session will expire in 15 minutes.</Alert>
            <Alert type="success">Changes have been saved successfully.</Alert>
            <Alert type="warning">This action cannot be undone easily.</Alert>
            <Alert type="danger">Failed to connect to the remote server.</Alert>
          </Canvas>
        </Section>

        {/* Avatars */}
        <Section id="avatars" title="Avatars">
          <Canvas style={{ alignItems: "center", gap: 20 }}>
            <Avatar initials="A" color="#238636" size="sm" />
            <Avatar initials="B" color="#1f6feb" size="md" />
            <Avatar initials="C" color="#6e40c9" size="lg" />
            <div style={{ display: "flex" }}>
              {[["A","#238636",3],["B","#1f6feb",2],["C","#6e40c9",1]].map(([i, c, z], idx) => (
                <Avatar key={i} initials={i} color={c} size="md"
                  style={{ marginRight: idx < 2 ? -10 : 0, border: "2px solid #161b22", zIndex: z }}
                />
              ))}
            </div>
          </Canvas>
        </Section>

        {/* Toggles */}
        <Section id="toggles" title="Toggles">
          <Canvas column style={{ gap: 16 }}>
            <Toggle label="Off" />
            <Toggle defaultChecked label="On" />
            <Toggle defaultChecked disabled label="Disabled" />
          </Canvas>
        </Section>

        {/* Code */}
        <Section id="code" title="Code">
          <Sub>Inline</Sub>
          <Canvas>
            <p style={{ fontSize: "0.875rem", color: "#8b949e" }}>
              Use{" "}
              <code style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.82rem", background: "#010409", border: "1px solid #30363d", borderRadius: 4, padding: "1px 5px", color: "#f78166" }}>const</code>
              {" "}or{" "}
              <code style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.82rem", background: "#010409", border: "1px solid #30363d", borderRadius: 4, padding: "1px 5px", color: "#f78166" }}>let</code>
              {" "}to declare variables. Avoid{" "}
              <code style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.82rem", background: "#010409", border: "1px solid #30363d", borderRadius: 4, padding: "1px 5px", color: "#f78166" }}>var</code>.
            </p>
          </Canvas>
          <Sub>Block</Sub>
          <pre style={{ background: "#010409", border: "1px solid #30363d", borderRadius: 6, padding: 16, overflowX: "auto", fontFamily: "ui-monospace, monospace", fontSize: "0.82rem", lineHeight: 1.7, color: "#e6edf3" }}>
{`// Fetch user data
async function getUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}`}
          </pre>
        </Section>

      </main>
    </div>
  );
}
