import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private searchSubject = new Subject<string>();
  search$ = this.searchSubject.asObservable();

  private baseUrl = environment.apiUrl + '/products';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get(this.baseUrl);
  }

  getProductById(id: number) {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  updateProduct(id: number, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }
   sendSearch(text: string) {
    this.searchSubject.next(text);
  }
  getCategories() {
  return this.http.get<string[]>(environment.apiUrl + '/categories');
}
}
