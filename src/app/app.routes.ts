import { Routes } from '@angular/router';
import { FormularioContato } from './components/paginas/formulario-contato/formulario-contato';
import { ListaContatos } from './components/paginas/lista-contatos/lista-contatos';
import { Login } from './components/paginas/login/login';
import { Perfil } from './components/paginas/perfil/perfil';

export const routes: Routes = [

  {
    path: 'formulario',
    component: FormularioContato
  },
  {
      path: 'contatos',
    component: ListaContatos
  },
    {
    path: 'login',
    component: Login
  },
  {
    path: 'perfil/:id',
    component: Perfil
  },
  {
    path:'',
    redirectTo: '/login',
    pathMatch: 'full'
  },


];
