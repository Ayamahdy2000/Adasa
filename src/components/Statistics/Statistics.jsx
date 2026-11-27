import "./Statistics.scss"
const Statistics = ({ Statistics }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12">
      {Statistics.map((item, index) => (
        <div 
          key={index} 
          className="Statistics-card p-4"
        >
          <i className={`icon-${item.icon}`}></i>
          <h3 className="Statistics-card__num">
            {item.number}
          </h3>
          <p className="Statistics-card__label">{item.label}</p>
        </div>
      ))}
    </div>
  );
};

export default Statistics;