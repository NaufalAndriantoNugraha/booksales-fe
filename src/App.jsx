// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import PublicLayout from "./layouts/public";
// import Home from "./pages/public";
// import Books from "./pages/public/books";
// import Login from "./pages/auth/login";
// import Register from "./pages/auth/register";
// import Dashboard from "./pages/admin";
// import AdminTransactions from "./pages/admin/transactions";
// import AdminLayout from "./layouts/admin";
// import AdminBooks from "./pages/admin/books";
// import BookCreate from "./pages/admin/books/create";
// import AdminAuthors from "./pages/admin/authors";
// import AuthorCreate from "./pages/admin/authors/create";
// import AdminGenres from "./pages/admin/genres";
// import GenreCreate from "./pages/admin/genres/create";
// import BookEdit from "./pages/admin/books/edit";
// import ShowBook from "./pages/public/books/show";
// import AuthorEdit from "./pages/admin/authors/edit";
// import GenreEdit from "./pages/admin/genres/edit";

// export default function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <Routes>
//           <Route element={<PublicLayout />}>
//             <Route index element={<Home />} />

//             <Route path="books">
//               <Route index element={<Books />} />
//               <Route path="show/:id" element={<ShowBook />} />
//             </Route>

//             <Route path="login" element={<Login />} />
//             <Route path="register" element={<Register />} />
//           </Route>

//           <Route path="admin" element={<AdminLayout />}>
//             <Route index element={<Dashboard />} />

//             <Route path="books">
//               <Route index element={<AdminBooks />} />
//               <Route path="add" element={<BookCreate />} />
//               <Route path="edit/:id" element={<BookEdit />} />
//             </Route>

//             <Route path="authors">
//               <Route index element={<AdminAuthors />}></Route>
//               <Route path="add" element={<AuthorCreate />}></Route>
//               <Route path="edit/:id" element={<AuthorEdit />} />
//             </Route>

//             <Route path="genres">
//               <Route index element={<AdminGenres />}></Route>
//               <Route path="add" element={<GenreCreate />}></Route>
//               <Route path="edit/:id" element={<GenreEdit />} />
//             </Route>

//             <Route path="transactions" element={<AdminTransactions />} />
//           </Route>
//         </Routes>
//       </BrowserRouter>
//     </>
//   );
// }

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
import BookEdit from "./pages/admin/books/edit";
import ShowBook from "./pages/public/books/show";
import AuthorEdit from "./pages/admin/authors/edit";
import GenreEdit from "./pages/admin/genres/edit";
import ProtectedRoute from "./components/protectedRoute";
import PublicAuthors from "./pages/public/authors";
import PublicGenres from "./pages/public/genres";
import UserLayout from "./layouts/user";
import UserDashboard from "./pages/member";
import MemberBooks from "./pages/member/books";
import MemberBookShow from "./pages/member/books/show";
import MemberAuthors from "./pages/member/authors";
import MemberGenres from "./pages/member/genres";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public — semua orang bisa akses */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="books">
            <Route index element={<Books />} />
            <Route path="show/:id" element={<ShowBook />} />
          </Route>
          <Route path="authors" element={<PublicAuthors />} />
          <Route path="genres" element={<PublicGenres />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Admin only — hanya admin yang bisa akses */}
        <Route
          path="admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="books">
            <Route index element={<AdminBooks />} />
            <Route path="add" element={<BookCreate />} />
            <Route path="edit/:id" element={<BookEdit />} />
          </Route>
          <Route path="authors">
            <Route index element={<AdminAuthors />} />
            <Route path="add" element={<AuthorCreate />} />
            <Route path="edit/:id" element={<AuthorEdit />} />
          </Route>
          <Route path="genres">
            <Route index element={<AdminGenres />} />
            <Route path="add" element={<GenreCreate />} />
            <Route path="edit/:id" element={<GenreEdit />} />
          </Route>
          <Route path="transactions" element={<AdminTransactions />} />
        </Route>

        {/* User Dashboard — hanya customer yang bisa akses */}
        <Route
          path="dashboard"
          element={
            <ProtectedRoute role="customer">
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<UserDashboard />} />
          <Route path="books" element={<MemberBooks />} />
          <Route path="books/show/:id" element={<MemberBookShow />} />
          <Route path="authors" element={<MemberAuthors />} />
          <Route path="genres" element={<MemberGenres />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
