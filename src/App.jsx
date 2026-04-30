import { BrowserRouter, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/public";
import Home from "./pages/public";
import Books from "./pages/public/books";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Dashboard from "./pages/admin";
import AdminTransactions from "./pages/admin/transactions";
import AdminLayout from "./layouts/admin";
import AdminBooks from "./pages/admin/books";
import BookCreate from "./pages/admin/books/create";
import AdminAuthors from "./pages/admin/authors";
import AuthorCreate from "./pages/admin/authors/create";
import AdminGenres from "./pages/admin/genres";
import GenreCreate from "./pages/admin/genres/create";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="books" element={<Books />} />

            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="books">
              <Route index element={<AdminBooks />} />
              <Route path="add" element={<BookCreate />} />
            </Route>

            <Route path="authors">
              <Route index element={<AdminAuthors />}></Route>
              <Route path="add" element={<AuthorCreate />}></Route>
            </Route>

            <Route path="genres">
              <Route index element={<AdminGenres />}></Route>
              <Route path="add" element={<GenreCreate />}></Route>
            </Route>

            <Route path="transactions" element={<AdminTransactions />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
