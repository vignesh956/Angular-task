import { Routes } from '@angular/router';
import { ListComponent } from './product/list/list.component';
import { ProductViewDetailsComponent } from './product/product/product-view-details/product-view-details.component';

export const routes: Routes = [
     { path: '', redirectTo: 'list', pathMatch: 'full' }, 
  { path: 'list', component: ListComponent },
   { path: 'products/:id', component: ProductViewDetailsComponent },
  { path: '**', redirectTo: 'list' }
];
