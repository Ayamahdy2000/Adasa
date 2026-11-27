import SectionHeader from "../../SectionHeader/SectionHeader";
import BlogCard from "../../BlogCard/BlogCard";
function LastestBlog({ blogs }) {
  const badgeProps = {
    text: "الأحدث",
    showDots: true,
  };
  const sectionInfo = {
    title: "أحدث المقالات",
    description: "محتوى جديد طازج من المطبعة",
    path: "/blog",
    btnText: " عرض جميع المقالات",
    btnIcon: "arrow-long",
    transparent: true,
  };

  return (
    <>
      <section className="py-24 generic-dark-bg relative ">
        <div className="absolute bottom-0 left-0 w-1/3 h-full pointer-events-none bg-gradient-to-r from-orange-500/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            headerBage={true}
            badgeProps={badgeProps}
            sectionInfo={sectionInfo}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {blogs?.map((blog) => (
              <div className="mb-8" key={blog.id}>
                <BlogCard blog={blog} showColCard={true} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default LastestBlog;
