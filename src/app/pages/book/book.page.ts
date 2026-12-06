import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Character } from '../../models/character';
import { ImageService } from '../../services/image.service';
import { StoredImageComponent } from '../../components/stored-image/stored-image.component';
import { BookMap } from '../../models/book-map';
import { Reading } from '../../models/reading';
import { addIcons } from 'ionicons';
import { MapViewerComponent } from '../../components/map-viewer/map-viewer.component';
import {
  createOutline,
  trashOutline,
  personOutline,
  closeOutline,
  addOutline,
  removeOutline,
  refreshOutline,
  star,
  starOutline
} from 'ionicons/icons';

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
  IonTextarea,
  IonIcon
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
    IonTextarea,
    StoredImageComponent,
    IonIcon,
    MapViewerComponent
  ]
})
export class BookPage {
  constructor() {

  addIcons({
    createOutline,
    trashOutline,
    personOutline,
    closeOutline,
    addOutline,
    removeOutline,
    refreshOutline,
    star,
    starOutline
  });

}

  private router = inject(Router);

  private alertController = inject(AlertController);
  private imageService = inject(ImageService);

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

  isMapModalOpen = signal(false);

  editingMapId: string | null = null;

  mapName = '';

  mapFile: File | null = null;

  viewingMap = signal<BookMap | null>(null);

  readingForm: Reading = {};

  readingSaved = signal(false);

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

  async changeCover(event: Event): Promise<void> {

    const selectedBook = this.book;

    const input = event.target as HTMLInputElement;

    const file = input.files?.[0];

    if (!selectedBook || !file) {
      return;
    }

    try {

      const image = await this.imageService.saveImage(file);

      await this.bookService.setCover(
        selectedBook.id,
        image
      );

    } catch (error) {

      console.error(error);
      alert('Obálku se nepodařilo uložit.');

    } finally {

      input.value = '';

    }

  }

  async removeCover(): Promise<void> {

    const selectedBook = this.book;

    if (selectedBook) {

      await this.bookService.setCover(selectedBook.id);

    }

  }

  openMapModal(): void {

    this.editingMapId = null;
    this.mapName = '';
    this.mapFile = null;

    this.isMapModalOpen.set(true);

  }

  openEditMapModal(map: BookMap): void {

    this.editingMapId = map.id;
    this.mapName = map.name;
    this.mapFile = null;

    this.isMapModalOpen.set(true);

  }

  closeMapModal(): void {

    this.isMapModalOpen.set(false);

  }

  selectMapImage(event: Event): void {

    const input = event.target as HTMLInputElement;

    this.mapFile = input.files?.[0] ?? null;

  }

  async saveMap(): Promise<void> {

    const selectedBook = this.book;

    if (!selectedBook || !this.mapName.trim()) {
      return;
    }

    try {

      if (this.editingMapId) {

        await this.bookService.renameMap(
          selectedBook.id,
          this.editingMapId,
          this.mapName.trim()
        );

      } else {

        if (!this.mapFile) {
          return;
        }

        const image = await this.imageService.saveImage(
          this.mapFile
        );

        await this.bookService.addMap(
          selectedBook.id,
          this.mapName.trim(),
          image
        );

      }

      this.closeMapModal();

    } catch (error) {

      console.error(error);
      alert('Mapu se nepodařilo uložit.');

    }

  }

  async deleteMap(): Promise<void> {

    const selectedBook = this.book;
    const mapId = this.editingMapId;

    if (!selectedBook || !mapId) {
      return;
    }

    const alert = await this.alertController.create({

      header: 'Odstranit mapu?',

      message: 'Opravdu chceš odstranit tuto mapu?',

      buttons: [
        {
          text: 'Zrušit',
          role: 'cancel'
        },
        {
          text: 'Odstranit',
          role: 'destructive',

          handler: async () => {

            await this.bookService.deleteMap(
              selectedBook.id,
              mapId
            );

            this.closeMapModal();

          }
        }
      ]

    });

    await alert.present();

  }

  loadReading(): void {

  this.readingForm = {
    ...this.book?.reading
  };

  this.readingSaved.set(false);

}

changeTab(): void {

  if (this.selectedTab === 'reading') {
    this.loadReading();
  }

}

async saveReading(): Promise<void> {

  const selectedBook = this.book;

  if (!selectedBook) {
    return;
  }

  const reading = this.readingForm;

  if (
    reading.startDate &&
    reading.endDate &&
    reading.endDate < reading.startDate
  ) {

    alert('Konec čtení nesmí být před začátkem.');

    return;

  }

  if (
    reading.pages != null &&
    (!Number.isInteger(reading.pages) || reading.pages <= 0)
  ) {

    alert('Počet stran musí být kladné celé číslo.');

    return;

  }

  await this.bookService.updateReading(
    selectedBook.id,
    reading
  );

  this.readingSaved.set(true);

}

openMapViewer(map: BookMap): void {

  this.viewingMap.set(map);

}

closeMapViewer(): void {

  this.viewingMap.set(null);

}

setRating(rating: number): void {

  this.readingForm.rating =
    this.readingForm.rating === rating
      ? undefined
      : rating;

  this.readingSaved.set(false);

}
}