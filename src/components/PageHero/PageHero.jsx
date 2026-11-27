import "./PageHero.scss";
import SectionBadge from "../SectionBadge/SectionBadge";
const PageHero = ({ badgeProps, title, subtitle, children }) => {
  return (
    <section className=" mt-20 py-20 px-4 page-hero grid-background">
      <div className="text-center max-w-4xl mx-auto">
        {badgeProps && <SectionBadge badgeProps={badgeProps} />}

        <h1 className="page-hero__title ">
          {title}
        </h1>
        <p className="page-hero__subtitle ">
          {subtitle}
        </p>

        {children && <div className="">{children}</div>}
      </div>
    </section>
  );
};

export default PageHero;
