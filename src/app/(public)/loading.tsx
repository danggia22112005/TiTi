export default function PublicHomeLoading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="h-7 w-64 rounded-full bg-zinc-200" />
          <div className="h-14 w-full rounded-2xl bg-zinc-200" />
          <div className="h-14 w-4/5 rounded-2xl bg-zinc-100" />
          <div className="h-20 w-5/6 rounded-xl bg-zinc-100" />
          <div className="flex gap-4 pt-4">
            <div className="h-12 w-48 rounded-full bg-zinc-900/20" />
            <div className="h-12 w-40 rounded-full bg-zinc-100" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="h-80 rounded-3xl border border-zinc-200 bg-zinc-50" />
        </div>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        <div className="h-64 rounded-3xl border border-zinc-200 bg-zinc-50" />
        <div className="h-64 rounded-3xl border border-zinc-200 bg-zinc-50" />
      </div>
    </div>
  );
}
