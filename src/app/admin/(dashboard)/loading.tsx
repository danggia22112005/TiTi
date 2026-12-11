export default function AdminDashboardLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="h-8 w-56 rounded-xl bg-white/[0.08]" />
          <div className="h-4 w-80 rounded bg-white/[0.04]" />
        </div>
        <div className="h-9 w-36 rounded-full bg-emerald-500/20" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 rounded-2xl border border-white/[0.06] bg-[#111114]"
          />
        ))}
      </div>

      <div className="h-80 rounded-2xl border border-white/[0.06] bg-[#111114]" />
    </div>
  );
}
