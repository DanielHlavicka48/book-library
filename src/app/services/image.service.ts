import { Injectable } from '@angular/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { StoredImage } from '../models/stored-image';

@Injectable({
  providedIn: 'root'
})
export class ImageService {

  private readAsDataUrl(file: Blob): Promise<string> {

    return new Promise((resolve, reject) => {

      const reader = new FileReader();

      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);

      reader.readAsDataURL(file);

    });

  }

  async saveImage(file: File): Promise<StoredImage> {

    if (!file.type.startsWith('image/')) {
      throw new Error('Soubor není obrázek.');
    }

    const dataUrl = await this.readAsDataUrl(file);

    const base64 = dataUrl.split(',')[1];

    const path = `images/${crypto.randomUUID()}`;

    await Filesystem.writeFile({
      path: path,
      data: base64,
      directory: Directory.Data,
      recursive: true
    });

    return {
      path: path,
      mimeType: file.type
    };

  }

  async loadImage(image: StoredImage): Promise<string> {

    const result = await Filesystem.readFile({
      path: image.path,
      directory: Directory.Data
    });

    if (result.data instanceof Blob) {
      return this.readAsDataUrl(result.data);
    }

    return `data:${image.mimeType};base64,${result.data}`;

  }

  async deleteImage(image: StoredImage): Promise<void> {

    try {

      await Filesystem.deleteFile({
        path: image.path,
        directory: Directory.Data
      });

    } catch (error) {

      console.error('Obrázek se nepodařilo odstranit.', error);

    }

  }
}