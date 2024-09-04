import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-select-country',
  templateUrl: './select-country.component.html',
  styleUrls: ['./select-country.component.scss'],
})
export class SelectCountryComponent  implements OnInit {

  title :string = "Selecciona tu Pais"

  constructor(private router : Router, private location: Location ) { }

  paises = ["USA", "Mexico", "Colombia", "Venezuela"]
  ngOnInit() {}

  selectCountry(pais:string){

    this.router.navigate(['auth/singup', pais]);
  }
  cancelSelection() {
    this.location.back(); // Vuelve a la página anterior
  }
}
