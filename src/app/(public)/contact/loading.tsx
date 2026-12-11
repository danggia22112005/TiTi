export default function ContactLoading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="h-4 w-28 rounded bg-zinc-200" />
          <div className="h-12 w-full rounded-2xl bg-zinc-200" />
          <div className="h-24 w-5/6 rounded-xl bg-zinc-100" />
          <div className="mt-8 h-36 rounded-2xl border border-zinc-200 bg-zinc-50" />
        </div>
        <div className="lg:col-span-7">
          <div className="h-[520px] rounded-2xl border border-zinc-200 bg-zinc-50" />
        </div>
      </div>
    </div>
  );
}
