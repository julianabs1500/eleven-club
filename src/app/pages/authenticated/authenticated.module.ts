import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ValordivisasComponent } from './valordivisas/valordivisas.component';
import { IonicModule } from '@ionic/angular';
import { ComponentsModule } from 'src/app/components/components.module';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialsModule } from 'src/app/materials/materials.module';
import { AuthenticatedRoutingModule } from './authenticated-routing.module';
import { LoansComponent } from './loans/loans.component';
import { SendDolarsComponent } from './send-dolars/send-dolars.component';
import { ChangeDolarsComponent } from './change-dolars/change-dolars.component';
import { ThousandSeparatorPipe } from 'src/app/pipes/thousand-separator.pipe';
import { ShippingHistoryComponent } from './shipping-history/shipping-history.component';
import { LoansHistoryComponent } from './loans-history/loans-history.component';
import { ChangeDolarsBolivaresComponent } from './change-dolars-bolivares/change-dolars-bolivares.component';
import { ShippingBolivaresHistoryComponent } from './shipping-bolivares-history/shipping-bolivares-history.component';



@NgModule({
  declarations: [
    ValordivisasComponent,
    LoansComponent,
    SendDolarsComponent,
    ChangeDolarsComponent,
    ThousandSeparatorPipe,
    ShippingHistoryComponent,
    LoansHistoryComponent,
    ChangeDolarsBolivaresComponent,
    ShippingBolivaresHistoryComponent
  ],
  imports: [
    CommonModule,
    AuthenticatedRoutingModule,
    IonicModule,
    ComponentsModule,
    ReactiveFormsModule,
    MaterialsModule,

  ],
  exports: [
    ThousandSeparatorPipe
  ]
})
export class AuthenticatedModule { }
