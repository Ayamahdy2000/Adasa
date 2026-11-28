import CategoriesTab from "../../components/CategoriesTab/CategoriesTab.jsx";
import { getCategories, getBlogs } from "../../services/Blog.js";
import { useState, useEffect, useMemo } from "react";
import PageHero from "../../components/PageHero/PageHero";
import { useParams } from "react-router-dom";
import BlogCard from "../../components/BlogCard/BlogCard.jsx";
import Pagination from "../../components/Pagination/Pagination";
import SearchInput from "../../components/SearchInput/SearchInput.jsx";
import NoData from "../../components/NoData/NoData.jsx";
import Loader from "../../components/Loader/Loader.jsx";
function Blog() {
  const categoryName = useParams();
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState("");
  const badgeProps = {
    text: "مدونتنا",
    showDots: false,
    icon: "blog-fill",
  };
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory = categoryName.categoryName
        ? blog.category === categoryName.categoryName
        : true;
      const matchesSearch = blog.title
        .toLowerCase()
        .includes(query.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [blogs, categoryName.categoryName, query]);
  const blogsPerPage = 6;
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const paginatedBlogs =
    filteredBlogs.length > 6
      ? filteredBlogs.slice(
          (currentPage - 1) * blogsPerPage,
          currentPage * blogsPerPage,
        )
      : filteredBlogs;
  //methods
  const fetchBlogs = async () => {
    const blogs = await getBlogs();
    setBlogs(blogs.data.posts);
  };
  const fetchCategories = async () => {
    const categories = await getCategories();
    setCategories(categories.data.categories);
  };
  const handleResetFilters = () => {
    setQuery("");
    setCurrentPage(1);
  };
  useEffect(() => {
    fetchCategories();
    fetchBlogs();
    setCurrentPage(1);
  }, []);
  useEffect(() => {
    setCurrentPage(1);
  }, [query, categoryName.categoryName]);
  return (
    <>
      <PageHero
        badgeProps={badgeProps}
        title={
          <>
            استكشف <span>مقالاتنا</span>
          </>
        }
        subtitle={"اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث"}
      ></PageHero>
      {categories.length > 0 && paginatedBlogs.length > 0 ? (
        <section className=" generic-dark-bg ">
          <div className="generic__header">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex justify-between items-center">
                <SearchInput value={query} onChange={setQuery} />
                <CategoriesTab categories={categories} />
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-center mb-8">
              <p className="text-info">
                عرض <span>{filteredBlogs.length} </span> مقالات
              </p>
              <div className="view">
                <button className="view__btn" onClick={() => setView("grid")}>
                  <i
                    className={`icon-grid ${view == "grid" ? "active" : ""}`}
                  ></i>
                </button>
                <button className="view__btn" onClick={() => setView("list")}>
                  <i
                    className={`icon-bars ${view == "list" ? "active" : ""}`}
                  ></i>
                </button>
              </div>
            </div>

            {paginatedBlogs.length > 0 ? (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
                    : "space-y-6"
                }
              >
                {paginatedBlogs.map((blog) => (
                  <BlogCard
                    key={blog.id}
                    blog={blog}
                    showColCard={view === "grid"}
                  />
                ))}
              </div>
            ) : (
              <NoData
                title="لا توجد مقالات"
                description="حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه"
                onClickBtn={handleResetFilters}
                icon="reset"
                textBtn="إعادة تعيين الفلاتر"
              />
            )}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </section>
      ) : (
        <Loader />
      )}
    </>
  );
}
export default Blog;
