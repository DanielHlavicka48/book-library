import { Injectable, signal } from '@angular/core';
import { Book } from '../models/book';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  
  private readonly STORAGE_KEY = 'books';

    private bookList = signal<Book[]>([]);

  readonly books = this.bookList.asReadonly();

  readonly ready = this.loadBooks();


  async addBook(
  title: string,
  author: string,
  genre?: string
  ): Promise<void> {

  await this.ready;

  const newBook: Book = {
    id: crypto.randomUUID(),
    title: title,
    author: author,
    genre: genre
  };

  this.bookList.update(books => [...books, newBook]);

  await this.saveBooks();

}

  getBook(id: string): Book | undefined {
    return this.bookList().find(book => book.id === id);
  }

  private async saveBooks(): Promise<void> {

  await Preferences.set({
    key: this.STORAGE_KEY,
    value: JSON.stringify(this.bookList())
  });

  }

  private async loadBooks(): Promise<void> {

  const result = await Preferences.get({
    key: this.STORAGE_KEY
  });

  if (result.value) {
    this.bookList.set(JSON.parse(result.value));
  }

  }

  async updateBook(
  id: string,
  title: string,
  author: string,
  genre?: string
): Promise<void> {

  await this.ready;

  this.bookList.update(books =>
    books.map(book =>
      book.id === id
        ? { ...book, title, author, genre }
        : book
    )
  );

  await this.saveBooks();

  }

  async deleteBook(id: string): Promise<void> {

  await this.ready;

  this.bookList.update(books =>
    books.filter(book => book.id !== id)
  );

  await this.saveBooks();

  }

}