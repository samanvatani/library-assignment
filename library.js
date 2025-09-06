"use strict";

let library = [
  { title: "JavaScript Basics", author: "John Doe", available: true },
  { title: "Learn Node.js", author: "Jane Smith", available: true },
  { title: "Frontend Guide", author: "Mike Johnson", available: false },
];
console.log(library);
let user = {
  name: "Alice",
  borrowedBooks: [],

  //   borrowedBook: function (bookTitle) {
  //     console.log(`Alice borrowed ${this.borrowedBooks}`);
  //   },
  //   returnBook: function (bookTitle) {
  //     `Alice return ${this.borrowedBooks}`;
  //   },
  // };

  // if ((available = true)) {
  //   console.log(`${title} is available.`);
  // } else {
  //   console.log(`${title} is not available.`);
  // }

  borrowBook: function (bookTitle) {
    const bookIndex = library.findIndex((book) => book.title === bookTitle);

    if (bookIndex === -1) {
      console.log(`Book(${bookTitle}) not found in the library.`);
      return;
    }

    const book = library[bookIndex];

    if (book.available) {
      book.available = false;
      this.borrowedBooks.push(book.title);
      console.log(`User ${this.name} borrowed "${bookTitle}"`);
      this.showBorrowedBooks();
    } else {
      console.log(`this book(${bookTitle}) is not available.`);
    }
  },
};
