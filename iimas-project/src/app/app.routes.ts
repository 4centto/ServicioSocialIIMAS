import { Routes } from '@angular/router';
import { indices } from './interfaces/indices.interface';
import { NavBarLayoutComponent } from './layouts/nav-bar-layout/nav-bar-layout.component';
import { AnalysisPageComponent } from './pages/analysis-page/analysis-page.component';
import { MapsPageComponent } from './pages/maps-page/maps-page.component';

export const routes: Routes = [
  {
    path: '',
    component: NavBarLayoutComponent,
    children: [
      // cada índice ahora con ruta hija "resultados"
      ...indices.map(indice => ({
        path: indice.path,
        children: [
          { 
            path: '', 
            component: indice.component,
            title: indice.name
          }, { 
            path: 'resultados', 
            component: AnalysisPageComponent,
            title: `Resultados ${indice.name}`
          }, {
            path: 'mapas',
            component: MapsPageComponent,
            title: "Mapas"
          }
        ]
      })),
      // redirección inicial al primer índice
      { 
        path: '', 
        redirectTo: indices[0].path, 
        pathMatch: 'full' 
      }, { 
        path: '**', 
        redirectTo: indices[0].path 
      }
    ]
  }
];