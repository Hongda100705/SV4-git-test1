import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Category } from './category/category';
import { Product } from './product/product';
import { User } from './user/user';

export const routes: Routes = [
    {path:"",component:Dashboard},
    {path:"category",component:Category},
    {path:"product",component:Product},
    {path:'user',component:User}
];
