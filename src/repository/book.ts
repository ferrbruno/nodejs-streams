import { AppDataSource } from "../database/index.js";
import { Book } from "../entity/book.js";

export const BookRepository = AppDataSource.getRepository(Book);