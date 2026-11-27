import "./Pagination.scss";

function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).reverse();
  if (totalPages <= 1) return null;
  return (
    <div className="pagination-wrapper">
      <div className="pagination ">
        <button
          className="pagination__btn pagination__arrow"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          <i className="icon-arrow-left"></i>
        </button>
        {pages.map((page) => (
          <button
            key={page}
            className={`pagination__btn ${
              currentPage === page ? "pagination__btn--active" : ""
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
        <button
          className="pagination__btn pagination__arrow"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <i className="icon-arrow"></i>
        </button>
      </div>
      <p className="pagination__info">
        صفحة {currentPage} من {totalPages}
      </p>
    </div>
  );
}

export default Pagination;
