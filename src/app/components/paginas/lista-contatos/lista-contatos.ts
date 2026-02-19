import { Component } from '@angular/core';
import { Conteiner } from '../../conteiner/conteiner';
import { RouterLink } from '@angular/router';
import { Cabecalho } from '../../cabecalho/cabecalho';
import { Separador } from '../../separador/separador';
import { Contato } from '../../contato/contato';
import { FormsModule } from '@angular/forms';
import { IContato } from '../../../models/icontato/icontato';


import agenda from '../../../agenda.json'

@Component({
  selector: 'app-lista-contatos',
  standalone: true,
  imports: [
    Conteiner,
    Cabecalho,
    Separador,
    Contato,
    FormsModule,
    RouterLink,
  ],
  templateUrl: './lista-contatos.html',
  styleUrl: './lista-contatos.css',
})
export class ListaContatos {

alfabeto: string = 'abcdefghijklmnopqrstuvwxyz';

  contatos: IContato[] = agenda

   filtroPorTexto: string = '';

   /*separa a letra do acento e remove ele */
    removerAcentos(nome: string): string {
    return nome
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
  }



  temAcento(texto: string): boolean {
  return this.removerAcentos(texto) !== texto;
}



filtrarContatosPorTexto(): IContato[] {
  const busca = (this.filtroPorTexto ?? "").trim();
  if (!busca) return this.contatos;

  const buscaLower = busca.toLowerCase();
  const usuarioDigitouAcento = this.temAcento(buscaLower);

  return this.contatos.filter(contato => {
    const nomeLower = contato.nome.toLowerCase();

    // Se o usuário digitou acento, respeita acento
    if (usuarioDigitouAcento) {
      return nomeLower.includes(buscaLower);
    }

    // Se não digitou acento, ignora acento dos dois lados

    const nomeNormalizado = this.removerAcentos(nomeLower);
    const buscaNormalizada = this.removerAcentos(buscaLower);
    return nomeNormalizado.includes(buscaNormalizada);
  });
}




  filtrarPorLetra(letra: string): IContato[] {

    return this.filtrarContatosPorTexto().filter(contato => {

      /* cria uma constante (não muda depois de criado) que recebe o valor do nome com os acentos removiods,
      pois chama a função e enviando o nome original como parâmetro e ela devolve o nome sem acento*/
      const nomeNormalizado = this.removerAcentos(contato.nome.toLowerCase());

      /*agora está mostrando nomes que a primeira letra começa com acento
      que antes não estavam aparecendo no filtro por letra */
      return nomeNormalizado.startsWith(letra);
    });
  }


  temResultadosNaLetra(letra: string): boolean {
    return this.filtrarPorLetra(letra).length > 0;
  }

  temAlgumResultado(): boolean {
    return this.filtrarContatosPorTexto().length > 0;
  }



}

