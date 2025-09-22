import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonIcon, IonImg } from '@ionic/angular/standalone';
import { Post } from '../../models/post.model';
import { DateFormatPipe } from '../../pipes/date-format.pipe';
import { addIcons } from 'ionicons';
import { trashOutline, createOutline } from 'ionicons/icons';

addIcons({ trashOutline, createOutline });

@Component({
  selector: 'app-post-card',
  standalone: true,
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
  imports: [
    CommonModule,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonButton, IonIcon, IonImg,
    DateFormatPipe
  ]
})
export class PostCardComponent {
  @Input() post!: Post;
  @Output() delete = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
}
