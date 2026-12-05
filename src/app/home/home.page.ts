import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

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
  IonSelectOption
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
    IonSelectOption
  ]
})
export class HomePage {

  private bookService = inject(BookService);

  books = this.bookService.books;

  isModalOpen = false;

  title = '';
  author = '';
  genre = '';

  genres = [
    'Fantasy',
    'Sci-fi',
    'Detective',
    'Horor',
    'Romance',
    'adventure',
    'Historic',
    'school',
    'other'
  ];

  openModal(): void {
    this.title = '';
    this.author = '';
    this.genre = '';

    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveBook(): void {

    if (!this.title.trim() || !this.author.trim()) {
      return;
    }

    this.bookService.addBook(
      this.title.trim(),
      this.author.trim(),
      this.genre
    );

    this.closeModal();
  }
}