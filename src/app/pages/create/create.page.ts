import { Component } from '@angular/core';
import { NavController } from '@ionic/angular/standalone';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonLabel, IonInput, IonTextarea, IonButton,
  IonButtons, IonBackButton
} from '@ionic/angular/standalone';
import { PostsService } from '../../services/posts.service';
import { PhotoCaptureComponent } from '../../components/photo-capture/photo-capture.component';

@Component({
  standalone: true,                        // este compo funciona solo, no depende de NgModule
  selector: 'app-create',
  templateUrl: './create.page.html',
  styleUrls: ['./create.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonLabel, IonInput, IonTextarea, IonButton,
    IonButtons, IonBackButton,
    ReactiveFormsModule, PhotoCaptureComponent
  ]
})
export class CreatePage {
  // valores mínimos pa’ validacion en el form
  readonly TITLE_MIN = 5;
  readonly DESC_MIN  = 20;

  // se define el form reactivo con validadores
  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(this.TITLE_MIN)]],
    description: ['', [Validators.required, Validators.minLength(this.DESC_MIN)]],
    photoDataUrl: ['']
  });

  constructor(
    private fb: FormBuilder,         // pa’ armar el form reactivo
    private postsSvc: PostsService,  // servicio que maneja los posts
    private nav: NavController,      // pa’ manejar navegacion en la app
  ) {}

  // Getters que sirven en el template pa’ acceder limpio a los controles
  get titleCtrl() { return this.form.controls['title']; }
  get descCtrl()  { return this.form.controls['description']; }

  // metodo que recibe la foto del componente hijo y la guarda en el form
  onPhoto(dataUrl?: string) {
    this.form.patchValue({ photoDataUrl: dataUrl ?? '' });
  }

  // guarda el post si el form es valido
  async save(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();  // marca errores visibles pa’ el usuario
      return;                        // si no es valido no guarda nada
    }
    await this.postsSvc.add(this.form.value as any); // guarda en el servicio
    this.nav.navigateRoot('/');      // vuelve a la pagina principal
  }

  // metodo pa’ cancelar y retroceder
  cancel(): void {
    this.nav.back();                 // vuelve atrás en la navegacion
  }
}
