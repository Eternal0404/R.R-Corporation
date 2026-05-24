export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-8 text-center">
          <div className="skeleton mx-auto mb-4 h-10 w-64 rounded-lg" />
          <div className="skeleton mx-auto h-5 w-96 max-w-full rounded-lg" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-xl bg-white p-4 shadow-lg">
              <div className="skeleton mb-4 aspect-square rounded-lg" />
              <div className="skeleton mb-2 h-6 w-3/4 rounded" />
              <div className="skeleton mb-4 h-4 w-1/2 rounded" />
              <div className="skeleton h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}