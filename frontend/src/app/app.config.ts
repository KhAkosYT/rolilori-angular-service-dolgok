import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes'; // Feltételezve, hogy van app.routes.ts fájlod a route-okkal
import { provideHttpClient, withInterceptors } from '@angular/common/http';

// Ha az 'interceptors' mappában van:
import { authInterceptor } from './interceptors/auth.interceptor';
// Ha közvetlenül az 'app' mappában van, akkor használd ezt helyette:
// import { authInterceptor } from './auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Itt adjuk hozzá a HttpClient-et és regisztráljuk az interceptort
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
