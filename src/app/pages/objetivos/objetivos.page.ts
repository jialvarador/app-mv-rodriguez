import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { EstadoObjetivo, Objetivo } from '../../core/models/objetivo.model';
import { ObjetivosService } from '../../core/services/objetivos.service';

@Component({
  selector: 'app-objetivos',
  templateUrl: './objetivos.page.html',
  styleUrls: ['./objetivos.page.scss'],
})
export class ObjetivosPage implements OnInit {
  objetivos: Objetivo[] = [];
  loading = false;

  readonly estados: EstadoObjetivo[] = ['PENDIENTE', 'EN_PROGRESO', 'COMPLETADO'];

  constructor(
    private readonly objetivosService: ObjetivosService,
    private readonly alertController: AlertController
  ) {}

  ngOnInit(): void {
    this.loadObjetivos();
  }

  loadObjetivos(event?: CustomEvent): void {
    this.loading = !event;
    this.objetivosService
      .getAll()
      .pipe(
        finalize(() => {
          this.loading = false;
          event?.detail.complete();
        })
      )
      .subscribe((objetivos) => {
        this.objetivos = objetivos;
      });
  }

  async createObjetivo(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Nuevo objetivo',
      inputs: [
        { name: 'nombre', type: 'text', placeholder: 'Nombre' },
        { name: 'descripcion', type: 'textarea', placeholder: 'Descripción' },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Crear',
          handler: (data) => {
            const payload = {
              nombre: data.nombre,
              descripcion: data.descripcion,
              estado: 'PENDIENTE' as EstadoObjetivo,
            };

            this.objetivosService.create(payload).subscribe(() => this.loadObjetivos());
            return true;
          },
        },
      ],
    });

    await alert.present();
  }

  async editObjetivo(objetivo: Objetivo): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Editar objetivo',
      inputs: [
        { name: 'nombre', type: 'text', value: objetivo.nombre, placeholder: 'Nombre' },
        {
          name: 'descripcion',
          type: 'textarea',
          value: objetivo.descripcion,
          placeholder: 'Descripción',
        },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            const payload = {
              nombre: data.nombre,
              descripcion: data.descripcion,
            };

            this.objetivosService.update(objetivo._id, payload).subscribe(() => this.loadObjetivos());
            return true;
          },
        },
      ],
    });

    await alert.present();
  }

  deleteObjetivo(objetivo: Objetivo): void {
    this.objetivosService.delete(objetivo._id).subscribe(() => this.loadObjetivos());
  }
}
