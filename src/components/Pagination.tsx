import React from "react";
import { PaginationProps } from "types/pagination";
import Button from "./Button";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div>
      <Button
        label="Previous"
        onClick={handlePrev}
        disabled={currentPage === 1}
      />

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <Button
        label="Next"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      />
    </div>
  );
};

export default Pagination;
