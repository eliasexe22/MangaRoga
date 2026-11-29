import { bootstrapApplication } from '@angular/platform-browser';
import { 
  RouteReuseStrategy, 
  provideRouter, 
  withComponentInputBinding, 
  withPreloading, 
  PreloadAllModules 
} from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';
import { provideHttpClient } from '@angular/common/http'; // <-- 1. Importamos HTTP

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes'; // <-- 2. Esta es la ruta correcta

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
    provideHttpClient() // <-- 3. Agregamos esto a los proveedores
  ],
});