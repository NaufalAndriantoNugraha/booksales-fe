import { useEffect, useState } from "react";
import Hero from "../../components/hero";
import { getPublicBooks, getPublicAuthors, getPublicGenres } from "../../_services/books";
import { STORAGE } from "../../_api";
import { Link } from "react-router-dom";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksData, authorsData, genresData] = await Promise.all([
          getPublicBooks(),
          getPublicAuthors(),
          getPublicGenres()
        ]);
        setBooks(booksData.data.slice(0, 4));
        setAuthors(authorsData.data.slice(0, 4));
        setGenres(genresData.data.slice(0, 4));
      } catch (error) {
        console.error("Error fetching home data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <Hero />
      
      {/* Books Section */}
      <section className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Latest Books</h2>
              <p className="text-gray-500 mt-2">Explore our latest and most popular book collections.</p>
            </div>
            <Link to="/books" className="text-black font-bold hover:underline">View All &rarr;</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {books.map((book) => (
              <div key={book.id} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow group">
                <div className="aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img 
                    src={`${STORAGE}/books/${book.cover_photos}`} 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = "https://flowbite.s3.amazonaws.com/blocks/e-commerce/imac-front.svg";
                    }}
                  />
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authors & Genres Section */}
      <section className="bg-white dark:bg-gray-900 py-16">
        <div className="max-w-screen-xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Authors List */}
          <div>
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Popular Authors</h2>
              <Link to="/authors" className="text-black text-sm font-bold hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
              {authors.map((author) => (
                <div key={author.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{author.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Author</p>
                </div>
              ))}
            </div>
          </div>

          {/* Genres List */}
          <div>
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Top Genres</h2>
              <Link to="/genres" className="text-black text-sm font-bold hover:underline">View All</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {genres.map((genre) => (
                <div key={genre.id} className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer group shadow-sm">
                  <h4 className="font-bold text-gray-900 dark:text-white group-hover:scale-105 transition-transform">{genre.name}</h4>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Genre Collection</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
