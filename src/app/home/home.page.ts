import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  constructor(public router : Router) {}
  email = 'clubi11eleven@gmail.com'

  direccionar(pagina:string){
    this.router.navigate([`/${pagina}`])
  }

  llamarNumero() {
    const numeroTelefono = '+14705406762';
    const url = `tel:${numeroTelefono}`;
    window.open(url, '_system');
  }

  enviarCorreo() {
    const asunto = 'Contacto desde la app';
    const cuerpo = 'Hola me comunico desde la app y quiero ';
    const url = `mailto:${this.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    window.open(url, '_system');
  }

}
