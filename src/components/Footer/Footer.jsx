import { NavLink } from "react-router-dom";

import "./Footer.scss";

 function Footer({ categories }) {
  return (
    <footer className="footer">
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="footer__brand">
            <NavLink to="/" className="footer__logo">
              <span className="footer__logo-icon">ع</span>
              <span>عدسة</span>
            </NavLink>

            <p>
              مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين
              ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="footer__socials">
              <a href="https://x.com" target="_blank" rel="noreferrer">
                <i className="icon-x"></i>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <i className="icon-github"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <i className="icon-linkedin"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                <i className="icon-youtube"></i>
              </a>
            </div>
          </div>

          <div className="footer__column">
            <h2>استكشف</h2>

            <ul className="space-y-4">
              <li>
                <NavLink to="/">الرئيسية</NavLink>
              </li>
              <li>
                <NavLink to="/blog">المدونة</NavLink>
              </li>
              <li>
                <NavLink to="/about">من نحن</NavLink>
              </li>
            </ul>
          </div>

          <div className="footer__column">
            <h2>التصنيفات</h2>
            <ul className="space-y-4">
              {categories.slice(0, 4).map((category) => (
                <li key={category.name}>
                  <NavLink to={`/blog/${category.name}`} className="category">
                    {category.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <section className="footer__newsletter">
            <h2>ابقى على اطلاع</h2>
            <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>

            <div className="generic-input mb-3">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                aria-label="بريدك الإلكتروني"
              />
            </div>
            <button className="generic-btn w-full" type="button">
              اشترك
            </button>
          </section>
        </div>
      </div>
      <div className="footer__copyright">
        <div className=" max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>
              © 2026 عدسة. صنع بكل
              <i className="icon-heart-solid-full"></i> جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6">
              <NavLink to="/">سياسة الخصوصية</NavLink>
              <NavLink to="/">شروط الخدمة</NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;