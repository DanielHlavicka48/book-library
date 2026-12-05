import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
;

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonModal,
  IonInput,
  IonSelect,
  IonSelectOption,
  AlertController
} from '@ionic/angular';

import { BookService } from '../../services/book.service';
import { GENRES } from '../../constants/genres'

@Component({
  selector: 'app-book',
  templateUrl: './book.page.html',
  styleUrls: ['./book.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    FormsModule,
  IonButton,
  IonModal,
  IonInput,
  IonSelect,
  IonSelectOption
  ]
})
export class BookPage {
  
  private router = inject(Router);

 private alertController = inject(AlertController);

 genres = GENRES;

 isModalOpen = false;

 title = '';
 author = '';
 genre = '';

  private route = inject(ActivatedRoute);

  private bookService = inject(BookService);

  get book() {

    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      return undefined;
    }

    return this.bookService.getBook(id);
  }

  openEditModal(): void {

  const selectedBook = this.book;

  if (!selectedBook) {
    return;
  }

  this.title = selectedBook.title;
  this.author = selectedBook.author;
  this.genre = selectedBook.genre || '';

  this.isModalOpen = true;

}

closeModal(): void {
  this.isModalOpen = false;
}

async saveBook(): Promise<void> {

  const selectedBook = this.book;

  if (!selectedBook ||
      !this.title.trim() ||
      !this.author.trim()) {
    return;
  }

  await this.bookService.updateBook(
    selectedBook.id,
    this.title.trim(),
    this.author.trim(),
    this.genre
  );

  this.closeModal();

}

async deleteBook(): Promise<void> {

  const selectedBook = this.book;

  if (!selectedBook) {
    return;
  }

  const alert = await this.alertController.create({

    header: 'Odstranit knihu?',

    message: `Opravdu chceš odstranit knihu ${selectedBook.title}?`,

    buttons: [
      {
        text: 'Zrušit',
        role: 'cancel'
      },
      {
        text: 'Odstranit',
        role: 'destructive',

        handler: async () => {

          await this.bookService.deleteBook(
            selectedBook.id
          );

          await this.router.navigate(['/home']);

        }
      }
    ]

  });

  await alert.present();

}
}