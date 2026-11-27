import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import "./Navbar.scss";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: "home", label: "الرئيسية", path: "/home" },
    { id: "blog", label: "المدونة", path: "/blog" },
    { id: "about", label: "من نحن", path: "/about" },
  ];

  return (
    <nav dir="rtl" className="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <NavLink to="/" className="flex items-center gap-3 navbar__image">
            <img src={logo} alt="logo" />
            <div className="flex flex-col">
              <span className="navbar__title">عدسة</span>
              <span className=" hidden sm:block navbar__desc">
                عالم التصوير الفوتوغرافي
              </span>
            </div>
          </NavLink>
          <div className="hidden md:flex items-center navbar__items ">
            {navLinks.map((link) => {
              return (
                <NavLink
                  className="navbar__link px-5 py-2.5 "
                  key={link.id}
                  to={link.path}
                >
                  {link.label}
                </NavLink>
              );
            })}
          </div>
          <div className="hidden md:flex items-center gap-4">
            <NavLink to="/blog" className="generic-btn">
              ابدأ القراءة
            </NavLink>
          </div>
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={isOpen}
              className=""
            >
              {isOpen ? (
                <i className="icon-x"></i>

              ) : (
                <i className="icon-bars"></i>

              )}
            </button>
          </div>
        </div>
        
      </div>
     
        <div
          className={`md:hidde navbar__mobile-menu   ${
            isOpen ? "navbar__mobile-menu--open" : ""
          }`}
        >
          <div className="flex flex-col navbar__items">
            {navLinks.map((link) => {
              return (
                <NavLink
                  key={link.id}
                  to={link.path}
                  onClick={() => {
                    setIsOpen(false);
                  }}
                  className="navbar__link"
                >
                  {link.label}
                </NavLink>
              );
            })}
          </div>

          <NavLink
            to="/blog"
            onClick={() => setIsOpen(false)}
            className="generic-btn w-full mt-2 flex justify-center"
          >
            ابدأ القراءة
          </NavLink>
        </div>
     
    </nav>
  );
}
export default Navbar;
