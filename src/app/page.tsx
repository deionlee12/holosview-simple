export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black",
        color: "white",
        textAlign: "center",
        fontFamily: "sans-serif",
        padding: "2rem",
      }}
    >
      {/* Logo */}
      <img
        src="/holosview.logo.primary.png"   // <-- match the real filename exactly
        alt="Holosview.ai logo"
        width={480}                          // bigger
        height={480}
        style={{
          objectFit: "contain",
          marginBottom: "0.05rem",            // tighter gap
          maxWidth: "90%",
          height: "auto",
        }}
      />

      {/* Tagline */}
      <p
        style={{
          fontSize: "1.25rem",
          fontWeight: 300,
          marginTop: "0.5rem",
          marginBottom: "1.5rem",
          maxWidth: "700px",
          lineHeight: 1.4,
          color: "#d0d0d0",
        }}
      >
        The Clarity Engine for strategic decision-making — visualize, align, and
        act with purpose.
      </p>

      {/* Coming Soon */}
      <p
        style={{
          color: "#b6ffb3",
          fontSize: "1.5rem",
          letterSpacing: "1px",
          marginTop: "0.25rem",
        }}
      >
        ✨ Coming Soon ✨
      </p>
    </main>
  );
}