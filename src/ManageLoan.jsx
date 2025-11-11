import React, { useState } from "react";
import "./index.css";

export default function ManageLoan({ onQuit, books, loans, setLoans }) {
  const [formData, setFormData] = useState({
    borrower: "",
    bookId: "",
    duration: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.borrower || !formData.bookId || !formData.duration) {
      alert("Please fill in all fields");
      return;
    }

    const selectedBook = books.find(
      (book) => (book.isbn13 || book.id) === formData.bookId
    );
    if (!selectedBook) {
      alert("Selected book not found");
      return;
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + parseInt(formData.duration) * 7);

    const newLoan = {
      id: Date.now().toString(),
      borrower: formData.borrower,
      bookId: formData.bookId,
      bookTitle: selectedBook.title,
      bookImage: selectedBook.image,
      dueDate: dueDate.toLocaleDateString(),
      loanDate: new Date().toLocaleDateString(),
    };

    setLoans((prev) => [...prev, newLoan]);

    // Reset form
    setFormData({
      borrower: "",
      bookId: "",
      duration: "",
    });
  };

  const getAvailableBooks = () => {
    if (!books) return [];
    const loanedBookIds = loans.map((loan) => loan.bookId);
    return books.filter(
      (book) => !loanedBookIds.includes(book.isbn13 || book.id)
    );
  };

  const availableBooks = getAvailableBooks();

  const handleReturnBook = (loanId) => {
    setLoans((prev) => prev.filter((loan) => loan.id !== loanId));
  };

  return (
    <div className="manageLoanContainer">
      <div className="manageLoanHeader">
        <h1>Loan Book</h1>
        <button onClick={onQuit} className="quitButton">
          Quit
        </button>
      </div>
      <div className="loanFormSection">
        <form onSubmit={handleSubmit}>
          <label>
            Borrower:{" "}
            <input
              type="text"
              name="borrower"
              value={formData.borrower}
              onChange={handleInputChange}
            />
          </label>
          <label>
            Select Book:
            <select
              name="bookId"
              value={formData.bookId}
              onChange={handleInputChange}
              disabled={!availableBooks || availableBooks.length === 0}
            >
              <option value="">
                {!availableBooks || availableBooks.length === 0
                  ? "No books available"
                  : "Select a book"}
              </option>
              {availableBooks &&
                availableBooks.length > 0 &&
                availableBooks.map((book) => (
                  <option
                    key={book.isbn13 || book.id}
                    value={book.isbn13 || book.id}
                  >
                    {book.title} by {book.author}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Loan Duration: (in weeks)
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
            />
          </label>
          <button type="submit" className="manageLoansButton">
            Add Loan
          </button>
        </form>
      </div>
      <div className="currentLoansSection">
        <h2>Currently on loan</h2>
        <div>
          {loans.length === 0 ? (
            <p>No books currently on loan</p>
          ) : (
            loans.map((loan) => (
              <div key={loan.id} className="loanItem">
                <div className="loanContent">
                  <div className="loanImage">
                    {loan.bookImage ? (
                      <img src={loan.bookImage} alt={loan.bookTitle} />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                  </div>
                  <div className="loanDetails">
                    <p>
                      <strong>Borrower:</strong> {loan.borrower}
                    </p>
                    <p>
                      <strong>Book Title:</strong> {loan.bookTitle}
                    </p>
                    <p>
                      <strong>Due Date:</strong> {loan.dueDate}
                    </p>
                  </div>
                </div>
                <button
                  className="returnBookButton"
                  onClick={() => handleReturnBook(loan.id)}
                >
                  Return Book
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
