import { NavLink } from "react-router-dom";
import "./NotFound.scss";

function NotFound() {
  return (
    <div className="not-found grid-background  mt-20 pb-20 ">
      <div className="text-center max-w-lg px-4 mx-auto">
        <h1 className="not-found__title">404</h1>

        <div className="not-found__icon mx-auto flex">
          <span className="not-found__decoration rotate-12  animate-bounce"></span>
          <i className="icon-sad"></i>
          <span className="not-found__dots animate-pulse"></span>
        </div>

        <h2>عفواً! الصفحة غير موجودة</h2>

        <p>
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار
          الصحيح.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4  mt-10">
          <NavLink to="/home" className="generic-btn">
            <i className="icon-home"></i>
            الذهاب للرئيسية
          </NavLink>

          <NavLink to="/blog" className="generic-btn generic-btn--white">
            <i className="icon-newspaper"></i>
            تصفح المقالات
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
