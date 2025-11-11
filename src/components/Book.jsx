function Book({ book, isClicked, onBookClick, isLoaned, onViewDetails }) {
  function handleClick(e) {
    e.stopPropagation();
    onBookClick();
  }

  function handleViewDetails(e) {
    e.stopPropagation();
    onViewDetails(book);
  }

  return (
    <div
      className={`bookDetails ${isClicked ? "bookClicked" : ""} ${
        isLoaned ? "bookLoaned" : ""
      }`}
      onClick={handleClick}
    >
      <div className="imageContainer">
        {book.image ? (
          <img src={book.image} alt={book.title} />
        ) : (
          <div className="no-image">No Image</div>
        )}
      </div>
      <h3 className="title">{book.title}</h3>
      {book.author && <p className="author">by {book.author}</p>}
      {book.publisher && (
        <p className="publisher">Publisher: {book.publisher}</p>
      )}
      <p className="price">{book.price}</p>
      {isLoaned && (
        <p className="loanStatus">
          <strong>LOANED</strong>
        </p>
      )}
      <button className="viewDetailsButton" onClick={handleViewDetails}>
        View Details
      </button>
    </div>
  );
}

export { Book };
