import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import e from 'express';

@Injectable({
  providedIn: 'root'
})
export class Productservice {
   constructor(private http:HttpClient){}
  url ="https://autocoolkh.com/api/setecproduct";
  GetApiCategory(){
    return this.http.get(this.url);

  }
  // GetProductList(){
  //   return[
  //    {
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
  //   ]
  // }

  

}
