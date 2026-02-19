import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import agenda from '../../../agenda.json';
import { IContato } from '../../../models/icontato/icontato';
import { Separador } from '../../separador/separador';
import { Conteiner } from '../../conteiner/conteiner';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, RouterLink, Separador, Conteiner],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css'],
})
export class Perfil implements OnInit {

  contato?: IContato;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.contato = agenda.find(c => c.id === id);
  }
}
