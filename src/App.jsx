import { useState } from "react";
import startingBooks from "../data/books.json";
import "./styles.css";
function BookCard({ book }) {
  return (
    <div>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
    </div>
  );
}
function BookList({ books }) {
  return (
    <div>
      {books.map(book => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
function App() {
  const [books, setBooks] = useState(startingBooks);

  return (
    <div>
    <h1>My Reading List</h1>
    <BookList books={books} />
  </div>
  );
}

export default App;