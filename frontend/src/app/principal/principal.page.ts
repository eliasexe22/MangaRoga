import { Component, ChangeDetectorRef } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { MangaService } from '../services/manga';
import { Router } from '@angular/router';

@Component({
  selector: 'app-principal',
  templateUrl: 'principal.page.html',
  styleUrls: ['principal.page.scss'],
  standalone: true,
  imports: [IonContent]
})
export class PrincipalPage {
  
  mangas: any[] = []; 

  constructor(
    private mangaService: MangaService, 
    private cdr: ChangeDetectorRef, 
    private router: Router
  ) {}

  // Usamos ionViewWillEnter para que cargue cada vez que entras a la pestaña
  ionViewWillEnter() {
    this.mangaService.getMangas().subscribe({
      next: (data) => {
        this.mangas = data;
        this.cdr.detectChanges(); // Forzamos el redibujado
      },
      error: (err) => {
        console.error('Error al traer mangas:', err);
      }
    });
  }

  verDetalle(id: number) {
    this.router.navigate(['/tabs/detalle-manga', id]); 
  }

  formatearPrecio(precio: number): string {
    const precioFormateado = new Intl.NumberFormat('es-PY').format(precio);
    return `${precioFormateado} Gs.`;
  }
}