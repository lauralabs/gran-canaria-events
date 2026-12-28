const SWATCHES = [
  { name: "bg (crema)", varName: "--color-bg", hex: "#F6F1E9" },
  { name: "surface", varName: "--color-surface", hex: "#FFFDF9" },
  { name: "navy", varName: "--color-navy", hex: "#0F202B" },
  { name: "navy-soft", varName: "--color-navy-soft", hex: "#1E3545" },
  { name: "gold", varName: "--color-gold", hex: "#E5B95C" },
  { name: "gold-soft", varName: "--color-gold-soft", hex: "#F7ECD2" },
  { name: "terracotta", varName: "--color-terracotta", hex: "#8C4A32" },
  { name: "text-muted", varName: "--color-text-muted", hex: "#5C676F" },
];

export default function DesignSystemPage() {
  return (
    <main className="container" style={{ paddingBlock: "3rem" }}>
      <p
        style={{
          fontSize: "0.75rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--color-terracotta)",
          marginBottom: "0.5rem",
        }}
      >
        Guía visual temporal
      </p>
      <h1 style={{ fontSize: "2.75rem", marginBottom: "2.5rem" }}>
        Gran Plan — Design System
      </h1>

      {/* Colores */}
      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Paleta</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "1rem",
          }}
        >
          {SWATCHES.map((s) => (
            <div
              key={s.varName}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "72px",
                  background: `var(${s.varName})`,
                  borderBottom: "1px solid var(--color-border)",
                }}
              />
              <div style={{ padding: "0.75rem", fontSize: "0.875rem" }}>
                <strong>{s.name}</strong>
                <div style={{ color: "var(--color-text-muted)" }}>{s.hex}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tipografía */}
      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Tipografía</h2>
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
            padding: "1.5rem",
            display: "grid",
            gap: "1rem",
          }}
        >
          <h1 style={{ fontSize: "3rem" }}>
            Asómate a lo que pasa en la isla.
          </h1>
          <h2 style={{ fontSize: "2rem" }}>¿Qué te apetece vivir?</h2>
          <h3 style={{ fontSize: "1.35rem" }}>Encuentro Coral de Navidad</h3>
          <p style={{ color: "var(--color-text-muted)" }}>
            DM Sans — Sáb, 17 de diciembre · 20:00 · Iglesia de Santa Brígida
          </p>
        </div>
      </section>

      {/* Botones, Chips y Badges */}
      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
          Botones, Chips y Badges
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            alignItems: "center",
          }}
        >
          <span
            style={{
              background: "var(--color-gold)",
              color: "var(--color-navy)",
              padding: "0.65rem 1.4rem",
              borderRadius: "var(--radius-pill)",
              fontWeight: 600,
              fontSize: "0.95rem",
            }}
          >
            Explorar la agenda ↓
          </span>
          <span
            style={{
              background: "var(--color-navy)",
              color: "var(--color-text-on-navy)",
              padding: "0.5rem 1.1rem",
              borderRadius: "var(--radius-pill)",
              fontSize: "0.9rem",
            }}
          >
            Esta semana
          </span>
          <span
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              padding: "0.5rem 1.1rem",
              borderRadius: "var(--radius-pill)",
              fontSize: "0.9rem",
            }}
          >
            Hoy
          </span>
          <span
            style={{
              background: "var(--color-gold-soft)",
              color: "var(--color-navy)",
              padding: "0.25rem 0.75rem",
              borderRadius: "var(--radius-pill)",
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          >
            Gratis
          </span>
          <span
            style={{
              background: "rgba(15, 32, 43, 0.07)",
              color: "var(--color-text-muted)",
              padding: "0.25rem 0.75rem",
              borderRadius: "var(--radius-pill)",
              fontSize: "0.75rem",
              fontWeight: 500,
            }}
          >
            Precio sin confirmar
          </span>
        </div>
      </section>

      {/* Muestra de Tarjeta en Arco */}
      <section>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
          Tarjeta en arco (Ventana del Nublo)
        </h2>
        <article
          style={{
            maxWidth: "340px",
            background: "var(--color-surface)",
            borderRadius: "var(--radius-card)",
            border: "1px solid var(--color-border)",
            padding: "0.75rem",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div
            style={{
              height: "200px",
              borderRadius: "var(--radius-arch)",
              background:
                "linear-gradient(160deg, var(--color-navy), var(--color-terracotta) 70%, var(--color-gold))",
              marginBottom: "1rem",
            }}
          />
          <div style={{ padding: "0 0.5rem 0.5rem" }}>
            <span
              style={{
                background: "var(--color-gold-soft)",
                color: "var(--color-navy)",
                padding: "0.2rem 0.7rem",
                borderRadius: "var(--radius-pill)",
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              Gratis
            </span>
            <h3 style={{ fontSize: "1.35rem", marginTop: "0.6rem" }}>
              Encuentro Coral de Navidad
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--color-text-muted)",
                marginTop: "0.35rem",
              }}
            >
              Jue, 17 de diciembre · 20:00
              <br />
              Iglesia de Santa Brígida
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
