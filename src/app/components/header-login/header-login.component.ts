import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
import { EncriptService } from 'src/app/services/encript.service';

@Component({
  selector: 'app-header-login',
  templateUrl: './header-login.component.html',
  styleUrls: ['./header-login.component.scss'],
})
export class HeaderLoginComponent  implements OnInit {
  name: string = ''
  img: string = ''
  constructor(private router : Router,
    private encriptService: EncriptService,
    private menu: MenuController
  ) { }

  ngOnInit() {
    // Recuperar el string del localStorage
    const encryptedUserString = localStorage.getItem('user');

    if (encryptedUserString) {
      // Desencriptar el string
      const decryptedUserString = this.encriptService.decryptData(encryptedUserString);

      // Convertir el string desencriptado de vuelta a un objeto JSON
      const user = JSON.parse(decryptedUserString);
      this.name = user.username;
      this.img = user.photoURL;
    }
  }

  openMenu() {
    this.menu.open('first'); // 'first' es el id del menú en el ejemplo
  }
  closeMenu() {
    this.menu.close('first'); // 'first' es el id del menú en el ejemplo
  }

  goHome() {
    this.router.navigate(['/authenticated/home']);
  }

}
