import { NavLink } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import Statistics from "../../components/Statistics/Statistics";
import FeaturedBlogs from "../../components/Sections/FeaturedBlogs/FeaturedBlogs.jsx";
import { useState, useEffect } from "react";
import { getBlogs, getCategories } from "../../services/Blog.js";
import Categories from "../../components/Sections/Categories/Categories.jsx";
import LastestBlog from "../../components/Sections/LastestBlog/LastestBlog.jsx";
function Home() {
  const badgeProps = {
    text: "مرحباً بك في عدسة",
    showDots: true,
  };
  const homeStatistics = [
    { icon: "newspaper", number: "+50", label: "مقالة" },
    { icon: "users", number: "+10ألف", label: "قارئ" },
    { icon: "folder-open", number: "4", label: "تصنيفات" },
    { icon: "pen-nib", number: "6", label: "كاتب" },
  ];
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const fetchBlogs = async () => {
    const blogs = await getBlogs();
    setBlogs(blogs.data.posts);
  };
  const fetchCategories = async () => {
    const categories = await getCategories();
    setCategories(categories.data.categories);
  };
  useEffect(() => {
    fetchBlogs();
    fetchCategories();
  }, []);
  return (
    <>
      <PageHero
        badgeProps={badgeProps}
        title={
          <>
            اكتشف <span>فن</span> <br /> التصوير الفوتوغرافي
          </>
        }
        subtitle={
          "انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير."
        }
      >
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12 mt-10">
          <NavLink to="/blog" className="generic-btn  ">
            استكشف المقالات <i className="icon-arrow-long rotate-180"></i>
          </NavLink>
          <NavLink className="generic-btn generic-btn--white">
            <i className="icon-info"></i> اعرف المزيد
          </NavLink>
        </div>
        <Statistics Statistics={homeStatistics} />
      </PageHero>
      <FeaturedBlogs blogs={blogs.filter((blog) => blog.featured)} />
      <Categories categories={categories} />
      <LastestBlog blogs={blogs.slice(0, 3)} />
    </>
  );
}

export default Home;
