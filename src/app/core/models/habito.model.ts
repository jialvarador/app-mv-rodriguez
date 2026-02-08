export type FrecuenciaHabito = 'DIARIA' | 'SEMANAL' | 'MENSUAL';
export type EstadoHabito = 'ACTIVO' | 'PAUSADO' | 'COMPLETADO';

export interface Habito {
  _id: string;
  nombre: string;
  descripcion: string;
  frecuencia: FrecuenciaHabito;
  progreso: number;
  estado: EstadoHabito;
}

export interface HabitoLog {
  fecha: string;
  completado: boolean;
  nota?: string;
}
