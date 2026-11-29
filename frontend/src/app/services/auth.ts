import { environment } from '../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiBase}/auth`;

  constructor(private http: HttpClient) { }

  // 1. Función para Iniciar Sesión
  login(credenciales: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credenciales).pipe(
      tap((res: any) => {
        // Guardamos el token y los datos del usuario en el navegador
        localStorage.setItem('token', res.token);
        localStorage.setItem('usuario', JSON.stringify(res.usuario));
      })
    );
  }

  // 2. Función para Registrarse
  registrar(datos: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/registro`, datos);
  }

  // 3. Función para cerrar sesión
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }

  // 4. Obtener el token (útil para el carrito luego)
  getToken() {
    return localStorage.getItem('token');
  }

  // 5. Saber si el usuario está logueado
  estaLogueado(): boolean {
    return !!localStorage.getItem('token');
  }
}