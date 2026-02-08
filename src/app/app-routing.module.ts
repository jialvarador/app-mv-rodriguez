import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'habitos',
    pathMatch: 'full',
  },
  {
    path: 'habitos',
    loadChildren: () =>
      import('./pages/habitos/habitos-routing.module').then((m) => m.HabitosPageRoutingModule),
  },
  {
    path: 'objetivos',
    loadChildren: () =>
      import('./pages/objetivos/objetivos-routing.module').then((m) => m.ObjetivosPageRoutingModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
