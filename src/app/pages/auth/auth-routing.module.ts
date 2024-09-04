import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SingupComponent } from './singup/singup.component';
import { SelectCountryComponent } from './select-country/select-country.component';

const routes: Routes = [
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'singup/:pais',
        component: SingupComponent
    },
    {
      path: 'selectCountry',
      component: SelectCountryComponent
    },
    {
        path: '**',
        component: LoginComponent
    },

]
@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
  })
  export class AuthRoutingModule {}
