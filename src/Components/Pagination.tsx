import Button from "./Button";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
};

function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
      <Button
        varient="secondary"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className="border  border-gray-200 rounded-xl px-4 py-3"
      >
        Previous
      </Button>
      <p>
        Page {currentPage} of {totalPages}
      </p>
      <Button
        varient="secondary"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className="border  border-gray-200 rounded-xl px-4 py-3"
      >
        Next
      </Button>
    </div>
  );
}

export default Pagination;
