import { NgModule } from '@angular/core';
import {  RouterModule, Routes } from '@angular/router';
import { ValordivisasComponent } from './valordivisas/valordivisas.component';
import { LoansComponent } from './loans/loans.component';
import { ChangeDolarsComponent } from './change-dolars/change-dolars.component';
import { ShippingHistoryComponent } from './shipping-history/shipping-history.component';
import { LoansHistoryComponent } from './loans-history/loans-history.component';
import { ChangeDolarsBolivaresComponent } from './change-dolars-bolivares/change-dolars-bolivares.component';
import { ShippingBolivaresHistoryComponent } from './shipping-bolivares-history/shipping-bolivares-history.component';
import { SelectBadgeComponent } from './select-badge/select-badge.component';
import { ChangeDolarsPesosColombianosComponent } from './change-dolars-pesos-colombianos/change-dolars-pesos-colombianos.component';
import { ShippingPesosColombianosHistoryComponent } from './shipping-pesos-colombianos-history/shipping-pesos-colombianos-history.component';
import { InfoPaysComponent } from './info-pays/info-pays.component';

const routes: Routes = [
    {
        path: 'home',
        component: ValordivisasComponent
    },
    {
        path: 'cambiodolares',
        component: ChangeDolarsComponent
    },
    {
      path: 'cambiodolaresabolivares',
      component: ChangeDolarsBolivaresComponent
    },
    {
      path: 'cambiodolaresaPesosColombianos',
      component: ChangeDolarsPesosColombianosComponent
    },
    {
      path: 'historialEnvioBolivares',
      component: ShippingBolivaresHistoryComponent,
    },
    {
      path: 'informacionDePago',
      component: InfoPaysComponent,
    },
    {
      path: 'historialEnvioPesosColombianos',
      component: ShippingPesosColombianosHistoryComponent,
    },
    {
      path: 'historialEnvioDolares',
      component: ShippingHistoryComponent,
    },
    {
      path: 'seleccionarDivisas',
      component: SelectBadgeComponent
    },
    {
    path: 'historialPrestamos',
    component: LoansHistoryComponent,
    },
    {
        path: 'prestame',
        component: LoansComponent
    },
    {
        path: '**',
        component: ValordivisasComponent
    },

]
@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
  })
  export class AuthenticatedRoutingModule {}
