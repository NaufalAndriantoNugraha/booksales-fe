import { useEffect, useMemo, useState } from "react";
import { getAuthors } from "../../../_services/books";
import { STORAGE } from "../../../_api";

export default function MemberAuthors() {
  const [authors, setAuthors] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const authorsData = await getAuthors();
      setAuthors(authorsData.data ?? []);
    };

    fetchData();
  }, []);

  const filteredAuthors = useMemo(() => {
    return authors.filter((author) =>
      author.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [authors, search]);

  return (
    <section className="relative min-h-screen rounded-lg bg-gray-50/50 antialiased dark:bg-gray-900/50">
      <div className="mx-auto max-w-screen-xl px-4 py-8 2xl:px-0">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              Featured Authors
            </h1>

            <p className="mt-2 text-gray-500">
              Get to know the brilliant minds behind our book collection.
            </p>
          </div>

          <div className="w-full md:w-96">
            <input
              type="text"
              placeholder="Search authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition focus:border-black dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filteredAuthors.length > 0 ? (
            filteredAuthors.map((author) => (
              <div
                key={author.id}
                onClick={() => setSelectedAuthor(author)}
                className="group flex cursor-pointer flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-800"
              >
                <div className="mx-auto h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-gray-50 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:border-gray-700">
                  <img
                    className="h-full w-full object-cover"
                    src={
                      author.photo
                        ? `${STORAGE}/authors/${author.photo}`
                        : `https://ui-avatars.com/api/?name=${author.name}&background=f3f4f6&color=111827&bold=true`
                    }
                    alt={author.name}
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${author.name}&background=f3f4f6&color=111827&bold=true`;
                    }}
                  />
                </div>

                <div className="mt-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-black dark:text-white">
                    {author.name}
                  </h3>

                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Author
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-500">Penulis tidak ditemukan!</p>
            </div>
          )}
        </div>
      </div>

      {selectedAuthor && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-all"
          onClick={() => setSelectedAuthor(null)}
        >
          <div
            className="animate-in fade-in zoom-in relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl duration-300 dark:bg-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedAuthor(null)}
              className="absolute right-6 top-6 text-gray-400 transition-colors hover:text-black dark:hover:text-white"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="mb-6 h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-gray-100 shadow-md dark:border-gray-700">
                <img
                  className="h-full w-full object-cover"
                  src={
                    selectedAuthor.photo
                      ? `${STORAGE}/authors/${selectedAuthor.photo}`
                      : `https://ui-avatars.com/api/?name=${selectedAuthor.name}&background=f3f4f6&color=111827&bold=true`
                  }
                  alt={selectedAuthor.name}
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${selectedAuthor.name}&background=f3f4f6&color=111827&bold=true`;
                  }}
                />
              </div>

              <h3 className="mb-2 text-3xl font-black text-gray-900 dark:text-white">
                {selectedAuthor.name}
              </h3>

              <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                Author Biography
              </p>

              <div className="max-h-64 w-full overflow-y-auto rounded-2xl border border-gray-100 bg-gray-50 p-6 text-left text-gray-600 dark:border-gray-700 dark:bg-gray-900/50 dark:text-gray-400">
                <p className="whitespace-pre-wrap leading-relaxed">
                  {selectedAuthor.bio ||
                    "This author does not have a complete biography yet."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
