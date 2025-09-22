import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonButton, IonIcon, IonImg } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-photo-capture',
  templateUrl: './photo-capture.component.html',
  styleUrls: ['./photo-capture.component.scss'],
  imports: [CommonModule, IonButton, IonIcon, IonImg]
})
export class PhotoCaptureComponent {
  @Output() photo = new EventEmitter<string>();
  preview?: string;

  async pickFile(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.preview = String(reader.result || '');
      this.photo.emit(this.preview);
    };
    reader.readAsDataURL(file);
  }

  // Si usas cámara nativa, cuando recibas el dataURL, haz:
  // setPreview(dataUrl: string) { this.preview = dataUrl; this.photo.emit(dataUrl); }
}
