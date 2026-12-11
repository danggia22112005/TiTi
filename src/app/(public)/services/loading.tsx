export default function ServicesLoading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-4">
        <div className="h-4 w-40 rounded bg-zinc-200" />
        <div className="h-12 w-full rounded-2xl bg-zinc-200" />
        <div className="h-16 w-4/5 rounded-xl bg-zinc-100" />
      </div>
      <div className="mt-14 space-y-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-64 rounded-3xl border border-zinc-200 bg-zinc-50"
          />
        ))}
      </div>
    </div>
  );
}
