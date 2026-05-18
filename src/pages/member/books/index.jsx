import { useEffect, useMemo, useState } from "react";
import { getAuthors, getBooks, getGenres } from "../../../_services/books";
import { STORAGE } from "../../../_api";
import { Link } from "react-router-dom";

export default function MemberBooks() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const [booksData, genresData, authorsData] = await Promise.all([
        getBooks(),
        getGenres(),
        getAuthors(),
      ]);

      setBooks(booksData.data ?? []);
      setGenres(genresData.data);
      setAuthors(authorsData.data);
    };

    fetchData();
  }, []);

  const getGenreName = (id) => {
    const genre = genres.find((genre) => genre.id === id);
    return genre ? genre.name : "Unknown genre";
  };

  const filteredBooks = useMemo(() => {
    return books.filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [books, search]);

  return (
    <section className="rounded-lg bg-gray-50/50 antialiased dark:bg-gray-900/50">
      <div className="mx-auto max-w-screen-xl px-4 py-8 2xl:px-0">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              Book Collection
            </h1>

            <p className="mt-2 text-gray-500">
              Choose your favorite books and place an order now.
            </p>
          </div>

          <div className="w-full md:w-96">
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition focus:border-black dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <div
                key={book.id}
                className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-800"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={`${STORAGE}/books/${book.cover_photos}`}
                    alt={book.title}
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1543004457-450c09ce946b?q=80&w=1000&auto=format&fit=crop";
                    }}
                  />

                  <div className="absolute left-3 top-3">
                    <span className="rounded-lg bg-black/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {getGenreName(book.genre_id)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <Link
                    to={`show/${book.id}`}
                    className="mb-3 flex-1 text-lg font-bold leading-tight text-gray-900 transition-colors hover:text-black dark:text-white"
                  >
                    <span className="line-clamp-2">{book.title}</span>
                  </Link>

                  <div className="flex items-center justify-between gap-2 border-t border-gray-50 pt-4 dark:border-gray-700">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Price
                      </p>

                      <p className="text-xl font-black text-gray-900 dark:text-white">
                        {`Rp ${Number(book.price).toLocaleString("id-ID")}`}
                      </p>
                    </div>

                    <Link
                      to={`show/${book.id}`}
                      className="inline-flex h-10 items-center justify-center rounded-xl bg-black px-5 text-sm font-bold text-white shadow-lg shadow-black/10 transition-all hover:bg-gray-800 active:scale-95"
                    >
                      Buy
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-lg text-gray-500">Buku tidak ditemukan!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
