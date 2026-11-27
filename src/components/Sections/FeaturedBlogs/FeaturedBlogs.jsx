import SectionHeader from "../../SectionHeader/SectionHeader";
import BlogCard from "../../BlogCard/BlogCard.jsx";
function Featuredblogs({ blogs }) {

  
  const badgeProps = {
    text: "مميز",
    showDots: true,
  };
  const sectionInfo = {
    title: "مقالات مختارة",
    description: "محتوى منتقى لبدء رحلة تعلمك",
    path: "/blog",
    btnText: "عرض الكل",
    btnIcon: "arrow",
    transparent: false,
  };

  return (
    <>
      <section className="py-24 generic-dark-bg relative ">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-500/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            headerBage={true}
            badgeProps={badgeProps}
            sectionInfo={sectionInfo}
          />
          {blogs?.map((blog) => (
            <div className="mb-6" key={blog.id}>
              <BlogCard blog={blog} showFeatured={true} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export default Featuredblogs;
