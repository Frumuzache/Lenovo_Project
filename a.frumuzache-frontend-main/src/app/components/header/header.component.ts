import { Component, Input } from '@angular/core';
import { FoodvoLogoComponent } from '../../icons/foodvo-logo/foodvo-logo.component';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router'

@Component({
  selector: 'app-header',
  imports: [FoodvoLogoComponent, ButtonModule],
  templateUrl: './header.component.html',
  standalone: true,
  styleUrl: './header.component.css'
})

export class HeaderComponent {

  @Input() address: string = '';

  constructor (private router: Router){}

  openCart(){
    console.log("Open Cart ffs")
    this.router.navigate(['order']);
  }

  redirectToLogin(){
    console.log("Redirect me ffs")
    this.router.navigate(['login']);
  }
}
