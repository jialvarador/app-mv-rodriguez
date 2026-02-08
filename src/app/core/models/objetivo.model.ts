export type EstadoObjetivo = 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADO';

export interface Objetivo {
  _id: string;
  nombre: string;
  descripcion: string;
  estado: EstadoObjetivo;
}

export interface TareaObjetivo {
  titulo: string;
  completada: boolean;
}
