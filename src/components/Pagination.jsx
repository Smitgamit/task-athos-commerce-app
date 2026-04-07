import React from "react";

const PaginationComponent = ({
  pagination,
  prevPageHandler,
  nextPageHandler,
}) => {
  const { currentPage, totalPages } = pagination;
  return (
    <div className="pagination">
      {currentPage !== 1 && (
        <button className="app-button" onClick={prevPageHandler}>
          {" "}
          Previous{" "}
        </button>
      )}
      <h3>
        {" "}
        {currentPage} / {totalPages}
      </h3>
      {currentPage !== totalPages && (
        <button
          className="app-button"
          onClick={nextPageHandler}
          //   className=""
        >
          Next
        </button>
      )}
    </div>
  );
};

export default PaginationComponent;
