import { Component } from '@angular/core';
import { IonContent, IonInput, IonButton, IonItem, ToastController } from '@ionic/angular'; // Sin /standalone
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonInput, IonButton, IonItem, FormsModule, CommonModule]
})
export class LoginPage {
  
  esLogin: boolean = true; // Por defecto mostramos el Login
  
  formData = {
    Nombre: '',
    Email: '',
    Password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController
  ) {}

  // Cambia entre Login y Registro
  toggleModo() {
    this.esLogin = !this.esLogin;
  }

  // Arma un mensaje de error que indica la causa real (mensaje del servidor o código HTTP)
  private textoError(err: any, porDefecto: string): string {
    console.error('Error HTTP:', err);
    const mensajeServidor = err?.error?.mensaje;
    if (mensajeServidor) {
      return mensajeServidor;
    }
    // status 0 = la petición no llegó al servidor (red, adb reverse, CORS o http bloqueado)
    const detalle = err?.status === 0
      ? 'Error 0: sin conexión con el servidor'
      : `Error ${err?.status}: ${err?.statusText || 'desconocido'}`;
    return `${porDefecto} (${detalle})`;
  }

  enviarFormulario() {
    if (!this.formData.Email || !this.formData.Password) {
      this.mostrarMensaje('Por favor, llena todos los campos', 'danger');
      return;
    }

    if (this.esLogin) {
      // --- LÓGICA DE LOGIN ---
      const credenciales = { Email: this.formData.Email, Password: this.formData.Password };
      this.authService.login(credenciales).subscribe({
        next: () => {
          this.mostrarMensaje('¡Bienvenido a MangaRóga!', 'success');
          this.router.navigate(['/tabs/principal']); // Redirigimos a la app
        },
        error: (err) => {
          this.mostrarMensaje(this.textoError(err, 'Error al iniciar sesión'), 'danger');
        }
      });
    } else {
      // --- LÓGICA DE REGISTRO ---
      this.authService.registrar(this.formData).subscribe({
        next: () => {
          this.mostrarMensaje('Cuenta creada. Ahora puedes iniciar sesión.', 'success');
          this.esLogin = true; // Lo pasamos al modo Login
        },
        error: (err) => {
          this.mostrarMensaje(this.textoError(err, 'Error al registrarse'), 'danger');
        }
      });
    }
  }

  async mostrarMensaje(mensaje: string, color: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000, // Un poco más de tiempo para que lo leas
      position: 'bottom',
      // Si es un error, usamos un rojo más brillante
      color: color === 'danger' ? 'danger' : 'success',
      cssClass: color === 'danger' ? 'toast-error' : ''
    });
    toast.present();
  } 
 }