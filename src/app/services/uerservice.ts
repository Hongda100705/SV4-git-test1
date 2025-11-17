import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import e from 'express';

@Injectable({
  providedIn: 'root'
})
export class Uerservice {
   constructor(private http:HttpClient){}
  url ="https://autocoolkh.com/api/setecusers";
  GetApiCategory(){
    return this.http.get(this.url);

  }
  // GetUsers(){
  //   return {
  //     id:1,
  //     username:'admin',
  //     password:'12345',
  //     usertype:'staff',
  //     email:'info@setec.com'
  //   }
  // }

  // GetUserlist(){
  //   return[
  //   {id:1,
  //   username:'admin',
  //   password:'12345',
  //   type:'staff',
  //   email:'info@setec.com'
  //   },
  //   {id:2,
  //   username:'Hong',
  //   password:'12345',
  //   type:'staff',
  //   email:'Hong@setec.com'
  //   },
  //   {id:3,
  //   username:'JHong',
  //   password:'12345',
  //   type:'staff',
  //   email:'JHong@setec.com'
  //   },
  //   ]
  // }

  
}
