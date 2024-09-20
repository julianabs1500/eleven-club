import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule} from './auth-routing.module'
import { IonicModule } from '@ionic/angular';
import { SingupComponent } from './singup/singup.component';
import { LoginComponent } from './login/login.component';
import { ComponentsModule } from 'src/app/components/components.module';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialsModule } from 'src/app/materials/materials.module';
import { SelectCountryComponent } from './select-country/select-country.component';



@NgModule({
  declarations: [
    SingupComponent,
    LoginComponent,
    SelectCountryComponent
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    IonicModule,
    ComponentsModule,
    ReactiveFormsModule,
    MaterialsModule,

  ]
})
export class AuthModule { }
