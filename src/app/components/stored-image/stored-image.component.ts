import {
  Component,
  inject,
  Input,
  OnChanges,
  signal
} from '@angular/core';

import { StoredImage } from '../../models/stored-image';
import { ImageService } from '../../services/image.service';

@Component({
  selector: 'app-stored-image',
  standalone: true,
  templateUrl: './stored-image.component.html',
  styleUrls: ['./stored-image.component.scss']
})
export class StoredImageComponent implements OnChanges {

  private imageService = inject(ImageService);

  @Input() image?: StoredImage;

  src = signal('');

  private loadId = 0;

  async ngOnChanges(): Promise<void> {

    const currentLoad = ++this.loadId;

    this.src.set('');

    if (!this.image) {
      return;
    }

    try {

      const url = await this.imageService.loadImage(this.image);

      if (currentLoad === this.loadId) {
        this.src.set(url);
      }

    } catch (error) {

      console.error(error);

    }

  }

}