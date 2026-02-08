import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(private readonly alertController: AlertController) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        this.presentErrorAlert(error);
        return throwError(() => error);
      })
    );
  }

  private async presentErrorAlert(error: HttpErrorResponse): Promise<void> {
    let message = 'Ha ocurrido un error inesperado.';

    switch (error.status) {
      case 400:
        message = 'Solicitud inválida. Verifica los datos enviados.';
        break;
      case 401:
        message = 'No autorizado. Inicia sesión nuevamente.';
        break;
      case 404:
        message = 'Recurso no encontrado.';
        break;
      case 500:
        message = 'Error interno del servidor. Inténtalo más tarde.';
        break;
      default:
        message = error.message || message;
        break;
    }

    const alert = await this.alertController.create({
      header: 'Error',
      message,
      buttons: ['OK'],
    });

    await alert.present();
  }
}
