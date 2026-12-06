import {
  Component,
  Input,
  inject,
  OnInit,
  OnDestroy,
  signal
} from '@angular/core';

import {
  IonButton,
  IonIcon
} from '@ionic/angular';

import Panzoom from '@panzoom/panzoom';

import { StoredImage } from '../../models/stored-image';
import { ImageService } from '../../services/image.service';

@Component({
  selector: 'app-map-viewer',
  standalone: true,
  templateUrl: './map-viewer.component.html',
  styleUrls: ['./map-viewer.component.scss'],
  imports: [
    IonButton,
    IonIcon
  ]
})
export class MapViewerComponent
  implements OnInit, OnDestroy {

  @Input({ required: true })
  image!: StoredImage;

  private imageService = inject(ImageService);

  private panzoom?: ReturnType<typeof Panzoom>;

  src = signal('');
  loadError = signal(false);

  async ngOnInit(): Promise<void> {

    try {

      const url =
        await this.imageService.loadImage(this.image);

      this.src.set(url);

    } catch (error) {

      console.error(error);
      this.loadError.set(true);

    }

  }

  initializeZoom(event: Event): void {

    this.panzoom?.destroy();

    const imageElement =
      event.target as HTMLImageElement;

    this.panzoom = Panzoom(imageElement, {

      minScale: 1,
      maxScale: 6,
      step: 0.2,
      cursor: 'grab',
      touchAction: 'none'

    });

  }

  onWheel(event: WheelEvent): void {

    if (event.ctrlKey) {

      event.preventDefault();

      this.panzoom?.zoomWithWheel(event);

    }

  }

  zoomIn(): void {

    this.panzoom?.zoomIn();

  }

  zoomOut(): void {

    this.panzoom?.zoomOut();

  }

  resetZoom(): void {

    this.panzoom?.reset();

  }

  ngOnDestroy(): void {

    this.panzoom?.destroy();

  }

}