import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../product.service';
import { CommonModule } from '@angular/common';
import { switchMap } from 'rxjs';
import { EditProductComponent } from '../../edit-product/edit-product.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-view-details',
  imports: [CommonModule, EditProductComponent, FormsModule],
  templateUrl: './product-view-details.component.html',
  styleUrl: './product-view-details.component.scss',
})
export class ProductViewDetailsComponent {
  product!: any;
  isLoading = true;
  showEditPopup = false;
  isEditOpen = false;
  categories: any =  [
    "Mobiles",
    "Laptops",
    "Headphones",
    "Earbuds",
    "sound bars",
    "Speakers"
  ]

  
  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadProductDetails();
  }

  loadProductDetails() {
    this.isLoading = true;

    this.route.paramMap
      .pipe(
        switchMap((params: any) => {
          const id = params.get('id');
          return this.productService.getProductById(id!);
        })
      )
      .subscribe({
        next: (data) => {
          this.product = data;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          alert('Failed to load product');
        },
      });
  }

  openEditPopup() {
    this.showEditPopup = true;
  }

  onEditPopupClose(updated: boolean) {
    this.showEditPopup = false;

    if (updated) {
      this.loadProductDetails();
    }
  }
  editProduct() {
    this.isEditOpen = true;
  }

  onPopupClose(updated: boolean) {
    this.isEditOpen = false;
    if (updated) {
      this.loadProductDetails();
    }
  }
  goBack() {
    window.history.back();
  }
}
