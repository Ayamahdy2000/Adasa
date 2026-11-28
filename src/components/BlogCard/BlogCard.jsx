import { Link } from "react-router-dom";
import "./BlogCard.scss";
function BlogCard({ blog, showFeatured = false, showColCard = false }) {
  return (
    <Link
      to={`/blog/details/${blog.id}`}
      className={`blog-card ${showColCard ? "blog-card--col" : ""}`}
    >
      <div className="blog-card__image">
        <img src={blog.image} alt={blog.title} />

        {blog.featured && showFeatured && (
          <div className="blog-card__badge">
            <i className="icon-star"></i> مميز
          </div>
        )}
        {showColCard && (
          <div className="blog-card__badge blog-card__badge--category">
            {blog.category}
          </div>
        )}
      </div>
      <div className="blog-card__content">
        <div className="flex items-center gap-3 mb-4">
          {!showColCard && (
            <span className="blog-card__category">{blog.category}</span>
          )}
          <span className="blog-card__time">
            <i className="icon-clock"></i>
            {blog.readTime}
          </span>
          {showColCard && (
            <span className="blog-card__time blog-card__time--dot">
              {new Date(blog.date).toLocaleDateString("ar-EG", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          )}
        </div>
        <h2 className="blog-card__title">{blog.title}</h2>
        <p className="blog-card__excerpt">{blog.excerpt}</p>
        <div
          className={`flex justify-between items-center mt-auto ${showColCard ? "border-top " : ""}`}
        >
          <div className="blog-card__author">
            <div className="blog-card__author__img">
              <img src={blog.author.avatar} alt={blog.author.name} />
            </div>
            <div>
              <p className="blog-card__author__name">{blog.author.name}</p>
              {!showColCard ? (
                <p className="blog-card__date">
                  {new Date(blog.date).toLocaleDateString("ar-EG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              ) : (
                <p className="blog-card__date">{blog.author.role}</p>
              )}
            </div>
          </div>
          <button
            className={`generic-btn generic-btn--transparent ${showColCard ? "blog-card__category rounded-full w-8 h-8 " : ""}`}
            href={`/blog/${blog.id}`}
          >
            {!showColCard ? (
              <>
                اقرأ المقال
                <i className="icon-arrow-long rotate-180"></i>
              </>
            ) : (
              <i className="icon-arrow rotate-180"></i>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}

export default BlogCard;
