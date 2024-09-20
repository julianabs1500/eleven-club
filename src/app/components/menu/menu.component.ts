import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { MenuController } from '@ionic/angular';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent  implements OnInit {

  isLoggedIn: boolean = false; // Variable para almacenar el estado de autenticación

  constructor(private router : Router,
    private menu: MenuController,
    private afAuth: AngularFireAuth,
    private cdr: ChangeDetectorRef,) { }

  ngOnInit() {
 // Suscribirse al estado de autenticación de Firebase
 this.afAuth.authState.subscribe((user) => {
  this.isLoggedIn = !!user; // Si el usuario existe, está logueado
  this.cdr.detectChanges();
});
  }
  goHome(){
    this.router.navigate(['authenticated/home'])
    this.closeMenu()
  }
  goLoansHistory(){
    this.router.navigate(['authenticated/historialPrestamos'])
    this.closeMenu()
  }
  goLoansHistoryBolivares(){
    this.router.navigate(['authenticated/historialPrestamos'])
    this.closeMenu()
  }
  goShipigHistory(){
    this.router.navigate(['authenticated/historialEnvioDolares'])
    this.closeMenu()
  }
  goShipigHistoryBolivares(){
    this.router.navigate(['authenticated/historialEnvioBolivares'])
    this.closeMenu()
  }

  goShipigHistoryPesosColombianos(){
    this.router.navigate(['authenticated/historialEnvioPesosColombianos'])
    this.closeMenu()
  }

  logout() {
    this.afAuth.signOut().then(() => {
      localStorage.clear(); // Limpia el almacenamiento local
       // Redirige a la página de inicio
      this.closeMenu(); // Cierra el menú
      this.router.navigate(['home']);
    }).catch((error) => {
      console.error('Error al cerrar sesión:', error); // Manejo de errores
    });
  }

  closeMenu() {
    this.menu.close('first'); // 'first' es el id del menú en el ejemplo
  }
}
