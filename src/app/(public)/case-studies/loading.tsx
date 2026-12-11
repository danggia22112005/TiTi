export default function CaseStudiesLoading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-4">
        <div className="h-4 w-36 rounded bg-zinc-200" />
        <div className="h-12 w-full rounded-2xl bg-zinc-200" />
        <div className="h-14 w-3/4 rounded-xl bg-zinc-100" />
      </div>
      <div className="mt-10 h-16 rounded-2xl border border-zinc-200 bg-zinc-50" />
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-[420px] rounded-3xl border border-zinc-200 bg-zinc-50"
          />
        ))}
      </div>
    </div>
  );
}
