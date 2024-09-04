import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HeaderAuthComponent } from './header-auth/header-auth.component';
import { MaterialsModule } from '../materials/materials.module';
import { HeaderLoginComponent } from './header-login/header-login.component';
import { TabsComponent } from './tabs/tabs.component';
import { MenuComponent } from './menu/menu.component';



@NgModule({
  declarations: [
    HeaderAuthComponent,
    HeaderLoginComponent,
    TabsComponent,
    MenuComponent
  ],
  imports: [
    CommonModule,
    IonicModule,
    MaterialsModule

  ],
  exports:[
    HeaderAuthComponent,
    HeaderLoginComponent,
    TabsComponent,
    MenuComponent
  ]
})
export class ComponentsModule { }
