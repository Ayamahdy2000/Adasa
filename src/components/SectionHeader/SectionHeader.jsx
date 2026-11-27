import { Link } from "react-router-dom";
import SectionBadge from "../SectionBadge/SectionBadge";

function SectionHeader({ badgeProps, headerBage, sectionInfo }) {
  return (
    <>
      <div
        className={`mb-12  ${!sectionInfo.path ? "flex flex-col items-center" : ""}`}
      >
        <SectionBadge badgeProps={badgeProps} headerBage={headerBage} />

        <h2 className="generic-title mt-4 ">{sectionInfo.title}</h2>
        <div className="md:flex justify-between items-center mt-4 ">
          <p className="generic-subtitle">{sectionInfo.description}</p>
          {sectionInfo.path && (
            <Link
              className={`generic-btn  w-max ${sectionInfo.transparent ? "generic-btn--transparent" : "generic-btn--square"}`}
              to={sectionInfo.path}
            >
              {sectionInfo.btnText}
              <i className={`icon-${sectionInfo.btnIcon} rotate-180`}></i>
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
export default SectionHeader;


