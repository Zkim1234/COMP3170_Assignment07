import React, { useState, useEffect } from "react";

export default function BookDetail({ book, onQuit, isLoaned, loanInfo }) {
  const [similarBooks, setSimilarBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSimilarBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        // Use author as primary search, fallback to title words
        let searchQuery =
          book.author || book.title.split(" ").slice(0, 2).join(" ");

        const response = await fetch(
          `https://api.itbook.store/1.0/search/${encodeURIComponent(
            searchQuery
          )}`
        );
        const data = await response.json();

        if (data && data.books) {
          // Filter out the current book and limit to 6 results
          const filtered = data.books
            .filter((similarBook) => similarBook.isbn13 !== book.isbn13)
            .slice(0, 6);
          setSimilarBooks(filtered);
        }
      } catch (err) {
        setError("Failed to load similar books");
        console.error("Error fetching similar books:", err);
      } finally {
        setLoading(false);
      }
    };

    if (book) {
      fetchSimilarBooks();
    }
  }, [book]);
  return (
    <div className="bookDetailContainer">
      <div className="bookDetailHeader">
        <p className="bookDirectory">Book / {book.title}</p>
        <button onClick={onQuit} className="quitButton">
          Back to Catalog
        </button>
      </div>

      <div className="bookDetailMain">
        <div className="bookDetailImageSection">
          <div className="bookDetailImage">
            {book.image ? (
              <img src={book.image} alt={book.title} />
            ) : (
              <div className="no-image">No Image Available</div>
            )}
          </div>
        </div>

        <div className="bookDetailInfoSection">
          <h2 className="bookDetailTitle">{book.title}</h2>
          {book.subtitle && (
            <h3 className="bookDetailSubtitle">{book.subtitle}</h3>
          )}

          <div className="bookDetailInfo">
            {book.author && (
              <p className="bookDetailAuthor">
                <strong>Author:</strong> {book.author}
              </p>
            )}
            {book.publisher && (
              <p className="bookDetailPublisher">
                <strong>Publisher:</strong> {book.publisher}
              </p>
            )}
            {book.pages && (
              <p className="bookDetailPages">
                <strong>Pages:</strong> {book.pages}
              </p>
            )}
            {book.language && (
              <p className="bookDetailLanguage">
                <strong>Language:</strong> {book.language}
              </p>
            )}
            {book.year && (
              <p className="bookDetailYear">
                <strong>Year:</strong> {book.year}
              </p>
            )}
            {book.isbn13 && (
              <p className="bookDetailIsbn">
                <strong>ISBN:</strong> {book.isbn13}
              </p>
            )}
            {book.price && (
              <p className="bookDetailPrice">
                <strong>Price:</strong> {book.price}
              </p>
            )}
            {isLoaned && loanInfo && (
              <div className="bookDetailLoanStatus">
                <p className="loanStatusLabel">
                  <strong>Status:</strong>{" "}
                  <span className="loaned-text">CURRENTLY ON LOAN</span>
                </p>
                <p className="loanDetailBorrower">
                  <strong>Borrower:</strong> {loanInfo.borrower}
                </p>
                <p className="loanDetailDueDate">
                  <strong>Due Date:</strong> {loanInfo.dueDate}
                </p>
                <p className="loanDetailLoanDate">
                  <strong>Loan Date:</strong> {loanInfo.loanDate}
                </p>
              </div>
            )}
          </div>

          <div className="bookDetailActions">
            <button
              className="viewFullDetailsButton"
              onClick={() => window.open(book.url, "_blank")}
            >
              View on Store Website
            </button>
          </div>
        </div>
      </div>

      {/* Similar Books Section */}
      <div className="similarBooksSection">
        <h3 className="similarBooksTitle">Similar Books</h3>

        {loading && (
          <div className="similarBooksLoading">
            <p>Loading similar books...</p>
          </div>
        )}

        {error && (
          <div className="similarBooksError">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && similarBooks.length > 0 && (
          <div className="similarBooksGrid">
            {similarBooks.map((similarBook) => (
              <div key={similarBook.isbn13} className="similarBookCard">
                <div className="similarBookImage">
                  {similarBook.image ? (
                    <img src={similarBook.image} alt={similarBook.title} />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </div>
                <div className="similarBookInfo">
                  <h4 className="similarBookTitle">{similarBook.title}</h4>
                  {similarBook.subtitle && (
                    <p className="similarBookSubtitle">
                      {similarBook.subtitle}
                    </p>
                  )}
                  <p className="similarBookPrice">{similarBook.price}</p>
                  <button
                    className="similarBookButton"
                    onClick={() => window.open(similarBook.url, "_blank")}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && similarBooks.length === 0 && (
          <div className="noSimilarBooks">
            <p>No similar books found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
