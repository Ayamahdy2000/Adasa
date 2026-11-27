import "./NoData.scss";

function NoData({ title, description, onClickBtn, icon, textBtn }) {
  return (
    <div className="no-data">
      <div className="no-data__icon">
        <i className="icon-sad"></i>
      </div>

      <h3 className="no-data__title">{title}</h3>

      <p className="no-data__description">{description}</p>

      <button className="generic-btn cursor-pointer" onClick={onClickBtn}>
        <i className={`icon-${icon}`}></i> {textBtn}
      </button>
    </div>
  );
}

export default NoData;
