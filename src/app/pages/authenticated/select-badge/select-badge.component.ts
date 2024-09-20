import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-select-badge',
  templateUrl: './select-badge.component.html',
  styleUrls: ['./select-badge.component.scss'],
})
export class SelectBadgeComponent  implements OnInit {


  title :string = "Selecciona la moneda"

  constructor(private router : Router, private location: Location ) { }

  monedas = [ {name:"Bolivares", code : 1},{name:"Pesos Colombianos", code : 2} ]
  ngOnInit() {}

  selectCountry(moneda:any){
    console.log(moneda);
    if (moneda.code == 1 ) {
      this.router.navigate(['/authenticated/cambiodolaresabolivares'])
    }
    if (moneda.code == 2 ) {
      this.router.navigate(['/authenticated/cambiodolaresaPesosColombianos'])
    }

  }
  cancelSelection() {
    this.location.back(); // Vuelve a la página anterior
  }

}
