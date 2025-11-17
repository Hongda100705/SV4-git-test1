import { Injectable } from '@angular/core';
import { Category } from '../category/category';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Categoryservice {

  constructor(private http:HttpClient){}
  url ="https://autocoolkh.com/api/seteccategory";
  GetApiCategory(){
    return this.http.get(this.url);
  }
  // GetCategoryList(){
  //    return[
  //   {
  //   id:1,
  //   Categoryname:'lg',
  //   Remark:'China',
  //   from:'staf',
  //   Category:'Phone'
  //   },
  //   {
  //   id:2,
  //   Categoryname:'Apple',
  //   Remark:'China',
  //   from:'staf',
  //   Category:'Phone'
  //   },
  //   {
  //   id:3,
  //   Categoryname:'Samsong',
  //   Remark:'China',
  //   from:'staf',
  //   Category:'Phone'
  //   },
  //   ]

  // }
  
}
