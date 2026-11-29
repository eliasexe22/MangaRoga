import { Component, ChangeDetectorRef } from '@angular/core';
import { IonContent, IonInput, IonButton, IonItem } from '@ionic/angular';
import { MangaService } from '../services/manga';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-buscador',
  templateUrl: 'buscador.page.html',
  styleUrls: ['buscador.page.scss'],
  standalone: true,
  imports: [IonContent, IonInput, IonButton, IonItem, CommonModule, FormsModule]
})
export class BuscadorPage {
  
  filtros = { titulo: '', autor: '', genero: '', precioMin: null, precioMax: null };
  mangas: any[] = [];
  buscado: boolean = false; 

  constructor(
    private mangaService: MangaService, 
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  buscar() {
    this.buscado = true;
    this.mangaService.buscarMangas(this.filtros).subscribe({
      next: (data) => {
        this.mangas = data;
        this.cdr.detectChanges(); // Forzamos el redibujado
      },
      error: (err) => {
        console.error('Error en búsqueda:', err);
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