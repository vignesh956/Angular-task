import { Component, OnInit } from '@angular/core';
import { CardComponent } from '../../shared/card/card.component';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';
import { debounceTime, Subject } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-list',
  imports: [CardComponent,CommonModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
// export class ListComponent implements OnInit {
// products: any[] = [];
//   allProducts: any[] = [];
//   filteredProducts: any[] = [];

//   currentPage = 1;
//   itemsPerPage = 4;
//   totalPages = 1;
//   pages: (number | string)[] = [];

//   constructor(private productService: ProductService) {}

//   ngOnInit(): void {
//     this.fetchProducts();

//     // 🔥 Subscribe to global search from header
//     this.productService.search$
//       .pipe(debounceTime(300))
//       .subscribe(text => {
//         this.applySearch(text);
//       });
//   }

//   fetchProducts() {
//     this.productService.getProducts().subscribe((data: any) => {
//       this.allProducts = data;
//       this.filteredProducts = data;
//       this.updatePagination();
//     });
//   }

//   applySearch(text: string) {
//     const value = text.toLowerCase().trim();

//     if (!value) {
//       this.filteredProducts = [...this.allProducts];
//     } else {
//       this.filteredProducts = this.allProducts.filter(item =>
//         item.name.toLowerCase().includes(value)
//       );
//     }

//     this.currentPage = 1;
//     this.updatePagination();
//   }

//   updatePagination() {
//     this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
//     this.generatePageList();
//     this.loadPage();
//   }

//   loadPage() {
//     const start = (this.currentPage - 1) * this.itemsPerPage;
//     const end = start + this.itemsPerPage;
//     this.products = this.filteredProducts.slice(start, end);
//   }

//   nextPage() {
//     if (this.currentPage < this.totalPages) {
//       this.currentPage++;
//       this.generatePageList();
//       this.loadPage();
//     }
//   }

//   previousPage() {
//     if (this.currentPage > 1) {
//       this.currentPage--;
//       this.generatePageList();
//       this.loadPage();
//     }
//   }

//   generatePageList() {
//     const total = this.totalPages;
//     const current = this.currentPage;
//     const maxVisible = 1;

//     let pages: (number | string)[] = [];

//     pages.push(1);

//     if (current > maxVisible + 2) {
//       pages.push('…');
//     }

//     const start = Math.max(2, current - maxVisible);
//     const end = Math.min(total - 1, current + maxVisible);

//     for (let i = start; i <= end; i++) {
//       pages.push(i);
//     }

//     if (current < total - (maxVisible + 1)) {
//       pages.push('…');
//     }

//     if (total > 1) {
//       pages.push(total);
//     }

//     this.pages = pages;
//   }

//   goToPage(page: number | string) {
//     if (typeof page === 'number') {
//       this.currentPage = page;
//       this.generatePageList();
//       this.loadPage();
//     }
//   }
// }
export class ListComponent implements OnInit {
  products: any[] = [];
  allProducts: any[] = [];
  filteredProducts: any[] = [];

  categories: string[] = [];
  selectedCategory = '';
  selectedSort = '';

  currentPage = 1;
  itemsPerPage = 4;
  totalPages = 1;
  pages: (number | string)[] = [];

  constructor(private productService: ProductService,private router: Router) {}

  ngOnInit(): void {
    this.fetchProducts();

    // Subscribe to global search
    this.productService.search$
      .pipe(debounceTime(300))
      .subscribe(text => {
        this.applyFilters(text);
      });
  }

  fetchProducts() {
    this.productService.getProducts().subscribe((data: any) => {
      this.allProducts = data;
      this.filteredProducts = [...data];

      // Extract categories dynamically
      this.categories = [...new Set(this.allProducts.map(p => p.category))];

      this.updatePagination();
    });
  }

  onCategoryChange(event: any) {
    this.selectedCategory = event.target.value;
    this.applyFilters();
  }

  onSortChange(event: any) {
    this.selectedSort = event.target.value;
    this.applyFilters();
  }

  applyFilters(searchText: string = '') {
    let temp = [...this.allProducts];

    // Filter by category
    if (this.selectedCategory) {
      temp = temp.filter(p => p.category === this.selectedCategory);
    }

    // Filter by search
    if (searchText) {
      const value = searchText.toLowerCase().trim();
      temp = temp.filter(p => p.name.toLowerCase().includes(value));
    }

    // Sort by price
    if (this.selectedSort === 'asc') {
      temp.sort((a, b) => a.price - b.price);
    } else if (this.selectedSort === 'desc') {
      temp.sort((a, b) => b.price - a.price);
    }

    this.filteredProducts = temp;
    this.currentPage = 1;
    this.updatePagination();
  }

  // Pagination Methods
  updatePagination() {
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    this.generatePageList();
    this.loadPage();
  }

  loadPage() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.products = this.filteredProducts.slice(start, end);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.generatePageList();
      this.loadPage();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.generatePageList();
      this.loadPage();
    }
  }

  generatePageList() {
    const total = this.totalPages;
    const current = this.currentPage;
    const maxVisible = 1;

    let pages: (number | string)[] = [];
    pages.push(1);

    if (current > maxVisible + 2) pages.push('…');

    const start = Math.max(2, current - maxVisible);
    const end = Math.min(total - 1, current + maxVisible);

    for (let i = start; i <= end; i++) pages.push(i);

    if (current < total - (maxVisible + 1)) pages.push('…');
    if (total > 1) pages.push(total);

    this.pages = pages;
  }

  goToPage(page: number | string) {
    if (typeof page === 'number') {
      this.currentPage = page;
      this.generatePageList();
      this.loadPage();
    }
  }
  viewDetails(id: number) {
    this.router.navigate(['/products', id]);
  }
}

