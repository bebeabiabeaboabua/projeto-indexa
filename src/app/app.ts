import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaContatos } from './components/paginas/lista-contatos/lista-contatos';
import { CommonModule } from '@angular/common';
import { Login } from './components/paginas/login/login';
import { FormsModule } from '@angular/forms';
import { Perfil } from './components/paginas/perfil/perfil';


@Component({
  selector: 'app-root',
  imports: [
  RouterOutlet,
   CommonModule,
   FormsModule,
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
