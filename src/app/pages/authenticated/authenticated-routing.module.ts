import { NgModule } from '@angular/core';
import {  RouterModule, Routes } from '@angular/router';
import { ValordivisasComponent } from './valordivisas/valordivisas.component';
import { LoansComponent } from './loans/loans.component';
import { ChangeDolarsComponent } from './change-dolars/change-dolars.component';
import { ShippingHistoryComponent } from './shipping-history/shipping-history.component';
import { LoansHistoryComponent } from './loans-history/loans-history.component';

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
      path: 'historialEnvioBolivares',
      component: ShippingHistoryComponent,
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
