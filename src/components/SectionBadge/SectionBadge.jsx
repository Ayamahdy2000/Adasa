import "./SectionBadge.scss";
const SectionBadge = ({ badgeProps, headerBage = false }) => {
  return (
    <div className={`badage  ${headerBage ? "badage--header mb-0" : "mb-8"}`}>
      {badgeProps.showDots && (
        <span className="badage__dot">
          <span className="badage__dot__animate"></span>
          <span className="badage__dot__fill"></span>
        </span>
      )}

      {badgeProps.icon && (
        <i className={`badage__icon icon-${badgeProps.icon}`}>
       
        </i>
      )}

      <span className="badage__text">{badgeProps.text}</span>
    </div>
  );
};

export default SectionBadge;
