import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { getCategories } from "../services/Blog.js";
import { useState, useEffect } from "react";

function MainLayout() {
  const [categories, setCategories] = useState([]);
  const fetchCategories = async () => {
    const categories = await getCategories();
    setCategories(categories.data.categories);
  };
  useEffect(() => {
    fetchCategories();
  }, []);
  return (
    <>
      <Navbar />
      <Outlet></Outlet>
      <Footer categories={categories} />
    </>
  );
}

export default MainLayout;
