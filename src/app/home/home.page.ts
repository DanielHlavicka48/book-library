import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GENRES } from '../constants/genres';
import { OpenLibraryService } from '../services/open-library.service';
import { OpenLibraryBook } from '../models/open-library';
import { ImageService } from '../services/image.service';
import { StoredImageComponent } from '../components/stored-image/stored-image.component';
import { StoredImage } from '../models/stored-image';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonModal,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonSearchbar
} from '@ionic/angular';

import { BookService } from '../services/book.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonList,
    IonItem,
    IonLabel,
    IonModal,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonSpinner,
    IonSearchbar,
    StoredImageComponent
  ]
})
export class HomePage {

  private bookService = inject(BookService);
  private openLibraryService = inject(OpenLibraryService);
  private imageService = inject(ImageService);

  books = this.bookService.books;

  isModalOpen = false;

  title = '';
  author = '';
  genre = '';

  genres = GENRES;

  
  searchQuery = '';
  searchResults = signal<OpenLibraryBook[]>([]);
  isSearching = signal(false);
  searchError = signal('');
  hasSearched = signal(false);

  coverFile: File | null = null;

  openModal(): void {
    this.title = '';
    this.author = '';
    this.genre = '';

     this.searchQuery = '';
  this.searchResults.set([]);
  this.searchError.set('');
  this.hasSearched.set(false);
  this.coverFile = null;

    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  async saveBook(): Promise<void> {

  if (!this.title.trim() || !this.author.trim()) {
    return;
  }

  let cover: StoredImage | undefined;

  try {

    if (this.coverFile) {

      cover = await this.imageService.saveImage(
        this.coverFile
      );

    }

    await this.bookService.addBook(
      this.title.trim(),
      this.author.trim(),
      this.genre,
      cover
    );

    this.closeModal();

  } catch (error) {

    console.error(error);
    alert('Knihu se nepodařilo uložit.');

  }

}

async searchBooks(): Promise<void> {

  const query = this.searchQuery.trim();

  if (!query || this.isSearching()) {
    return;
  }

  this.isSearching.set(true);
  this.searchError.set('');
  this.searchResults.set([]);
  this.hasSearched.set(false);

  try {

    const results =
      await this.openLibraryService.searchBooks(query);

    this.searchResults.set(results);
    this.hasSearched.set(true);

  } catch (error) {

    console.error(error);

    this.searchError.set(
      'Nepodařilo se vyhledat knihy. Zkontroluj připojení k internetu.'
    );

  } finally {

    this.isSearching.set(false);

  }
}

selectBook(result: OpenLibraryBook): void {

  this.title = result.title;
  this.author = result.author_name?.join(', ') || '';

  this.searchResults.set([]);
  this.searchQuery = '';
  this.hasSearched.set(false);

}

selectCover(event: Event): void {

  const input = event.target as HTMLInputElement;

  this.coverFile = input.files?.[0] ?? null;

}
}