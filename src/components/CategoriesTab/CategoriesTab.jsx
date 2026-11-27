import { NavLink } from "react-router-dom";
import "./CategoriesTab.scss";
function Categories({ categories }) {
  return (
    <div className="categories space-x-2">
      <NavLink
        to="/blog"
        end
        className="category"
      >
        جميع المقالات
      </NavLink>

      {categories.map((category) => (
        <NavLink
          key={category.name}
          to={`/blog/${category.name}`}
          className="category"
        >
          {category.name}
        </NavLink>
      ))}
    </div>
  );
}

export default Categories;
