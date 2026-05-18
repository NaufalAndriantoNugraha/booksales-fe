import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../_services/auth";

export default function Navbar() {
  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (token) {
      await logout({ token });
    }
    navigate("/login");
  };

  const activeClassName =
    "block py-2 pr-4 pl-3 text-white rounded-lg bg-black lg:px-4 lg:py-2 dark:text-white transition-all duration-200";
  const inactiveClassName =
    "block py-2 pr-4 pl-3 text-gray-500 rounded-lg hover:bg-gray-100 lg:px-4 lg:py-2 dark:text-gray-400 lg:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white transition-all duration-200";

  return (
    <>
      <header>
        <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-gray-800 border-b dark:border-gray-700">
          <div className="flex items-center justify-between mx-auto max-w-screen-xl w-full">
            {/* Left: Branding */}
            <div className="w-1/4 flex justify-start">
              <Link to={"/"} className="flex items-center">
                <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
                  Digital Library
                </span>
              </Link>
            </div>

            {/* Center: Navigation Menu */}
            <div className="hidden lg:flex flex-1 justify-center">
              <ul className="flex flex-row space-x-4 font-medium">
                <li>
                  <NavLink
                    to={"/"}
                    className={({ isActive }) =>
                      isActive ? activeClassName : inactiveClassName
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/books"}
                    className={({ isActive }) =>
                      isActive ? activeClassName : inactiveClassName
                    }
                  >
                    Books
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/authors"}
                    className={({ isActive }) =>
                      isActive ? activeClassName : inactiveClassName
                    }
                  >
                    Author
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/genres"}
                    className={({ isActive }) =>
                      isActive ? activeClassName : inactiveClassName
                    }
                  >
                    Genre
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Right: Buttons */}
            <div className="w-1/4 flex justify-end items-center">
              <div className="hidden lg:flex items-center space-x-2">
                {token && userInfo ? (
                  <>
                    <Link
                      to={userInfo.role === "admin" ? "/admin" : "/dashboard"}
                      className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800"
                    >
                      {userInfo.name}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 dark:bg-red-600 dark:hover:bg-red-700 focus:outline-none dark:focus:ring-red-800"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to={"login"}
                      className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800"
                    >
                      Login
                    </Link>
                    <Link
                      to={"register"}
                      className="text-white bg-black hover:bg-gray-800 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 dark:bg-gray-700 dark:hover:bg-gray-600 focus:outline-none dark:focus:ring-gray-800"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                data-collapse-toggle="mobile-menu-2"
                type="button"
                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                aria-controls="mobile-menu-2"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="hidden lg:hidden w-full px-4 pb-4" id="mobile-menu-2">
            <ul className="flex flex-col mt-4 font-medium space-y-2">
              <li>
                <NavLink
                  to={"/"}
                  className={({ isActive }) =>
                    isActive ? activeClassName : inactiveClassName
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/books"}
                  className={({ isActive }) =>
                    isActive ? activeClassName : inactiveClassName
                  }
                >
                  Books
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/authors"}
                  className={({ isActive }) =>
                    isActive ? activeClassName : inactiveClassName
                  }
                >
                  Author
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/genres"}
                  className={({ isActive }) =>
                    isActive ? activeClassName : inactiveClassName
                  }
                >
                  Genre
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
}
