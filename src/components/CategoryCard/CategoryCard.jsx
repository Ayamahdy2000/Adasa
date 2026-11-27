import { Link } from "react-router-dom";
import "./CategoryCard.scss"
 function CategoryCard({ category }) {
  return (
   <Link className="category-card">
      <div className="category-card__icon-box">
        <i className={`icon-${category.icon}`}></i>
      </div>

      <div className="category-card__content">
        <h3 className="category-card__title">
          {category.name}
        </h3>
        <p className="category-card__count">
          {category.count} مقالة
        </p>
      </div>
    </Link>
  );
}

export default  CategoryCard