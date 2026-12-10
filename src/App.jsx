import { useState } from "react";
import startingBooks from "../data/books.json";
import "./styles.css";
function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const cleanTitle = title.trim();
    const cleanAuthor = author.trim();

    const newErrors = {};
    if (!cleanTitle) newErrors.title = "Enter a title.";
    if (!cleanAuthor) newErrors.author = "Enter an author.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onAdd({
      id: crypto.randomUUID(),
      title: cleanTitle,
      author: cleanAuthor,
      status: "unread"
    });

    setTitle("");
    setAuthor("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        {errors.title && <p>{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="author">Author</label>
        <input
          id="author"
          value={author}
          onChange={e => setAuthor(e.target.value)}
        />
        {errors.author && <p>{errors.author}</p>}
      </div>

      <button type="submit">Add book</button>
    </form>
  );
}
function BookCard({ book, onRemove, onToggle }) {
  return (
    <div>
      <h3>{book.title}</h3>
      <p>{book.author} — {book.status}</p>
      <button onClick={() => onToggle(book.id)}>Toggle status</button>
      <button onClick={() => onRemove(book.id)}>Remove</button>
    </div>
  );
}

function BookList({ books, onRemove, onToggle }) {
  return (
    <div>
      {books.map(book => (
        <BookCard 
          key={book.id} 
          book={book} 
          onRemove={onRemove} 
          onToggle={onToggle} 
        />
      ))}
    </div>
  );
}

function App() {
  const [books, setBooks] = useState(startingBooks);

  function removeBook(id) {
    setBooks(old => old.filter(b => b.id !== id));
  }
   function addBook(book) {
  setBooks(old => [...old, book]);
}
  function toggleBook(id) {
    setBooks(old => old.map(b =>
      b.id === id
        ? { ...b, status: b.status === "read" ? "unread" : "read" }
        : b
    ));
  }

  return (
    <div>
      <h1>My Reading List</h1>
      <BookForm onAdd={addBook} />
<BookList books={books} onRemove={removeBook} onToggle={toggleBook} />
    </div>
  );
}

export default App;