import { environment } from '../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'; // Importamos HttpParams
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MangaService {
  private apiUrl = `${environment.apiBase}/mangas`;

  constructor(private http: HttpClient) { }

  getMangas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getLanzamientos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/lanzamientos`);
  }

  // Nueva función para buscar con filtros
  buscarMangas(filtros: any): Observable<any[]> {
    let params = new HttpParams();
    

    
    // Solo añadimos los parámetros que el usuario haya llenado
    if (filtros.titulo) params = params.set('titulo', filtros.titulo);
    if (filtros.autor) params = params.set('autor', filtros.autor);
    if (filtros.genero) params = params.set('genero', filtros.genero);
    if (filtros.precioMin) params = params.set('precioMin', filtros.precioMin);
    if (filtros.precioMax) params = params.set('precioMax', filtros.precioMax);

    return this.http.get<any[]>(`${this.apiUrl}/buscar`, { params });
  }
    getMangaPorId(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
  // Funciones del Carrito
  agregarAlCarrito(usuarioId: number, mangaId: number, cantidad: number): Observable<any> {
    const body = { UsuarioID: usuarioId, MangaID: mangaId, Cantidad: cantidad };
    return this.http.post(`${this.apiUrl.replace('/mangas', '')}/carrito/agregar`, body);
  }

  obtenerCarrito(usuarioId: number): Observable<any> {
    return this.http.get(`${this.apiUrl.replace('/mangas', '')}/carrito/${usuarioId}`);
  }

  eliminarDelCarrito(detalleId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl.replace('/mangas', '')}/carrito/item/${detalleId}`);
    
  }
  crearPedido(usuarioId: number): Observable<any> {
    return this.http.post(`${this.apiUrl.replace('/mangas', '')}/pedidos/crear`, { UsuarioID: usuarioId });
  }
}

