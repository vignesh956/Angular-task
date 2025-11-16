import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-product',
  imports: [FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './edit-product.component.html',
  styleUrl: './edit-product.component.scss',
})
export class EditProductComponent {
  @Input() product: any;
  @Input() categories: string[] = [];
  @Output() closePopup = new EventEmitter<boolean>();

  editForm!: FormGroup;

  constructor(private productService: ProductService) {}

  ngOnInit() {
  //   this.editForm = new FormGroup({
  //     name: new FormControl(this.product.name, Validators.required),
  //     category: new FormControl(this.product.category),
  //     price: new FormControl(this.product.price, [
  //       Validators.required,
  //       Validators.min(1),
  //     ]),
  //     status: new FormControl(this.product.status),
  //     description: new FormControl(this.product.description),
  //   });
  //     this.editForm.patchValue({
  //   name: this.product.name,
  //   category: this.product.category,
  //   price: this.product.price,
  //   status: this.product.status,
  //   description: this.product.description
  // });
  this.editForm = new FormGroup({
    name: new FormControl(this.product.name, Validators.required),
    category: new FormControl(this.product.category),
    price: new FormControl(this.product.price, [
      Validators.required,
      Validators.min(1),
    ]),
    status: new FormControl(this.product.status),
    description: new FormControl(this.product.description),
  });
}
  

  close() {
    this.closePopup.emit(false);
  }

save() {
  if (this.editForm.invalid) return;

  const payload = {
    ...this.product,     
    ...this.editForm.value 
  };

  this.productService.updateProduct(this.product.id, payload)
    .subscribe(() => {
      this.closePopup.emit(true);
    });
}

}
