import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <>
      <section className="bg-white dark:bg-gray-900">
        <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-12">
          <h1 className="mb-10 text-4xl font-black tracking-tight leading-none text-gray-900 md:text-5xl lg:text-7xl dark:text-white">
            Discover Your Next <span className="text-black dark:text-gray-100">Great Adventure</span>
          </h1>
          <p className="mb-10 text-lg font-medium text-gray-500 lg:text-2xl sm:px-16 xl:px-48 dark:text-gray-400 leading-relaxed">
            Access a world-class collection of literature, featuring renowned authors and diverse genres. Your journey into infinite knowledge starts here.
          </p>
          <div className="flex flex-col mb-8 lg:mb-16 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
            <Link to="/books" className="inline-flex justify-center items-center py-4 px-10 text-base font-bold text-center text-white rounded-2xl bg-black hover:bg-gray-800 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-900 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-black/20">
                Explore Library
                <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </Link>
            <Link to="/register" className="inline-flex justify-center items-center py-4 px-10 text-base font-bold text-center text-gray-900 rounded-2xl border border-gray-200 hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800 transition-all transform hover:scale-105 active:scale-95">
                Join Now
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}