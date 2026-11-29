import { Component, OnInit } from '@angular/core';
import { IonContent, IonIcon, IonButton } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { addIcons } from 'ionicons';
import { logOutOutline } from 'ionicons/icons'; // Solo dejamos el de cerrar sesión

@Component({
  selector: 'app-perfil',
  templateUrl: 'perfil.page.html',
  styleUrls: ['perfil.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, IonButton]
})
export class PerfilPage implements OnInit {
  
  usuario: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({ logOutOutline }); 
  }

  ngOnInit() {
    const userStr = localStorage.getItem('usuario');
    if (userStr) {
      this.usuario = JSON.parse(userStr);
    }
  }

  cerrarSesion() {
    this.authService.logout(); 
    this.router.navigate(['/login']); 
  }
}