export default function Loading() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6"
      style={{ background: "var(--bg)" }}
    >
      {/* Animated leaf/logo */}
      <div className="relative flex items-center justify-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl animate-pulse"
          style={{ background: "var(--primary)" }}
        >
          🌿
        </div>
        <div
          className="absolute inset-0 rounded-2xl animate-ping opacity-20"
          style={{ background: "var(--secondary)" }}
        />
      </div>

      {/* Skeleton dots */}
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full animate-bounce"
            style={{
              background: "var(--secondary)",
              animationDelay: `${i * 150}ms`,
            }}
          />
        ))}
      </div>

      <p
        className="text-sm font-medium"
        style={{ color: "var(--text-muted)" }}
      >
        Memuat halaman...
      </p>

      {/* Skeleton cards */}
      <div className="w-full max-w-4xl px-6 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-3xl overflow-hidden animate-pulse"
            style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
          >
            <div className="h-32" style={{ background: "var(--primary)" }} />
            <div className="p-5 space-y-3">
              <div className="h-3 rounded-full w-3/4" style={{ background: "var(--border)" }} />
              <div className="h-3 rounded-full w-1/2" style={{ background: "var(--border)" }} />
              <div className="h-3 rounded-full w-2/3" style={{ background: "var(--border)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
