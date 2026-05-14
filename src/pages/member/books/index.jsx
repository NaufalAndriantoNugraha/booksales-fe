import { useEffect, useState } from "react";
import { getAuthors, getBooks, getGenres } from "../../../_services/books";
import { STORAGE } from "../../../_api";
import { Link } from "react-router-dom";

export default function MemberBooks() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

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

  return (
    <section className="bg-gray-50/50 dark:bg-gray-900/50 antialiased rounded-lg">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Book Collection</h1>
            <p className="text-gray-500 mt-2">Choose your favorite books and place an order now.</p>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.length > 0 ? (
            books.map((book) => (
              <div
                key={book.id}
                className="group flex flex-col h-full rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-800"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={`${STORAGE}/books/${book.cover_photos}`}
                    alt={book.title}
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1543004457-450c09ce946b?q=80\u0026w=1000\u0026auto=format\u0026fit=crop";
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-lg bg-black/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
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
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Price</p>
                      <p className="text-xl font-black text-gray-900 dark:text-white">
                        {`Rp ${Number(book.price).toLocaleString("id-ID")}`}
                      </p>
                    </div>
                    <Link
                      to={`show/${book.id}`}
                      className="inline-flex h-10 items-center justify-center rounded-xl bg-black px-5 text-sm font-bold text-white transition-all hover:bg-gray-800 active:scale-95 shadow-lg shadow-black/10"
                    >
                      Buy
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-500 text-lg">Buku tidak ditemukan!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
