/**
 * Fondo ambiental: gradiente profundo + blobs de color en deriva + grilla HUD.
 * Server Component (animaciones por CSS). Da la atmósfera para que el glass "se note".
 */
export function AuroraBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(125%_125%_at_50%_-10%,#0d1430_0%,#070912_50%,#05060c_100%)]" />

      <div
        className="animate-aurora absolute -top-1/4 left-1/2 h-[62vmax] w-[62vmax] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(94,92,230,0.40), transparent 62%)",
        }}
      />
      <div
        className="animate-aurora absolute top-1/4 -left-[15%] h-[46vmax] w-[46vmax] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(10,132,255,0.30), transparent 62%)",
          animationDelay: "-9s",
        }}
      />
      <div
        className="animate-aurora absolute -bottom-1/4 right-[-10%] h-[50vmax] w-[50vmax] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(191,90,242,0.24), transparent 62%)",
          animationDelay: "-17s",
        }}
      />

      <div className="grid-overlay absolute inset-0" />

      <div className="absolute inset-0 bg-[radial-gradient(125%_125%_at_50%_40%,transparent_55%,rgba(0,0,0,0.55))]" />
    </div>
  );
}
