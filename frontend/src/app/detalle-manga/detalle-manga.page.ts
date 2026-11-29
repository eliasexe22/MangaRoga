import { Component, ChangeDetectorRef } from '@angular/core';
import { IonContent, IonButton, IonIcon, ToastController } from '@ionic/angular'; 
import { ActivatedRoute } from '@angular/router';
import { MangaService } from '../services/manga';
import { CommonModule } from '@angular/common'; // <-- 1. AGREGAR ESTA LÍNEA

@Component({
  selector: 'app-detalle-manga',
  templateUrl: './detalle-manga.page.html',
  styleUrls: ['./detalle-manga.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, CommonModule] // <-- 2. AGREGARLO AQUÍ
})
export class DetalleMangaPage {
  
  manga: any = null; 
  usuarioID: number = 1; 

  constructor(
    private route: ActivatedRoute, 
    private mangaService: MangaService,
    private cdr: ChangeDetectorRef, 
    private toastController: ToastController 
  ) {}
  
  ionViewWillEnter() {
    const userStr = localStorage.getItem('usuario');
    if (userStr) {
      const user = JSON.parse(userStr);
      this.usuarioID = user.UsuarioID;
    }

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.mangaService.getMangaPorId(id).subscribe({
        next: (data) => {
          this.manga = data;
          this.cdr.detectChanges(); // Forzamos el redibujado
        }
      });
    }
  }

  async agregarAlCarrito() {
    if (this.manga && this.manga.Stock > 0) { 
      this.mangaService.agregarAlCarrito(this.usuarioID, this.manga.MangaID, 1).subscribe({
        next: async () => {
          try {
            const toast = await this.toastController.create({
              message: '¡Añadido al carrito con éxito!',
              duration: 2000,
              position: 'bottom',
              cssClass: 'toast-verde' 
            });
            await toast.present();
          } catch (e) {
            console.error('Error con el Toast:', e);
          }
        },
        error: (err) => {
          console.error('Error al añadir:', err);
        }
      });
    }
  }

  formatearPrecio(precio: number): string {
    if (!precio) return '';
    const precioFormateado = new Intl.NumberFormat('es-PY').format(precio);
    return `${precioFormateado} Gs.`;
  }
}