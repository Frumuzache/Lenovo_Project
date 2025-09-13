import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { RestaurantService } from '../../services/restaurant.service'; 
import { Restaurant } from '../../interfaces/restaurant.interface';
import { ActivatedRoute, Route } from '@angular/router';
import { ThemeProvider } from 'primeng/config';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-restaurant',
  imports: [HeaderComponent, CardModule, ButtonModule],
  templateUrl: './restaurant.component.html',
  styleUrl: './restaurant.component.css'
})


export class RestaurantComponent implements OnInit {

  restaurants: Restaurant[] = []
  restId: any;
  selectedRestaurant!: Restaurant;
  products: any[] = [];
  photoUrl = '/dishes'

  constructor (private restaurantService: RestaurantService, private route: ActivatedRoute) {}

  ngOnInit(){

    this.restId = this.route.snapshot.params['id'] || '0';


    this.restaurantService.getRestaurants().subscribe({
      next: (res) =>{
        this.restaurants = res;

        
        this.selectedRestaurant = this.restaurants.filter((restaurant) => restaurant.id.toString() == this.restId )[0];

        this.products = this.selectedRestaurant.dishes.map((product) => {
          return {...product, quantity: 0}
        });


      },
    

      

      error: (err) =>  {
        console.error(err);
      },
    })


  }

  /*
   increaseQuantity(id: number) {
       this.products[id - 1].quantity++;
    }

     decreaseQuantity(id: number) {
      if (this.products[id - 1].quantity > 0)
        this.products[id - 1].quantity--;
    }
*/

  increaseQuantity(id: string) {
      for (let produs of this.products){
        if(produs.id == id )
          produs.quantity++
      }
      
    }


    decreaseQuantity(id: number) {
     for (let produs of this.products){
        if(produs.id == id && produs.quantity > 0)
          produs.quantity--
      }
    }




    addToBasket(product: any) {
      let basket: any[] =  JSON.parse(localStorage.getItem("basket") || '[]');
      basket.push(product)
      localStorage.setItem('basket', JSON.stringify(basket))
      console.log(basket)
    }
}



 
