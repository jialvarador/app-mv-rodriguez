import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { EstadoHabito, FrecuenciaHabito, Habito } from '../../core/models/habito.model';
import { HabitosService } from '../../core/services/habitos.service';

@Component({
  selector: 'app-habitos',
  templateUrl: './habitos.page.html',
  styleUrls: ['./habitos.page.scss'],
})
export class HabitosPage implements OnInit {
  habitos: Habito[] = [];
  loading = false;

  readonly frecuencias: FrecuenciaHabito[] = ['DIARIA', 'SEMANAL', 'MENSUAL'];
  readonly estados: EstadoHabito[] = ['ACTIVO', 'PAUSADO', 'COMPLETADO'];

  constructor(
    private readonly habitosService: HabitosService,
    private readonly alertController: AlertController
  ) {}

  ngOnInit(): void {
    this.loadHabitos();
  }

  loadHabitos(event?: CustomEvent): void {
    this.loading = !event;
    this.habitosService
      .getAll()
      .pipe(
        finalize(() => {
          this.loading = false;
          event?.detail.complete();
        })
      )
      .subscribe((habitos) => {
        this.habitos = habitos;
      });
  }

  async createHabito(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Nuevo hábito',
      inputs: [
        { name: 'nombre', type: 'text', placeholder: 'Nombre' },
        { name: 'descripcion', type: 'textarea', placeholder: 'Descripción' },
        {
          name: 'frecuencia',
          type: 'radio',
          label: 'DIARIA',
          value: 'DIARIA',
          checked: true,
        },
        { name: 'frecuencia', type: 'radio', label: 'SEMANAL', value: 'SEMANAL' },
        { name: 'frecuencia', type: 'radio', label: 'MENSUAL', value: 'MENSUAL' },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Crear',
          handler: (data) => {
            const payload = {
              nombre: data.nombre,
              descripcion: data.descripcion,
              frecuencia: data.frecuencia as FrecuenciaHabito,
              progreso: 0,
              estado: 'ACTIVO' as EstadoHabito,
            };

            this.habitosService.create(payload).subscribe(() => this.loadHabitos());
            return true;
          },
        },
      ],
    });

    await alert.present();
  }

  async editHabito(habito: Habito): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Editar hábito',
      inputs: [
        { name: 'nombre', type: 'text', value: habito.nombre, placeholder: 'Nombre' },
        {
          name: 'descripcion',
          type: 'textarea',
          value: habito.descripcion,
          placeholder: 'Descripción',
        },
        {
          name: 'progreso',
          type: 'number',
          value: habito.progreso,
          placeholder: 'Progreso',
          min: 0,
          max: 100,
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
              progreso: Number(data.progreso),
            };

            this.habitosService.update(habito._id, payload).subscribe(() => this.loadHabitos());
            return true;
          },
        },
      ],
    });

    await alert.present();
  }

  deleteHabito(habito: Habito): void {
    this.habitosService.delete(habito._id).subscribe(() => this.loadHabitos());
  }
}
