import { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import AddingNew from "./components/AddingNew.jsx";
import { Book } from "./components/Book.jsx";
import ManageLoan from "./ManageLoan.jsx";
import BookDetail from "./BookDetail.jsx";

function App() {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("bookCatalog");
    if (savedBooks) {
      return JSON.parse(savedBooks);
    }
    return [];
  });
  const [clickedBookId, setClickedBookId] = useState(null);
  const [editingBookId, setEditingBookId] = useState(null);
  const [showManageLoan, setShowManageLoan] = useState(false);
  const [showBookDetail, setShowBookDetail] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loans, setLoans] = useState(() => {
    const savedLoans = localStorage.getItem("bookLoans");
    if (savedLoans) {
      return JSON.parse(savedLoans);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("bookCatalog", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("bookLoans", JSON.stringify(loans));
  }, [loans]);

  function handleAddBook(newBook) {
    setBooks([...books, newBook]);
  }

  function handleBookClick(bookId) {
    if (clickedBookId === bookId) {
      setClickedBookId(null);
    } else {
      setClickedBookId(bookId);
    }
  }
  function handleDeleteBook() {
    if (clickedBookId && !isBookLoaned(clickedBookId)) {
      setBooks(
        books.filter((book) => (book.isbn13 || book.id) !== clickedBookId)
      );
      setClickedBookId(null);
    } else if (isBookLoaned(clickedBookId)) {
      alert("Cannot delete a book that is currently on loan.");
    }
  }

  function handleEditBook() {
    if (clickedBookId && !isBookLoaned(clickedBookId)) {
      setEditingBookId(clickedBookId);
    } else if (isBookLoaned(clickedBookId)) {
      alert("Cannot edit a book that is currently on loan.");
    }
  }

  function handleUpdateBook(updatedBook) {
    setBooks(
      books.map((book) =>
        (book.isbn13 || book.id) === updatedBook.id ? updatedBook : book
      )
    );
    setEditingBookId(null);
    setClickedBookId(null);
  }

  function handleCancelEdit() {
    setEditingBookId(null);
  }

  const [filter, setFilter] = useState("all");

  const categories = [
    ...new Set(books.map((book) => book.category).filter(Boolean)),
  ];

  const getDisplayedBooks = () => {
    let filtered = [...books];

    switch (filter) {
      case "all":
        return filtered;
      case "authorA-Z":
        return filtered.sort((a, b) =>
          (a.author || "").localeCompare(b.author || "")
        );
      case "authorZ-A":
        return filtered.sort((a, b) =>
          (b.author || "").localeCompare(a.author || "")
        );
      case "titleA-Z":
        return filtered.sort((a, b) =>
          (a.title || "").localeCompare(b.title || "")
        );
      case "titleZ-A":
        return filtered.sort((a, b) =>
          (b.title || "").localeCompare(a.title || "")
        );
      case "loanedFirst":
        return filtered.sort((a, b) => {
          const aLoaned = isBookLoaned(a.isbn13 || a.id);
          const bLoaned = isBookLoaned(b.isbn13 || b.id);
          if (aLoaned && !bLoaned) return -1;
          if (!aLoaned && bLoaned) return 1;
          return 0;
        });
      default:
        return filtered.filter((book) => book.category === filter);
    }
  };

  const displayedBooks = getDisplayedBooks();

  function handleManageLoansClick() {
    setShowManageLoan(true);
  }

  function handleQuitManageLoan() {
    setShowManageLoan(false);
  }

  function handleViewBookDetails(book) {
    setSelectedBook(book);
    setShowBookDetail(true);
  }

  function handleQuitBookDetail() {
    setShowBookDetail(false);
    setSelectedBook(null);
  }

  function isBookLoaned(bookId) {
    return loans.some((loan) => loan.bookId === bookId);
  }

  return (
    <div className="appContainer">
      <Header />
      {showManageLoan ? (
        <ManageLoan
          onQuit={handleQuitManageLoan}
          books={books}
          loans={loans}
          setLoans={setLoans}
        />
      ) : showBookDetail ? (
        <BookDetail
          book={selectedBook}
          onQuit={handleQuitBookDetail}
          isLoaned={isBookLoaned(selectedBook?.isbn13 || selectedBook?.id)}
          loanInfo={loans.find(
            (loan) => loan.bookId === (selectedBook?.isbn13 || selectedBook?.id)
          )}
        />
      ) : (
        <>
          <div className="filterContainer">
            <p>Filter</p>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="authorA-Z">Author A-Z</option>
              <option value="authorZ-A">Author Z-A</option>
              <option value="titleA-Z">Title A-Z</option>
              <option value="titleZ-A">Title Z-A</option>
              <option value="loanedFirst">Loaned books</option>
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <button
              className="manageLoansButton"
              onClick={handleManageLoansClick}
            >
              Manage Loans
            </button>
          </div>
          <main className="section">
            <div className="controls">
              <AddingNew
                onAddBook={handleAddBook}
                editingBook={
                  editingBookId
                    ? books.find(
                        (book) => (book.isbn13 || book.id) === editingBookId
                      )
                    : null
                }
                onUpdateBook={handleUpdateBook}
                onCancelEdit={handleCancelEdit}
              />
              <div className="actionButtons">
                <button
                  className="editButton"
                  onClick={handleEditBook}
                  disabled={!clickedBookId || isBookLoaned(clickedBookId)}
                >
                  Edit
                </button>
                <button
                  className="deleteButton"
                  onClick={handleDeleteBook}
                  disabled={!clickedBookId || isBookLoaned(clickedBookId)}
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="bookContainer">
              <div className="bookList">
                {displayedBooks.map((book, index) => (
                  <Book
                    key={book.isbn13 || book.id || index}
                    book={book}
                    isClicked={clickedBookId === (book.isbn13 || book.id)}
                    onBookClick={() => handleBookClick(book.isbn13 || book.id)}
                    onViewDetails={handleViewBookDetails}
                    isLoaned={isBookLoaned(book.isbn13 || book.id)}
                  />
                ))}
              </div>
            </div>
          </main>
        </>
      )}
      <Footer />
    </div>
  );
}

export default App;
