import { Component } from '@angular/core';
import { Uerservice } from '../services/uerservice';
import { Category } from '../category/category';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  
     
  lsUser:any;
      constructor(private user : Uerservice){
        this.user.GetApiCategory().subscribe(data=>{
          this.lsUser=data;
        });
      }
}
