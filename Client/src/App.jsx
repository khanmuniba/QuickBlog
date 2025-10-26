import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import Layout from "./Pages/admin/Layout";
import Dashboard from "./Pages/admin/Dashboard";
import AddBlog from "./Pages/admin/AddBlog";
import ListBlog from "./Pages/admin/LIstBlog";
import Comments from "./Pages/admin/Comments";
import PublicLayout from "./Components/PublicLayout";
import Login from "./Components/admin/Login";
import 'quill/dist/quill.snow.css'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAppContext } from "./Context/AppContext";
function App() {
  const{token}=useAppContext()
  return (
    <>
    <ToastContainer/>
    <Routes>
      {/* ✅ Public Routes with Navbar & Footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<Blog />} />
      </Route>

      {/* ✅ Admin Routes (no Navbar/Footer) */}
      <Route path="/admin" element={token?<Layout />:<Login/>}>
        <Route index element={<Dashboard />} />
        <Route path="addBlog" element={<AddBlog />} />
        <Route path="listBlog" element={<ListBlog />} />
        <Route path="comments" element={<Comments />} />
      </Route>
    </Routes>
    </>
  );
}

export default App;
