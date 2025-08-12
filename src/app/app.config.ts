import {ApplicationConfig, importProvidersFrom, provideZoneChangeDetection} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {provideStore} from '@ngrx/store';
import {counterReducer} from './ngrx/reducer/counter.reducer';
import {productReducer} from './ngrx/reducer/product.reducer';
import {ReactiveFormsModule} from '@angular/forms';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({eventCoalescing: true}),
    provideRouter(routes), provideStore(),
    provideStore(
      {
        count: counterReducer,
        product: productReducer,

      }
    ),
    importProvidersFrom(ReactiveFormsModule),
  ]
};
