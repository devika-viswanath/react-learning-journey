// src/components/BookList.jsx
import React from "react";
import Book from "./Book";
import books from "../data/books";
import "../styles/books.css";

const BookList = () => {
  return (
    <div className="booklist-container">
      <h2 className="booklist-heading">Book Store</h2>
      <div className="book-grid">
        {books.map((book) => (
          <Book
            key={book.id}
            title={book.title}
            author={book.author}
            image={book.image}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;
