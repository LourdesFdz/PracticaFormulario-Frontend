import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormularioComponent } from './formulario/formulario.component';

const routes: Routes = [
  { path: '', component: FormularioComponent},   //muestra la ruta raiz del formulario
  { path: '**', redirectTo: '' }                 //cualquier ruta que no sea valida direccionara al formulario
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
