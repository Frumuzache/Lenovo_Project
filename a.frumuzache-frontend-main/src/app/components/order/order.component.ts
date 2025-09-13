import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { InputTextModule } from 'primeng/inputtext';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-order',
  imports: [HeaderComponent, InputTextModule, ReactiveFormsModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})

export class OrderComponent implements OnInit{
  products: any[] = [];
  orderForm: FormGroup = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    zipCode: new FormControl(0, Validators.required),
    city: new FormControl('', Validators.required),
    
  })
  
  ngOnInit(): void {
    this.products = JSON.parse(localStorage.getItem('basket') || '[]')

    console.log(this.products)
    
    
  }


  totalCostCalculation(){

    ///GOATED sum calculation (nu am stat jumate de ora sa fac suma unor elemente)
    let initialSum = 0;
    let sum = this.products.reduce((accumulator, currentValue) => accumulator + currentValue.price * currentValue.quantity, initialSum)

    return sum;
  }

  orderProducts(){
    console.log(this.orderForm.value)
  }

}
