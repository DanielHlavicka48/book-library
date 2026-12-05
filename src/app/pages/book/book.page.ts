import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Character } from '../../models/character';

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
  AlertController,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonList,
  IonItem,
  IonTextarea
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
    IonSelectOption,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonList,
    IonItem,
    IonTextarea
  ]
})
export class BookPage {
  
 private router = inject(Router);

 private alertController = inject(AlertController);

 selectedTab = 'characters';
 isCharacterModalOpen = false;

 editingCharacterId: string | null = null;

 characterForm: Omit<Character, 'id'> =
  this.createEmptyCharacter();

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

private createEmptyCharacter(): Omit<Character, 'id'> {

  return {
    name: '',
    type: 'main',
    species: '',
    gender: '',
    age: '',
    height: '',
    eyeColor: '',
    hairColor: '',
    notes: ''
  };

}

async saveCharacter(): Promise<void> {

  const selectedBook = this.book;

  if (!selectedBook || !this.characterForm.name.trim()) {
    return;
  }

  const characterData = {
    ...this.characterForm,
    name: this.characterForm.name.trim()
  };

  if (this.editingCharacterId) {

    await this.bookService.updateCharacter(
      selectedBook.id,
      {
        ...characterData,
        id: this.editingCharacterId
      }
    );

  } else {

    await this.bookService.addCharacter(
      selectedBook.id,
      characterData
    );

  }

  this.closeCharacterModal();

}

openCharacterModal(): void {

  this.editingCharacterId = null;

  this.characterForm = this.createEmptyCharacter();

  this.isCharacterModalOpen = true;

}

openEditCharacterModal(character: Character): void {

  this.editingCharacterId = character.id;

  this.characterForm = { ...character };

  this.isCharacterModalOpen = true;

}

closeCharacterModal(): void {
  this.isCharacterModalOpen = false;
}

async deleteCharacter(): Promise<void> {

  const selectedBook = this.book;
  const characterId = this.editingCharacterId;

  if (!selectedBook || !characterId) {
    return;
  }

  const alert = await this.alertController.create({

    header: 'Odstranit postavu?',

    message: `Opravdu chceš odstranit postavu ${this.characterForm.name}?`,

    buttons: [
      {
        text: 'Zrušit',
        role: 'cancel'
      },
      {
        text: 'Odstranit',
        role: 'destructive',

        handler: async () => {

          await this.bookService.deleteCharacter(
            selectedBook.id,
            characterId
          );

          this.closeCharacterModal();

        }
      }
    ]

  });

  await alert.present();

}
}