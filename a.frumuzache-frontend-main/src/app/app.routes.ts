import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { RestaurantComponent } from './components/restaurant/restaurant.component';
import { OrderComponent } from './components/order/order.component';
import { AdminComponent } from './components/admin/admin.component';
import { authGuard } from './guards/auth.guard';
import { NgModule } from '@angular/core';
import { DefaultComponent } from './components/default/default.component';

export const routes: Routes = [
    {path: '', component: DefaultComponent /* redirectTo: 'login' , pathMatch: 'full' */ },
    {path: 'register', component: RegisterComponent},
    {path: 'login', component: LoginComponent},
    {path: 'home', component: HomeComponent, canActivate:[authGuard]},
    {path: 'restaurant/:id', component: RestaurantComponent, canActivate: [authGuard]},
    {path: 'order', component: OrderComponent, canActivate: [authGuard]},
    {path: 'admin', component: AdminComponent, canActivate: [authGuard]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }