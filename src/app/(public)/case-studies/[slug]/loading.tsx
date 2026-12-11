export default function CaseStudyDetailLoading() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-4 w-44 rounded bg-zinc-200" />
      <div className="mt-8 space-y-4">
        <div className="flex gap-2">
          <div className="h-6 w-28 rounded-full bg-zinc-900/15" />
          <div className="h-6 w-24 rounded-full bg-zinc-100" />
        </div>
        <div className="h-12 w-full rounded-2xl bg-zinc-200" />
        <div className="h-16 w-4/5 rounded-xl bg-zinc-100" />
      </div>
      <div className="mt-10 aspect-[16/9] rounded-3xl border border-zinc-200 bg-zinc-100" />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-28 rounded-2xl border border-zinc-200 bg-zinc-50"
          />
        ))}
      </div>
    </div>
  );
}
