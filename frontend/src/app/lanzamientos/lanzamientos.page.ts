import { Component, ChangeDetectorRef } from '@angular/core';
import { IonContent } from '@ionic/angular'; 
import { MangaService } from '../services/manga';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-lanzamientos',
  templateUrl: 'lanzamientos.page.html',
  styleUrls: ['lanzamientos.page.scss'],
  standalone: true,
  imports: [IonContent] 
})
export class LanzamientosPage { 
  
  mangas: any[] = []; 

  constructor(
    private mangaService: MangaService, 
    private cdr: ChangeDetectorRef, 
    private router: Router 
  ) {}

  ionViewWillEnter() {
    this.mangaService.getLanzamientos().subscribe({
      next: (data) => {
        this.mangas = data;
        this.cdr.detectChanges(); // Forzamos el redibujado
      },
      error: (err) => {
        console.error('Error:', err);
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