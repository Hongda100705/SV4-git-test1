import { Component } from '@angular/core';
import { Categoryservice } from '../services/categoryservice';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class Category {
  lsCategory:any;
  constructor(private category: Categoryservice){
    this.category.GetApiCategory().subscribe(data=>{
      this.lsCategory=data;
    });
    // this.lsCategory = categoty.GetCategoryList();

  }

}
