import { Injectable, signal, inject } from '@angular/core';
import { Book } from '../models/book';
import { Preferences } from '@capacitor/preferences';
import { Character } from '../models/character';
import { StoredImage } from '../models/stored-image';
import { BookMap } from '../models/book-map';
import { Reading } from '../models/reading';
import { ImageService } from './image.service';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private imageService = inject(ImageService);
  private readonly STORAGE_KEY = 'books';

    private bookList = signal<Book[]>([]);

  readonly books = this.bookList.asReadonly();

  readonly ready = this.loadBooks();


  async addBook(
  title: string,
  author: string,
  genre?: string,
  cover?: StoredImage
  ): Promise<void> {

  await this.ready;

  const newBook: Book = {
  id: crypto.randomUUID(),
  title: title,
  author: author,
  genre: genre,
  characters: [],
   maps: [],
   cover: cover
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

  const book = this.getBook(id);

  this.bookList.update(books =>
    books.filter(book => book.id !== id)
  );

  await this.saveBooks();

  if (book?.cover) {
    await this.imageService.deleteImage(book.cover);
  }

  for (const map of book?.maps ?? []) {
    await this.imageService.deleteImage(map.image);
  }

}
  async addCharacter(
  bookId: string,
  character: Omit<Character, 'id'>
): Promise<void> {

  await this.ready;

  const newCharacter: Character = {
    ...character,
    id: crypto.randomUUID()
  };

  this.bookList.update(books =>
    books.map(book =>
      book.id === bookId
        ? {
            ...book,
            characters: [
              ...(book.characters ?? []),
              newCharacter
            ]
          }
        : book
    )
  );

  await this.saveBooks();
}

async updateCharacter(
  bookId: string,
  character: Character
): Promise<void> {

  await this.ready;

  this.bookList.update(books =>
    books.map(book =>
      book.id === bookId
        ? {
            ...book,
            characters: (book.characters ?? []).map(item =>
              item.id === character.id
                ? character
                : item
            )
          }
        : book
    )
  );

  await this.saveBooks();
}

async deleteCharacter(
  bookId: string,
  characterId: string
): Promise<void> {

  await this.ready;

  this.bookList.update(books =>
    books.map(book =>
      book.id === bookId
        ? {
            ...book,
            characters: (book.characters ?? []).filter(
              character => character.id !== characterId
            )
          }
        : book
    )
  );

  await this.saveBooks();
}

private async patchBook(
  bookId: string,
  changes: Partial<Book>
): Promise<void> {

  await this.ready;

  this.bookList.update(books =>
    books.map(book =>
      book.id === bookId
        ? { ...book, ...changes }
        : book
    )
  );

  await this.saveBooks();

}

async setCover(
  bookId: string,
  cover?: StoredImage
): Promise<void> {

  await this.ready;

  const oldCover = this.getBook(bookId)?.cover;

  await this.patchBook(bookId, {
    cover: cover
  });

  if (oldCover && oldCover.path !== cover?.path) {
    await this.imageService.deleteImage(oldCover);
  }

}

async addMap(
  bookId: string,
  name: string,
  image: StoredImage
): Promise<void> {

  await this.ready;

  const book = this.getBook(bookId);

  if (!book) {
    return;
  }

  const newMap: BookMap = {
    id: crypto.randomUUID(),
    name: name,
    image: image
  };

  await this.patchBook(bookId, {
    maps: [...(book.maps ?? []), newMap]
  });

}

async renameMap(
  bookId: string,
  mapId: string,
  name: string
): Promise<void> {

  await this.ready;

  const book = this.getBook(bookId);

  if (!book) {
    return;
  }

  await this.patchBook(bookId, {

    maps: (book.maps ?? []).map(map =>
      map.id === mapId
        ? { ...map, name }
        : map
    )

  });

}

async deleteMap(
  bookId: string,
  mapId: string
): Promise<void> {

  await this.ready;

  const book = this.getBook(bookId);

  const selectedMap = book?.maps?.find(
    map => map.id === mapId
  );

  if (!book || !selectedMap) {
    return;
  }

  await this.patchBook(bookId, {

    maps: (book.maps ?? []).filter(
      map => map.id !== mapId
    )

  });

  await this.imageService.deleteImage(selectedMap.image);

}

async updateReading(
  bookId: string,
  reading: Reading
): Promise<void> {

  await this.patchBook(bookId, {
    reading: { ...reading }
  });

}
}