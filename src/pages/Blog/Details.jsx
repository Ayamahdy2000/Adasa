import { getBlogs } from "../../services/Blog.js";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./Blog.scss";
function Details() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const fetchBlogs = async () => {
    const blogs = await getBlogs();
    setBlog(blogs.data.posts.find((el) => el.id == id));
  };
  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <>
      {blog && (
        <section className="mt-20  generic-dark-bg blog-details">
          <div className="blog-details__banner ">
            <img
              className="blog-details__img"
              src={blog.image}
              alt={blog.name}
            />
            <div className="blog-details__bg"></div>

            <div className="absolute inset-0 z-2 max-w-4xl mx-auto py-20 px-4">
              <div className="flex gap-3 ">
                <span className="blog-details__category">{blog.category}</span>
                <span className="blog-details__timeInfo">
                  -{" "}
                  {new Date(blog.date).toLocaleDateString("ar-EG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}{" "}
                  -
                </span>
                <span className="blog-details__timeInfo">{blog.readTime}</span>
              </div>
              <h1>{blog.title}</h1>
              <div className="blog-details__author">
                <img src={blog.author.avatar} alt={blog.author.name} />
                <div>
                  <p>{blog.author.name}</p>
                  <p>{blog.author.role}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid lg:grid-cols-[1fr_300px] gap-12">
              <div className="blog-details__excerpt">{blog.excerpt}</div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
export default Details;
