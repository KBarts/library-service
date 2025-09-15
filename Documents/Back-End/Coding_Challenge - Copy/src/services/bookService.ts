import { Book } from "../models/bookModel";

const books: Book[] = [
  { id: "1", title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Fiction",   isBorrowed: false },
  { id: "2", title: "1984",               author: "George Orwell",       genre: "Dystopian", isBorrowed: false },
  { id: "3", title: "To Kill a Mockingbird", author: "Harper Lee",       genre: "Classic",   isBorrowed: false },
];

/** Return a copy of all books. */
export const getAllBooks = (): Book[] => books.map(b => ({ ...b }));

/** Filters for searching books. */
export interface BookFilters {
  title?: string;
  author?: string;
  genre?: string;
}

/**
 * Search books by optional filters.
 * - title, author: partial, case-insensitive
 * - genre: exact, case-insensitive
 * - no filters - return all
 */
export const searchBooks = (filters: BookFilters): Book[] => {
  const titleQ  = (filters.title  ?? "").trim().toLowerCase();
  const authorQ = (filters.author ?? "").trim().toLowerCase();
  const genreQ  = (filters.genre  ?? "").trim().toLowerCase();

  if (!titleQ && !authorQ && !genreQ) return getAllBooks();

  return books
    .filter(b => {
      const titleOk  = titleQ  ? b.title.toLowerCase().includes(titleQ)   : true;
      const authorOk = authorQ ? b.author.toLowerCase().includes(authorQ) : true;
      const genreOk  = genreQ  ? b.genre.toLowerCase() === genreQ         : true;
      return titleOk && authorOk && genreOk;
    })
    .map(b => ({ ...b }));
};

/** Get a single book by id. Returns null if not found. */
export const getBookById = (id: string): Book | null => {
  const book = books.find(b => b.id === id);
  return book ? { ...book } : null;
};

/** Add a new book. */
export const addBook = (
  bookData: Omit<Book, "id" | "isBorrowed" | "borrowerId" | "dueDate">
): Book => {
  if (!bookData.title || !bookData.author || !bookData.genre) {
    throw new Error("Missing required fields: title, author, and genre are required");
  }

  const newBook: Book = {
    id: (Math.random() * 10000).toFixed(0),
    title: bookData.title,
    author: bookData.author,
    genre: bookData.genre,
    isBorrowed: false,
  };

  books.push(newBook);
  return { ...newBook };
};

/** Update an existing book (protected fields are ignored). */
export const updateBook = (id: string, bookData: Partial<Book>): Book | null => {
  const book = books.find(b => b.id === id);
  if (!book) return null;

  const safeUpdate = { ...bookData };
  delete (safeUpdate as Partial<Book>).id;
  delete (safeUpdate as Partial<Book>).isBorrowed;
  delete (safeUpdate as Partial<Book>).borrowerId;
  delete (safeUpdate as Partial<Book>).dueDate;

  Object.assign(book, safeUpdate);
  return { ...book };
};

/** Delete a book by id. */
export const deleteBook = (id: string): boolean => {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
};

/** Mark a book as borrowed for 14 days. */
export const borrowBook = (id: string, borrowerId: string): Book | null => {
  const book = books.find(b => b.id === id);
  if (!book || book.isBorrowed) return null;

  book.isBorrowed = true;
  book.borrowerId = borrowerId;
  book.dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();

  return { ...book };
};

/** Mark a book as returned. */
export const returnBook = (id: string): Book | null => {
  const book = books.find(b => b.id === id);
  if (!book || !book.isBorrowed) return null;

  book.isBorrowed = false;
  delete book.borrowerId;
  delete book.dueDate;

  return { ...book };
};

/** Return up to three recommendations. */
export const getRecommendations = (): Book[] => books.slice(0, 3).map(b => ({ ...b }));

