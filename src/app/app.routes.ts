import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Product } from './product/product';
import { SignalProduct } from './signal-product/signal-product';

export const routes: Routes = [
   {
    path:'',
    component:Login
   },
    {
        path:'login',
        component:Login

    },
    {
        path:'dashboard',
        component:Dashboard
    },
    {
        path:'product/:id',
        component:Product
    },
    {
        path:'signal-product',
        component:SignalProduct
    },
     {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
];
