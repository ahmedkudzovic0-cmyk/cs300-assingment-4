import { useState } from "react";
import startingBooks from "../data/books.json";
import "./styles.css";
function FilterBar({ onFilterChange }) {
  return (
    <div>
      <button onClick={() => onFilterChange("all")}>All</button>
      <button onClick={() => onFilterChange("read")}>Read</button>
      <button onClick={() => onFilterChange("unread")}>Unread</button>
    </div>
  );
}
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
function EmptyState() {
  return <p>No books match this filter. Try All.</p>;
}
function App() {
  const [books, setBooks] = useState(startingBooks);
  console.log("MY APP STATE:", books);
const [filter, setFilter] = useState("all");

const visibleBooks = filter === "all"
  ? books
  : books.filter(b => b.status === filter);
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
    <FilterBar onFilterChange={setFilter} />
    {visibleBooks.length === 0
      ? <EmptyState />
      : <BookList books={visibleBooks} onRemove={removeBook} onToggle={toggleBook} />
    }
  </div>
  );
}

export default App;