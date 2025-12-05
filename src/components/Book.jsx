// src/components/Book.jsx
import React from "react";
import "../styles/books.css";

const Book = ({ title, author, image }) => {
  return (
    <div className="book-card">
      <img src={image} alt={title} className="book-image" />
      <h3 className="book-title">{title}</h3>
      <p className="book-author">by {author}</p>
    </div>
  );
};

export default Book;
