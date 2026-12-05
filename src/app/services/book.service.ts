import { Injectable, signal } from '@angular/core';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private bookList = signal<Book[]>([]);

  readonly books = this.bookList.asReadonly();

  addBook(title: string, author: string, genre?: string): void {

    const newBook: Book = {
      id: crypto.randomUUID(),
      title: title,
      author: author,
      genre: genre
    };

    this.bookList.update(books => [...books, newBook]);
  }

  getBook(id: string): Book | undefined {
    return this.bookList().find(book => book.id === id);
  }
}