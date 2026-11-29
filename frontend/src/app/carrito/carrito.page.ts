import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonContent, IonIcon, IonButton } from '@ionic/angular';
import { MangaService } from '../services/manga';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { trashOutline, cartOutline } from 'ionicons/icons'; 

@Component({
  selector: 'app-carrito',
  templateUrl: 'carrito.page.html',
  styleUrls: ['carrito.page.scss'],
  standalone: true,
  imports: [ IonContent, IonIcon, IonButton]
})
export class CarritoPage implements OnInit {
  
  carrito: any = null;
  usuarioID: number = 1; // Valor por defecto
  total: number = 0;

  // ⚠️ CONFIGURA AQUÍ TU NÚMERO Y DATOS BANCARIOS
  miNumeroWhatsApp = '595971255785'; 
  cuentaBancaria = 'Itaú - Caja de Ahorro: 123456789 - Alias: MANGAROGA.PY';

  constructor(
    private mangaService: MangaService, 
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    addIcons({trashOutline, cartOutline});
  }

  ngOnInit() {
    // 1. LEEMOS EL USUARIO REAL DEL LOCALSTORAGE
    const userStr = localStorage.getItem('usuario');
    if (userStr) {
      const user = JSON.parse(userStr);
      this.usuarioID = user.UsuarioID;
    }
    
    // 2. CARGAMOS EL CARRITO CON EL ID CORRECTO
    this.cargarCarrito();
  }

  ionViewWillEnter() {
    this.cargarCarrito();
  }

  cargarCarrito() {
    this.mangaService.obtenerCarrito(this.usuarioID).subscribe({
      next: (data) => {
        this.carrito = data;
        this.calcularTotal();
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar carrito:', err)
    });
  }

  calcularTotal() {
    this.total = 0;
    if (this.carrito && this.carrito.CarritoDetalles) {
      this.carrito.CarritoDetalles.forEach((item: any) => {
        this.total += (item.Cantidad * item.PrecioUnitario);
      });
    }
  }

  eliminarItem(detalleId: number) {
    this.mangaService.eliminarDelCarrito(detalleId).subscribe({
      next: () => {
        this.cargarCarrito(); 
      }
    });
  }

  irAlCheckout() {
    if (!this.carrito || this.carrito.CarritoDetalles.length === 0) return;

    // 1. Primero guardamos el pedido en la Base de Datos
    this.mangaService.crearPedido(this.usuarioID).subscribe({
      next: (res) => {
        console.log('Pedido guardado en BD:', res);
        
        // 2. Armamos el mensaje de WhatsApp
        let mensaje = `*Hola MangaRóga, quiero confirmar mi pedido #${res.PedidoID}:*\n\n`;
        
        this.carrito.CarritoDetalles.forEach((item: any) => {
          mensaje += `📦 ${item.Cantidad}x ${item.Manga.Titulo} (Tomo ${item.Manga.Tomo}) - ${this.formatearPrecio(item.PrecioUnitario * item.Cantidad)}\n`;
        });

        mensaje += `\n*💰 Total a pagar:* ${this.formatearPrecio(this.total)}\n\n`;
        mensaje += `*🏦 Datos para la transferencia:*\n${this.cuentaBancaria}\n\n`;
        mensaje += `_Adjunto mi comprobante de transferencia a continuación._`;

        const mensajeCodificado = encodeURIComponent(mensaje);

        // 3. Abrimos WhatsApp
        window.open(`https://wa.me/${this.miNumeroWhatsApp}?text=${mensajeCodificado}`, '_blank');

        // 4. Recargamos el carrito (que ahora estará vacío porque el backend lo borró)
        this.cargarCarrito(); 
      },
      error: (err) => {
        console.error('Error al crear el pedido:', err);
        alert('Hubo un error al procesar tu pedido. Intenta de nuevo.');
      }
    });
  }
  formatearPrecio(precio: number): string {
    if (!precio) return '0 Gs.';
    const precioFormateado = new Intl.NumberFormat('es-PY').format(precio);
    return `${precioFormateado} Gs.`;
  }
}