import { useState, useEffect } from "react";
import { nanoid } from "nanoid";

function AddingNew({ onAddBook, editingBook, onUpdateBook, onCancelEdit }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    subtitle: "",
    publisher: "",
    pages: "",
    language: "",
    year: "",
    price: "",
    imageLink: "",
    bookLink: "",
  });

  useEffect(() => {
    if (editingBook) {
      setFormData({
        title: editingBook.title || "",
        author: editingBook.author || "",
        publisher: editingBook.publisher || "",
        pages: editingBook.pages || "",
        language: editingBook.language || "",
        year: editingBook.year || "",
        price: editingBook.price || "",
        imageLink: editingBook.image || "",
        bookLink: editingBook.url || "",
      });
    } else {
      setFormData({
        title: "",
        author: "",
        subtitle: "",
        publisher: "",
        pages: "",
        language: "",
        year: "",
        price: "",
        imageLink: "",
        bookLink: "",
      });
    }
  }, [editingBook]);

  useEffect(() => {
    if (editingBook) {
      const dialog = document.getElementById("addBookDialog");
      dialog.showModal();
    }
  }, [editingBook]);

  function handleClick(e) {
    if (!editingBook) {
      e.target.querySelector("dialog").showModal();
    }
  }

  function handleClose() {
    const dialog = document.getElementById("addBookDialog");
    dialog.close();
    setFormData({
      title: "",
      author: "",
      subtitle: "",
      publisher: "",
      pages: "",
      language: "",
      year: "",
      price: "",
      imageLink: "",
      bookLink: "",
    });
    if (editingBook && onCancelEdit) {
      onCancelEdit();
    }
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleAddBook(e) {
    e.preventDefault();

    if (editingBook) {
      const updatedBook = {
        ...editingBook,
        id: editingBook.isbn13 || editingBook.id,
        title: formData.title,
        author: formData.author,
        subtitle: formData.subtitle,
        publisher: formData.publisher,
        pages: formData.pages,
        language: formData.language,
        year: formData.year,
        price: formData.price,
        image: formData.imageLink,
        url: formData.bookLink,
      };
      onUpdateBook(updatedBook);
    } else {
      const newBook = {
        id: nanoid(),
        title: formData.title,
        author: formData.author,
        subtitle: formData.subtitle,
        publisher: formData.publisher,
        pages: formData.pages,
        language: formData.language,
        year: formData.year,
        price: formData.price,
        image: formData.imageLink,
        url: formData.bookLink,
      };
      onAddBook(newBook);
    }

    setFormData({
      title: "",
      author: "",
      subtitle: "",
      publisher: "",
      pages: "",
      language: "",
      year: "",
      price: "",
      imageLink: "",
      bookLink: "",
    });

    handleClose();
  }

  return (
    <div className="newContainer" onClick={(e) => handleClick(e)}>
      <dialog id="addBookDialog">
        <p className="formLabel">
          {editingBook ? "Edit Book" : "Add New Book"}
        </p>
        <form id="addBookForm" onSubmit={handleAddBook}>
          <div className="formControls full-width">
            <label className="required-field">
              Title
              <input
                type="text"
                name="title"
                placeholder="Enter the book title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>
          <div className="formControls">
            <label className="required-field">
              Author
              <input
                type="text"
                name="author"
                placeholder="Author name"
                value={formData.author}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>
          <div className="formControls">
            <label>
              Publisher
              <input
                type="text"
                name="publisher"
                placeholder="Publishing company"
                value={formData.publisher}
                onChange={handleInputChange}
              />
            </label>
          </div>
          <div className="formControls full-width">
            <label>
              Subtitle
              <input
                type="text"
                name="subtitle"
                placeholder="Book subtitle or description"
                value={formData.subtitle}
                onChange={handleInputChange}
              />
            </label>
          </div>
          <div className="formControls">
            <label>
              Pages
              <input
                type="number"
                name="pages"
                placeholder="Number of pages"
                value={formData.pages}
                onChange={handleInputChange}
              />
            </label>
          </div>
          <div className="formControls">
            <label>
              Language
              <input
                type="text"
                name="language"
                placeholder="e.g. English, Spanish"
                value={formData.language}
                onChange={handleInputChange}
              />
            </label>
          </div>
          <div className="formControls">
            <label>
              Publication Year
              <input
                type="number"
                name="year"
                placeholder="e.g. 2023"
                value={formData.year}
                onChange={handleInputChange}
                min="1000"
                max="2030"
              />
            </label>
          </div>
          <div className="formControls">
            <label>
              Price
              <input
                type="text"
                name="price"
                placeholder="e.g. $19.99"
                value={formData.price}
                onChange={handleInputChange}
              />
            </label>
          </div>
          <div className="formControls full-width">
            <label>
              Book Cover Image URL
              <input
                type="url"
                name="imageLink"
                placeholder="https://example.com/book-cover.jpg (optional)"
                value={formData.imageLink}
                onChange={handleInputChange}
              />
            </label>
          </div>
          <div className="formControls full-width">
            <label className="required-field">
              Book Details URL
              <input
                type="url"
                name="bookLink"
                placeholder="https://store.example.com/book-details"
                value={formData.bookLink}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>
          <div className="formButtons">
            <button className="addBookButton" type="submit">
              {editingBook ? "Update Book" : "Add Book"}
            </button>
            <button className="closeButton" type="button" onClick={handleClose}>
              Cancel
            </button>
          </div>
        </form>
      </dialog>

      <h3> + Add Book</h3>
    </div>
  );
}

export default AddingNew;
