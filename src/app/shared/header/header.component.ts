import { Component, EventEmitter, Output } from '@angular/core';
import { SearchInputComponent } from '../search-input/search-input.component';
import {ProductService} from '../../product/product.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-header',
  imports: [SearchInputComponent,CommonModule,RouterModule ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  constructor(private searchService: ProductService, private router: Router) {}
onSearch(text: string) {
  this.searchService.sendSearch(text);
}
goToList() {
  this.router.navigate(['/list']);
}
}
