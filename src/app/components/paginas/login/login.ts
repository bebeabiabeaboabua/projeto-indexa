import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Conteiner } from '../../conteiner/conteiner';
import { Separador } from '../../separador/separador';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [Conteiner, Separador, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  carregando = false;
  mensagemErro = '';

  loginForm = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    senha: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lembrarMe: new FormControl(false, { nonNullable: true }),
  });

  constructor(private router: Router) {}

  ngOnInit(): void {
    const emailSalvo = localStorage.getItem('emailSalvo');
    if (emailSalvo) {
      this.loginForm.patchValue({ email: emailSalvo, lembrarMe: true });
    }
  }

  entrar(): void {
    if (this.carregando) return;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.mensagemErro = '';
    this.carregando = true;

    const { email, senha, lembrarMe } = this.loginForm.getRawValue();

    // credenciais fake
    const emailCorreto = 'bea@bea';
    const senhaCorreta = '123';

      const ok = email === emailCorreto && senha === senhaCorreta;

      if (ok) {
        if (lembrarMe) localStorage.setItem('emailSalvo', email);
        else localStorage.removeItem('emailSalvo');

        // redireciona
        this.router.navigate(['/contatos']);
      } else {
        this.mensagemErro = 'Email ou senha incorretos';
      }

      this.carregando = false;

  }

  mostrarSenha: boolean = false;

toggleSenha() {
  this.mostrarSenha = !this.mostrarSenha;
}

}
