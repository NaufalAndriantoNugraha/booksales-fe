import { useEffect, useState } from "react";
import { showPublicBook, getPublicGenres, getPublicAuthors } from "../../../_services/books";
import { useNavigate, useParams } from "react-router-dom";
import { STORAGE } from "../../../_api";
import { createTransaction } from "../../../_services/transactions";

export default function ShowBook() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    const fetchData = async () => {
      const [bookData, genresData, authorsData] = await Promise.all([
        showPublicBook(id),
        getPublicGenres(),
        getPublicAuthors(),
      ]);
      setBook(bookData);
      setGenres(genresData.data || []);
      setAuthors(authorsData.data || []);
    };
    fetchData();
  }, [id]);

  const getGenreName = (genreId) => {
    const genre = genres.find((g) => g.id === genreId);
    return genre ? genre.name : "Unknown Genre";
  };

  const getAuthorName = (authorId) => {
    const author = authors.find((a) => a.id === authorId);
    return author ? author.name : "Unknown Author";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!accessToken) {
      navigate("/login");
      return;
    }

    try {
      const payload = {
        book_id: id,
        quantity: quantity,
      };
      await createTransaction(payload);
      alert("Transaction created successfully");
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  console.log(quantity);

  if (!book) return <p className="text-center py-10">Loading...</p>;

  return (
    <section className="py-12 bg-gray-50 md:py-20 dark:bg-gray-900 antialiased min-h-screen">
      <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-24 items-start">
          <div className="shrink-0 max-w-xs lg:max-w-sm mx-auto w-full">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800">
              <img
                className="w-full h-full object-cover"
                src={`${STORAGE}/books/${book.cover_photos}`}
                alt={book.title}
                onError={(e) => {
                  e.target.src =
                    "https://flowbite.s3.amazonaws.com/blocks/e-commerce/imac-front.svg";
                }}
              />
            </div>
          </div>

          <div className="mt-8 lg:mt-0 flex flex-col h-full">
            <div className="flex-1">
              <div className="mb-4">
                <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-800 dark:bg-gray-800 dark:text-gray-300 uppercase tracking-wider">
                  {getGenreName(book.genre_id)}
                </span>
              </div>
              
              <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl dark:text-white leading-tight">
                {book.title}
              </h1>
              
              <p className="mt-2 text-lg font-medium text-gray-600 dark:text-gray-400">
                Oleh: {getAuthorName(book.author_id)}
              </p>

              <div className="mt-8">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">Deskripsi</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                  {book.description || "Tidak ada deskripsi untuk buku ini."}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Harga</p>
                  <p className="text-2xl font-black text-gray-900 dark:text-white">
                    Rp {Number(book.price).toLocaleString("id-ID")}
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Stok Tersedia</p>
                  <p className="text-2xl font-black text-gray-900 dark:text-white">
                    {book.stock} <span className="text-sm font-normal text-gray-400">Buku</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                * Please login to place an order for this book.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
