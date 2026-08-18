export default function Loading() {
  return (
    <div className="px-6 py-12 max-w-6xl mx-auto" role="status" aria-label="جاري التحميل">
      <div className="h-8 w-48 bg-ink/8 animate-pulse mb-8" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i}>
            <div className="aspect-square bg-ink/8 animate-pulse" />
            <div className="h-4 w-3/4 bg-ink/8 animate-pulse mt-3" />
            <div className="h-3 w-1/2 bg-ink/8 animate-pulse mt-2" />
          </div>
        ))}
      </div>
    </div>
  );
}
