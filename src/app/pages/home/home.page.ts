import { Component, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonImg,
  ModalController,
  NavController
} from '@ionic/angular/standalone';

import { PostsService } from '../../services/posts.service';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { ConfirmDeleteComponent } from '../../components/confirm-delete/confirm-delete.component';
import { DateFormatPipe } from '../../pipes/date-format.pipe';

@Component({
  standalone: true,                   //  este compo vive solito, no necesita NgModule
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [                          //  todo lo que el template necesita pa’ funcionar
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons, IonImg,
    RouterLink,
    PostCardComponent,
    DateFormatPipe
  ]
})
export class HomePage implements OnInit {
  postsCount = 0;                     //  contador de posts, más que nada pa’ debug

  constructor(
    public postsSvc: PostsService,    // servicio con la señal de posts (signal)
    private modalCtrl: ModalController, // controlador pa’ levantar modales
    private nav: NavController          // navegación ionic (adelante, atrás, root)
  ) {
    //  effect: corre cada vez que cambian los posts en la signal del servicio
    effect(() => {
      this.postsCount = this.postsSvc.posts().length;
      console.log('[Home] postsCount =', this.postsCount); // log pa’ ver que se actualiza
    });
  }

  async ngOnInit(): Promise<void> {
    //  al iniciar, carga los posts desde storage o desde el servicio
    await this.postsSvc.init();
    console.log('[Home] init -> posts:', this.postsSvc.posts()); // debug en consola
  }

  /** Getter pa’ usar `posts` en el template facilito */
  get posts() {
    return this.postsSvc.posts();     // retorna la señal, angular rerenderiza solo
  }

  /** Navega a la pagina de crear */
  goToCreate(): void {
    this.nav.navigateForward('/crear'); // navegación estándar de Ionic
  }

  /** Botón del header "NUEVA" con fallback bruto */
  debugClick(): void {
    console.log('[Home] click header NUEVA');
    this.nav.navigateForward('/crear'); // primer intento normal

    //  fallback: si por algún bug Ionic no navega, forzamos con location
    setTimeout(() => {
      if (location.pathname !== '/crear') {
        window.location.assign('/crear'); // manda al usuario igual a /crear
      }
    }, 60);
  }

  /** Abre modal pa’ confirmar borrado */
  async confirmDelete(id: string): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: ConfirmDeleteComponent, // compo modal que creaste pa’ confirmar
      componentProps: {
        title: 'Eliminar publicación',
        message: '¿Estás segura/o de eliminar este aviso?' // mensaje en el modal
      }
    });
    await modal.present(); // muestra modal en pantalla

    //  espera la respuesta del modal (true = confirmado)
    const { data: confirmed } = await modal.onWillDismiss<boolean>();
    if (confirmed) {
      await this.postsSvc.remove(id); // si dijo que sí, se elimina el post
    }
  }
}
