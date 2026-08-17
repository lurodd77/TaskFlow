export default function Pagination({
  page,
  onPageChange,
}) {
  return (
    <div className="pagination">
      <button
        onClick={() =>
          onPageChange(
            Math.max(1, page - 1)
          )
        }
        disabled={page === 1}
      >
        Précédent
      </button>

      <span>
        Page {page}
      </span>

      <button
        onClick={() =>
          onPageChange(page + 1)
        }
      >
        Suivant
      </button>
    </div>
  );
}