import { useEffect, useState } from "react";
import { showPublicBook, getPublicGenres, getPublicAuthors } from "../../../_services/books";
import { useNavigate, useParams } from "react-router-dom";
import { STORAGE } from "../../../_api";
import { createTransaction } from "../../../_services/transactions";

export default function MemberBookShow() {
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
      alert("Order successfully created!");
      navigate("/dashboard/books");
    } catch (error) {
      console.log(error);
      alert("Failed to create order.");
    }
  };

  if (!book) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="p-6 lg:p-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-start">
          <div className="shrink-0 max-w-xs mx-auto w-full">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
              <img
                className="w-full h-full object-cover"
                src={`${STORAGE}/books/${book.cover_photos}`}
                alt={book.title}
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1543004457-450c09ce946b?q=80\u0026w=1000\u0026auto=format\u0026fit=crop";
                }}
              />
            </div>
          </div>

          <div className="mt-8 lg:mt-0 flex flex-col h-full">
            <div className="flex-1">
              <div className="mb-4">
                <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-800 dark:bg-gray-700 dark:text-gray-300 uppercase tracking-wider">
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
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">Description</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {book.description || "There is no description for this book."}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700">
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Price</p>
                  <p className="text-2xl font-black text-gray-900 dark:text-white">
                    Rp {Number(book.price).toLocaleString("id-ID")}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700">
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Stock</p>
                  <p className="text-2xl font-black text-gray-900 dark:text-white">
                    {book.stock} <span className="text-sm font-normal text-gray-400">Books</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-700">
              <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-4">
                <div className="w-32">
                  <label htmlFor="quantity" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={quantity}
                    className="block w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white outline-none transition-all"
                    min={1}
                    max={book.stock}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  className="flex-1 min-w-[200px] text-white bg-black hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 font-bold rounded-xl text-lg px-8 py-4 text-center transition-all transform active:scale-95 shadow-xl shadow-black/10"
                >
                  Order Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
