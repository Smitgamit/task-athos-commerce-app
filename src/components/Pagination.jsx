import React from "react";

const PaginationComponent = ({
  pagination,
  prevPageHandler,
  nextPageHandler,
}) => {
  const { currentPage, totalPages } = pagination;
  return (
    <div className="flex items-center justify-center gap-4 mt-6 py-6">
      {currentPage !== 1 && (
        <button
          onClick={prevPageHandler}
          className="px-4 py-2 bg-gray-200 rounded-lg"
        >
          Previous
        </button>
      )}
      <h1 className="text-lg font-medium">
        {" "}
        {currentPage} / {totalPages}
      </h1>

      {currentPage !== totalPages && (
        <button
          onClick={nextPageHandler}
          className="px-4 py-2 bg-gray-200 rounded-lg"
        >
          Next
        </button>
      )}
    </div>
  );
};

export default PaginationComponent;
