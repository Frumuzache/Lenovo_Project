import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { HeaderComponent } from '../header/header.component';
import { Restaurant } from '../../interfaces/restaurant.interface';
import { RestaurantService } from '../../services/restaurant.service';
import { Card } from 'primeng/card';
import { Button } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [ButtonModule, HeaderComponent, Card, Button],
  
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit{
  restaurants: Restaurant[] = [];
  photoPath = '/restaurant/';

  constructor(private restaurantService: RestaurantService, private router: Router)  {}

  ngOnInit(){
    this.restaurantService.getRestaurants().subscribe({
      next: (res) =>{
        this.restaurants = res;
        console.log(this.restaurants);
      },

      error: (err) =>  {
        console.error(err);
      },
    })
  }

  visitRestaurant(id: string) {
    this.router.navigate(['restaurant', id])
  }
}
