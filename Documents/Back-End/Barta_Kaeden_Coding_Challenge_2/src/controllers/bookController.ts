import { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpConstants";
import * as bookService from "../services/bookService";

/** GET /api/v1/books?title=&author=&genre= */
export const getAllBooks = (req: Request, res: Response): void => {
  try {
    const { title, author, genre } = req.query as {
      title?: string;
      author?: string;
      genre?: string;
    };

    const data = bookService.searchBooks({ title, author, genre });
    res.status(HTTP_STATUS.OK).json({ message: "Books retrieved", data });
  } catch {
    res
      .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
      .json({ message: "Error retrieving books" });
  }
};

/** GET /api/v1/books/:id */
export const getBookById = (req: Request, res: Response): void => {
  const { id } = req.params as { id?: string };
  if (!id) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ message: "Book id is required" });
    return;
  }

  try {
    const book = bookService.getBookById(id);
    if (!book) {
      res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Book not found" });
      return;
    }

    res.status(HTTP_STATUS.OK).json({ message: "Book retrieved", data: book });
  } catch {
    res
      .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
      .json({ message: "Error retrieving book" });
  }
};
