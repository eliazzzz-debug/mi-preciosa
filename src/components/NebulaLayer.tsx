/** Nebulosas como gradientes animados con transform: sin filtros de desenfoque costosos. */
export function NebulaLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -left-1/4 -top-1/4 h-[85%] w-[85%] animate-drift-a rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(closest-side, rgb(112 69 166 / 0.5), rgb(33 17 61 / 0.28) 55%, transparent)",
        }}
      />
      <div
        className="absolute -bottom-1/3 -right-1/4 h-[95%] w-[90%] animate-drift-b rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(closest-side, rgb(197 167 255 / 0.2), rgb(112 69 166 / 0.2) 50%, transparent)",
        }}
      />
      <div
        className="absolute left-1/3 top-1/2 h-[55%] w-[55%] animate-drift-a rounded-full opacity-70 will-change-transform"
        style={{
          background: "radial-gradient(closest-side, rgb(232 201 232 / 0.13), transparent)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgb(8 7 17 / 0.75) 100%)",
        }}
      />
    </div>
  );
}
