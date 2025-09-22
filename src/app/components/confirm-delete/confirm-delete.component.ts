import { Component, Input } from '@angular/core';
import { ModalController, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-confirm-delete',
  standalone: true,     // el compo es independiente, no necesita módulo aparte
  templateUrl: './confirm-delete.component.html',
  styleUrls: ['./confirm-delete.component.scss'],
  imports: [            // se importan los compo ionic usados en el template
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons
  ]
})
export class ConfirmDeleteComponent {
  // Inputs que llegan desde afuera pa’ personalizar el modal
  @Input() title = 'Confirmar eliminación';            // titulo del modal
  @Input() message = '¿Seguro que deseas eliminar esta publicación?'; // texto interno

  constructor(private modalCtrl: ModalController) {}

  // metodo pa’ cerrar el modal
  // confirm = false por defecto, o true si el usuario apretó "Eliminar"
  close(confirm = false) {
    this.modalCtrl.dismiss(confirm); // cierra el modal devolviendo el dato
  }
}
