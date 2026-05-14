import { useEffect, useState } from "react";
import { getAuthors } from "../../../_services/books";
import { STORAGE } from "../../../_api";

export default function MemberAuthors() {
  const [authors, setAuthors] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const authorsData = await getAuthors();
      setAuthors(authorsData.data ?? []);
    };
    fetchData();
  }, []);

  return (
    <section className="bg-gray-50/50 dark:bg-gray-900/50 antialiased rounded-lg min-h-screen relative">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Featured Authors</h1>
          <p className="text-gray-500 mt-2">Get to know the brilliant minds behind our book collection.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {authors.length > 0 ? (
            authors.map((author) => (
              <div
                key={author.id}
                onClick={() => setSelectedAuthor(author)}
                className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-800 cursor-pointer"
              >
                <div className="mx-auto h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-gray-50 dark:border-gray-700 transition-transform duration-300 group-hover:scale-105 shadow-sm">
                  <img
                    className="h-full w-full object-cover"
                    src={
                      author.photo
                        ? `${STORAGE}/authors/${author.photo}`
                        : `https://ui-avatars.com/api/?name=${author.name}\u0026background=f3f4f6\u0026color=111827\u0026bold=true`
                    }
                    alt={author.name}
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${author.name}\u0026background=f3f4f6\u0026color=111827\u0026bold=true`;
                    }}
                  />
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-black transition-colors">
                    {author.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Author</p>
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

      {/* Modal Detail Author */}
      {selectedAuthor && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-all" onClick={() => setSelectedAuthor(null)}>
          <div 
            className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-800 transform transition-all animate-in fade-in zoom-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedAuthor(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="flex flex-col items-center text-center">
              <div className="h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-gray-100 dark:border-gray-700 mb-6 shadow-md">
                <img
                  className="h-full w-full object-cover"
                  src={
                    selectedAuthor.photo
                      ? `${STORAGE}/authors/${selectedAuthor.photo}`
                      : `https://ui-avatars.com/api/?name=${selectedAuthor.name}\u0026background=f3f4f6\u0026color=111827\u0026bold=true`
                  }
                  alt={selectedAuthor.name}
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${selectedAuthor.name}\u0026background=f3f4f6\u0026color=111827\u0026bold=true`;
                  }}
                />
              </div>
              <h3 className="mb-2 text-3xl font-black text-gray-900 dark:text-white">
                {selectedAuthor.name}
              </h3>
              <p className="text-xs text-gray-400 uppercase tracking-[0.2em] font-bold mb-6">Author Biography</p>
              
              <div className="max-h-64 w-full overflow-y-auto text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl text-left border border-gray-100 dark:border-gray-700">
                <p className="whitespace-pre-wrap leading-relaxed">{selectedAuthor.bio || "This author does not have a complete biography yet."}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
