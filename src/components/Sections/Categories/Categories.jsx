import CategoryCard from "../../CategoryCard/CategoryCard";
import SectionHeader from "../../SectionHeader/SectionHeader";
function Categories({ categories }) {
  const badgeProps = {
    text: "التصنيفات",
    showDots: true,
  };
  const sectionInfo = {
    title: "استكشف حسب الموضوع",
    description: "اعثر على محتوى مصمم حسب اهتماماتك",
  };

  return (
    <>
      <section className="py-24 generic-dark-bg relative ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            headerBage={true}
            badgeProps={badgeProps}
            sectionInfo={sectionInfo}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category,index) => (
              <CategoryCard category={category} key={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default Categories;
