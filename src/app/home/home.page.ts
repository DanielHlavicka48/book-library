import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GENRES } from '../constants/genres';
import { OpenLibraryService } from '../services/open-library.service';
import { OpenLibraryBook } from '../models/open-library';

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
    IonSearchbar
  ]
})
export class HomePage {

  private bookService = inject(BookService);
  private openLibraryService = inject(OpenLibraryService);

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

  openModal(): void {
    this.title = '';
    this.author = '';
    this.genre = '';

     this.searchQuery = '';
  this.searchResults.set([]);
  this.searchError.set('');
  this.hasSearched.set(false);

    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  async saveBook(): Promise<void> {

  if (!this.title.trim() || !this.author.trim()) {
    return;
  }

  await this.bookService.addBook(
    this.title.trim(),
    this.author.trim(),
    this.genre
  );

  this.closeModal();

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
}