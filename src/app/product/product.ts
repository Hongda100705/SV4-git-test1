import { Component } from '@angular/core';
import { Productservice } from '../services/productservice';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  lsProduct:any;
    constructor(private product: Productservice){
      this.product.GetApiCategory().subscribe(data=>{
        this.lsProduct=data;
      });
      // this.lsProduct = product.GetProductList();
  
    }
  // products=[
  //   {
  //     model : '2fer Candy',
  //     size: '20',
  //     Category: '2fer Candy.jpg',
  //     Image : "/assets/assets/img/2fer Candy.jpg"
  //   },
  //   {
  //     model : '3 Musketeers.jpg',
  //     size: '30',
  //     Category: '3 Musketeers.jpg',
  //     Image : "/assets/assets/img/3 Musketeers.jpg"
  //   },
  //   {
  //     model : '5th Avenue.jpg',
  //     size: '30',
  //     Category: '5th Avenue.jpg',
  //     Image : "/assets/assets/img/5th Avenue.jpg"
  //   },
  //   {
  //     model : '30 full size.jpg',
  //     size: '40',
  //     Category: '30 full size.jpg',
  //     Image : "/assets/assets/img/30 full size.jpg"
  //   },
  //   {
  //     model : '36fullsizsed.jpg',
  //     size: '50',
  //     Category: '36fullsizsed.jpg',
  //     Image : "/assets/assets/img/36fullsizsed.jpg"
  //   },
  //    ]
}
